-- 画像生成履歴テーブルの作成
CREATE TABLE IF NOT EXISTS image_generation_history (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  prompt TEXT NOT NULL,
  style VARCHAR(50),
  aspect_ratio VARCHAR(10),
  quality INTEGER,
  negative_prompt TEXT,
  enhance_prompt BOOLEAN DEFAULT false,
  number_of_images INTEGER DEFAULT 1,

  -- 生成された画像のURL（CloudflareR2）
  image_urls JSONB NOT NULL, -- 配列で複数画像のURLを格納

  -- メタデータ
  credits_used INTEGER NOT NULL DEFAULT 2,
  model_name VARCHAR(100) DEFAULT 'gemini-2.5-flash-image-preview',
  provider VARCHAR(50) DEFAULT 'gemini',

  -- タイムスタンプ
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- インデックスの作成
CREATE INDEX idx_image_generation_history_user_id ON image_generation_history(user_id);
CREATE INDEX idx_image_generation_history_created_at ON image_generation_history(created_at DESC);

-- RLSポリシーの設定
ALTER TABLE image_generation_history ENABLE ROW LEVEL SECURITY;

-- ユーザーは自分の履歴のみ閲覧可能
CREATE POLICY "Users can view own image generation history" ON image_generation_history
  FOR SELECT USING (auth.uid() = user_id);

-- ユーザーは自分の履歴のみ削除可能
CREATE POLICY "Users can delete own image generation history" ON image_generation_history
  FOR DELETE USING (auth.uid() = user_id);

-- サービスロールは全操作可能（Server Actionで使用）
CREATE POLICY "Service role can manage all image generation history" ON image_generation_history
  FOR ALL USING (auth.role() = 'service_role');

-- 更新日時の自動更新トリガー
CREATE OR REPLACE FUNCTION update_image_generation_history_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trigger_update_image_generation_history_updated_at
  BEFORE UPDATE ON image_generation_history
  FOR EACH ROW
  EXECUTE FUNCTION update_image_generation_history_updated_at();

-- 既存のgeneration_historyテーブルにタイプフィールドを追加（まだない場合）
ALTER TABLE generation_history
  ADD COLUMN IF NOT EXISTS generation_type VARCHAR(20) DEFAULT 'text' CHECK (generation_type IN ('text', 'image'));