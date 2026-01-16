"use client"

import { VideoCard } from "@/components/gallery/video-card"
import { Skeleton } from "@/components/ui/skeleton"
import type { Video } from "@/types"

interface VideoGridProps {
  videos: Video[]
  isLoading?: boolean
  onRegenerate?: (video: Video) => void
  onDelete?: (id: string) => void
}

export function VideoGrid({
  videos,
  isLoading,
  onRegenerate,
  onDelete,
}: VideoGridProps) {
  if (isLoading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {Array.from({ length: 6 }).map((_, i) => (
          <div key={i} className="space-y-4">
            <Skeleton className="aspect-video w-full" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-3/4" />
          </div>
        ))}
      </div>
    )
  }

  if (videos.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-lg text-muted-foreground mb-4">
          Пока нет созданных видео
        </p>
        <p className="text-sm text-muted-foreground">
          Создайте ваше первое видео на странице "Создать"
        </p>
      </div>
    )
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {videos.map((video) => (
        <VideoCard
          key={video.id}
          video={video}
          onRegenerate={onRegenerate}
          onDelete={onDelete}
        />
      ))}
    </div>
  )
}
