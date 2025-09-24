/**
 * Cloudflare R2クライアント設定
 * 画像のアップロード・削除機能を提供
 */

import {
  S3Client,
  PutObjectCommand,
  DeleteObjectCommand,
} from "@aws-sdk/client-s3";

// R2クライアントの初期化
export const r2Client = new S3Client({
  region: "auto",
  endpoint: process.env.R2_ENDPOINT!, // https://<account-id>.r2.cloudflarestorage.com
  credentials: {
    accessKeyId: process.env.R2_ACCESS_KEY_ID!,
    secretAccessKey: process.env.R2_SECRET_ACCESS_KEY!,
  },
});

/**
 * Base64画像をR2にアップロード
 */
export async function uploadBase64ImageToR2(
  base64Data: string,
  userId: string,
  imageId: string
): Promise<string> {
  try {
    // base64データから画像データを抽出
    const matches = base64Data.match(/^data:([A-Za-z-+\/]+);base64,(.+)$/);
    if (!matches) {
      throw new Error("Invalid base64 image data");
    }

    const contentType = matches[1];
    const base64 = matches[2];
    const buffer = Buffer.from(base64, "base64");

    // ファイル拡張子を決定
    const extension = contentType.split("/")[1] || "png";

    // キー（ファイルパス）を生成: user_id/images/YYYY-MM/imageId.extension
    const date = new Date();
    const yearMonth = `${date.getFullYear()}-${String(
      date.getMonth() + 1
    ).padStart(2, "0")}`;
    const key = `${userId}/images/${yearMonth}/${imageId}.${extension}`;

    // R2にアップロード
    await r2Client.send(
      new PutObjectCommand({
        Bucket: process.env.R2_BUCKET_NAME!,
        Key: key,
        Body: buffer,
        ContentType: contentType,
        // メタデータ
        Metadata: {
          userId: userId,
          uploadedAt: new Date().toISOString(),
        },
      })
    );

    // Public URLを返す
    return `${process.env.R2_PUBLIC_URL}/${key}`;
  } catch (error) {
    console.error("Error uploading image to R2:", error);
    throw new Error("Failed to upload image");
  }
}

/**
 * 外部URL画像をR2にアップロード（プロキシ保存）
 */
export async function uploadUrlImageToR2(
  imageUrl: string,
  userId: string,
  imageId: string
): Promise<string> {
  try {
    // 外部URLから画像を取得
    const response = await fetch(imageUrl);
    if (!response.ok) {
      throw new Error(`Failed to fetch image: ${response.statusText}`);
    }

    const arrayBuffer = await response.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);

    // Content-Typeを取得
    const contentType = response.headers.get("content-type") || "image/png";
    const extension = contentType.split("/")[1] || "png";

    // キー（ファイルパス）を生成
    const date = new Date();
    const yearMonth = `${date.getFullYear()}-${String(
      date.getMonth() + 1
    ).padStart(2, "0")}`;
    const key = `${userId}/images/${yearMonth}/${imageId}.${extension}`;

    // R2にアップロード
    await r2Client.send(
      new PutObjectCommand({
        Bucket: process.env.R2_BUCKET_NAME!,
        Key: key,
        Body: buffer,
        ContentType: contentType,
        Metadata: {
          userId: userId,
          originalUrl: imageUrl,
          uploadedAt: new Date().toISOString(),
        },
      })
    );

    return `${process.env.R2_PUBLIC_URL}/${key}`;
  } catch (error) {
    console.error("Error uploading URL image to R2:", error);
    throw new Error("Failed to upload image from URL");
  }
}

/**
 * R2から画像を削除
 */
export async function deleteImageFromR2(imageUrl: string): Promise<void> {
  try {
    // URLからキーを抽出
    const publicUrl = process.env.R2_PUBLIC_URL!;
    const key = imageUrl.replace(`${publicUrl}/`, "");

    await r2Client.send(
      new DeleteObjectCommand({
        Bucket: process.env.R2_BUCKET_NAME!,
        Key: key,
      })
    );
  } catch (error) {
    console.error("Error deleting image from R2:", error);
    throw new Error("Failed to delete image");
  }
}

/**
 * 画像URLの最適化（Cloudflare Image Transform）
 */
export function getOptimizedImageUrl(
  originalUrl: string,
  options?: {
    width?: number;
    height?: number;
    quality?: number;
    format?: "webp" | "avif" | "jpeg" | "png";
    fit?: "scale-down" | "contain" | "cover" | "crop" | "pad";
  }
): string {
  const params = new URLSearchParams();

  if (options?.width) params.append("w", options.width.toString());
  if (options?.height) params.append("h", options.height.toString());
  if (options?.quality) params.append("q", options.quality.toString());
  if (options?.format) params.append("f", options.format);
  if (options?.fit) params.append("fit", options.fit);

  return params.toString()
    ? `${originalUrl}?${params.toString()}`
    : originalUrl;
}
