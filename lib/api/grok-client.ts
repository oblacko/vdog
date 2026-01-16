import type {
  GenerateVideoParams,
  TaskResponse,
  TaskStatusResponse,
} from "@/types"

export class GrokClient {
  private apiKey: string
  private baseURL = "https://api.kie.ai/api/v1"

  constructor(apiKey: string) {
    this.apiKey = apiKey
  }

  async generateVideo(
    params: GenerateVideoParams
  ): Promise<TaskResponse> {
    try {
      const response = await fetch(`${this.baseURL}/video/generate`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${this.apiKey}`,
        },
        body: JSON.stringify({
          image_url: params.imageUrl,
          prompt: params.prompt,
          mode: params.mode,
          aspect_ratio: params.aspectRatio,
        }),
      })

      if (!response.ok) {
        const error = await response.json().catch(() => ({
          message: "Failed to generate video",
        }))
        throw new Error(error.message || "Failed to generate video")
      }

      const data = await response.json()
      return {
        taskId: data.task_id || data.id,
        status: "PENDING",
        message: data.message,
      }
    } catch (error) {
      console.error("Grok API error:", error)
      throw error
    }
  }

  async getTaskStatus(taskId: string): Promise<TaskStatusResponse> {
    try {
      const response = await fetch(`${this.baseURL}/video/status/${taskId}`, {
        method: "GET",
        headers: {
          Authorization: `Bearer ${this.apiKey}`,
        },
      })

      if (!response.ok) {
        const error = await response.json().catch(() => ({
          message: "Failed to get task status",
        }))
        throw new Error(error.message || "Failed to get task status")
      }

      const data = await response.json()
      return {
        taskId: data.task_id || data.id,
        status: this.mapStatus(data.status),
        videoUrl: data.video_url || data.videoUrl,
        error: data.error,
        progress: data.progress,
      }
    } catch (error) {
      console.error("Grok API status error:", error)
      throw error
    }
  }

  async cancelTask(taskId: string): Promise<void> {
    try {
      const response = await fetch(`${this.baseURL}/video/cancel/${taskId}`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${this.apiKey}`,
        },
      })

      if (!response.ok) {
        throw new Error("Failed to cancel task")
      }
    } catch (error) {
      console.error("Grok API cancel error:", error)
      throw error
    }
  }

  private mapStatus(status: string): "PENDING" | "PROCESSING" | "COMPLETED" | "FAILED" {
    const upperStatus = status.toUpperCase()
    if (upperStatus === "PENDING" || upperStatus === "QUEUED") return "PENDING"
    if (upperStatus === "PROCESSING" || upperStatus === "IN_PROGRESS") return "PROCESSING"
    if (upperStatus === "COMPLETED" || upperStatus === "DONE") return "COMPLETED"
    if (upperStatus === "FAILED" || upperStatus === "ERROR") return "FAILED"
    return "PENDING"
  }
}
