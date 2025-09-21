# Stripe決済セットアップガイド

## 1. Stripe アカウント設定

### 1.1 Stripeアカウント作成
1. [Stripe Dashboard](https://dashboard.stripe.com/register) でアカウントを作成
2. メールアドレスを確認し、アカウントを有効化

### 1.2 APIキー取得
1. Stripe Dashboard > 開発者 > APIキー
2. 以下のキーをコピー：
   - **公開可能キー**: `pk_test_...` (クライアント用)
   - **シークレットキー**: `sk_test_...` (サーバー用)

## 2. 商品と価格の作成

### 2.1 Stripe Dashboardで商品作成

1. **商品 > 新規追加** から3つの商品を作成：

#### スタータープラン
```
名前: スタータープラン
説明: 個人利用や試用に最適なプラン
```

#### プロプラン
```
名前: プロプラン
説明: プロフェッショナル向けプラン
```

#### エンタープライズプラン
```
名前: エンタープライズプラン
説明: チーム・企業向けプラン
```

### 2.2 価格設定

各商品に月額と年額の価格を設定：

#### スタータープラン
- **月額**: ¥980 (価格ID: `price_xxx_starter_monthly`)
- **年額**: ¥9,800 (価格ID: `price_xxx_starter_yearly`)

#### プロプラン
- **月額**: ¥2,980 (価格ID: `price_xxx_pro_monthly`)
- **年額**: ¥29,800 (価格ID: `price_xxx_pro_yearly`)

#### エンタープライズプラン
- **月額**: ¥9,800 (価格ID: `price_xxx_enterprise_monthly`)
- **年額**: ¥98,000 (価格ID: `price_xxx_enterprise_yearly`)

## 3. 環境変数設定

`.env.local` ファイルを作成し、以下を設定：

```env
# Stripe
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_xxxxx
STRIPE_SECRET_KEY=sk_test_xxxxx
STRIPE_WEBHOOK_SECRET=whsec_xxxxx

# Stripe Price IDs
STRIPE_PRICE_STARTER_MONTHLY=price_xxx_starter_monthly
STRIPE_PRICE_STARTER_YEARLY=price_xxx_starter_yearly
STRIPE_PRICE_PRO_MONTHLY=price_xxx_pro_monthly
STRIPE_PRICE_PRO_YEARLY=price_xxx_pro_yearly
STRIPE_PRICE_ENTERPRISE_MONTHLY=price_xxx_enterprise_monthly
STRIPE_PRICE_ENTERPRISE_YEARLY=price_xxx_enterprise_yearly

# App URL
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

## 4. Webhook設定

### 4.1 ローカル開発用（Stripe CLI）

1. Stripe CLIをインストール：
```bash
# macOS
brew install stripe/stripe-cli/stripe

# Windows
scoop install stripe

# または直接ダウンロード
# https://stripe.com/docs/stripe-cli
```

2. ログイン：
```bash
stripe login
```

3. Webhookをローカルにフォワード：
```bash
stripe listen --forward-to localhost:3000/api/webhooks/stripe
```

4. 表示された署名シークレット（`whsec_xxx`）を `.env.local` に設定

### 4.2 本番環境用

1. Stripe Dashboard > 開発者 > Webhook
2. **エンドポイントを追加**
3. エンドポイントURL: `https://yourdomain.com/api/webhooks/stripe`
4. 以下のイベントを選択：
   - `checkout.session.completed`
   - `customer.subscription.created`
   - `customer.subscription.updated`
   - `customer.subscription.deleted`
   - `invoice.payment_succeeded`
   - `invoice.payment_failed`
5. 署名シークレットをコピーして環境変数に設定

## 5. データベース設定

Supabaseで以下のカラムを `profiles` テーブルに追加：

```sql
-- Stripe関連カラム追加
ALTER TABLE profiles ADD COLUMN stripe_customer_id TEXT UNIQUE;
ALTER TABLE profiles ADD COLUMN subscription_status TEXT;
ALTER TABLE profiles ADD COLUMN subscription_plan TEXT;
ALTER TABLE profiles ADD COLUMN subscription_end_date TIMESTAMPTZ;
ALTER TABLE profiles ADD COLUMN total_credits INTEGER DEFAULT 50;

-- インデックス作成（パフォーマンス向上）
CREATE INDEX idx_profiles_stripe_customer_id ON profiles(stripe_customer_id);
CREATE INDEX idx_profiles_subscription_status ON profiles(subscription_status);
```

## 6. テスト

### 6.1 テストカード

開発環境では以下のテストカードを使用：

| カード番号 | 動作 |
|---------|-----|
| 4242 4242 4242 4242 | 成功 |
| 4000 0000 0000 0002 | 拒否 |
| 4000 0025 0000 3155 | 3D認証必要 |

その他の項目：
- 有効期限: 任意の将来の日付
- CVC: 任意の3桁
- 郵便番号: 任意の5桁

### 6.2 動作確認

1. アプリケーションを起動：
```bash
npm run dev
```

2. Stripe CLIでWebhookをフォワード（別ターミナル）：
```bash
stripe listen --forward-to localhost:3000/api/webhooks/stripe
```

3. `/dashboard/pricing` にアクセス
4. プランを選択して決済フロー確認
5. Stripe Dashboardで支払い確認

## 7. トラブルシューティング

### よくある問題

#### "No such price" エラー
- 価格IDが正しく環境変数に設定されているか確認
- Stripeダッシュボードでの価格作成を確認

#### Webhookが動作しない
- Stripe CLIが起動しているか確認
- Webhook署名シークレットが正しいか確認
- `api/webhooks/stripe/route.ts` のログを確認

#### 決済後にリダイレクトしない
- `NEXT_PUBLIC_APP_URL` が正しく設定されているか確認
- Stripe Checkoutセッションの `success_url` を確認

## 8. 本番環境への移行

1. Stripe Dashboardで本番モードに切り替え
2. 本番用のAPIキーを取得
3. 本番環境の環境変数を更新
4. Webhookエンドポイントを本番URLに設定
5. 実際の価格で商品を作成

## 9. セキュリティ注意事項

- **シークレットキーは絶対に公開しない**
- Webhookの署名検証を必ず実装
- 金額の検証はサーバー側で実施
- HTTPS必須（本番環境）
- 定期的なAPIキーのローテーション推奨