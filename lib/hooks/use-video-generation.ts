"use client"

import { useMutation, useQuery } from "@tanstack/react-query"
import { createVideoGeneration, pollVideoStatus } from "@/app/actions/video.actions"
import { useToast } from "@/lib/hooks/use-toast"
import type { CreateVideoInput } from "@/lib/utils/validators"
import { POLLING_INTERVAL, MAX_POLLING_ATTEMPTS } from "@/lib/utils/constants"

export function useVideoGeneration() {
  const { toast } = useToast()

  const generateMutation = useMutation({
    mutationFn: async (data: CreateVideoInput & { userId?: string }) => {
      const result = await createVideoGeneration(data)
      if (!result.success) {
        throw new Error(result.error || "Failed to generate video")
      }
      return result
    },
    onSuccess: (data) => {
      toast({
        title: "Успешно",
        description: "Генерация видео начата",
      })
    },
    onError: (error: Error) => {
      toast({
        title: "Ошибка",
        description: error.message,
        variant: "destructive",
      })
    },
  })

  const statusQuery = useQuery({
    queryKey: ["video-status", generateMutation.data?.taskId],
    queryFn: async () => {
      if (!generateMutation.data?.taskId) return null
      const result = await pollVideoStatus(generateMutation.data.taskId)
      if (!result.success) {
        throw new Error(result.error || "Failed to poll status")
      }
      return result.video
    },
    enabled: !!generateMutation.data?.taskId,
    refetchInterval: (query) => {
      const video = query.state.data
      if (video?.status === "COMPLETED" || video?.status === "FAILED") {
        return false
      }
      return POLLING_INTERVAL
    },
    refetchIntervalInBackground: true,
  })

  return {
    generate: generateMutation.mutate,
    isGenerating: generateMutation.isPending,
    status: statusQuery.data,
    isLoading: statusQuery.isLoading,
    error: generateMutation.error || statusQuery.error,
  }
}
