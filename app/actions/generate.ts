"use server";

import { type GenerationConfig } from "@/lib/gemini/client";
import { getCurrentUserWithProfile } from "./user";
import { createClient } from "@/lib/supabase/server";
import {
  promptTemplates,
  textActionPrompts,
  translatePrompt,
} from "@/lib/prompts/templates";
import {
  type GenerateContentResult,
  validateUserAndCredits,
  generateWithGemini,
  estimateTokens,
  consumeCreditsAndSaveHistory,
  createErrorResponse,
} from "@/lib/generation/helpers";

/**
 * コンテンツ生成
 */
export async function generateContent(
  config: GenerationConfig
): Promise<GenerateContentResult> {
  try {
    // ユーザー認証とクレジット確認
    const validation = await validateUserAndCredits();
    if (!validation.success || !validation.userData) {
      return {
        success: false,
        error: validation.error,
        creditsRemaining: validation.creditsRemaining,
      };
    }

    // プロンプトの生成
    const prompt = promptTemplates[config.type](config);

    // Gemini APIでコンテンツ生成
    const content = await generateWithGemini(prompt);
    if (!content) {
      return {
        success: false,
        error: "コンテンツの生成に失敗しました",
      };
    }

    // トークン数の概算とクレジット計算
    const tokensUsed = estimateTokens(content);
    const creditsToDeduct = Math.max(1, Math.ceil(tokensUsed / 1000));

    // クレジット消費と履歴保存
    const creditResult = await consumeCreditsAndSaveHistory(
      validation.userData.user.id,
      creditsToDeduct,
      content,
      config.type,
      config.topic,
      tokensUsed,
      config,
      `コンテンツ生成: ${config.type} - ${config.topic}`,
      { content_type: config.type, topic: config.topic }
    );

    return {
      success: true,
      content,
      tokensUsed,
      creditsRemaining: creditResult?.balance_after || 0,
    };
  } catch (error) {
    return createErrorResponse(error, "生成中にエラーが発生しました");
  }
}

/**
 * テキスト改善
 */
export async function improveText(
  text: string,
  action: "rewrite" | "summarize" | "expand" | "simplify",
  additionalInstructions?: string
): Promise<GenerateContentResult> {
  try {
    // ユーザー認証とクレジット確認
    const validation = await validateUserAndCredits();
    if (!validation.success || !validation.userData) {
      return {
        success: false,
        error: validation.error,
        creditsRemaining: validation.creditsRemaining,
      };
    }

    // プロンプトの生成
    const prompt = textActionPrompts[action](text, additionalInstructions);

    // Gemini APIでテキスト改善
    const improvedText = await generateWithGemini(prompt);
    if (!improvedText) {
      return {
        success: false,
        error: "テキストの改善に失敗しました",
      };
    }

    // トークン数の概算
    const tokensUsed = estimateTokens(text, improvedText);
    const creditsToDeduct = 1;

    // クレジット消費と履歴保存
    const creditResult = await consumeCreditsAndSaveHistory(
      validation.userData.user.id,
      creditsToDeduct,
      improvedText,
      "improve",
      `${action}: ${text.substring(0, 50)}...`,
      tokensUsed,
      { action, additionalInstructions },
      `テキスト改善: ${action}`,
      { action, text_length: text.length }
    );

    return {
      success: true,
      content: improvedText,
      tokensUsed,
      creditsRemaining: creditResult?.balance_after || 0,
    };
  } catch (error) {
    return createErrorResponse(error, "改善中にエラーが発生しました");
  }
}

/**
 * テキスト翻訳
 */
export async function translateText(
  text: string,
  targetLanguage: string,
  sourceLanguage: string = "自動検出"
): Promise<GenerateContentResult> {
  try {
    // ユーザー認証とクレジット確認
    const validation = await validateUserAndCredits();
    if (!validation.success || !validation.userData) {
      return {
        success: false,
        error: validation.error,
        creditsRemaining: validation.creditsRemaining,
      };
    }

    // 翻訳プロンプト
    const prompt = translatePrompt(text, targetLanguage, sourceLanguage);

    // Gemini APIで翻訳
    const translatedText = await generateWithGemini(prompt);
    if (!translatedText) {
      return {
        success: false,
        error: "翻訳に失敗しました",
      };
    }

    // トークン数の概算
    const tokensUsed = estimateTokens(text, translatedText);
    const creditsToDeduct = 1;

    // クレジット消費と履歴保存
    const creditResult = await consumeCreditsAndSaveHistory(
      validation.userData.user.id,
      creditsToDeduct,
      translatedText,
      "translate",
      `${sourceLanguage} → ${targetLanguage}: ${text.substring(0, 50)}...`,
      tokensUsed,
      { targetLanguage, sourceLanguage },
      `翻訳: ${sourceLanguage} → ${targetLanguage}`,
      { source_language: sourceLanguage, target_language: targetLanguage }
    );

    return {
      success: true,
      content: translatedText,
      tokensUsed,
      creditsRemaining: creditResult?.balance_after || 0,
    };
  } catch (error) {
    return createErrorResponse(error, "翻訳中にエラーが発生しました");
  }
}

/**
 * 生成履歴の取得
 */
export async function getGenerationHistory(limit = 10, offset = 0) {
  const userData = await getCurrentUserWithProfile();
  if (!userData) {
    return {
      success: false,
      error: "ログインが必要です",
      history: [],
    };
  }

  const supabase = await createClient();
  if (!supabase) {
    return {
      success: false,
      error: "データベース接続エラー",
      history: [],
    };
  }

  const { data, error } = await supabase
    .from("generation_history")
    .select("*")
    .eq("user_id", userData.user.id)
    .order("created_at", { ascending: false })
    .range(offset, offset + limit - 1);

  if (error) {
    return {
      success: false,
      error: error.message,
      history: [],
    };
  }

  return {
    success: true,
    history: data || [],
  };
}
