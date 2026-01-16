import { recentVideos } from "./videos.js"
import { pendingVideos } from "./videos.js"

export const resources = {
  recent: {
    uri: "videos://recent",
    name: "Recent Videos",
    description: "Last 10 videos",
    mimeType: "application/json",
    handler: recentVideos,
  },
  pending: {
    uri: "videos://pending",
    name: "Pending Videos",
    description: "Videos currently being processed",
    mimeType: "application/json",
    handler: pendingVideos,
  },
}
