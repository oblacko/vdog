/**
 * Supabase MCP Integration
 * 
 * This module provides functions to interact with Supabase database
 * through MCP (Model Context Protocol) tools.
 * 
 * Use these functions when you need to leverage Supabase-specific features
 * or when you want to use MCP for database operations.
 */

import { callMCPTool } from '@/lib/mcp/client'

export interface VideoRecord {
  id: string
  imageUrl: string
  videoUrl?: string | null
  prompt: string
  taskId: string
  taskName: string
  taskTag: string
  aspectRatio: string
  status: 'PENDING' | 'PROCESSING' | 'COMPLETED' | 'FAILED'
  mode: string
  error?: string | null
  createdAt: Date
  updatedAt: Date
  userId?: string | null
}

export interface ApiKeyRecord {
  id: string
  key: string
  userId: string
  createdAt: Date
  updatedAt: Date
}

/**
 * Execute SQL query through Supabase MCP
 */
export async function executeSupabaseSQL(query: string): Promise<any> {
  // This would use MCP Supabase tool if available
  // For now, we'll use direct Supabase client
  throw new Error('Direct MCP SQL execution not yet implemented. Use Prisma or Supabase client instead.')
}

/**
 * List videos using Supabase MCP
 */
export async function listVideosMCP(filters?: {
  status?: string
  userId?: string
  limit?: number
}): Promise<VideoRecord[]> {
  try {
    const result = await callMCPTool('list_videos', {
      status: filters?.status,
      userId: filters?.userId,
      limit: filters?.limit || 50,
    })
    return result.videos || []
  } catch (error) {
    console.error('MCP list videos error:', error)
    throw error
  }
}

/**
 * Get video by ID using Supabase MCP
 */
export async function getVideoByIdMCP(videoId: string): Promise<VideoRecord | null> {
  try {
    const videos = await listVideosMCP({ limit: 1 })
    // Filter by ID (MCP tool should support this, but for now we filter client-side)
    return videos.find(v => v.id === videoId) || null
  } catch (error) {
    console.error('MCP get video error:', error)
    throw error
  }
}

/**
 * Create video using Supabase MCP
 */
export async function createVideoMCP(data: {
  imageUrl: string
  prompt: string
  taskId: string
  taskName: string
  taskTag: string
  aspectRatio: string
  mode: string
  userId?: string
}): Promise<VideoRecord> {
  try {
    const result = await callMCPTool('generate_video', {
      imageUrl: data.imageUrl,
      prompt: data.prompt,
      mode: data.mode,
      aspectRatio: data.aspectRatio,
      userId: data.userId,
    })
    
    // The result should contain the video record
    // We need to fetch it separately or modify the tool to return it
    return result as any
  } catch (error) {
    console.error('MCP create video error:', error)
    throw error
  }
}

/**
 * Delete video using Supabase MCP
 */
export async function deleteVideoMCP(videoId: string): Promise<void> {
  try {
    await callMCPTool('delete_video', { videoId })
  } catch (error) {
    console.error('MCP delete video error:', error)
    throw error
  }
}
