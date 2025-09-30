import { stripe } from "@/lib/stripe/server";
import { requireAuth, getAuthenticatedUser } from "./auth";
import { getUserProfile, updateUserProfile } from "./user";

export interface CheckoutSessionData {
  sessionId?: string;
  url?: string;
  error?: string;
}

/**
 * Stripeチェックアウトセッション作成
 */
export async function createCheckoutSession(
  priceId: string,
  mode: "payment" | "subscription"
): Promise<CheckoutSessionData> {
  try {
    // 認証を要求
    const user = await requireAuth();

    if (!user.email) {
      return {
        error: "メールアドレスが設定されていません",
      };
    }

    // Stripe Checkout Session作成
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
      success_url: `${process.env.NEXT_PUBLIC_APP_URL}/dashboard?payment=success&session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${process.env.NEXT_PUBLIC_APP_URL}/pricing?payment=cancelled`,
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

    return {
      sessionId: session.id,
      url: session.url || undefined,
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

/**
 * カスタマーポータルセッション作成
 */
export async function createPortalSession(): Promise<{
  url?: string;
  error?: string;
}> {
  try {
    const user = await requireAuth();

    // ユーザーのStripe顧客IDを取得
    const profile = await getUserProfile(user.id);

    if (!profile?.stripe_customer_id) {
      return {
        error: "顧客情報が見つかりません",
      };
    }

    const session = await stripe.billingPortal.sessions.create({
      customer: profile.stripe_customer_id,
      return_url: `${process.env.NEXT_PUBLIC_APP_URL}/dashboard/settings`,
    });

    return {
      url: session.url,
    };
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

/**
 * 支払い履歴を取得
 */
export async function getPaymentHistory(limit = 10) {
  try {
    const user = await getAuthenticatedUser();

    if (!user) {
      return { payments: [], error: null };
    }

    const profile = await getUserProfile(user.id);

    if (!profile?.stripe_customer_id) {
      return { payments: [], error: null };
    }

    const payments = await stripe.paymentIntents.list({
      customer: profile.stripe_customer_id,
      limit,
    });

    return {
      payments: payments.data,
      error: null,
    };
  } catch (error) {
    console.error("Payment history fetch error:", error);
    return {
      payments: [],
      error:
        error instanceof Error
          ? error.message
          : "支払い履歴の取得に失敗しました",
    };
  }
}

/**
 * サブスクリプション状態を取得
 */
export async function getSubscriptionStatus() {
  try {
    const user = await getAuthenticatedUser();

    if (!user) {
      return {
        hasSubscription: false,
        subscription: null,
        error: null,
      };
    }

    const profile = await getUserProfile(user.id);

    if (!profile?.stripe_customer_id) {
      return {
        hasSubscription: false,
        subscription: null,
        error: null,
      };
    }

    const subscriptions = await stripe.subscriptions.list({
      customer: profile.stripe_customer_id,
      status: "active",
      limit: 1,
    });

    return {
      hasSubscription: subscriptions.data.length > 0,
      subscription: subscriptions.data[0] || null,
      error: null,
    };
  } catch (error) {
    console.error("Subscription status fetch error:", error);
    return {
      hasSubscription: false,
      subscription: null,
      error:
        error instanceof Error
          ? error.message
          : "サブスクリプション状態の取得に失敗しました",
    };
  }
}
