"use server";

import { model, type GenerationConfig, type ContentType } from "@/lib/gemini/client";
import { getCurrentUserWithProfile, decrementUserCredits } from "./user";
import { createClient } from "@/lib/supabase/server";

// プロンプトテンプレート
const promptTemplates: Record<ContentType, (config: GenerationConfig) => string> = {
  blog: (config) => `
    あなたはプロのブログライターです。以下の条件でブログ記事を作成してください：
    
    トピック: ${config.topic}
    トーン: ${config.tone || "親しみやすく、情報豊富"}
    長さ: ${config.length === "short" ? "500-800文字" : config.length === "long" ? "2000-3000文字" : "1000-1500文字"}
    言語: ${config.language || "日本語"}
    ${config.keywords?.length ? `キーワード: ${config.keywords.join(", ")}` : ""}
    ${config.additionalInstructions ? `追加の指示: ${config.additionalInstructions}` : ""}
    
    SEOを意識した構成で、読者に価値を提供する内容にしてください。
    見出し（##）を適切に使用し、段落を分けて読みやすくしてください。
  `,
  
  article: (config) => `
    あなたはプロの記事ライターです。以下の条件で記事を作成してください：
    
    トピック: ${config.topic}
    トーン: ${config.tone || "専門的で信頼性が高い"}
    長さ: ${config.length === "short" ? "800-1200文字" : config.length === "long" ? "3000-4000文字" : "1500-2500文字"}
    言語: ${config.language || "日本語"}
    ${config.keywords?.length ? `キーワード: ${config.keywords.join(", ")}` : ""}
    ${config.additionalInstructions ? `追加の指示: ${config.additionalInstructions}` : ""}
    
    事実に基づいた内容で、論理的な構成にしてください。
    適切な見出しと段落構成を使用してください。
  `,
  
  email: (config) => `
    あなたはビジネスメールのエキスパートです。以下の条件でメールを作成してください：
    
    目的: ${config.topic}
    トーン: ${config.tone || "プロフェッショナルで丁寧"}
    長さ: ${config.length === "short" ? "100-200文字" : config.length === "long" ? "500-700文字" : "200-400文字"}
    言語: ${config.language || "日本語"}
    ${config.additionalInstructions ? `追加の指示: ${config.additionalInstructions}` : ""}
    
    件名、本文、締めの言葉を含めてください。
    相手に対して適切な敬語を使用してください。
  `,
  
  social: (config) => `
    あなたはソーシャルメディアのコンテンツクリエイターです。以下の条件で投稿を作成してください：
    
    内容: ${config.topic}
    トーン: ${config.tone || "カジュアルで親しみやすい"}
    長さ: ${config.length === "short" ? "50-100文字" : config.length === "long" ? "200-280文字" : "100-150文字"}
    言語: ${config.language || "日本語"}
    ${config.keywords?.length ? `ハッシュタグ/キーワード: ${config.keywords.join(", ")}` : ""}
    ${config.additionalInstructions ? `追加の指示: ${config.additionalInstructions}` : ""}
    
    エンゲージメントを高める内容にし、適切な絵文字を使用してください。
    ハッシュタグは3-5個程度含めてください。
  `,
  
  product: (config) => `
    あなたは商品説明のプロフェッショナルです。以下の条件で商品説明を作成してください：
    
    商品: ${config.topic}
    トーン: ${config.tone || "説得力があり、魅力的"}
    長さ: ${config.length === "short" ? "200-300文字" : config.length === "long" ? "800-1000文字" : "400-600文字"}
    言語: ${config.language || "日本語"}
    ${config.keywords?.length ? `キーワード: ${config.keywords.join(", ")}` : ""}
    ${config.additionalInstructions ? `追加の指示: ${config.additionalInstructions}` : ""}
    
    商品の特徴、利点、使用シーンを明確に説明してください。
    購買意欲を高める内容にしてください。
  `,
  
  story: (config) => `
    あなたは創造的なストーリーテラーです。以下の条件で物語を作成してください：
    
    テーマ: ${config.topic}
    トーン: ${config.tone || "感動的で引き込まれる"}
    長さ: ${config.length === "short" ? "500-800文字" : config.length === "long" ? "2000-3000文字" : "1000-1500文字"}
    言語: ${config.language || "日本語"}
    ${config.additionalInstructions ? `追加の指示: ${config.additionalInstructions}` : ""}
    
    読者を引き込む導入、展開、結末を含めてください。
    感情に訴える描写を心がけてください。
  `,
  
  script: (config) => `
    あなたはプロの脚本家です。以下の条件でスクリプトを作成してください：
    
    内容: ${config.topic}
    トーン: ${config.tone || "自然で説得力がある"}
    長さ: ${config.length === "short" ? "1-2分" : config.length === "long" ? "5-10分" : "3-5分"}
    言語: ${config.language || "日本語"}
    ${config.additionalInstructions ? `追加の指示: ${config.additionalInstructions}` : ""}
    
    話者の名前、セリフ、ト書きを明確に記載してください。
    自然な会話の流れを意識してください。
  `,
  
  other: (config) => `
    以下の条件でコンテンツを作成してください：
    
    内容: ${config.topic}
    トーン: ${config.tone || "適切な"}
    長さ: ${config.length === "short" ? "短め" : config.length === "long" ? "長め" : "中程度"}
    言語: ${config.language || "日本語"}
    ${config.keywords?.length ? `キーワード: ${config.keywords.join(", ")}` : ""}
    ${config.additionalInstructions ? `追加の指示: ${config.additionalInstructions}` : ""}
    
    要求に最も適した形式で作成してください。
  `,
};

