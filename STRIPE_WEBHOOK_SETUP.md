# Stripe Webhook 設定ガイド

このドキュメントでは、Stripe Webhook の設定方法と必要なイベントについて説明します。

## 必須イベント

現在の実装で処理しているイベント：

### 1. `checkout.session.completed`

- **用途**: 決済完了時の処理
- **処理内容**:
  - 新規ユーザーの自動作成
  - 購入情報の保存（profiles テーブル）
  - 一時パスワードの生成
- **対象**: 買い切り・サブスクリプション両方

### 2. `customer.subscription.updated`

- **用途**: サブスクリプション更新時
- **処理内容**:
  - サブスクリプションステータスの更新
  - 期間終了日の更新
  - プラン変更の反映
- **対象**: サブスクリプションのみ

### 3. `customer.subscription.deleted`

- **用途**: サブスクリプション削除時
- **処理内容**:
  - サブスクリプションの終了処理
  - ステータスを「キャンセル済み」に更新
- **対象**: サブスクリプションのみ

## 推奨追加イベント（将来の拡張用）

### 4. `invoice.payment_succeeded`

- **用途**: 定期支払い成功時
- **想定処理**: 支払い履歴の記録、領収書送信

### 5. `invoice.payment_failed`

- **用途**: 支払い失敗時
- **想定処理**: 失敗通知、リトライ案内

### 6. `customer.subscription.created`

- **用途**: サブスクリプション作成時
- **想定処理**: API 経由での作成に対応

### 7. `customer.subscription.trial_will_end`

- **用途**: トライアル終了前通知（3 日前）
- **想定処理**: リマインダーメール送信

## Stripe Dashboard での設定手順

1. **Stripe Dashboard にアクセス**

   - [https://dashboard.stripe.com](https://dashboard.stripe.com) にログイン

2. **Webhook ページへ移動**

   - 左メニューの「開発者」→「Webhooks」をクリック

3. **エンドポイントを追加**

   - 「エンドポイントを追加」ボタンをクリック
   - または「ホストされたエンドポイントを追加」を選択

4. **エンドポイント URL を設定**

   ```
   https://your-domain.com/api/webhooks/stripe
   ```

   ※ `your-domain.com` を実際のドメインに置き換えてください

5. **イベントを選択**

   - 「イベントを選択」をクリック
   - 以下のイベントにチェック：
     - [ ] checkout.session.completed
     - [ ] customer.subscription.updated
     - [ ] customer.subscription.deleted
   - 必要に応じて推奨イベントも追加

6. **エンドポイントを作成**

   - 「エンドポイントを追加」ボタンをクリック

7. **署名シークレットをコピー**
   - 作成されたエンドポイントの詳細ページで「署名シークレット」を表示
   - `whsec_` で始まる文字列をコピー
   - `.env.local` の `STRIPE_WEBHOOK_SECRET` に設定：
   ```env
   STRIPE_WEBHOOK_SECRET=whsec_xxxxxxxxxxxxxxxxxxxxxxxxxx
   ```

## ローカルテスト用（Stripe CLI）

開発環境で Webhook をテストする場合：

```bash
# Stripe CLIのインストール（初回のみ）
# macOS
brew install stripe/stripe-cli/stripe

# Windows (Scoop)
scoop bucket add stripe https://github.com/stripe/scoop-stripe-cli.git
scoop install stripe

# ログイン
stripe login

# Webhookの転送開始
stripe listen --forward-to localhost:3000/api/webhooks/stripe

# 別ターミナルでイベントをトリガー（テスト）
stripe trigger checkout.session.completed
```

## トラブルシューティング

### 署名検証エラーが発生する場合

- `STRIPE_WEBHOOK_SECRET` が正しく設定されているか確認
- エンドポイント URL が正確か確認（末尾のスラッシュに注意）

### イベントが届かない場合

- Stripe Dashboard でエンドポイントのステータスを確認
- エンドポイント URL が HTTPS であることを確認（本番環境）
- ファイアウォールやセキュリティ設定を確認

### ローカルテストで接続できない場合

- `stripe listen` コマンドの出力を確認
- ポート番号が正しいか確認（デフォルト: 3000）
- Next.js が起動しているか確認

## 関連ファイル

- `/app/api/webhooks/stripe/route.ts` - Webhook ハンドラー
- `/.env.local` - 環境変数設定
- `/lib/stripe/server.ts` - Stripe サーバー設定
