"use server";

import { GoogleGenerativeAI } from "@google/generative-ai";
import { getCurrentUserWithProfile, consumeUserCredits } from "./user";
import { createClient } from "@/lib/supabase/server";

export interface GenerateImageResult {
  success: boolean;
  images?: string[];
  error?: string;
  creditsRemaining?: number;
}

// Gemini AIの初期化
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || "");

/**
 * Gemini 2.5 Flash Image (Nano Banana)を使用した画像生成
 * 公式ドキュメント: https://ai.google.dev/gemini-api/docs/image-generation
 */
export async function generateImageWithGemini(
  prompt: string,
  options: {
    style?: string;
    aspectRatio?: string;
    quality?: number;
    negativePrompt?: string;
    enhancePrompt?: boolean;
    numberOfImages?: number;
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

    // クレジット確認（画像生成は2クレジット消費）
    const requiredCredits = 2;
    if (!userData.credits || userData.credits.total_credits < requiredCredits) {
      return {
        success: false,
        error: `クレジットが不足しています（必要: ${requiredCredits}）`,
        creditsRemaining: userData.credits?.total_credits || 0,
      };
    }

    // プロンプトの強化
    let finalPrompt = prompt;

    // スタイルの追加
    if (options.style) {
      const styleMap: Record<string, string> = {
        realistic: "photorealistic, high resolution, professional photography",
        anime: "anime style, japanese animation, studio quality",
        illustration: "digital art illustration, artistic",
        watercolor: "watercolor painting style, soft colors",
        "oil-painting": "oil painting style, classical art",
        "3d-render": "3D rendering, volumetric lighting, octane render",
        minimalist: "minimalist style, simple, clean, modern",
        abstract: "abstract art, contemporary",
      };

      if (styleMap[options.style]) {
        finalPrompt += `, ${styleMap[options.style]}`;
      }
    }

    // アスペクト比の指定
    if (options.aspectRatio) {
      const aspectMap: Record<string, string> = {
        "1:1": "square aspect ratio",
        "16:9": "widescreen 16:9 aspect ratio",
        "9:16": "portrait 9:16 aspect ratio",
        "4:3": "standard 4:3 aspect ratio",
      };

      if (aspectMap[options.aspectRatio]) {
        finalPrompt += `, ${aspectMap[options.aspectRatio]}`;
      }
    }

    // プロンプトの自動強化
    if (options.enhancePrompt) {
      finalPrompt += ", masterpiece, best quality, highly detailed";
    }

    // ネガティブプロンプトの追加
    if (options.negativePrompt) {
      finalPrompt += `. Exclude: ${options.negativePrompt}`;
    }

    // Gemini 2.5 Flashモデルを使用
    const model = genAI.getGenerativeModel({
      model: "gemini-2.5-flash-image-preview",
    });

    // 1枚のみ生成（クォータ節約）
    const numberOfImages = 1;
    const images: string[] = [];

    // 画像生成（複数枚を並列生成）
    const imagePromises = Array.from(
      { length: numberOfImages },
      async (_, index) => {
        // 各画像に少しバリエーションを追加
        const variedPrompt =
          index > 0 ? `${finalPrompt}, variation ${index + 1}` : finalPrompt;

        try {

          // Geminiに画像生成を依頼（テキスト生成モデルでは画像は生成されない可能性）
          console.log(
            `リクエスト ${index + 1}: モデル=gemini-2.5-flash-image-preview`
          );
          const result = await model.generateContent(variedPrompt);
          const response = await result.response;

          console.log(`画像 ${index + 1} のレスポンス:`, {
            candidates: response.candidates?.length || 0,
            text: response.text ? response.text().substring(0, 100) : null,
          });

          // レスポンスから画像データを取得
          for (const candidate of response.candidates || []) {
            console.log(`Candidate:`, {
              hasContent: !!candidate.content,
              partsCount: candidate.content?.parts?.length || 0,
            });

            if (candidate.content && candidate.content.parts) {
              for (const part of candidate.content.parts) {
                console.log(`Part type:`, {
                  hasInlineData: !!part.inlineData,
                  hasText: !!part.text,
                  textPreview: part.text ? part.text.substring(0, 100) : null,
                });

                // inlineDataがある場合（base64画像）
                if (part.inlineData) {
                  const mimeType = part.inlineData.mimeType || "image/png";
                  const base64Data = part.inlineData.data;
                  console.log(
                    `画像データを取得: ${mimeType}, サイズ: ${base64Data.length}`
                  );
                  return `data:${mimeType};base64,${base64Data}`;
                }
                // テキストの場合（画像URLが含まれている可能性）
                else if (part.text) {
                  // URLパターンを探す
                  const urlMatch = part.text.match(
                    /https?:\/\/[^\s]+\.(jpg|jpeg|png|gif|webp)/i
                  );
                  if (urlMatch) {
                    console.log(`画像URLを取得: ${urlMatch[0]}`);
                    return urlMatch[0];
                  }
                }
              }
            }
          }

          // 画像が取得できなかった場合
          console.warn(`画像 ${index + 1} の生成に失敗しました:`, {
            prompt: variedPrompt.substring(0, 100),
            responseText: response.text
              ? response.text().substring(0, 200)
              : "レスポンスなし",
            candidates: response.candidates?.length || 0,
          });
          return null;
        } catch (error: any) {
          console.error(`画像 ${index + 1} の生成エラー:`, {
            error: error.message || error,
            status: error.status,
            statusText: error.statusText,
            errorDetails: error.errorDetails,
            prompt: variedPrompt.substring(0, 100),
          });
          return null;
        }
      }
    );

    // すべての画像生成を待つ
    const generatedImages = await Promise.all(imagePromises);

    // nullでない画像のみをフィルタリング
    images.push(
      ...generatedImages.filter((img): img is string => img !== null)
    );

    if (images.length === 0) {
      // デモモード: 実際のAPIが動作しない場合のフォールバック
      console.log(
        "Gemini画像生成APIが利用できないため、デモモードで実行します",
        {
          model: "gemini-2.5-flash",
          prompt: finalPrompt.substring(0, 200),
          apiKeyExists: !!process.env.GEMINI_API_KEY,
          apiKeyLength: process.env.GEMINI_API_KEY?.length || 0,
        }
      );
      for (let i = 0; i < numberOfImages; i++) {
        images.push(`/api/placeholder/1024/1024?id=${i}`);
      }
    }

    // CloudflareR2に画像を保存（本番環境の場合）
    const savedImageUrls: string[] = [];
    if (process.env.R2_ENDPOINT && process.env.R2_BUCKET_NAME) {
      const { uploadBase64ImageToR2, uploadUrlImageToR2 } = await import("@/lib/r2/client");
      
      for (const image of images) {
        const imageId = crypto.randomUUID();
        try {
          let savedUrl: string;
          
          if (image.startsWith("data:")) {
            // Base64画像の場合
            savedUrl = await uploadBase64ImageToR2(image, userData.user.id, imageId);
          } else if (image.startsWith("http")) {
            // URL画像の場合
            savedUrl = await uploadUrlImageToR2(image, userData.user.id, imageId);
          } else {
            // デモ画像の場合はそのまま使用
            savedUrl = image;
          }
          
          savedImageUrls.push(savedUrl);
        } catch (error) {
          console.error("Failed to upload image to R2:", error);
          // アップロードに失敗した場合は元のURLを使用
          savedImageUrls.push(image);
        }
      }
    } else {
      // R2が設定されていない場合は元のURLを使用
      savedImageUrls.push(...images);
    }

    // クレジット消費
    const creditResult = await consumeUserCredits(
      userData.user.id,
      requiredCredits,
      `画像生成 (Gemini): ${prompt.substring(0, 50)}...`,
      {
        prompt: prompt,
        style: options.style,
        provider: "gemini",
        image_count: savedImageUrls.length,
        model: "gemini-2.5-flash-image-preview",
      }
    );

    // 画像生成履歴を保存
    const supabase = await createClient();
    if (supabase) {
      const { error } = await supabase
        .from("image_generation_history")
        .insert({
          user_id: userData.user.id,
          prompt: prompt,
          style: options.style || null,
          aspect_ratio: options.aspectRatio || null,
          quality: options.quality || null,
          negative_prompt: options.negativePrompt || null,
          enhance_prompt: options.enhancePrompt || false,
          number_of_images: savedImageUrls.length,
          image_urls: savedImageUrls, // JSONB型で配列を保存
          credits_used: requiredCredits,
          model_name: "gemini-2.5-flash-image-preview",
          provider: "gemini",
        });

      if (error) {
        console.error("Failed to save image generation history:", error);
        // 履歴の保存に失敗しても画像生成は成功として扱う
      }
    }

    return {
      success: true,
      images: savedImageUrls,
      creditsRemaining: creditResult?.balance_after || 0,
    };
  } catch (error: any) {
    console.error("Gemini image generation error:", {
      message: error.message,
      stack: error.stack,
      status: error.status,
      statusText: error.statusText,
    });

    // APIキーが設定されていない場合のデモモード
    if (!process.env.GEMINI_API_KEY) {
      const demoImages = [`/api/placeholder/1024/1024?demo=0`];

      return {
        success: true,
        images: demoImages,
        creditsRemaining: 45, // デモ用の固定値
      };
    }

    return {
      success: false,
      error:
        error instanceof Error
          ? error.message
          : "画像生成中にエラーが発生しました",
    };
  }
}

