"use server";

import {
  getUserProfile as getUserProfileDAL,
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

  // Get profile with credits
  let profile = await getUserProfileDAL(user.id);

  // If profile doesn't exist, create one
  if (!profile) {
    await createUserProfileDAL(user.id, user.email);
    profile = await getUserProfileDAL(user.id);
  }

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
  };
}

/**
 * ユーザーのクレジットを減算
 */
export async function decrementUserCredits(userId: string, credits: number) {
  const supabase = await createClient();

  if (!supabase) {
    throw new Error("Supabase client is not available");
  }

  // クレジットを減算
  const { data, error } = await supabase
    .from("profiles")
    .update({
      credits: supabase.rpc("decrement_credits", {
        user_id: userId,
        decrement_by: credits,
      }),
    })
    .eq("id", userId)
    .select()
    .single();

  if (error) {
    // RPCが存在しない場合は、直接更新
    const { data: profile, error: fetchError } = await supabase
      .from("profiles")
      .select("credits")
      .eq("id", userId)
      .single();

    if (fetchError) {
      throw new Error("Failed to fetch user credits");
    }

    const newCredits = Math.max(0, (profile?.credits || 0) - credits);

    const { data: updatedProfile, error: updateError } = await supabase
      .from("profiles")
      .update({ credits: newCredits })
      .eq("id", userId)
      .select()
      .single();

    if (updateError) {
      throw new Error("Failed to update user credits");
    }

    return updatedProfile;
  }

  return data;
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
