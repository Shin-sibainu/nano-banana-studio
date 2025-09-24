"use server";

import { createClient } from "@/lib/supabase/server";

/**
 * 生成履歴を取得
 */
export async function getGenerationHistory(
  limit = 50,
  offset = 0,
  filters?: {
    contentType?: string;
    searchQuery?: string;
  }
) {
  const supabase = await createClient();

  if (!supabase) {
    return { data: [], error: "Supabase client not configured" };
  }

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return { data: [], error: "Unauthorized" };
  }

  // クエリを構築
  let query = supabase
    .from("generation_history")
    .select("*")
    .eq("user_id", user.id)
    .order("created_at", { ascending: false })
    .range(offset, offset + limit - 1);

  // フィルター適用
  if (filters?.contentType && filters.contentType !== "all") {
    query = query.eq("content_type", filters.contentType);
  }

  if (filters?.searchQuery) {
    query = query.or(
      `topic.ilike.%${filters.searchQuery}%,content.ilike.%${filters.searchQuery}%`
    );
  }

  const { data, error } = await query;

  if (error) {
    return { data: [], error: error.message };
  }

  return { data: data || [], error: null };
}

/**
 * 生成履歴の統計を取得
 */
export async function getGenerationStats() {
  const supabase = await createClient();

  if (!supabase) {
    return null;
  }

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return null;
  }

  // 統計情報を取得
  const { data: stats } = await supabase
    .from("generation_history")
    .select("content_type, tokens_used, credits_used")
    .eq("user_id", user.id);

  if (!stats || stats.length === 0) {
    return {
      totalGenerations: 0,
      totalTokensUsed: 0,
      totalCreditsUsed: 0,
      mostUsedType: null,
      typeBreakdown: {},
    };
  }

  // 統計を計算
  const totalGenerations = stats.length;
  const totalTokensUsed = stats.reduce((sum, item) => sum + (item.tokens_used || 0), 0);
  const totalCreditsUsed = stats.reduce((sum, item) => sum + (item.credits_used || 0), 0);

  // タイプ別の集計
  const typeBreakdown = stats.reduce((acc: { [key: string]: number }, item) => {
    acc[item.content_type] = (acc[item.content_type] || 0) + 1;
    return acc;
  }, {});

  const mostUsedType = Object.entries(typeBreakdown).sort((a, b) => b[1] - a[1])[0];

  return {
    totalGenerations,
    totalTokensUsed,
    totalCreditsUsed,
    mostUsedType: mostUsedType ? { type: mostUsedType[0], count: mostUsedType[1] } : null,
    typeBreakdown,
  };
}

/**
 * 生成履歴を削除
 */
export async function deleteGenerationHistory(historyId: string) {
  const supabase = await createClient();

  if (!supabase) {
    return { success: false, error: "Supabase client not configured" };
  }

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return { success: false, error: "Unauthorized" };
  }

  const { error } = await supabase
    .from("generation_history")
    .delete()
    .eq("id", historyId)
    .eq("user_id", user.id);

  if (error) {
    return { success: false, error: error.message };
  }

  return { success: true, error: null };
}

/**
 * 生成履歴をすべて削除
 */
export async function deleteAllGenerationHistory() {
  const supabase = await createClient();

  if (!supabase) {
    return { success: false, error: "Supabase client not configured" };
  }

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return { success: false, error: "Unauthorized" };
  }

  const { error } = await supabase
    .from("generation_history")
    .delete()
    .eq("user_id", user.id);

  if (error) {
    return { success: false, error: error.message };
  }

  return { success: true, error: null };
}