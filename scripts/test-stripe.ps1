# Stripe テスト用スクリプト
#
# 使い方:
# 1. Stripe CLIをインストール: https://github.com/stripe/stripe-cli/releases
# 2. このスクリプトを実行: .\scripts\test-stripe.ps1

Write-Host "=== Stripe テスト環境セットアップ ===" -ForegroundColor Cyan

# Step 1: Stripe CLIログイン
Write-Host "`nStep 1: Stripe CLIにログイン" -ForegroundColor Yellow
Write-Host "以下のコマンドを実行してください:"
Write-Host "stripe login" -ForegroundColor Green

# Step 2: Webhookの転送開始
Write-Host "`nStep 2: 別のターミナルでWebhookリスナーを起動" -ForegroundColor Yellow
Write-Host "以下のコマンドを実行してください:"
Write-Host "stripe listen --forward-to localhost:3000/api/webhooks/stripe" -ForegroundColor Green
Write-Host "表示されるWebhook signing secret (whsec_xxx) を.env.localのSTRIPE_WEBHOOK_SECRETに設定"

# Step 3: テスト決済の手順
Write-Host "`nStep 3: テスト決済の実行" -ForegroundColor Yellow
Write-Host "1. npm run dev でアプリを起動"
Write-Host "2. http://localhost:3000 にアクセス"
Write-Host "3. 価格セクションで「今すぐ購入」をクリック"
Write-Host "4. Stripeのテストカード番号を使用:"
Write-Host "   - カード番号: 4242 4242 4242 4242" -ForegroundColor Cyan
Write-Host "   - 有効期限: 任意の将来の日付 (例: 12/34)"
Write-Host "   - CVC: 任意の3桁 (例: 123)"
Write-Host "   - メール: テスト用メールアドレス"

# Step 4: 確認
Write-Host "`nStep 4: 動作確認" -ForegroundColor Yellow
Write-Host "決済完了後:"
Write-Host "- /thank-you ページにリダイレクトされる"
Write-Host "- GitHubユーザー名入力フォームが表示される"
Write-Host "- Webhookログで 'checkout.session.completed' イベントを確認"

Write-Host "`n=== Stripe ダッシュボードでの確認 ===" -ForegroundColor Cyan
Write-Host "https://dashboard.stripe.com/test/payments"
Write-Host "でテスト決済が記録されているか確認"