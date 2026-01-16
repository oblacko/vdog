"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Label } from "@/components/ui/label"
import { ASPECT_RATIOS, VIDEO_MODES } from "@/lib/utils/constants"

interface SettingsPanelProps {
  aspectRatio: string
  mode: string
  onAspectRatioChange: (value: string) => void
  onModeChange: (value: string) => void
}

export function SettingsPanel({
  aspectRatio,
  mode,
  onAspectRatioChange,
  onModeChange,
}: SettingsPanelProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Настройки генерации</CardTitle>
        <CardDescription>
          Выберите параметры для генерации видео
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="space-y-2">
          <Label>Соотношение сторон</Label>
          <Select value={aspectRatio} onValueChange={onAspectRatioChange}>
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {ASPECT_RATIOS.map((ratio) => (
                <SelectItem key={ratio.value} value={ratio.value}>
                  {ratio.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <Label>Режим генерации</Label>
          <Select value={mode} onValueChange={onModeChange}>
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {VIDEO_MODES.map((videoMode) => (
                <SelectItem key={videoMode.value} value={videoMode.value}>
                  <div>
                    <div className="font-medium">{videoMode.label}</div>
                    <div className="text-xs text-muted-foreground">
                      {videoMode.description}
                    </div>
                  </div>
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </CardContent>
    </Card>
  )
}
