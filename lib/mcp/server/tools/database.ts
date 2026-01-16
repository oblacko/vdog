import { db } from "@/lib/db/client"
import type { VideoStatus } from "@prisma/client"

export async function listVideos(args?: {
  status?: VideoStatus
  limit?: number
  userId?: string
}) {
  const videos = await db.video.findMany({
    where: {
      ...(args?.status && { status: args.status }),
      ...(args?.userId && { userId: args.userId }),
    },
    orderBy: { createdAt: "desc" },
    take: args?.limit || 50,
  })

  return {
    videos: videos.map((video) => ({
      id: video.id,
      taskId: video.taskId,
      imageUrl: video.imageUrl,
      videoUrl: video.videoUrl,
      prompt: video.prompt,
      status: video.status,
      createdAt: video.createdAt.toISOString(),
    })),
    count: videos.length,
  }
}

export async function deleteVideo(args: { videoId: string }) {
  const video = await db.video.findUnique({
    where: { id: args.videoId },
  })

  if (!video) {
    throw new Error("Video not found")
  }

  await db.video.delete({
    where: { id: args.videoId },
  })

  return {
    success: true,
    deletedId: args.videoId,
  }
}
