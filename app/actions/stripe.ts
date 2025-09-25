"use server";

import {
  createCheckoutSession as createCheckoutSessionDAL,
  createPortalSession as createPortalSessionDAL,
  getPaymentHistory as getPaymentHistoryDAL,
  getSubscriptionStatus as getSubscriptionStatusDAL,
} from "@/lib/dal";
import { stripe, isStripeConfigured } from "@/lib/stripe/server";
import type Stripe from "stripe";

// 価格IDの定義
const PRICE_IDS = {
  starter: {
    monthly:
      process.env.STRIPE_PRICE_STARTER_MONTHLY ||
      "price_1QasD3BtfIMRaMZLFTEY1234",
    yearly:
      process.env.STRIPE_PRICE_STARTER_YEARLY ||
      "price_1QasD3BtfIMRaMZLFTEY5678",
  },
  professional: {
    monthly:
      process.env.STRIPE_PRICE_PRO_MONTHLY || "price_1QasD3BtfIMRaMZLFTEY9012",
    yearly:
      process.env.STRIPE_PRICE_PRO_YEARLY || "price_1QasD3BtfIMRaMZLFTEY3456",
  },
  enterprise: {
    monthly:
      process.env.STRIPE_PRICE_ENTERPRISE_MONTHLY ||
      "price_1QasD3BtfIMRaMZLFTEY7890",
    yearly:
      process.env.STRIPE_PRICE_ENTERPRISE_YEARLY ||
      "price_1QasD3BtfIMRaMZLFTEY2345",
  },
};

/**
 * プラン用のCheckout Session作成
 */
export async function createPlanCheckoutSession(
  planId: "starter" | "professional" | "enterprise",
  billingPeriod: "monthly" | "yearly",
  customerEmail?: string
): Promise<{ sessionId?: string; url?: string; error?: string }> {
  const priceId = PRICE_IDS[planId]?.[billingPeriod];
  if (!priceId) {
    return { error: "無効なプランが選択されました" };
  }

  return createCheckoutSession(priceId, "subscription", customerEmail);
}

/**
 * Checkout Session作成（買い切り・サブスク両対応）
 */
export async function createCheckoutSession(
  priceId: string,
  mode: "payment" | "subscription",
  customerEmail?: string
): Promise<{ sessionId?: string; url?: string; error?: string }> {
  try {
    // セッション作成のパラメータ
    const sessionParams: Stripe.Checkout.SessionCreateParams = {
      line_items: [
        {
          price: priceId,
          quantity: 1,
        },
      ],
      mode: mode,
      success_url: mode === "payment"
        ? `${process.env.NEXT_PUBLIC_APP_URL}/thank-you?session_id={CHECKOUT_SESSION_ID}`
        : `${process.env.NEXT_PUBLIC_APP_URL}/dashboard/welcome?payment=success&session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${process.env.NEXT_PUBLIC_APP_URL}/pricing?payment=cancelled`,
      allow_promotion_codes: true,
      billing_address_collection: "auto",
      // メタデータに価格IDを含める（Webhookで使用）
      metadata: {
        priceId: priceId,
        mode: mode,
      },
    };

    // メールアドレスが提供された場合は設定
    if (customerEmail) {
      sessionParams.customer_email = customerEmail;
    } else if (mode === "payment") {
      // paymentモードの場合のみcustomer_creationを使用
      sessionParams.customer_creation = "always";
    }

    // サブスクリプションの場合の追加設定
    if (mode === "subscription") {
      sessionParams.subscription_data = {
        // trial_period_days: 14, // トライアル期間を削除
        metadata: {
          priceId: priceId,
        },
      };
    }

    const session = await stripe.checkout.sessions.create(sessionParams);

    return {
      sessionId: session.id,
      url: session.url!,
    };
  } catch (error) {
    console.error("Stripe session creation error:", error);
    return {
      error:
        error instanceof Error
          ? error.message
          : "決済セッションの作成に失敗しました",
    };
  }
}

/**
 * カスタマーポータルセッション作成（サブスク管理・解約用）
 */
export async function createPortalSession() {
  return createPortalSessionDAL();
}

/**
 * 支払い履歴を取得
 */
export async function getPaymentHistory(limit?: number) {
  return getPaymentHistoryDAL(limit);
}

/**
 * サブスクリプション状態を取得
 */
export async function getSubscriptionStatus() {
  return getSubscriptionStatusDAL();
}

/**
 * 価格情報取得（表示用）
 */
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
