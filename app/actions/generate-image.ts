"use server";

import { getCurrentUserWithProfile, consumeUserCredits } from "./user";

export interface GenerateImageResult {
  success: boolean;
  images?: string[];
  error?: string;
  creditsRemaining?: number;
}

/**
 * 画像生成の実装例（複数のAPIオプション）
 *
 * 注意: 実際に動作させるには、以下のいずれかのAPIキーが必要です：
 * 1. OpenAI (DALL-E 3)
 * 2. Stability AI
 * 3. Replicate
 */

// ============================================
// オプション1: OpenAI DALL-E 3を使用
// ============================================
async function generateWithDallE(
  prompt: string,
  size: "1024x1024" | "1792x1024" | "1024x1792" = "1024x1024",
  quality: "standard" | "hd" = "standard",
  n: number = 1
): Promise<string[]> {
  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey) {
    throw new Error("OpenAI APIキーが設定されていません");
  }

  const response = await fetch("https://api.openai.com/v1/images/generations", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Authorization": `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      model: "dall-e-3",
      prompt: prompt,
      n: n,
      size: size,
      quality: quality,
    }),
  });

  if (!response.ok) {
    throw new Error("画像生成に失敗しました");
  }

  const data = await response.json();
  return data.data.map((img: any) => img.url);
}

// ============================================
// オプション2: Stability AI (Stable Diffusion)を使用
// ============================================
async function generateWithStabilityAI(
  prompt: string,
  negativePrompt?: string,
  width: number = 1024,
  height: number = 1024,
  samples: number = 1
): Promise<string[]> {
  const apiKey = process.env.STABILITY_API_KEY;
  if (!apiKey) {
    throw new Error("Stability AI APIキーが設定されていません");
  }

  const response = await fetch(
    "https://api.stability.ai/v1/generation/stable-diffusion-xl-1024-v1-0/text-to-image",
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        text_prompts: [
          {
            text: prompt,
            weight: 1,
          },
          ...(negativePrompt ? [{
            text: negativePrompt,
            weight: -1,
          }] : []),
        ],
        cfg_scale: 7,
        height: height,
        width: width,
        samples: samples,
        steps: 30,
      }),
    }
  );

  if (!response.ok) {
    throw new Error("画像生成に失敗しました");
  }

  const data = await response.json();
  // Stability AIはbase64で返すので、Data URLに変換
  return data.artifacts.map((artifact: any) =>
    `data:image/png;base64,${artifact.base64}`
  );
}

