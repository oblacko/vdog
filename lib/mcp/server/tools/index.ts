import { generateVideo } from "./grok-api.js"
import { checkStatus } from "./grok-api.js"
import { listVideos } from "./database.js"
import { deleteVideo } from "./database.js"
import { uploadImage } from "./filesystem.js"
import {
  querySupabase,
  insertSupabase,
  updateSupabase,
  deleteSupabase,
} from "./supabase-db.js"

export const tools = {
  generate_video: {
    name: "generate_video",
    description: "Initiate video generation from an image",
    inputSchema: {
      type: "object",
      properties: {
        imageUrl: { type: "string", description: "URL of the image to use" },
        prompt: { type: "string", description: "Prompt for video generation" },
        mode: {
          type: "string",
          enum: ["normal", "fun", "custom", "spicy"],
          description: "Generation mode",
        },
        aspectRatio: {
          type: "string",
          enum: ["16:9", "9:16", "1:1", "4:3", "3:4"],
          description: "Aspect ratio for the video",
        },
      },
      required: ["imageUrl", "prompt", "mode", "aspectRatio"],
    },
    handler: generateVideo,
  },
  check_status: {
    name: "check_status",
    description: "Check the status of a video generation task",
    inputSchema: {
      type: "object",
      properties: {
        taskId: { type: "string", description: "Task ID to check" },
      },
      required: ["taskId"],
    },
    handler: checkStatus,
  },
  list_videos: {
    name: "list_videos",
    description: "List videos with optional filters",
    inputSchema: {
      type: "object",
      properties: {
        status: {
          type: "string",
          enum: ["PENDING", "PROCESSING", "COMPLETED", "FAILED"],
          description: "Filter by status",
        },
        limit: { type: "number", description: "Maximum number of videos to return" },
        userId: { type: "string", description: "Filter by user ID" },
      },
    },
    handler: listVideos,
  },
  delete_video: {
    name: "delete_video",
    description: "Delete a video by ID",
    inputSchema: {
      type: "object",
      properties: {
        videoId: { type: "string", description: "ID of the video to delete" },
      },
      required: ["videoId"],
    },
    handler: deleteVideo,
  },
  upload_image: {
    name: "upload_image",
    description: "Upload an image file",
    inputSchema: {
      type: "object",
      properties: {
        filePath: { type: "string", description: "Path to the image file" },
      },
      required: ["filePath"],
    },
    handler: uploadImage,
  },
  query_supabase: {
    name: "query_supabase",
    description: "Query Supabase database table",
    inputSchema: {
      type: "object",
      properties: {
        table: { type: "string", description: "Table name" },
        select: { type: "string", description: "Columns to select (default: *)" },
        filter: { type: "object", description: "Filter conditions" },
        limit: { type: "number", description: "Maximum number of rows" },
        orderBy: {
          type: "object",
          properties: {
            column: { type: "string" },
            ascending: { type: "boolean" },
          },
        },
      },
      required: ["table"],
    },
    handler: querySupabase,
  },
  insert_supabase: {
    name: "insert_supabase",
    description: "Insert data into Supabase table",
    inputSchema: {
      type: "object",
      properties: {
        table: { type: "string", description: "Table name" },
        data: { type: "object", description: "Data to insert" },
      },
      required: ["table", "data"],
    },
    handler: insertSupabase,
  },
  update_supabase: {
    name: "update_supabase",
    description: "Update data in Supabase table",
    inputSchema: {
      type: "object",
      properties: {
        table: { type: "string", description: "Table name" },
        id: { type: "string", description: "Record ID" },
        data: { type: "object", description: "Data to update" },
      },
      required: ["table", "id", "data"],
    },
    handler: updateSupabase,
  },
  delete_supabase: {
    name: "delete_supabase",
    description: "Delete data from Supabase table",
    inputSchema: {
      type: "object",
      properties: {
        table: { type: "string", description: "Table name" },
        id: { type: "string", description: "Record ID" },
      },
      required: ["table", "id"],
    },
    handler: deleteSupabase,
  },
}
