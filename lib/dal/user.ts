import { createClient } from '@/lib/supabase/server'
import { cache } from 'react'

export interface UserProfile {
  id: string
  email: string | null
  full_name: string | null
  avatar_url: string | null
  credits: number
  stripe_customer_id: string | null
  subscription_status: string | null
  subscription_end_date: string | null
  created_at: string
  updated_at: string
}

/**
 * ユーザープロフィールを取得（キャッシュあり）
 */
export const getUserProfile = cache(async (userId: string): Promise<UserProfile | null> => {
  const supabase = await createClient()

  if (!supabase) {
    return null
  }

  const { data, error } = await supabase
    .from('profiles')
    .select('*')
    .eq('id', userId)
    .single()

  if (error) {
    console.error('Error fetching user profile:', error)
    return null
  }

  return data
})

/**
 * ユーザープロフィールを更新
 */
export async function updateUserProfile(
  userId: string,
  updates: Partial<UserProfile>
): Promise<{ success: boolean; error?: string }> {
  const supabase = await createClient()

  if (!supabase) {
    return {
      success: false,
      error: 'Supabase client not configured',
    }
  }

  const { error } = await supabase
    .from('profiles')
    .update(updates)
    .eq('id', userId)

  if (error) {
    console.error('Error updating user profile:', error)
    return {
      success: false,
      error: error.message,
    }
  }

  return {
    success: true,
  }
}

/**
 * ユーザープロフィールを作成
 */
export async function createUserProfile(
  userId: string,
  email: string | null = null
): Promise<{ success: boolean; error?: string }> {
  const supabase = await createClient()

  if (!supabase) {
    return {
      success: false,
      error: 'Supabase client not configured',
    }
  }

  const { error } = await supabase.from('profiles').insert({
    id: userId,
    email,
    credits: 100, // Default credits for new users
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  })

  if (error) {
    // 既に存在する場合はエラーにしない
    if (error.code === '23505') {
      // Unique constraint violation
      return {
        success: true,
      }
    }

    console.error('Error creating user profile:', error)
    return {
      success: false,
      error: error.message,
    }
  }

  return {
    success: true,
  }
}

/**
 * ユーザー一覧を取得（管理者用）
 */
export async function getAllUsers(limit = 50, offset = 0) {
  const supabase = await createClient()

  if (!supabase) {
    return {
      users: [],
      error: 'Supabase client not configured',
      total: 0,
    }
  }

  // 総件数を取得
  const { count } = await supabase
    .from('profiles')
    .select('*', { count: 'exact', head: true })

  // ユーザーデータを取得
  const { data, error } = await supabase
    .from('profiles')
    .select('*')
    .order('created_at', { ascending: false })
    .range(offset, offset + limit - 1)

  if (error) {
    console.error('Error fetching users:', error)
    return {
      users: [],
      error: error.message,
      total: 0,
    }
  }

  return {
    users: data || [],
    error: null,
    total: count || 0,
  }
}

/**
 * ユーザーを削除（ソフトデリート）
 */
export async function deleteUser(userId: string): Promise<{ success: boolean; error?: string }> {
  const supabase = await createClient()

  if (!supabase) {
    return {
      success: false,
      error: 'Supabase client not configured',
    }
  }

  // ソフトデリートの場合（deleted_atフィールドがある場合）
  const { error } = await supabase
    .from('profiles')
    .update({ 
      deleted_at: new Date().toISOString(),
      updated_at: new Date().toISOString()
    })
    .eq('id', userId)

  if (error) {
    console.error('Error deleting user:', error)
    return {
      success: false,
      error: error.message,
    }
  }

  return {
    success: true,
  }
}