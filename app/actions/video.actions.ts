"use server"

import { db } from "@/lib/db/client"
import { GrokClient } from "@/lib/api/grok-client"
import { createVideoSchema } from "@/lib/utils/validators"
import type { CreateVideoInput } from "@/lib/utils/validators"
import { VideoStatus } from "@prisma/client"

export async function createVideoGeneration(
  data: CreateVideoInput & { userId?: string }
) {
  try {
    // Validate input
    const validated = createVideoSchema.parse(data)

    // Get API key for user
    const apiKey = await db.apiKey.findUnique({
      where: { userId: data.userId || "default" },
    })

    if (!apiKey) {
      throw new Error("API key not found. Please set your API key in settings.")
    }

    // Initialize Grok client
    const grokClient = new GrokClient(apiKey.key)

    // Generate video
    const taskResponse = await grokClient.generateVideo({
      imageUrl: validated.imageUrl,
      prompt: validated.prompt,
      mode: validated.mode,
      aspectRatio: validated.aspectRatio,
    })

    // Create database record
    const video = await db.video.create({
      data: {
        imageUrl: validated.imageUrl,
        prompt: validated.prompt,
        taskId: taskResponse.taskId,
        taskName: validated.taskName || "Custom",
        taskTag: validated.taskTag || "custom",
        aspectRatio: validated.aspectRatio,
        mode: validated.mode,
        status: VideoStatus.PENDING,
        userId: data.userId,
      },
    })

    return { success: true, video, taskId: taskResponse.taskId }
  } catch (error) {
    console.error("Create video error:", error)
    return {
      success: false,
      error: error instanceof Error ? error.message : "Failed to create video",
    }
  }
}

export async function pollVideoStatus(taskId: string) {
  try {
    const video = await db.video.findUnique({
      where: { taskId },
    })

    if (!video) {
      throw new Error("Video not found")
    }

    // Get API key
    const apiKey = await db.apiKey.findUnique({
      where: { userId: video.userId || "default" },
    })

    if (!apiKey) {
      throw new Error("API key not found")
    }

    // Check status with Grok API
    const grokClient = new GrokClient(apiKey.key)
    const statusResponse = await grokClient.getTaskStatus(taskId)

    // Update database
    const updatedVideo = await db.video.update({
      where: { taskId },
      data: {
        status: statusResponse.status,
        videoUrl: statusResponse.videoUrl || null,
        error: statusResponse.error || null,
        updatedAt: new Date(),
      },
    })

    return { success: true, video: updatedVideo }
  } catch (error) {
    console.error("Poll status error:", error)
    return {
      success: false,
      error: error instanceof Error ? error.message : "Failed to poll status",
    }
  }
}

export async function deleteVideo(videoId: string, userId?: string) {
  try {
    const video = await db.video.findUnique({
      where: { id: videoId },
    })

    if (!video) {
      throw new Error("Video not found")
    }

    // Check permissions
    if (userId && video.userId !== userId) {
      throw new Error("Unauthorized")
    }

    await db.video.delete({
      where: { id: videoId },
    })

    return { success: true }
  } catch (error) {
    console.error("Delete video error:", error)
    return {
      success: false,
      error: error instanceof Error ? error.message : "Failed to delete video",
    }
  }
}

export async function regenerateVideo(videoId: string, userId?: string) {
  try {
    const video = await db.video.findUnique({
      where: { id: videoId },
    })

    if (!video) {
      throw new Error("Video not found")
    }

    // Check permissions
    if (userId && video.userId !== userId) {
      throw new Error("Unauthorized")
    }

    // Create new generation with same settings
    const result = await createVideoGeneration({
      imageUrl: video.imageUrl,
      prompt: video.prompt,
      mode: video.mode as any,
      aspectRatio: video.aspectRatio as any,
      taskName: video.taskName,
      taskTag: video.taskTag,
      userId: video.userId || undefined,
    })

    return result
  } catch (error) {
    console.error("Regenerate video error:", error)
    return {
      success: false,
      error: error instanceof Error ? error.message : "Failed to regenerate video",
    }
  }
}
