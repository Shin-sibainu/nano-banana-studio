"use server";

import { createClient } from "@/lib/supabase/server";

/**
 * 画像生成履歴を取得
 */
export async function getImageGenerationHistory(
  limit = 20,
  offset = 0,
  filters?: {
    style?: string;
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

  let query = supabase
    .from("image_generation_history")
    .select("*")
    .eq("user_id", user.id)
    .order("created_at", { ascending: false })
    .range(offset, offset + limit - 1);

  // フィルター適用
  if (filters?.style && filters.style !== "all") {
    query = query.eq("style", filters.style);
  }

  if (filters?.searchQuery) {
    query = query.or(
      `prompt.ilike.%${filters.searchQuery}%,negative_prompt.ilike.%${filters.searchQuery}%`
    );
  }

  const { data, error } = await query;

  if (error) {
    return { data: [], error: error.message };
  }

  return { data: data || [], error: null };
}

/**
 * 画像生成履歴の統計を取得
 */
export async function getImageGenerationStats() {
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
    .from("image_generation_history")
    .select("style, credits_used, created_at")
    .eq("user_id", user.id);

  if (!stats || stats.length === 0) {
    return {
      totalImages: 0,
      totalCreditsUsed: 0,
      mostUsedStyle: null,
      styleBreakdown: {},
      thisMonthImages: 0,
      todayImages: 0,
    };
  }

  // 統計を計算
  const totalImages = stats.length;
  const totalCreditsUsed = stats.reduce((sum, item) => sum + (item.credits_used || 0), 0);

  // スタイル別の集計
  const styleBreakdown = stats.reduce((acc: { [key: string]: number }, item) => {
    const style = item.style || "default";
    acc[style] = (acc[style] || 0) + 1;
    return acc;
  }, {});

  const mostUsedStyle = Object.entries(styleBreakdown).sort((a, b) => b[1] - a[1])[0];

  // 今月と今日の生成数を計算
  const now = new Date();
  const thisMonth = new Date(now.getFullYear(), now.getMonth(), 1);
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());

  const thisMonthImages = stats.filter(
    item => new Date(item.created_at) >= thisMonth
  ).length;

  const todayImages = stats.filter(
    item => new Date(item.created_at) >= today
  ).length;

  return {
    totalImages,
    totalCreditsUsed,
    mostUsedStyle: mostUsedStyle ? { style: mostUsedStyle[0], count: mostUsedStyle[1] } : null,
    styleBreakdown,
    thisMonthImages,
    todayImages,
  };
}

/**
 * 画像生成履歴を削除
 */
export async function deleteImageGenerationHistory(historyId: string) {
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

  // 画像URLを取得して、R2から削除する準備
  const { data: historyItem } = await supabase
    .from("image_generation_history")
    .select("image_urls")
    .eq("id", historyId)
    .eq("user_id", user.id)
    .single();

  // データベースから履歴を削除
  const { error } = await supabase
    .from("image_generation_history")
    .delete()
    .eq("id", historyId)
    .eq("user_id", user.id);

  if (error) {
    return { success: false, error: error.message };
  }

  // R2から画像を削除（バックグラウンドで実行）
  if (historyItem?.image_urls && process.env.R2_ENDPOINT) {
    const { deleteImageFromR2 } = await import("@/lib/r2/client");

    for (const imageUrl of historyItem.image_urls) {
      // R2のURLの場合のみ削除
      if (imageUrl.includes(process.env.R2_PUBLIC_URL!)) {
        try {
          await deleteImageFromR2(imageUrl);
        } catch (error) {
          console.error("Failed to delete image from R2:", error);
          // R2からの削除に失敗しても、DB削除は成功として扱う
        }
      }
    }
  }

  return { success: true, error: null };
}

/**
 * 画像生成履歴をすべて削除
 */
export async function deleteAllImageGenerationHistory() {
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

  // すべての画像URLを取得
  const { data: historyItems } = await supabase
    .from("image_generation_history")
    .select("image_urls")
    .eq("user_id", user.id);

  // データベースから履歴をすべて削除
  const { error } = await supabase
    .from("image_generation_history")
    .delete()
    .eq("user_id", user.id);

  if (error) {
    return { success: false, error: error.message };
  }

  // R2から画像を削除（バックグラウンドで実行）
  if (historyItems && process.env.R2_ENDPOINT) {
    const { deleteImageFromR2 } = await import("@/lib/r2/client");

    for (const item of historyItems) {
      if (item.image_urls) {
        for (const imageUrl of item.image_urls) {
          if (imageUrl.includes(process.env.R2_PUBLIC_URL!)) {
            try {
              await deleteImageFromR2(imageUrl);
            } catch (error) {
              console.error("Failed to delete image from R2:", error);
            }
          }
        }
      }
    }
  }

  return { success: true, error: null };
}