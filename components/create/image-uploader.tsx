"use client"

import { useCallback, useState } from "react"
import { useDropzone } from "react-dropzone"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { Upload, X } from "lucide-react"
import { useUpload } from "@/lib/hooks/use-upload"
import { cn } from "@/lib/utils"
import Image from "next/image"

interface ImageUploaderProps {
  onImageUploaded: (url: string) => void
  currentImageUrl?: string
}

export function ImageUploader({
  onImageUploaded,
  currentImageUrl,
}: ImageUploaderProps) {
  const [preview, setPreview] = useState<string | null>(currentImageUrl || null)
  const upload = useUpload()

  const onDrop = useCallback(
    async (acceptedFiles: File[]) => {
      const file = acceptedFiles[0]
      if (!file) return

      // Create preview
      const reader = new FileReader()
      reader.onload = () => {
        setPreview(reader.result as string)
      }
      reader.readAsDataURL(file)

      // Upload file
      try {
        const url = await upload.mutateAsync(file)
        onImageUploaded(url)
      } catch (error) {
        console.error("Upload error:", error)
      }
    },
    [upload, onImageUploaded]
  )

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      "image/jpeg": [".jpg", ".jpeg"],
      "image/png": [".png"],
      "image/webp": [".webp"],
    },
    maxSize: 10 * 1024 * 1024, // 10MB
    multiple: false,
  })

  function handleRemove() {
    setPreview(null)
    onImageUploaded("")
  }

  return (
    <Card>
      <CardContent className="p-6">
        {preview ? (
          <div className="relative">
            <div className="relative aspect-video w-full overflow-hidden rounded-lg">
              <Image
                src={preview}
                alt="Preview"
                fill
                className="object-cover"
              />
            </div>
            <Button
              variant="destructive"
              size="icon"
              className="absolute top-2 right-2"
              onClick={handleRemove}
            >
              <X className="h-4 w-4" />
            </Button>
            {upload.isPending && (
              <div className="mt-4">
                <Progress value={50} className="animate-pulse" />
                <p className="text-sm text-muted-foreground mt-2">
                  Загрузка...
                </p>
              </div>
            )}
          </div>
        ) : (
          <div
            {...getRootProps()}
            className={cn(
              "border-2 border-dashed rounded-lg p-12 text-center cursor-pointer transition-colors",
              isDragActive
                ? "border-primary bg-primary/10"
                : "border-muted-foreground/25 hover:border-primary/50"
            )}
          >
            <input {...getInputProps()} />
            <Upload className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
            <p className="text-lg font-medium mb-2">
              {isDragActive ? "Отпустите файл" : "Перетащите изображение сюда"}
            </p>
            <p className="text-sm text-muted-foreground mb-4">
              или нажмите для выбора файла
            </p>
            <p className="text-xs text-muted-foreground">
              Поддерживаются: JPG, PNG, WEBP (макс. 10MB)
            </p>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
