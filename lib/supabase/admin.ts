import { createClient as createSupabaseClient } from '@supabase/supabase-js'

/**
 * Server-only Supabase Admin client using the Service Role key.
 * Required for privileged operations (webhooks, admin tasks) that bypass RLS
 * and use auth.admin.* APIs.
 */
export function createAdminClient() {
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
  const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY

  if (!supabaseUrl || !serviceRoleKey) {
    console.warn(
      'Supabase admin client not configured. Set NEXT_PUBLIC_SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY.'
    )
    return null
  }

  // Admin client does not need cookie/session persistence
  return createSupabaseClient(supabaseUrl, serviceRoleKey, {
    auth: {
      autoRefreshToken: false,
      persistSession: false,
    },
  })
}

