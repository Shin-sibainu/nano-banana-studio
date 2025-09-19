import { createClient } from '@/lib/supabase/server'
import { User } from '@supabase/supabase-js'

export interface AuthStatus {
  isAuthenticated: boolean
  user: User | null
  error?: string
}

/**
 * 認証状態を確認
 * サーバーコンポーネントやServer Actionsから呼び出し可能
 */
export async function checkAuthStatus(): Promise<AuthStatus> {
  const supabase = await createClient()

  if (!supabase) {
    return {
      isAuthenticated: false,
      user: null,
      error: 'Supabase client not configured',
    }
  }

  const { data: { user }, error } = await supabase.auth.getUser()

  return {
    isAuthenticated: !!user,
    user: user,
    error: error?.message,
  }
}

/**
 * 認証済みユーザーを取得
 * 認証が必須のページで使用
 */
export async function getAuthenticatedUser(): Promise<User | null> {
  const supabase = await createClient()

  if (!supabase) {
    return null
  }

  const { data: { user } } = await supabase.auth.getUser()
  
  return user
}

/**
 * 認証を要求
 * 未認証の場合はエラーをthrowする
 */
export async function requireAuth(): Promise<User> {
  const user = await getAuthenticatedUser()
  
  if (!user) {
    throw new Error('Authentication required')
  }
  
  return user
}

/**
 * セッションを取得
 */
export async function getSession() {
  const supabase = await createClient()

  if (!supabase) {
    return null
  }

  const { data: { session } } = await supabase.auth.getSession()
  
  return session
}