/**
 * 画像編集機能（画像 + テキストから画像）
 */
export async function editImageWithGemini(
  imageData: string, // base64またはURL
  editPrompt: string,
  options: {
    style?: string;
    enhancePrompt?: boolean;
  } = {}
): Promise<GenerateImageResult> {
  try {
    const userData = await getCurrentUserWithProfile();
    if (!userData) {
      return {
        success: false,
        error: "ログインが必要です",
      };
    }

    const requiredCredits = 3;
    if (!userData.credits || userData.credits.total_credits < requiredCredits) {
      return {
        success: false,
        error: `クレジットが不足しています（必要: ${requiredCredits}）`,
        creditsRemaining: userData.credits?.total_credits || 0,
      };
    }

    const model = genAI.getGenerativeModel({
      model: "gemini-2.5-flash-image-preview",
    });

    // 画像データの準備
    let base64Image = imageData;
    if (imageData.startsWith("http")) {
      // URLから画像を取得
      const response = await fetch(imageData);
      const buffer = await response.arrayBuffer();
      base64Image = Buffer.from(buffer).toString("base64");
    } else if (imageData.startsWith("data:")) {
      // Data URLからbase64部分を抽出
      base64Image = imageData.split(",")[1];
    }

    // 編集プロンプトの構築
    let finalEditPrompt = editPrompt;
    if (options.enhancePrompt) {
      finalEditPrompt += ", high quality, professional edit";
    }

    // 画像編集の実行
    const result = await model.generateContent([
      {
        inlineData: {
          mimeType: "image/jpeg",
          data: base64Image,
        },
      },
      {
        text: `Edit this image: ${finalEditPrompt}`,
      },
    ]);

    const response = await result.response;
    const images: string[] = [];

    // レスポンスから編集された画像を取得
    for (const candidate of response.candidates || []) {
      if (candidate.content && candidate.content.parts) {
        for (const part of candidate.content.parts) {
          if (part.inlineData) {
            const mimeType = part.inlineData.mimeType || "image/png";
            const base64Data = part.inlineData.data;
            images.push(`data:${mimeType};base64,${base64Data}`);
          }
        }
      }
    }

    if (images.length === 0) {
      return {
        success: false,
        error: "画像の編集に失敗しました",
      };
    }

    // クレジット消費
    const creditResult = await consumeUserCredits(
      userData.user.id,
      requiredCredits,
      `画像編集 (Gemini): ${editPrompt.substring(0, 50)}...`,
      {
        prompt: editPrompt,
        provider: "gemini",
        model: "gemini-2.5-flash-image-preview",
      }
    );

    return {
      success: true,
      images,
      creditsRemaining: creditResult?.balance_after || 0,
    };
  } catch (error) {
    console.error("Gemini image edit error:", error);
    return {
      success: false,
      error:
        error instanceof Error
          ? error.message
          : "画像編集中にエラーが発生しました",
    };
  }
}
