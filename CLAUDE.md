# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a Next.js 13.5 App Router application with a marketing landing page and dashboard interface. The project uses TypeScript, Tailwind CSS, shadcn/ui components, and has Supabase integration prepared for authentication.

## Development Commands

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Start production server
npm run start

# Run linting
npm run lint
```

## Architecture & Structure

### App Router Organization

- **`app/(marketing)`** - Public-facing landing page with marketing sections
- **`app/(dashboard)`** - Protected dashboard area with analytics, users, reports, and settings pages
- **Route Groups** - Uses Next.js route groups to separate marketing and dashboard layouts without affecting URL structure

### Component Architecture

- **`components/ui/`** - shadcn/ui base components (Button, Card, Dialog, etc.) - extensive library of 40+ components
- **`components/sections/`** - Marketing page sections (Hero, Features, Benefits, Pricing, FAQ, Testimonials)
- **`components/dashboard/`** - Dashboard-specific components (Sidebar, Header, Charts, Overview, Activity, Tasks)
- **`components/layout/`** - Shared layout components (Header, Footer)

### Key Technical Patterns

1. **Server Components by Default** - All components are server components unless marked with 'use client'
2. **CSS Variables for Theming** - Uses Tailwind with CSS variables for dark/light theme support via next-themes
3. **cn() Utility** - Uses `lib/utils.ts` cn() function for conditional class merging with clsx and tailwind-merge
4. **Form Handling** - React Hook Form with Zod validation prepared for forms

## Important Implementation Details

### Authentication Setup

- Supabase client initialization is currently commented out in `lib/supabase.ts`
- Environment variables needed: `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- AuthDialog component exists but authentication is not yet active

### Styling System

- Tailwind configuration includes custom color scheme using HSL CSS variables
- Dark mode support via `class` strategy with ThemeProvider
- Custom animations for accordions and other UI elements
- Responsive design with mobile-first approach

### UI Component Library

The project uses shadcn/ui with the following key components available:

- Form components: Input, Textarea, Select, Checkbox, Radio, Switch
- Feedback: Toast/Sonner notifications, Alert, Dialog, Popover
- Navigation: Navigation Menu, Tabs, Command palette
- Data Display: Table, Card, Badge, Avatar
- Charts: Recharts integration via Chart component

### Dashboard Features

- Sidebar navigation with collapsible menu
- Header with user menu and theme toggle
- Overview charts and metrics display
- Activity feed and task management sections
- Animated background effects with gradients

## Next.js App Router ベストプラクティス（厳守ルール）

### 1. Server Components 優先の原則

- **デフォルトで Server Components を使用** - 'use client'は必要な場合のみ追加
- **データフェッチは Server Components で直接実行** - API ルートを経由せずに直接 DB アクセス
- **Server Actions をフォーム処理に活用** - POST リクエストやデータ変更は Server Actions で
- **クライアントサイドのステート管理を最小限に** - 可能な限りサーバー側で処理

### 2. ルーティングとレイアウト

- **Route Groups を活用** - URL に影響を与えずにルートを論理的にグループ化 `(group-name)`
- **layout.tsx で共通レイアウト** - 各階層でレイアウトを定義し、自動的にネスト
- **loading.tsx と error.tsx** - 各ルートに専用のローディングとエラー処理を実装

### 3. データフェッチングパターン

- **fetch()の自動重複排除** - 同一リクエストは自動的にキャッシュ
- **React cache()で DB 呼び出しを最適化** - 同一レンダリング内での重複クエリを防ぐ

```typescript
import { cache } from "react";
const getUser = cache(async (id: string) => {
  // DB query
});
```

- **revalidatePath/revalidateTag** - オンデマンドでキャッシュを更新
- **データアクセス層を`lib/dal/`に集約** - DB ロジックを抽象化

### 4. パフォーマンス最適化

- **Suspense Boundaries でストリーミング** - コンポーネント単位で段階的レンダリング

```tsx
<Suspense fallback={<Loading />}>
  <SlowComponent />
</Suspense>
```

- **dynamic import で遅延読み込み** - 重いコンポーネントは必要時のみ読み込み

```typescript
const HeavyComponent = dynamic(() => import("./HeavyComponent"), {
  loading: () => <Skeleton />,
});
```

- **next/image で画像最適化** - 自動的にサイズ調整、遅延読み込み、フォーマット最適化
- **Partial Prerendering (PPR)** - 静的・動的コンテンツを混在させて最適化

### 5. メタデータと SEO

- **generateMetadata()でダイナミックメタデータ** - ページごとに動的にメタデータ生成
- **metadata export で静的メタデータ** - 静的ページでは export で定義
- **Open Graph と Twitter Cards** - ソーシャルシェア用のメタデータを適切に設定

