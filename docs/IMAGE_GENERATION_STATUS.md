# 画像生成API実装状況

## 現在の状況（2024年12月）

### Gemini画像生成の制限事項

1. **gemini-2.5-flash-image-preview**
   - 公式ドキュメントに記載されているモデル
   - **問題**: 無料枠では利用不可（クォータ制限: 0）
   - エラー: `429 Too Many Requests`
   - 有料プランが必要

2. **通常のGeminiモデル（gemini-1.5-flash等）**
   - テキスト生成のみ対応
   - 画像生成機能なし

### 代替案

#### 1. OpenAI DALL-E 3（推奨）
```bash
# .env.local
OPENAI_API_KEY=your-api-key
```
- 高品質
- 日本語プロンプト対応
- APIキーを取得すれば即使用可能

#### 2. Stability AI
```bash
# .env.local
STABILITY_API_KEY=your-api-key
```
- コストパフォーマンス良好
- Stable Diffusion XL使用

#### 3. Replicate
```bash
# .env.local
REPLICATE_API_TOKEN=your-token
```
- 複数のモデルから選択可能
- SDXLやその他のモデル

### 現在の実装

`app/actions/image.ts`:
- デモモードで動作（プレースホルダー画像）
- 実際のAPIキーが設定されていない場合はフォールバック
- クレジット消費のシミュレーション

`app/actions/generate-image.ts`:
- OpenAI/Stability/Replicate の実装済み
- 環境変数で自動切り替え

### 設定方法

1. **デモモード（現在）**
   - 追加設定不要
   - プレースホルダー画像を表示

2. **本番環境での推奨**
   ```bash
   # .env.local に追加
   OPENAI_API_KEY=sk-xxxxx  # OpenAI APIキー
   ```

3. **Gemini画像生成を使いたい場合**
   - Google CloudのVertex AI経由で利用
   - または有料プランにアップグレード

### 今後の対応

- Gemini画像生成APIが一般公開されたら対応
- 現在はOpenAI DALL-E 3の使用を推奨
- デモモードでUIとフローは確認可能