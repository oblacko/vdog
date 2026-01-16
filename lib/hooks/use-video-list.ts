"use client"

import { useQuery } from "@tanstack/react-query"

async function getVideos(userId?: string) {
  const response = await fetch(`/api/videos?userId=${userId || ""}`)
  if (!response.ok) {
    throw new Error("Failed to fetch videos")
  }
  return response.json()
}

export function useVideoList(userId?: string) {
  return useQuery({
    queryKey: ["videos", userId],
    queryFn: () => getVideos(userId),
  })
}
