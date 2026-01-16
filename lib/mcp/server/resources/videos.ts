import { db } from "@/lib/db/client"
import { VideoStatus } from "@prisma/client"

export async function recentVideos() {
  const videos = await db.video.findMany({
    orderBy: { createdAt: "desc" },
    take: 10,
  })

  return {
    videos: videos.map((video) => ({
      id: video.id,
      taskId: video.taskId,
      prompt: video.prompt,
      status: video.status,
      videoUrl: video.videoUrl,
      createdAt: video.createdAt.toISOString(),
    })),
  }
}

export async function pendingVideos() {
  const videos = await db.video.findMany({
    where: {
      status: {
        in: [VideoStatus.PENDING, VideoStatus.PROCESSING],
      },
    },
    orderBy: { createdAt: "desc" },
  })

  return {
    videos: videos.map((video) => ({
      id: video.id,
      taskId: video.taskId,
      prompt: video.prompt,
      status: video.status,
      createdAt: video.createdAt.toISOString(),
    })),
  }
}
