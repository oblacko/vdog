import { put } from "@vercel/blob"
import { readFile } from "fs/promises"
import { join } from "path"

export async function uploadImage(args: { filePath: string }) {
  try {
    // Read file from filesystem
    const fileBuffer = await readFile(args.filePath)
    const fileName = args.filePath.split("/").pop() || "image.jpg"

    // Convert Buffer to Blob for Vercel Blob
    const blobData = new Blob([fileBuffer])

    // Upload to Vercel Blob
    const blob = await put(fileName, blobData, {
      access: "public",
      token: process.env.BLOB_READ_WRITE_TOKEN,
    })

    return {
      url: blob.url,
      fileName,
    }
  } catch (error) {
    throw new Error(
      error instanceof Error ? error.message : "Failed to upload image"
    )
  }
}
