# Gemini 画像生成実装ガイド

## 概要

Gemini 2.5 Flash Image Preview（通称：Nano Banana）を使用したAI画像生成機能の実装ドキュメントです。

## 動作確認済みの設定

### 使用モデル
```javascript
const model = genAI.getGenerativeModel({
  model: "gemini-2.5-flash-image-preview",
});
```

### 重要な設定ポイント

1. **生成枚数を1枚に制限**
   - APIクォータ制限を回避するため
   - 無料枠でも動作可能
   ```javascript
   const numberOfImages = 1;  // 4枚から1枚に変更
   ```

2. **クレジット消費を調整**
   ```javascript
   const requiredCredits = 2;  // 5から2に削減
   ```

## 実装コード

### サーバーアクション (`app/actions/image.ts`)

```typescript
import { GoogleGenerativeAI } from "@google/generative-ai";

// Gemini AIの初期化
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || "");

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
  // Gemini 2.5 Flash Image Previewモデルを使用
  const model = genAI.getGenerativeModel({
    model: "gemini-2.5-flash-image-preview",
  });

  // 1枚のみ生成（クォータ節約）
  const numberOfImages = 1;

  const result = await model.generateContent(prompt);
  const response = await result.response;

  // レスポンスから画像データを取得
  for (const candidate of response.candidates || []) {
    if (candidate.content && candidate.content.parts) {
      for (const part of candidate.content.parts) {
        // base64画像データ
        if (part.inlineData) {
          const mimeType = part.inlineData.mimeType || "image/png";
          const base64Data = part.inlineData.data;
          return `data:${mimeType};base64,${base64Data}`;
        }
      }
    }
  }
}
```

### 環境変数設定 (`.env.local`)

```bash
# Gemini API Key (Google AI Studio から取得)
GEMINI_API_KEY=your-api-key-here
```

## APIキーの取得方法

1. [Google AI Studio](https://makersuite.google.com/app/apikey) にアクセス
2. Googleアカウントでログイン
3. 「Get API Key」をクリック
4. 新しいAPIキーを作成またはコピー
5. `.env.local`に設定

## トラブルシューティング

### 1. クォータ制限エラー (429 Too Many Requests)

**エラーメッセージ:**
```
You exceeded your current quota, please check your plan and billing details
```

**解決方法:**
- 生成枚数を1枚に制限する ✅ (実装済み)
- リクエスト間隔を空ける
- 有料プランにアップグレード

### 2. 画像が生成されない

**症状:**
- レスポンスはあるが画像データが含まれない
- テキストのみが返ってくる

**解決方法:**
- モデル名を確認: `gemini-2.5-flash-image-preview`を使用
- プロンプトを詳細にする
- デバッグログで確認

### 3. 変数スコープエラー

**エラー:**
```
ReferenceError: variedPrompt is not defined
```

**解決方法:**
```javascript
// ❌ 間違い
try {
  const variedPrompt = "...";
} catch (error) {
  console.log(variedPrompt); // エラー
}

// ✅ 正しい
const variedPrompt = "...";
try {
  // 処理
} catch (error) {
  console.log(variedPrompt); // OK
}
```

## デバッグログの追加

詳細なエラー情報を取得するためのログ:

```javascript
console.log(`リクエスト:`, {
  model: "gemini-2.5-flash-image-preview",
  prompt: prompt.substring(0, 100),
  apiKeyExists: !!process.env.GEMINI_API_KEY,
});

console.log(`レスポンス:`, {
  candidates: response.candidates?.length || 0,
  hasImageData: !!part.inlineData,
  imageSize: part.inlineData?.data?.length || 0,
});
```

## 制限事項

1. **無料枠の制限**
   - 1日あたりのリクエスト数制限あり
   - トークン数制限あり
   - 商用利用制限あり

2. **画像生成の特徴**
   - SynthIDウォーターマークが自動付与
   - 生成時間: 約5-10秒
   - 画像サイズ: 1024x1024推奨

3. **プロンプトのベストプラクティス**
   - 詳細な説明が効果的
   - 日本語対応
   - スタイル指定可能

## 公式リファレンス

- [Gemini API 画像生成ドキュメント](https://ai.google.dev/gemini-api/docs/image-generation)
- [Google AI Studio](https://makersuite.google.com/)
- [料金表](https://ai.google.dev/pricing)

## 代替案

Gemini画像生成が利用できない場合:

1. **OpenAI DALL-E 3**
   ```bash
   OPENAI_API_KEY=sk-xxxxx
   ```

2. **Stability AI**
   ```bash
   STABILITY_API_KEY=sk-xxxxx
   ```

3. **デモモード**
   - プレースホルダー画像を表示
   - 開発・テスト用

## 最終確認日

- 2024年12月
- Gemini 2.5 Flash Image Preview で動作確認済み