# Supabase Service Role Key の設定

Webhookを正常に動作させるために、Supabase Service Role Keyを設定する必要があります。

## 手順

1. **Supabaseダッシュボードにアクセス**
   - https://supabase.com/dashboard/project/afrxgympcxxobvlyidon/settings/api

2. **Service Role Keyを取得**
   - "Project API keys" セクションで "service_role" のキーをコピー
   - このキーは `anon` キーより権限が強く、RLSをバイパスできます

3. **`.env.local`に追加**
   ```env
   # Supabase Service Role Key（サーバーサイドのみ、絶対に公開しないこと）
   SUPABASE_SERVICE_ROLE_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.xxxxxx
   ```

4. **サーバーを再起動**
   ```bash
   npm run dev
   ```

## セキュリティ注意事項

⚠️ **重要**: Service Role Keyは以下の点に注意してください：
- **絶対にクライアントサイドで使用しない**
- **GitHubにコミットしない**
- **環境変数名に`NEXT_PUBLIC_`プレフィックスを付けない**
- **本番環境では環境変数として安全に管理する**

## テスト方法

1. Stripeでテスト決済を実行
2. Webhookログを確認：
   - `Supabase client not available`のエラーが消えること
   - `Successfully created subscription`のログが出ること

## トラブルシューティング

もしまだエラーが発生する場合：

1. キーが正しくコピーされているか確認
2. `.env.local`ファイルが保存されているか確認
3. 開発サーバーを完全に再起動（Ctrl+C → npm run dev）