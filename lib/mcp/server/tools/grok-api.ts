import { GrokClient } from "@/lib/api/grok-client"
import { db } from "@/lib/db/client"

export async function generateVideo(args: {
  imageUrl: string
  prompt: string
  mode: string
  aspectRatio: string
  userId?: string
}) {
  const apiKey = await db.apiKey.findUnique({
    where: { userId: args.userId || "default" },
  })

  if (!apiKey) {
    throw new Error("API key not found")
  }

  const client = new GrokClient(apiKey.key)
  const result = await client.generateVideo({
    imageUrl: args.imageUrl,
    prompt: args.prompt,
    mode: args.mode as any,
    aspectRatio: args.aspectRatio as any,
  })

  // Save to database
  const video = await db.video.create({
    data: {
      imageUrl: args.imageUrl,
      prompt: args.prompt,
      taskId: result.taskId,
      taskName: "MCP Generated",
      taskTag: "mcp",
      aspectRatio: args.aspectRatio,
      mode: args.mode,
      status: "PENDING",
      userId: args.userId,
    },
  })

  return {
    taskId: result.taskId,
    videoId: video.id,
    status: result.status,
  }
}

export async function checkStatus(args: { taskId: string }) {
  const video = await db.video.findUnique({
    where: { taskId: args.taskId },
  })

  if (!video) {
    throw new Error("Video not found")
  }

  const apiKey = await db.apiKey.findUnique({
    where: { userId: video.userId || "default" },
  })

  if (!apiKey) {
    throw new Error("API key not found")
  }

  const client = new GrokClient(apiKey.key)
  const status = await client.getTaskStatus(args.taskId)

  // Update database
  await db.video.update({
    where: { taskId: args.taskId },
    data: {
      status: status.status,
      videoUrl: status.videoUrl || null,
      error: status.error || null,
    },
  })

  return {
    taskId: args.taskId,
    status: status.status,
    videoUrl: status.videoUrl,
    error: status.error,
    progress: status.progress,
  }
}