// ============================================
// オプション3: Replicateを使用（SDXL）
// ============================================
async function generateWithReplicate(
  prompt: string,
  negativePrompt?: string,
  width: number = 1024,
  height: number = 1024,
  numOutputs: number = 1
): Promise<string[]> {
  const apiKey = process.env.REPLICATE_API_TOKEN;
  if (!apiKey) {
    throw new Error("Replicate APIキーが設定されていません");
  }

  // Stable Diffusion XLモデルを使用
  const response = await fetch(
    "https://api.replicate.com/v1/predictions",
    {
      method: "POST",
      headers: {
        "Authorization": `Token ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        version: "39ed52f2a78e934b3ba6e2a89f5b1c712de7dfea535525255b1aa35c5565e08b",
        input: {
          prompt: prompt,
          negative_prompt: negativePrompt,
          width: width,
          height: height,
          num_outputs: numOutputs,
        },
      }),
    }
  );

  if (!response.ok) {
    throw new Error("画像生成リクエストに失敗しました");
  }

  const prediction = await response.json();

  // 結果を待つ（ポーリング）
  let result = prediction;
  while (result.status !== "succeeded" && result.status !== "failed") {
    await new Promise(resolve => setTimeout(resolve, 1000));

    const statusResponse = await fetch(
      `https://api.replicate.com/v1/predictions/${result.id}`,
      {
        headers: {
          "Authorization": `Token ${apiKey}`,
        },
      }
    );

    result = await statusResponse.json();
  }

  if (result.status === "failed") {
    throw new Error("画像生成に失敗しました");
  }

  return result.output;
}

// ============================================
// メイン関数：画像生成
// ============================================
export async function generateImage(
  prompt: string,
  options: {
    style?: string;
    aspectRatio?: string;
    quality?: number;
    negativePrompt?: string;
    enhancePrompt?: boolean;
    provider?: "openai" | "stability" | "replicate";
  } = {}
): Promise<GenerateImageResult> {
  try {
    // ユーザー認証とクレジット確認
    const userData = await getCurrentUserWithProfile();
    if (!userData) {
      return {
        success: false,
        error: "ログインが必要です",
      };
    }

    // クレジット確認（画像生成は5クレジット消費）
    const requiredCredits = 5;
    if (!userData.credits || userData.credits.total_credits < requiredCredits) {
      return {
        success: false,
        error: `クレジットが不足しています（必要: ${requiredCredits}）`,
        creditsRemaining: userData.credits?.total_credits || 0,
      };
    }

    // プロンプトの強化（オプション）
    let finalPrompt = prompt;
    if (options.enhancePrompt) {
      // スタイルに応じたプロンプトの強化
      const styleEnhancements: Record<string, string> = {
        realistic: ", photorealistic, high resolution, detailed, professional photography",
        anime: ", anime style, manga, japanese animation, vibrant colors",
        illustration: ", digital art, illustration, artistic, creative",
        watercolor: ", watercolor painting, soft colors, artistic, traditional art",
        "oil-painting": ", oil painting, classical art, textured, traditional",
        "3d-render": ", 3D rendering, CGI, volumetric lighting, octane render",
        minimalist: ", minimalist, simple, clean, modern design",
        abstract: ", abstract art, contemporary, artistic, creative expression",
      };

      if (options.style && styleEnhancements[options.style]) {
        finalPrompt += styleEnhancements[options.style];
      }

      // 品質向上のための共通プロンプト
      finalPrompt += ", masterpiece, best quality, highly detailed";
    }

    // アスペクト比から幅と高さを決定
    let width = 1024;
    let height = 1024;
    if (options.aspectRatio) {
      const ratioMap: Record<string, [number, number]> = {
        "1:1": [1024, 1024],
        "16:9": [1344, 768],
        "9:16": [768, 1344],
        "4:3": [1152, 896],
      };
      [width, height] = ratioMap[options.aspectRatio] || [1024, 1024];
    }

    // プロバイダーの選択（環境変数で利用可能なものを自動選択）
    let images: string[] = [];
    const provider = options.provider || detectAvailableProvider();

    switch (provider) {
      case "openai":
        // DALL-E 3は固定サイズのみ対応
        const dalleSize = width > height ? "1792x1024" :
                         width < height ? "1024x1792" : "1024x1024";
        images = await generateWithDallE(
          finalPrompt,
          dalleSize as any,
          options.quality && options.quality > 80 ? "hd" : "standard",
          4 // 4枚生成
        );
        break;

      case "stability":
        images = await generateWithStabilityAI(
          finalPrompt,
          options.negativePrompt,
          width,
          height,
          4 // 4枚生成
        );
        break;

      case "replicate":
        images = await generateWithReplicate(
          finalPrompt,
          options.negativePrompt,
          width,
          height,
          4 // 4枚生成
        );
        break;

      default:
        // デモモード（実際のAPIを使用しない）
        images = [
          "/api/placeholder/1024/1024",
          "/api/placeholder/1024/1024",
          "/api/placeholder/1024/1024",
          "/api/placeholder/1024/1024",
        ];
        break;
    }

    // クレジットを消費
    const creditResult = await consumeUserCredits(
      userData.user.id,
      requiredCredits,
      `画像生成: ${prompt.substring(0, 50)}...`,
      {
        prompt: prompt,
        style: options.style,
        provider: provider,
        image_count: images.length
      }
    );

    // 生成履歴を保存（必要に応じて）
    // TODO: 画像生成履歴テーブルへの保存

    return {
      success: true,
      images,
      creditsRemaining: creditResult?.balance_after || 0,
    };
  } catch (error) {
    console.error("Image generation error:", error);
    return {
      success: false,
      error: error instanceof Error ? error.message : "画像生成中にエラーが発生しました",
    };
  }
}

// 利用可能なプロバイダーを検出
function detectAvailableProvider(): "openai" | "stability" | "replicate" | "demo" {
  if (process.env.OPENAI_API_KEY) return "openai";
  if (process.env.STABILITY_API_KEY) return "stability";
  if (process.env.REPLICATE_API_TOKEN) return "replicate";
  return "demo";
}

// 画像をCloudflare R2やSupabase Storageに保存する関数（オプション）
export async function saveGeneratedImage(
  imageUrl: string,
  userId: string,
  metadata?: any
): Promise<string> {
  // TODO: 画像を永続ストレージに保存
  // 1. 画像をダウンロード
  // 2. R2またはSupabase Storageにアップロード
  // 3. URLを返す

  return imageUrl;
}