### 6. セキュリティとバリデーション

- **Server Actions でのバリデーション** - zod などでサーバー側で必ず検証

```typescript
'use server';
import { z } from 'zod';
const schema = z.object({...});
export async function createUser(formData: FormData) {
  const validated = schema.parse(Object.fromEntries(formData));
  // 処理
}
```

- **環境変数の使い分け** - `NEXT_PUBLIC_`プレフィックスはクライアント露出 OK、それ以外はサーバーのみ
- **CSRF トークン不要** - Server Actions は自動的に CSRF 保護

### 7. キャッシング戦略

- **静的レンダリング優先** - デフォルトで静的、動的は必要時のみ
- **ISR (Incremental Static Regeneration)** - `revalidate`オプションで段階的更新
- **キャッシュの細かい制御**:

```typescript
// ページレベル
export const revalidate = 3600; // 1時間
// フェッチレベル
fetch(url, { next: { revalidate: 60 } });
```

### 8. エラーハンドリング

- **error.tsx でエラーバウンダリ** - 各ルートセグメントでエラーをキャッチ
- **not-found.tsx で 404 処理** - notFound()関数と連携
- **グローバルエラーは app/global-error.tsx** - アプリ全体のフォールバック

### 9. 開発時の注意事項

- **Fast Refresh を活用** - コンポーネントの状態を保持したままホットリロード
- **TypeScript の型安全性** - `zod`や Prisma の型生成を活用
- **React Developer Tools で確認** - Server/Client Components の境界を視覚的に確認
- **コンソールログの使い分け** - Server Components のログはターミナル、Client Components はブラウザ

### 10. 非推奨・避けるべきパターン

- ❌ **不要な API Routes** - Server Components や Server Actions で代替可能
- ❌ **過度な'use client'** - インタラクティブな部分のみに限定
- ❌ **getServerSideProps/getStaticProps** - App Router では使用不可
- ❌ **\_app.tsx/\_document.tsx** - App Router では layout.tsx を使用

## Supabase 統合ガイドライン（厳守ルール）

### 1. パッケージの使い分け

- **`@supabase/supabase-js`** - クライアントサイドおよび基本的な操作に使用
- **`@supabase/ssr`** - Next.js App Router での SSR/Server Components 対応に必須

```bash
npm install @supabase/supabase-js @supabase/ssr
```

### 2. クライアントの作成パターン

- **Server Component 用クライアント** (`lib/supabase/server.ts`):

```typescript
import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";

export function createClient() {
  const cookieStore = cookies();
  return createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        get(name: string) {
          return cookieStore.get(name)?.value;
        },
      },
    }
  );
}
```

- **Client Component 用クライアント** (`lib/supabase/client.ts`):

```typescript
import { createBrowserClient } from "@supabase/ssr";

export function createClient() {
  return createBrowserClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  );
}
```

- **Middleware 用クライアント** (`middleware.ts`):

```typescript
import { createServerClient } from "@supabase/ssr";
import { NextResponse } from "next/server";

export async function middleware(request: NextRequest) {
  let response = NextResponse.next({
    request: {
      headers: request.headers,
    },
  });

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        get(name: string) {
          return request.cookies.get(name)?.value;
        },
        set(name: string, value: string, options: CookieOptions) {
          request.cookies.set({ name, value, ...options });
          response = NextResponse.next({
            request: {
              headers: request.headers,
            },
          });
          response.cookies.set({ name, value, ...options });
        },
        remove(name: string, options: CookieOptions) {
          request.cookies.set({ name, value: "", ...options });
          response = NextResponse.next({
            request: {
              headers: request.headers,
            },
          });
          response.cookies.set({ name, value: "", ...options });
        },
      },
    }
  );

  await supabase.auth.getUser();
  return response;
}
```

### 3. 認証の実装ルール

- **必ず`getUser()`を使用** - `getSession()`だけでは不十分、サーバー側では必ず`getUser()`で検証

```typescript
// ❌ 非推奨
const {
  data: { session },
} = await supabase.auth.getSession();

// ✅ 推奨
const {
  data: { user },
  error,
} = await supabase.auth.getUser();
```

- **Server Actions での認証チェック**:

```typescript
"use server";
export async function protectedAction() {
  const supabase = createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    throw new Error("Unauthorized");
  }

  // 処理を続行
}
```

### 4. Row Level Security (RLS) 必須設定

- **全テーブルで RLS を有効化** - データベースレベルでのセキュリティ確保

