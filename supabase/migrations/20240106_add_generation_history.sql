-- 生成履歴テーブルの作成
CREATE TABLE IF NOT EXISTS generation_history (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  content_type TEXT NOT NULL,
  topic TEXT NOT NULL,
  content TEXT NOT NULL,
  tokens_used INTEGER,
  credits_used INTEGER,
  config JSONB,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- インデックスの追加
CREATE INDEX IF NOT EXISTS idx_generation_history_user_id ON generation_history(user_id);
CREATE INDEX IF NOT EXISTS idx_generation_history_created_at ON generation_history(created_at DESC);

-- RLSを有効化
ALTER TABLE generation_history ENABLE ROW LEVEL SECURITY;

-- ユーザーは自分の生成履歴のみ表示できる
CREATE POLICY "Users can view own generation history" ON generation_history
  FOR SELECT USING (auth.uid() = user_id);

-- ユーザーは自分の生成履歴を作成できる
CREATE POLICY "Users can create own generation history" ON generation_history
  FOR INSERT WITH CHECK (auth.uid() = user_id);

-- ユーザーは自分の生成履歴を削除できる
CREATE POLICY "Users can delete own generation history" ON generation_history
  FOR DELETE USING (auth.uid() = user_id);