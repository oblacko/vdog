"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { X, RefreshCw } from "lucide-react"
import { VideoStatus } from "@prisma/client"
import { cn } from "@/lib/utils"

interface GenerationStatusProps {
  status: VideoStatus
  progress?: number
  error?: string | null
  onCancel?: () => void
  onRetry?: () => void
}

const statusMessages: Record<VideoStatus, string> = {
  PENDING: "Ожидание начала генерации...",
  PROCESSING: "Генерация видео в процессе...",
  COMPLETED: "Видео успешно создано!",
  FAILED: "Ошибка при генерации видео",
}

const statusColors: Record<VideoStatus, string> = {
  PENDING: "bg-yellow-500/20 text-yellow-500",
  PROCESSING: "bg-blue-500/20 text-blue-500",
  COMPLETED: "bg-green-500/20 text-green-500",
  FAILED: "bg-red-500/20 text-red-500",
}

export function GenerationStatus({
  status,
  progress,
  error,
  onCancel,
  onRetry,
}: GenerationStatusProps) {
  const isProcessing = status === "PENDING" || status === "PROCESSING"
  const progressValue = progress || (status === "PROCESSING" ? 50 : status === "COMPLETED" ? 100 : 0)

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle>Статус генерации</CardTitle>
          {isProcessing && onCancel && (
            <Button
              variant="ghost"
              size="icon"
              onClick={onCancel}
            >
              <X className="h-4 w-4" />
            </Button>
          )}
        </div>
        <CardDescription>
          <Badge className={cn("mt-2", statusColors[status])}>
            {status}
          </Badge>
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div>
          <p className="text-sm mb-2">{statusMessages[status]}</p>
          {isProcessing && (
            <Progress value={progressValue} className="h-2" />
          )}
        </div>

        {error && (
          <div className="p-4 bg-destructive/10 border border-destructive/20 rounded-lg">
            <p className="text-sm text-destructive font-medium mb-2">
              Ошибка:
            </p>
            <p className="text-sm text-destructive/80">{error}</p>
            {onRetry && (
              <Button
                variant="outline"
                size="sm"
                className="mt-4"
                onClick={onRetry}
              >
                <RefreshCw className="h-4 w-4 mr-2" />
                Попробовать снова
              </Button>
            )}
          </div>
        )}

        {status === "COMPLETED" && (
          <div className="p-4 bg-green-500/10 border border-green-500/20 rounded-lg">
            <p className="text-sm text-green-500 font-medium">
              Видео готово! Вы можете найти его в галерее.
            </p>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