```sql
-- RLSを有効化
ALTER TABLE your_table ENABLE ROW LEVEL SECURITY;

-- ポリシー例：認証ユーザーのみアクセス可能
CREATE POLICY "Authenticated users only" ON your_table
  FOR ALL USING (auth.uid() IS NOT NULL);

-- ポリシー例：自分のデータのみアクセス可能
CREATE POLICY "Users can only access own data" ON profiles
  FOR ALL USING (auth.uid() = user_id);
```

### 5. リアルタイム機能の実装

- **Realtime subscription は Client Component で**:

```typescript
"use client";
import { useEffect } from "react";
import { createClient } from "@/lib/supabase/client";

export function RealtimeComponent() {
  const supabase = createClient();

  useEffect(() => {
    const channel = supabase
      .channel("custom-channel")
      .on(
        "postgres_changes",
        { event: "*", schema: "public", table: "your_table" },
        (payload) => {
          console.log("Change received!", payload);
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [supabase]);
}
```

### 6. 画像ストレージ（Cloudflare R2 使用）

- **Supabase Storage の代わりに Cloudflare R2 を使用** - コスト効率とパフォーマンスの最適化

**R2 セットアップ** (`lib/r2/client.ts`):

```typescript
import { S3Client } from "@aws-sdk/client-s3";

export const r2Client = new S3Client({
  region: "auto",
  endpoint: process.env.R2_ENDPOINT!, // https://<account-id>.r2.cloudflarestorage.com
  credentials: {
    accessKeyId: process.env.R2_ACCESS_KEY_ID!,
    secretAccessKey: process.env.R2_SECRET_ACCESS_KEY!,
  },
});
```

**アップロード処理** (Server Action):

```typescript
"use server";
import { PutObjectCommand } from "@aws-sdk/client-s3";
import { r2Client } from "@/lib/r2/client";

export async function uploadImage(formData: FormData) {
  const file = formData.get("file") as File;
  const buffer = Buffer.from(await file.arrayBuffer());

  const key = `uploads/${Date.now()}-${file.name}`;

  await r2Client.send(
    new PutObjectCommand({
      Bucket: process.env.R2_BUCKET_NAME!,
      Key: key,
      Body: buffer,
      ContentType: file.type,
    })
  );

  // Cloudflare R2 public URL
  return `${process.env.R2_PUBLIC_URL}/${key}`;
}
```

**画像最適化（Cloudflare Images Transform）**:

```typescript
// R2に保存された画像をCloudflare Transformで最適化
function getOptimizedImageUrl(
  originalUrl: string,
  options?: {
    width?: number;
    height?: number;
    quality?: number;
    format?: "webp" | "avif" | "jpeg";
  }
) {
  const params = new URLSearchParams();
  if (options?.width) params.append("w", options.width.toString());
  if (options?.height) params.append("h", options.height.toString());
  if (options?.quality) params.append("q", options.quality.toString());
  if (options?.format) params.append("f", options.format);

  return `${originalUrl}?${params.toString()}`;
}
```

**環境変数設定**:

```env
# Cloudflare R2
R2_ENDPOINT=https://<account-id>.r2.cloudflarestorage.com
R2_ACCESS_KEY_ID=your-access-key
R2_SECRET_ACCESS_KEY=your-secret-key
R2_BUCKET_NAME=your-bucket-name
R2_PUBLIC_URL=https://your-r2-public-domain.com
```

### 7. エラーハンドリング

```typescript
// 一貫したエラーハンドリング
try {
  const { data, error } = await supabase.from("table").select("*");

  if (error) throw error;
  return data;
} catch (error) {
  if (error instanceof Error) {
    console.error("Supabase error:", error.message);
    // ユーザーフレンドリーなエラーメッセージを返す
    throw new Error("データの取得に失敗しました");
  }
  throw error;
}
```

### 8. 型安全性の確保

```bash
# データベース型を自動生成
npx supabase gen types typescript --project-id your-project-id > lib/database.types.ts
```

```typescript
import { Database } from "@/lib/database.types";

const supabase = createClient<Database>();

// 型安全なクエリ
const { data } = await supabase
  .from("users")
  .select("id, email, created_at")
  .single();
// dataは自動的に型付けされる
```

### 9. 環境変数の管理

```env
# .env.local
NEXT_PUBLIC_SUPABASE_URL=your-project-url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
# サーバーサイドのみ（必要に応じて）
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key
```

### 10. ベストプラクティス

- **接続プーリング** - Edge Functions や Serverless 環境では接続プールモードを使用
- **キャッシング** - 頻繁にアクセスされるデータは React cache や Next.js キャッシュと組み合わせる
- **バッチ処理** - 複数の操作は可能な限りトランザクションまたは RPC で実行
- **インデックス最適化** - 頻繁にクエリされるカラムには適切なインデックスを設定

