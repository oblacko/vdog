"use client"

import { useState } from "react"
import { VideoGrid } from "@/components/gallery/video-grid"
import { Button } from "@/components/ui/button"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { useVideoList } from "@/lib/hooks/use-video-list"
import { deleteVideo, regenerateVideo } from "@/app/actions/video.actions"
import { useToast } from "@/lib/hooks/use-toast"
import { VideoStatus } from "@prisma/client"
import type { Video } from "@/types"

export default function GalleryPage() {
  const [statusFilter, setStatusFilter] = useState<string>("all")
  const { data: videos = [], isLoading, refetch } = useVideoList("default")
  const { toast } = useToast()

  const filteredVideos = videos.filter((video: Video) => {
    if (statusFilter === "all") return true
    return video.status === statusFilter
  })

  async function handleDelete(id: string) {
    const result = await deleteVideo(id, "default")
    if (result.success) {
      toast({
        title: "Успешно",
        description: "Видео удалено",
      })
      refetch()
    } else {
      toast({
        title: "Ошибка",
        description: result.error || "Не удалось удалить видео",
        variant: "destructive",
      })
    }
  }

  async function handleRegenerate(video: Video) {
    const result = await regenerateVideo(video.id, "default")
    if (result.success) {
      toast({
        title: "Успешно",
        description: "Регенерация начата",
      })
      refetch()
    } else {
      toast({
        title: "Ошибка",
        description: result.error || "Не удалось регенерировать видео",
        variant: "destructive",
      })
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold mb-2">Галерея видео</h1>
          <p className="text-muted-foreground">
            Все ваши созданные видео
          </p>
        </div>
        <div className="flex items-center gap-4">
          <Select value={statusFilter} onValueChange={setStatusFilter}>
            <SelectTrigger className="w-[180px]">
              <SelectValue placeholder="Фильтр по статусу" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Все статусы</SelectItem>
              <SelectItem value={VideoStatus.PENDING}>Ожидание</SelectItem>
              <SelectItem value={VideoStatus.PROCESSING}>Обработка</SelectItem>
              <SelectItem value={VideoStatus.COMPLETED}>Завершено</SelectItem>
              <SelectItem value={VideoStatus.FAILED}>Ошибка</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <VideoGrid
        videos={filteredVideos}
        isLoading={isLoading}
        onRegenerate={handleRegenerate}
        onDelete={handleDelete}
      />
    </div>
  )
}
