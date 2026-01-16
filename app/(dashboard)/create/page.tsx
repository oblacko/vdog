"use client"

import { useState } from "react"
import { ImageUploader } from "@/components/create/image-uploader"
import { TaskSelector } from "@/components/create/task-selector"
import { SettingsPanel } from "@/components/create/settings-panel"
import { GenerationStatus } from "@/components/create/generation-status"
import { Button } from "@/components/ui/button"
import { useVideoGeneration } from "@/lib/hooks/use-video-generation"
import { useUpload } from "@/lib/hooks/use-upload"
import { useToast } from "@/lib/hooks/use-toast"
import { ASPECT_RATIOS, VIDEO_MODES } from "@/lib/utils/constants"
import type { VideoStatus } from "@prisma/client"

export default function CreatePage() {
  const [imageUrl, setImageUrl] = useState("")
  const [prompt, setPrompt] = useState("")
  const [aspectRatio, setAspectRatio] = useState<string>(ASPECT_RATIOS[0].value)
  const [mode, setMode] = useState<string>(VIDEO_MODES[0].value)
  const [selectedTask, setSelectedTask] = useState<{
    taskId: string
    taskName: string
    taskTag: string
    prompt: string
    mode: string
  } | null>(null)

  const { generate, isGenerating, status, error } = useVideoGeneration()
  const { toast } = useToast()

  function handleTaskSelect(task: {
    taskId: string
    taskName: string
    taskTag: string
    prompt: string
    mode: string
  }) {
    setSelectedTask(task)
    setPrompt(task.prompt)
    setMode(task.mode)
  }

  function handleGenerate() {
    if (!imageUrl) {
      toast({
        title: "Ошибка",
        description: "Пожалуйста, загрузите изображение",
        variant: "destructive",
      })
      return
    }

    if (prompt.length < 10) {
      toast({
        title: "Ошибка",
        description: "Промпт должен содержать минимум 10 символов",
        variant: "destructive",
      })
      return
    }

    generate({
      imageUrl,
      prompt,
      aspectRatio: aspectRatio as any,
      mode: mode as any,
      taskId: selectedTask?.taskId,
      taskName: selectedTask?.taskName || "Custom",
      taskTag: selectedTask?.taskTag || "custom",
      userId: "default",
    })
  }

  const canGenerate = imageUrl && prompt.length >= 10 && !isGenerating

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div>
        <h1 className="text-3xl font-bold mb-2">Создать видео</h1>
        <p className="text-muted-foreground">
          Загрузите изображение и создайте видео с помощью AI
        </p>
      </div>

      <ImageUploader
        onImageUploaded={setImageUrl}
        currentImageUrl={imageUrl}
      />

      <TaskSelector
        onTaskSelect={handleTaskSelect}
        onPromptChange={setPrompt}
        selectedTaskId={selectedTask?.taskId}
        customPrompt={prompt}
      />

      <SettingsPanel
        aspectRatio={aspectRatio}
        mode={mode}
        onAspectRatioChange={setAspectRatio}
        onModeChange={setMode}
      />

      {(status || isGenerating) && (
        <GenerationStatus
          status={status?.status || "PENDING"}
          error={status?.error || error?.message}
        />
      )}

      <div className="flex justify-end">
        <Button
          onClick={handleGenerate}
          disabled={!canGenerate}
          size="lg"
          className="min-w-[200px]"
        >
          {isGenerating ? "Генерация..." : "Создать видео"}
        </Button>
      </div>
    </div>
  )
}
