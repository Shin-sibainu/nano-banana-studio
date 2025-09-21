import { getCurrentUserWithProfile, consumeUserCredits } from "@/app/actions/user";
import { createClient } from "@/lib/supabase/server";
import { model } from "@/lib/gemini/client";

export interface GenerateContentResult {
  success: boolean;
  content?: string;
  error?: string;
  tokensUsed?: number;
  creditsRemaining?: number;
}

/**
 * ユーザー認証とクレジット確認
 */
export async function validateUserAndCredits() {
  const userData = await getCurrentUserWithProfile();

  if (!userData) {
    return {
      success: false,
      error: "ログインが必要です",
      userData: null,
    };
  }

  if (!userData.credits || userData.credits.total_credits < 1) {
    return {
      success: false,
      error: "クレジットが不足しています",
      creditsRemaining: userData.credits?.total_credits || 0,
      userData: null,
    };
  }

  return {
    success: true,
    userData,
  };
}

/**
 * Gemini APIでコンテンツ生成
 */
export async function generateWithGemini(prompt: string): Promise<string | null> {
  try {
    const result = await model.generateContent(prompt);
    const response = await result.response;
    return response.text();
  } catch (error) {
    console.error("Gemini generation error:", error);
    return null;
  }
}

/**
 * トークン数を概算（日本語の場合、文字数 ≈ トークン数）
 */
export function estimateTokens(...texts: string[]): number {
  const totalLength = texts.reduce((sum, text) => sum + text.length, 0);
  return Math.ceil(totalLength * 0.5);
}

/**
 * クレジット消費と履歴保存
 */
export async function consumeCreditsAndSaveHistory(
  userId: string,
  creditsToDeduct: number,
  content: string,
  contentType: string,
  topic: string,
  tokensUsed: number,
  config: any,
  description: string,
  metadata?: any
) {
  // クレジットを消費
  const creditResult = await consumeUserCredits(
    userId,
    creditsToDeduct,
    description,
    metadata
  );

  // 生成履歴を保存
  const supabase = await createClient();
  if (supabase) {
    await supabase.from("generation_history").insert({
      user_id: userId,
      content_type: contentType,
      topic: topic,
      content: content,
      tokens_used: tokensUsed,
      credits_used: creditsToDeduct,
      config: config,
      created_at: new Date().toISOString(),
    });
  }

  return creditResult;
}

/**
 * エラーレスポンスの生成
 */
export function createErrorResponse(error: unknown, defaultMessage: string): GenerateContentResult {
  console.error(defaultMessage, error);
  return {
    success: false,
    error: error instanceof Error ? error.message : defaultMessage,
  };
}