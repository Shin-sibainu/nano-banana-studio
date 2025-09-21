'use server'

import { checkAuthStatus as checkAuthStatusDAL, getAuthenticatedUser as getAuthenticatedUserDAL } from '@/lib/dal'

/**
 * 認証状態を確認するServer Action
 */
export async function checkAuthStatus() {
  return checkAuthStatusDAL()
}

/**
 * 認証済みユーザーを取得するServer Action
 */
export async function getAuthenticatedUser() {
  return getAuthenticatedUserDAL()
}