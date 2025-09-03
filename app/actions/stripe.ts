"use server";

import { stripe, isStripeConfigured } from "@/lib/stripe/server";
import { createClient } from "@/lib/supabase/server";

// Checkout Session作成（買い切り・サブスク両対応）
export async function createCheckoutSession(
  priceId: string,
  mode: "payment" | "subscription"
) {
  try {
    // Stripe設定確認
    if (!isStripeConfigured()) {
      return {
        error:
          "Stripe環境変数が設定されていません。.env.localファイルを確認してください。",
      };
    }

    // 認証確認
    const supabase = await createClient();
    if (!supabase) {
      return { error: "Supabase環境変数が設定されていません。" };
    }
    
    const {
      data: { user },
      error: authError,
    } = await supabase.auth.getUser();

    if (authError || !user) {
      return { error: "認証が必要です。ログインしてください。" };
    }

    // Checkout Session作成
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
      success_url: `${
        process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000"
      }/dashboard?payment=success`,
      cancel_url: `${
        process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000"
      }/pricing?payment=canceled`,
      allow_promotion_codes: true,
      billing_address_collection: "auto",
      // サブスクリプションの場合のオプション
      ...(mode === "subscription" && {
        subscription_data: {
          trial_period_days: 14, // 14日間の無料トライアル
          metadata: {
            userId: user.id,
          },
        },
      }),
    });

    return {
      sessionId: session.id,
      url: session.url,
    };
  } catch (error) {
    console.error("Checkout session creation error:", error);
    return {
      error:
        error instanceof Error
          ? error.message
          : "決済セッションの作成に失敗しました",
    };
  }
}

// カスタマーポータルセッション作成（サブスク管理・解約用）
export async function createPortalSession() {
  try {
    // Stripe設定確認
    if (!isStripeConfigured()) {
      return {
        error: "Stripe環境変数が設定されていません。",
      };
    }

    // 認証確認
    const supabase = await createClient();
    if (!supabase) {
      return { error: "Supabase環境変数が設定されていません。" };
    }
    
    const {
      data: { user },
      error: authError,
    } = await supabase.auth.getUser();

    if (authError || !user) {
      return { error: "認証が必要です" };
    }

    // ユーザーのStripe顧客ID取得
    const { data: profile, error: profileError } = await supabase!
      .from("profiles")
      .select("stripe_customer_id")
      .eq("id", user.id)
      .single();

    if (profileError || !profile?.stripe_customer_id) {
      return {
        error: "顧客情報が見つかりません。購入履歴がない可能性があります。",
      };
    }

    // ポータルセッション作成
    const session = await stripe.billingPortal.sessions.create({
      customer: profile.stripe_customer_id,
      return_url: `${
        process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000"
      }/dashboard/settings`,
    });

    return { url: session.url };
  } catch (error) {
    console.error("Portal session creation error:", error);
    return {
      error:
        error instanceof Error
          ? error.message
          : "ポータルセッションの作成に失敗しました",
    };
  }
}

// 価格情報取得（表示用）
export async function getStripePrice(priceId: string) {
  try {
    if (!isStripeConfigured()) {
      return null;
    }

    const price = await stripe.prices.retrieve(priceId, {
      expand: ["product"],
    });

    return {
      id: price.id,
      amount: price.unit_amount,
      currency: price.currency,
      type: price.type,
      interval: price.recurring?.interval,
      product: price.product,
    };
  } catch (error) {
    console.error("Price retrieval error:", error);
    return null;
  }
}
