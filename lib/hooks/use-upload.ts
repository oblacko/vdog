"use client"

import { useMutation } from "@tanstack/react-query"
import { useToast } from "@/lib/hooks/use-toast"

async function uploadImage(file: File): Promise<string> {
  const formData = new FormData()
  formData.append("file", file)

  const response = await fetch("/api/upload", {
    method: "POST",
    body: formData,
  })

  if (!response.ok) {
    let errorMessage = "Failed to upload image"
    try {
      const error = await response.json()
      errorMessage = error?.error || error?.message || `Upload failed with status ${response.status}`
    } catch {
      errorMessage = `Upload failed with status ${response.status}`
    }
    throw new Error(errorMessage)
  }

  const data = await response.json()
  return data.url
}

export function useUpload() {
  const { toast } = useToast()

  return useMutation({
    mutationFn: uploadImage,
    onSuccess: () => {
      toast({
        title: "Успешно",
        description: "Изображение загружено",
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
}
