"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { ApiKeyDialog } from "@/components/shared/api-key-dialog"
import { saveApiKey, getApiKey } from "@/app/actions/api-key.actions"
import { useToast } from "@/lib/hooks/use-toast"

export default function SettingsPage() {
  const [apiKey, setApiKey] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const { toast } = useToast()

  useEffect(() => {
    loadApiKey()
  }, [])

  async function loadApiKey() {
    try {
      const result = await getApiKey("default")
      if (result.success && result.apiKey) {
        setApiKey(result.apiKey.key.substring(0, 10) + "...")
      } else if (result.error && result.error.includes("DATABASE_URL")) {
        // Показываем ошибку только если это проблема с подключением к БД
        toast({
          title: "Ошибка подключения",
          description: result.error,
          variant: "destructive",
        })
      }
    } catch (error) {
      console.error("Error loading API key:", error)
      // Не показываем ошибку при загрузке, чтобы не мешать пользователю
    }
  }

  async function handleSaveApiKey(key: string) {
    if (!key || !key.trim()) {
      toast({
        title: "Ошибка",
        description: "API ключ не может быть пустым",
        variant: "destructive",
      })
      return
    }

    setIsLoading(true)
    try {
      const result = await saveApiKey({
        key: key.trim(),
        userId: "default",
      })

      if (result.success) {
        toast({
          title: "Успешно",
          description: "API ключ сохранен",
        })
        setIsDialogOpen(false)
        await loadApiKey()
      } else {
        toast({
          title: "Ошибка сохранения",
          description: result.error || "Не удалось сохранить API ключ",
          variant: "destructive",
        })
      }
    } catch (error) {
      console.error("Error saving API key:", error)
      toast({
        title: "Ошибка",
        description: "Произошла неожиданная ошибка. Попробуйте еще раз.",
        variant: "destructive",
      })
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="max-w-2xl mx-auto">
      <Card>
        <CardHeader>
          <CardTitle>Настройки API</CardTitle>
          <CardDescription>
            Управление API ключом для Grok Video Generator
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <label className="text-sm font-medium">API Ключ</label>
            <div className="flex space-x-2">
              <Input
                value={apiKey}
                placeholder="Введите API ключ"
                disabled
                type="password"
              />
              <Button onClick={() => setIsDialogOpen(true)}>
                {apiKey ? "Изменить" : "Добавить"}
              </Button>
            </div>
            <p className="text-sm text-muted-foreground">
              Ваш API ключ зашифрован и безопасно хранится
            </p>
          </div>
        </CardContent>
      </Card>

      <ApiKeyDialog
        open={isDialogOpen}
        onOpenChange={setIsDialogOpen}
        onSave={handleSaveApiKey}
        isLoading={isLoading}
      />
    </div>
  )
}
