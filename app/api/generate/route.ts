import { NextRequest, NextResponse } from "next/server"
import { createVideoGeneration } from "@/app/actions/video.actions"
import { createVideoSchema } from "@/lib/utils/validators"
import { rateLimit, getClientIdentifier } from "@/lib/utils/rate-limit"

export async function POST(request: NextRequest) {
  try {
    // Rate limiting
    const identifier = getClientIdentifier(request)
    const limit = rateLimit(identifier, 10, 60 * 1000) // 10 requests per minute

    if (!limit.allowed) {
      return NextResponse.json(
        { error: "Too many requests. Please try again later." },
        {
          status: 429,
          headers: {
            "Retry-After": Math.ceil((limit.resetTime - Date.now()) / 1000).toString(),
          },
        }
      )
    }

    const body = await request.json()
    const validated = createVideoSchema.parse(body)

    const result = await createVideoGeneration({
      ...validated,
      userId: "default", // In production, get from session
    })

    if (!result.success) {
      return NextResponse.json(
        { error: result.error },
        { status: 400 }
      )
    }

    return NextResponse.json(result, {
      headers: {
        "X-RateLimit-Remaining": limit.remaining.toString(),
        "X-RateLimit-Reset": limit.resetTime.toString(),
      },
    })
  } catch (error) {
    console.error("Generate route error:", error)
    if (error instanceof Error && error.name === "ZodError") {
      return NextResponse.json(
        { error: "Invalid input data" },
        { status: 400 }
      )
    }
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Failed to generate video" },
      { status: 500 }
    )
  }
}