## Stripe 決済実装ガイドライン（厳守ルール）

### 1. パッケージインストール

```bash
npm install stripe @stripe/stripe-js
```

### 2. 環境変数設定

```env
# .env.local
# Stripe公開可能キー（クライアントサイド）
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_xxx

# Stripeシークレットキー（サーバーサイドのみ）
STRIPE_SECRET_KEY=sk_test_xxx

# Stripe Webhook署名シークレット
STRIPE_WEBHOOK_SECRET=whsec_xxx

# Stripe価格ID（買い切り・サブスク）
STRIPE_PRICE_ID_ONETIME=price_xxx
STRIPE_PRICE_ID_SUBSCRIPTION=price_xxx
```

### 3. Stripe クライアント設定

**サーバーサイド** (`lib/stripe/server.ts`):

```typescript
import Stripe from "stripe";

export const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: "2024-12-18.acacia",
  typescript: true,
});
```

**クライアントサイド** (`lib/stripe/client.ts`):

```typescript
import { loadStripe } from "@stripe/stripe-js";

let stripePromise: Promise<any> | null = null;

export const getStripe = () => {
  if (!stripePromise) {
    stripePromise = loadStripe(process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY!);
  }
  return stripePromise;
};
```

### 4. 決済フロー実装

**Checkout Session 作成** (Server Action):

```typescript
"use server";
import { stripe } from "@/lib/stripe/server";
import { createClient } from "@/lib/supabase/server";

export async function createCheckoutSession(
  priceId: string,
  mode: "payment" | "subscription"
) {
  const supabase = createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) throw new Error("認証が必要です");

  const session = await stripe.checkout.sessions.create({
    customer_email: user.email,
    metadata: {
      userId: user.id,
    },
    line_items: [
      {
        price: priceId,
        quantity: 1,
      },
    ],
    mode: mode,
    success_url: `${process.env.NEXT_PUBLIC_APP_URL}/dashboard?success=true`,
    cancel_url: `${process.env.NEXT_PUBLIC_APP_URL}/pricing?canceled=true`,
    allow_promotion_codes: true,
    billing_address_collection: "auto",
    // サブスクリプションの場合のみ
    ...(mode === "subscription" && {
      subscription_data: {
        trial_period_days: 14, // 14日間のトライアル
        metadata: {
          userId: user.id,
        },
      },
    }),
  });

  return { sessionId: session.id, url: session.url };
}
```

### 5. カスタマーポータル実装

**ポータルセッション作成** (Server Action):

```typescript
"use server";
export async function createPortalSession() {
  const supabase = createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) throw new Error("認証が必要です");

  // ユーザーのStripe顧客IDを取得
  const { data: profile } = await supabase
    .from("profiles")
    .select("stripe_customer_id")
    .eq("id", user.id)
    .single();

  if (!profile?.stripe_customer_id) {
    throw new Error("顧客情報が見つかりません");
  }

  const session = await stripe.billingPortal.sessions.create({
    customer: profile.stripe_customer_id,
    return_url: `${process.env.NEXT_PUBLIC_APP_URL}/dashboard/settings`,
  });

  return { url: session.url };
}
```

### 6. Webhook 処理

**Webhook エンドポイント** (`app/api/webhooks/stripe/route.ts`):

```typescript
import { headers } from "next/headers";
import { stripe } from "@/lib/stripe/server";
import { createClient } from "@/lib/supabase/server";

export async function POST(req: Request) {
  const body = await req.text();
  const signature = headers().get("stripe-signature")!;

  let event: Stripe.Event;

  try {
    event = stripe.webhooks.constructEvent(
      body,
      signature,
      process.env.STRIPE_WEBHOOK_SECRET!
    );
  } catch (err) {
    return new Response("Webhook Error", { status: 400 });
  }

  const supabase = createClient();

  switch (event.type) {
    case "checkout.session.completed": {
      const session = event.data.object as Stripe.Checkout.Session;

      // プロフィールを更新
      await supabase
        .from("profiles")
        .update({
          stripe_customer_id: session.customer as string,
          subscription_status:
            session.mode === "subscription" ? "active" : "purchased",
          updated_at: new Date().toISOString(),
        })
        .eq("id", session.metadata?.userId);

      break;
    }

    case "customer.subscription.updated":
    case "customer.subscription.deleted": {
      const subscription = event.data.object as Stripe.Subscription;

      await supabase
        .from("profiles")
        .update({
          subscription_status: subscription.status,
          subscription_end_date: new Date(
            subscription.current_period_end * 1000
          ).toISOString(),
        })
        .eq("stripe_customer_id", subscription.customer as string);

      break;
    }
  }

  return new Response(null, { status: 200 });
}
```

