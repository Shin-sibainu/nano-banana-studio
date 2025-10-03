# 🚀 Speed Build AI - Next.js SaaS Template

AI を活用した画像生成 SaaS アプリケーションのフルスタックテンプレート。Stripe 決済、Supabase 認証、MCP 統合済み。

> ⚠️ **このリポジトリは購入者限定のプライベートリポジトリです**
> アクセスには購入と GitHub 認証が必要です。[購入はこちら](https://speed-build-ai.com/)

![Speed Build AI](https://img.shields.io/badge/Next.js-15.5-black?style=flat-square&logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue?style=flat-square&logo=typescript)
![Supabase](https://img.shields.io/badge/Supabase-Ready-green?style=flat-square&logo=supabase)
![Stripe](https://img.shields.io/badge/Stripe-Integrated-purple?style=flat-square&logo=stripe)

## ✨ 主な機能

- 🎨 **AI 画像生成** - Google Gemini API を使用した高品質な画像生成
- 💳 **Stripe 決済** - サブスクリプション・買い切りプラン対応
- 🔐 **Supabase 認証** - メール認証、ソーシャルログイン対応
- 📊 **ダッシュボード** - ユーザー分析、使用状況の可視化
- 🎯 **クレジットシステム** - 月次クレジット制の実装済み
- 🌐 **MCP 対応** - Claude Code 連携で開発効率 10 倍
- 📱 **完全レスポンシブ** - モバイルファーストデザイン
- 🌙 **ダークモード** - システム連動のテーマ切り替え

## 📋 必要な環境

- Node.js 22.10 以上を推奨
- npm
- Git
- Supabase アカウント
- Stripe アカウント
- Google AI Studio API キー（Gemini 用）

## 🛠️ セットアップ手順

### 1️⃣ リポジトリのクローン

```bash
# リポジトリをクローン（購入者限定）
git clone https://github.com/Shin-sibainu/Speed-Build-AI.git

# プロジェクトディレクトリに移動
cd Speed-Build-AI

# 依存関係をインストール
npm install
```

### 2️⃣ 環境変数の設定

`.env.local`ファイルを作成し、以下の環境変数を設定：

```bash
# .env.localファイルを作成
cp .env.local.example .env.local
```

`.env.local`を編集：

```env
# Supabase設定
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_supabase_service_role_key

# Stripe設定
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_xxx
STRIPE_SECRET_KEY=sk_test_xxx
STRIPE_WEBHOOK_SECRET=whsec_xxx

# Stripe価格ID（買い切り商品）
STRIPE_PRICE_ID_TEMPLATE=price_xxxx  # スタートアップテンプレート ¥34,900
STRIPE_PRICE_ID_GUIDE=price_xxxx     # 完全マスターパック ¥39,800

# Google Gemini API
GEMINI_API_KEY=your_gemini_api_key

# アプリケーション設定
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

### 3️⃣ Supabase のセットアップ

#### データベーステーブルの作成

Supabase Dashboard で以下の SQL を実行：

```sql
-- プロフィールテーブル
CREATE TABLE profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email TEXT UNIQUE,
  full_name TEXT,
  avatar_url TEXT,
  stripe_customer_id TEXT UNIQUE,
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);

-- サブスクリプションプランテーブル
CREATE TABLE subscription_plans (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  price INTEGER NOT NULL,
  credits INTEGER NOT NULL,
  features JSONB,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- ユーザーサブスクリプション
CREATE TABLE user_subscriptions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  plan_id UUID REFERENCES subscription_plans(id),
  stripe_subscription_id TEXT UNIQUE,
  status TEXT,
  current_period_start TIMESTAMPTZ,
  current_period_end TIMESTAMPTZ,
  canceled_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);

-- クレジット管理テーブル
CREATE TABLE user_credits (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  current_credits INTEGER DEFAULT 0,
  bonus_credits INTEGER DEFAULT 0,
  last_reset_date TIMESTAMPTZ DEFAULT now(),
  next_reset_date TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);

-- RLS（Row Level Security）を有効化
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_subscriptions ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_credits ENABLE ROW LEVEL SECURITY;

-- ポリシーの作成
CREATE POLICY "Users can view own profile" ON profiles
  FOR SELECT USING (auth.uid() = id);

CREATE POLICY "Users can update own profile" ON profiles
  FOR UPDATE USING (auth.uid() = id);

CREATE POLICY "Users can view own subscription" ON user_subscriptions
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can view own credits" ON user_credits
  FOR SELECT USING (auth.uid() = user_id);
```

### 4️⃣ Stripe のセットアップ

#### 1. Stripe CLI のインストール

```bash
# macOS
brew install stripe/stripe-cli/stripe

# Windows (Scoop)
scoop install stripe

# その他
# https://stripe.com/docs/stripe-cli#install
```

#### 2. Webhook 設定（ローカル開発）

```bash
# Stripeにログイン
stripe login

# Webhookをローカルに転送
stripe listen --forward-to localhost:3000/api/webhooks/stripe

# 表示されたWebhook Signing Secretを.env.localに設定
```

#### 3. 商品と価格の作成

Stripe Dashboard で商品を作成し、価格 ID を取得：

1. [Stripe Dashboard](https://dashboard.stripe.com/test/products)にアクセス
2. 「商品を追加」をクリック
3. 商品名と価格を設定
4. 価格 ID をコピー（`price_xxx`形式）

### 5️⃣ Cloudflare R2 の設定（画像ストレージ）

画像生成機能を使用する場合、Cloudflare R2 をストレージとして設定：

```env
# Cloudflare R2設定
R2_ENDPOINT=https://<account-id>.r2.cloudflarestorage.com
R2_ACCESS_KEY_ID=your_r2_access_key_id
R2_SECRET_ACCESS_KEY=your_r2_secret_access_key
R2_BUCKET_NAME=your-bucket-name
R2_PUBLIC_URL=https://your-r2-public-domain.com
```

詳細は[Cloudflare R2 ドキュメント](https://developers.cloudflare.com/r2/)を参照してください。

### 6️⃣ 開発サーバーの起動

```bash
# 開発サーバーを起動
npm run dev

# ブラウザで開く
# http://localhost:3000
```

## 🚀 Vercel へのデプロイ

### 方法 1: Vercel CLI を使用

```bash
# Vercel CLIをインストール
npm i -g vercel

# デプロイ
vercel

# 指示に従って設定
# - プロジェクトをリンクまたは新規作成
# - 環境変数を設定
```

### 方法 2: GitHub 連携（推奨）

1. **GitHub にプッシュ**

```bash
git add .
git commit -m "Initial commit"
git push origin main
```

2. **Vercel でインポート**

   - [Vercel Dashboard](https://vercel.com/new)にアクセス
   - 「Import Git Repository」をクリック
   - リポジトリを選択

3. **環境変数の設定**

   - プロジェクト設定から「Environment Variables」
   - `.env.local`の内容をすべて追加
   - `NEXT_PUBLIC_APP_URL`を本番 URL に更新

4. **デプロイ**
   - 「Deploy」をクリック
   - 自動的にビルド・デプロイが実行される

### デプロイ後の設定

#### Stripe Webhook（本番環境）

1. Stripe Dashboard で「開発者」→「Webhook」
2. エンドポイントを追加: `https://yourdomain.com/api/webhooks/stripe`
3. イベントを選択:
   - `checkout.session.completed`
   - `customer.subscription.*`
   - `invoice.*`
4. Signing Secret を環境変数に設定

#### Supabase 設定

1. Authentication → URL Configuration で以下を設定：
   - Site URL: `https://yourdomain.com`
   - Redirect URLs: `https://yourdomain.com/*`

## 📚 使用技術

- **フレームワーク**: Next.js 15.5 (App Router)
- **言語**: TypeScript
- **スタイリング**: Tailwind CSS + shadcn/ui
- **認証**: Supabase Auth
- **データベース**: Supabase (PostgreSQL)
- **決済**: Stripe
- **AI**: Google Gemini API
- **デプロイ**: Vercel

## 📁 プロジェクト構造

```
speed-build-ai/
├── app/
│   ├── (marketing)/        # ランディングページ
│   ├── (dashboard)/        # ダッシュボード
│   ├── actions/           # Server Actions
│   └── api/              # APIルート
├── components/
│   ├── ui/               # shadcn/uiコンポーネント
│   ├── sections/         # ページセクション
│   └── dashboard/        # ダッシュボード専用
├── lib/
│   ├── supabase/         # Supabase設定
│   ├── stripe/           # Stripe設定
│   └── gemini/           # Gemini API設定
└── public/               # 静的ファイル
```

## 🔧 よく使うコマンド

```bash
# 開発サーバー起動
npm run dev

# ビルド
npm run build

# 本番サーバー起動
npm start

# 型チェック
npm run type-check

# リント
npm run lint

# データベース型生成
npx supabase gen types typescript --project-id YOUR_PROJECT_ID > lib/database.types.ts
```

## 📖 ドキュメント

- [Next.js Documentation](https://nextjs.org/docs)
- [Supabase Documentation](https://supabase.com/docs)
- [Stripe Documentation](https://stripe.com/docs)
- [shadcn/ui](https://ui.shadcn.com)

## 🤝 サポート

問題が発生した場合:

1. [Issues](https://github.com/Shin-sibainu/Speed-Build-AI/issues)を確認
2. 新しい Issue を作成
3. Twitter DM で質問: [@Shin_Engineer](https://x.com/Shin_Engineer)

## 📄 ライセンス

MIT License - 商用利用可

---

Built with ❤️ by Speed Build AI Team
