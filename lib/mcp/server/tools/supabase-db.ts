/**
 * Supabase Database Tools for MCP
 * 
 * These tools use Supabase MCP to interact with the database
 * instead of direct Prisma queries.
 */

import { supabaseAdmin } from "@/lib/db/supabase-client"
import type { SupabaseClient } from "@supabase/supabase-js"

if (!supabaseAdmin) {
  throw new Error('Supabase admin client not initialized. Please set SUPABASE_SERVICE_ROLE_KEY environment variable.')
}

// TypeScript assertion: after the check above, supabaseAdmin is guaranteed to be non-null
const admin = supabaseAdmin as SupabaseClient

export async function querySupabase(args: {
  table: string
  select?: string
  filter?: Record<string, any>
  limit?: number
  orderBy?: { column: string; ascending?: boolean }
}) {
  try {
    let query = admin
      .from(args.table)
      .select(args.select || "*")

    // Apply filters
    if (args.filter) {
      Object.entries(args.filter).forEach(([key, value]) => {
        query = query.eq(key, value)
      })
    }

    // Apply ordering
    if (args.orderBy) {
      query = query.order(args.orderBy.column, {
        ascending: args.orderBy.ascending !== false,
      })
    }

    // Apply limit
    if (args.limit) {
      query = query.limit(args.limit)
    }

    const { data, error } = await query

    if (error) {
      throw new Error(error.message)
    }

    return {
      data,
      count: data?.length || 0,
    }
  } catch (error) {
    throw new Error(
      error instanceof Error ? error.message : "Failed to query Supabase"
    )
  }
}

export async function insertSupabase(args: {
  table: string
  data: Record<string, any>
}) {
  try {
    const { data, error } = await admin
      .from(args.table)
      .insert(args.data)
      .select()
      .single()

    if (error) {
      throw new Error(error.message)
    }

    return { data }
  } catch (error) {
    throw new Error(
      error instanceof Error ? error.message : "Failed to insert into Supabase"
    )
  }
}

export async function updateSupabase(args: {
  table: string
  id: string
  data: Record<string, any>
}) {
  try {
    const { data, error } = await admin
      .from(args.table)
      .update(args.data)
      .eq("id", args.id)
      .select()
      .single()

    if (error) {
      throw new Error(error.message)
    }

    return { data }
  } catch (error) {
    throw new Error(
      error instanceof Error ? error.message : "Failed to update Supabase"
    )
  }
}

export async function deleteSupabase(args: {
  table: string
  id: string
}) {
  try {
    const { error } = await admin
      .from(args.table)
      .delete()
      .eq("id", args.id)

    if (error) {
      throw new Error(error.message)
    }

    return { success: true }
  } catch (error) {
    throw new Error(
      error instanceof Error ? error.message : "Failed to delete from Supabase"
    )
  }
}