### 7. 価格表示コンポーネント

```typescript
"use client";
import { useState } from "react";
import { createCheckoutSession } from "@/app/actions/stripe";
import { getStripe } from "@/lib/stripe/client";

export function PricingCard({
  priceId,
  mode,
}: {
  priceId: string;
  mode: "payment" | "subscription";
}) {
  const [loading, setLoading] = useState(false);

  const handleCheckout = async () => {
    setLoading(true);

    try {
      const { sessionId } = await createCheckoutSession(priceId, mode);
      const stripe = await getStripe();

      await stripe?.redirectToCheckout({ sessionId });
    } catch (error) {
      console.error("Checkout error:", error);
      // エラー処理
    } finally {
      setLoading(false);
    }
  };

  return (
    <Button onClick={handleCheckout} disabled={loading}>
      {loading ? "処理中..." : "購入する"}
    </Button>
  );
}
```

### 8. データベーススキーマ

```sql
-- profiles テーブルに追加
ALTER TABLE profiles ADD COLUMN stripe_customer_id TEXT UNIQUE;
ALTER TABLE profiles ADD COLUMN subscription_status TEXT;
ALTER TABLE profiles ADD COLUMN subscription_end_date TIMESTAMPTZ;

-- 購入履歴テーブル
CREATE TABLE purchases (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  stripe_payment_intent_id TEXT UNIQUE,
  amount INTEGER NOT NULL,
  currency TEXT NOT NULL,
  status TEXT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- RLSポリシー
ALTER TABLE purchases ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own purchases" ON purchases
  FOR SELECT USING (auth.uid() = user_id);
```

### 9. セキュリティベストプラクティス

1. **Webhook 署名の検証** - 必ず署名を検証してリクエストの正当性を確認
2. **金額の検証** - クライアントから送信された金額を信用せず、サーバー側で検証
3. **冪等性の実装** - Webhook 処理で重複処理を防ぐ
4. **エラーハンドリング** - 適切なエラーメッセージとリトライ処理
5. **ログ記録** - 全ての決済関連イベントをログに記録

### 10. テスト環境

```typescript
// テストカード番号
const TEST_CARDS = {
  success: "4242 4242 4242 4242",
  decline: "4000 0000 0000 0002",
  authentication: "4000 0025 0000 3155",
};

// Stripe CLIでWebhookをローカルテスト
// stripe listen --forward-to localhost:3000/api/webhooks/stripe
```

### 11. 決済フロー図

```
1. ユーザーが「購入」ボタンをクリック
2. Server ActionでCheckout Session作成
3. Stripe Checkoutページへリダイレクト
4. 決済完了後、success_urlへリダイレクト
5. Webhookで決済確認・データベース更新
6. ユーザーのアクセス権限を有効化
```

### 12. カスタマーポータル機能

- **サブスクリプション管理** - プラン変更、アップグレード/ダウングレード
- **支払い方法の更新** - カード情報の変更
- **請求書ダウンロード** - 過去の請求書を PDF でダウンロード
- **解約処理** - サブスクリプションのキャンセル

### 13. Stripe Subscription オブジェクトの重要な注意点

**⚠️ TypeScript 型定義の不完全性**

Stripe Subscription オブジェクトで`current_period_end`や`current_period_start`を取得する際、これらのプロパティは実際には`subscription.items.data[0]`に存在します：

```typescript
// ❌ TypeScriptエラーになる（型定義が不完全）
const periodEnd = subscription.current_period_end;

// ✅ 正しいアクセス方法
const periodEnd = subscription.items.data[0]?.current_period_end;

// 型エラーを回避する必要がある場合
const periodEnd = (subscription.items.data[0] as any)?.current_period_end;
```

**Webhook 処理での使用例：**

```typescript
// プラン変更時の新しい期間終了日取得
const newPeriodEnd = subscription.items.data[0]?.current_period_end;

if (newPeriodEnd) {
  // 次回リセット日を更新
  await supabase
    .from("user_credits")
    .update({
      next_reset_date: new Date(newPeriodEnd * 1000).toISOString(),
    })
    .eq("user_id", userId);
}
```

この情報は特に Webhook 処理やサブスクリプション更新処理で重要です。

## Development Considerations

- The project structure supports both marketing and application features
- Dashboard routes should implement authentication before production
- All UI components follow consistent theming through CSS variables
- Form validation should use Zod schemas with React Hook Form
- Prefer Server Components and Server Actions over API routes