export interface GenerateContentResult {
  success: boolean;
  content?: string;
  error?: string;
  tokensUsed?: number;
  creditsRemaining?: number;
}

export async function generateContent(config: GenerationConfig): Promise<GenerateContentResult> {
  try {
    // ユーザー認証とクレジット確認
    const userData = await getCurrentUserWithProfile();
    if (!userData) {
      return {
        success: false,
        error: "ログインが必要です",
      };
    }

    // クレジット確認
    if (!userData.profile?.credits || userData.profile.credits < 1) {
      return {
        success: false,
        error: "クレジットが不足しています",
        creditsRemaining: userData.profile?.credits || 0,
      };
    }

    // プロンプトの生成
    const prompt = promptTemplates[config.type](config);

    // Gemini APIでコンテンツ生成
    const result = await model.generateContent(prompt);
    const response = await result.response;
    const content = response.text();

    if (!content) {
      return {
        success: false,
        error: "コンテンツの生成に失敗しました",
      };
    }

    // トークン数の概算（日本語の場合、文字数 ≈ トークン数）
    const tokensUsed = Math.ceil(content.length * 0.5);

    // クレジットを消費（1クレジット = 1000トークン）
    const creditsToDeduct = Math.max(1, Math.ceil(tokensUsed / 1000));
    const updatedProfile = await decrementUserCredits(userData.user.id, creditsToDeduct);

    // 生成履歴を保存
    const supabase = await createClient();
    if (supabase) {
      await supabase.from("generation_history").insert({
        user_id: userData.user.id,
        content_type: config.type,
        topic: config.topic,
        content: content,
        tokens_used: tokensUsed,
        credits_used: creditsToDeduct,
        config: config,
        created_at: new Date().toISOString(),
      });
    }

    return {
      success: true,
      content,
      tokensUsed,
      creditsRemaining: updatedProfile?.credits || 0,
    };
  } catch (error) {
    console.error("Content generation error:", error);
    return {
      success: false,
      error: error instanceof Error ? error.message : "生成中にエラーが発生しました",
    };
  }
}

// 生成履歴の取得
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