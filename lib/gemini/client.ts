import { GoogleGenerativeAI } from "@google/generative-ai";

// Gemini APIキーが設定されていない場合のエラーメッセージ
if (!process.env.GEMINI_API_KEY) {
  console.warn("GEMINI_API_KEY is not set in environment variables");
}

// Gemini APIクライアントの作成
export const genAI = new GoogleGenerativeAI(
  process.env.GEMINI_API_KEY || ""
);

// 使用するモデル（Gemini 1.5 Flash - 高速で安価）
export const model = genAI.getGenerativeModel({ 
  model: "gemini-1.5-flash",
  generationConfig: {
    temperature: 0.7,
    topK: 40,
    topP: 0.95,
    maxOutputTokens: 8192,
  },
});

// コンテンツタイプの定義
export type ContentType = 
  | "blog"
  | "article"
  | "email"
  | "social"
  | "product"
  | "story"
  | "script"
  | "other";

// 生成設定の型定義
export interface GenerationConfig {
  type: ContentType;
  topic: string;
  tone?: string;
  length?: "short" | "medium" | "long";
  language?: string;
  keywords?: string[];
  additionalInstructions?: string;
}