"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { PREDEFINED_TASKS } from "@/lib/utils/constants"
import { cn } from "@/lib/utils"

interface TaskSelectorProps {
  onTaskSelect: (task: {
    taskId: string
    taskName: string
    taskTag: string
    prompt: string
    mode: string
  }) => void
  onPromptChange: (prompt: string) => void
  selectedTaskId?: string
  customPrompt: string
}

export function TaskSelector({
  onTaskSelect,
  onPromptChange,
  selectedTaskId,
  customPrompt,
}: TaskSelectorProps) {
  const [isCustom, setIsCustom] = useState(!selectedTaskId)

  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-semibold mb-4">Выберите задачу</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {PREDEFINED_TASKS.map((task) => (
            <Card
              key={task.id}
              className={cn(
                "cursor-pointer transition-all hover:border-primary",
                selectedTaskId === task.id && "border-primary ring-2 ring-primary"
              )}
              onClick={() => {
                setIsCustom(false)
                onTaskSelect({
                  taskId: task.id,
                  taskName: task.name,
                  taskTag: task.tag,
                  prompt: task.prompt,
                  mode: task.mode,
                })
              }}
            >
              <CardHeader>
                <CardTitle className="text-base">{task.name}</CardTitle>
                <CardDescription>{task.description}</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex items-center gap-2">
                  <Badge variant="secondary">{task.tag}</Badge>
                  <Badge variant="outline">{task.mode}</Badge>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      <div>
        <h3 className="text-lg font-semibold mb-4">Кастомный промпт</h3>
        <Card
          className={cn(
            "cursor-pointer transition-all hover:border-primary mb-4",
            isCustom && "border-primary ring-2 ring-primary"
          )}
          onClick={() => setIsCustom(true)}
        >
          <CardHeader>
            <CardTitle className="text-base">Свой промпт</CardTitle>
            <CardDescription>
              Создайте уникальный промпт для генерации видео
            </CardDescription>
          </CardHeader>
        </Card>

        <div className="space-y-2">
          <Textarea
            placeholder="Опишите, какое видео вы хотите создать..."
            value={customPrompt}
            onChange={(e) => {
              setIsCustom(true)
              onPromptChange(e.target.value)
            }}
            className="min-h-[120px]"
            maxLength={500}
          />
          <div className="flex justify-between text-sm text-muted-foreground">
            <span>Минимум 10 символов</span>
            <span>{customPrompt.length}/500</span>
          </div>
        </div>
      </div>
    </div>
  )
}
