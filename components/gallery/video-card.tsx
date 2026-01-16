"use client"

import { useState } from "react"
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { VideoPlayer } from "@/components/gallery/video-player"
import { MoreVertical, Trash2, RefreshCw, Download } from "lucide-react"
import Image from "next/image"
import type { Video } from "@/types"
import { VideoStatus } from "@prisma/client"
import { cn } from "@/lib/utils"

interface VideoCardProps {
  video: Video
  onRegenerate?: (video: Video) => void
  onDelete?: (id: string) => void
}

const statusColors: Record<VideoStatus, string> = {
  PENDING: "bg-yellow-500/20 text-yellow-500 border-yellow-500/50",
  PROCESSING: "bg-blue-500/20 text-blue-500 border-blue-500/50",
  COMPLETED: "bg-green-500/20 text-green-500 border-green-500/50",
  FAILED: "bg-red-500/20 text-red-500 border-red-500/50",
}

export function VideoCard({ video, onRegenerate, onDelete }: VideoCardProps) {
  const [imageError, setImageError] = useState(false)

  return (
    <Card className="overflow-hidden">
      <CardHeader className="p-0">
        <div className="relative aspect-video w-full">
          {video.videoUrl && video.status === "COMPLETED" ? (
            <VideoPlayer videoUrl={video.videoUrl} poster={video.imageUrl} />
          ) : (
            <div className="relative w-full h-full">
              {!imageError ? (
                <Image
                  src={video.imageUrl}
                  alt={video.prompt}
                  fill
                  className="object-cover"
                  onError={() => setImageError(true)}
                />
              ) : (
                <div className="w-full h-full bg-muted flex items-center justify-center">
                  <p className="text-muted-foreground">Изображение не загружено</p>
                </div>
              )}
              {video.status !== "COMPLETED" && (
                <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                  <Badge className={cn("text-sm", statusColors[video.status])}>
                    {video.status}
                  </Badge>
                </div>
              )}
            </div>
          )}
        </div>
      </CardHeader>
      <CardContent className="p-4">
        <div className="space-y-2">
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <h3 className="font-semibold line-clamp-1">{video.taskName}</h3>
              <p className="text-sm text-muted-foreground line-clamp-2 mt-1">
                {video.prompt}
              </p>
            </div>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon" className="h-8 w-8">
                  <MoreVertical className="h-4 w-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                {onRegenerate && (
                  <DropdownMenuItem
                    onClick={() => onRegenerate(video)}
                    disabled={video.status === "PROCESSING"}
                  >
                    <RefreshCw className="h-4 w-4 mr-2" />
                    Регенерировать
                  </DropdownMenuItem>
                )}
                {video.videoUrl && (
                  <DropdownMenuItem
                    onClick={() => {
                      const link = document.createElement("a")
                      link.href = video.videoUrl!
                      link.download = `${video.taskName}.mp4`
                      link.click()
                    }}
                  >
                    <Download className="h-4 w-4 mr-2" />
                    Скачать
                  </DropdownMenuItem>
                )}
                {onDelete && (
                  <DropdownMenuItem
                    onClick={() => onDelete(video.id)}
                    className="text-destructive"
                  >
                    <Trash2 className="h-4 w-4 mr-2" />
                    Удалить
                  </DropdownMenuItem>
                )}
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
          <div className="flex items-center gap-2 flex-wrap">
            <Badge variant="outline">{video.aspectRatio}</Badge>
            <Badge variant="outline">{video.mode}</Badge>
            <Badge variant="secondary">{video.taskTag}</Badge>
          </div>
        </div>
      </CardContent>
      <CardFooter className="p-4 pt-0 text-xs text-muted-foreground">
        {new Date(video.createdAt).toLocaleString("ru-RU")}
      </CardFooter>
    </Card>
  )
}
