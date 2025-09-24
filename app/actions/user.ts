"use server";

import {
  getUserProfile as getUserProfileDAL,
  getUserCredits as getUserCreditsDAL,
  updateUserProfile as updateUserProfileDAL,
  createUserProfile as createUserProfileDAL,
  getAllUsers as getAllUsersDAL,
  deleteUser as deleteUserDAL,
  requireAuth,
  getAuthenticatedUser,
} from "@/lib/dal";
import { createClient } from "@/lib/supabase/server";

/**
 * 現在のユーザープロフィールを取得
 */
export async function getCurrentUserProfile() {
  const user = await requireAuth();
  return getUserProfileDAL(user.id);
}

/**
 * 現在のユーザーとプロフィール情報を取得（Google認証情報含む）
 */
export async function getCurrentUserWithProfile() {
  const supabase = await createClient();

  if (!supabase) {
    return null;
  }

  const {
    data: { user },
    error,
  } = await supabase.auth.getUser();

  if (error || !user) {
    return null;
  }

  // Get profile
  let profile = await getUserProfileDAL(user.id);

  // If profile doesn't exist, create one
  if (!profile) {
    await createUserProfileDAL(user.id, user.email);
    profile = await getUserProfileDAL(user.id);
  }

  // Get credits separately
  const credits = await getUserCreditsDAL(user.id);

  // Merge Google metadata with profile
  if (profile && user.user_metadata) {
    profile = {
      ...profile,
      avatar_url:
        profile.avatar_url ||
        user.user_metadata.avatar_url ||
        user.user_metadata.picture,
      full_name:
        profile.full_name ||
        user.user_metadata.full_name ||
        user.user_metadata.name,
    };
  }

  return {
    user,
    profile,
    credits,
  };
}

/**
 * ユーザーのクレジットを減算
 */
export async function consumeUserCredits(userId: string, amount: number, description?: string, metadata?: any) {
  const supabase = await createClient();

  if (!supabase) {
    throw new Error("Supabase client is not available");
  }

  // consume_credits関数を呼び出し
  const { data, error } = await supabase
    .rpc("consume_credits", {
      p_user_id: userId,
      p_amount: amount,
      p_description: description || null,
      p_metadata: metadata || null,
    });

  if (error) {
    throw new Error(`Failed to consume credits: ${error.message}`);
  }

  if (!data.success) {
    throw new Error(data.error || "Failed to consume credits");
  }

  return {
    success: true,
    balance_after: data.balance_after,
    current_credits: data.current_credits,
    bonus_credits: data.bonus_credits,
  };
}

/**
 * 既存ユーザーのプロフィールをGoogleメタデータで更新
 */
export async function syncUserProfileWithAuth() {
  const supabase = await createClient();

  if (!supabase) {
    return { success: false, error: "Supabase client not configured" };
  }

  const {
    data: { user },
    error,
  } = await supabase.auth.getUser();

  if (error || !user) {
    return { success: false, error: "User not authenticated" };
  }

  // Googleメタデータからavatar_urlとfull_nameを取得
  const avatar_url =
    user.user_metadata?.avatar_url || user.user_metadata?.picture;
  const full_name = user.user_metadata?.full_name || user.user_metadata?.name;

  if (avatar_url || full_name) {
    const updates: any = { updated_at: new Date().toISOString() };
    if (avatar_url) updates.avatar_url = avatar_url;
    if (full_name) updates.full_name = full_name;

    const result = await updateUserProfileDAL(user.id, updates);
    return result;
  }

  return { success: true };
}

/**
 * ユーザープロフィールを更新
 */
export async function updateProfile(updates: {
  full_name?: string;
  avatar_url?: string;
}) {
  const user = await requireAuth();
  return updateUserProfileDAL(user.id, updates);
}

/**
 * ユーザープロフィールを作成
 */
export async function createProfile(userId: string, email?: string) {
  return createUserProfileDAL(userId, email || null);
}

/**
 * 管理者用：全ユーザーを取得
 */
export async function getAllUsers(limit?: number, offset?: number) {
  // TODO: 管理者権限チェックを実装
  const user = await requireAuth();

  return getAllUsersDAL(limit, offset);
}

/**
 * 管理者用：ユーザーを削除
 */
export async function deleteUser(userId: string) {
  // TODO: 管理者権限チェックを実装
  const user = await requireAuth();

  return deleteUserDAL(userId);
}

/**
 * 現在のユーザーのサブスクリプション情報を取得
 */
export async function getCurrentUserSubscription() {
  const supabase = await createClient();

  if (!supabase) {
    return null;
  }

  const {
    data: { user },
    error,
  } = await supabase.auth.getUser();

  if (error || !user) {
    return null;
  }

  // Get subscription details with plan information
  const { data: subscription } = await supabase
    .from("user_subscriptions")
    .select(`
      *,
      subscription_plans (
        id,
        name,
        display_name,
        monthly_credits,
        bonus_credits,
        features,
        limits
      )
    `)
    .eq("user_id", user.id)
    .eq("status", "active")
    .single();

  return subscription;
}
