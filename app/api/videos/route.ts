import { NextRequest, NextResponse } from "next/server"
import { db } from "@/lib/db/client"

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams
    const userId = searchParams.get("userId") || undefined
    const status = searchParams.get("status")

    const videos = await db.video.findMany({
      where: {
        ...(userId && { userId }),
        ...(status && { status: status as any }),
      },
      orderBy: { createdAt: "desc" },
      take: 50,
    })

    return NextResponse.json(videos)
  } catch (error) {
    console.error("Get videos error:", error)
    return NextResponse.json(
      { error: "Failed to fetch videos" },
      { status: 500 }
    )
  }
}
