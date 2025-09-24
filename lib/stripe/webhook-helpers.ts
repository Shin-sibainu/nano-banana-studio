/**
 * Stripe Webhook ヘルパー関数
 * Webhookハンドラーで使用する共通関数
 */

import Stripe from "stripe";
import {
  getPlanNameFromPriceId,
  getMonthlyCreditsFromPlan,
  getPlanIdFromName,
} from "./plans";

/**
 * メールアドレスからユーザーを検索
 */
export async function findUserByEmail(supabase: any, email: string) {
  const { data: users } = await supabase.auth.admin.listUsers();
  return users.users.find((u: any) => u.email === email);
}

/**
 * サブスクリプションから期間情報を抽出
 */
export function extractPeriods(subscription: Stripe.Subscription) {
  // SubscriptionItemレベルで現在の期間情報を取得
  const subscriptionItem = subscription.items.data[0];

  // current_period_start/endはSubscriptionItemに存在
  // TypeScriptの型定義が不完全な場合は、anyでキャスト
  const periodStart =
    (subscriptionItem as any)?.current_period_start ||
    subscription.billing_cycle_anchor ||
    subscription.start_date ||
    subscription.created ||
    Math.floor(Date.now() / 1000);

  const periodEnd =
    (subscriptionItem as any)?.current_period_end ||
    subscription.cancel_at ||
    (subscription.billing_cycle_anchor
      ? subscription.billing_cycle_anchor + 30 * 24 * 60 * 60
      : Math.floor(Date.now() / 1000) + 30 * 24 * 60 * 60);

  return { periodStart, periodEnd };
}

/**
 * サブスクリプションから期間終了日を抽出
 */
export function extractPeriodEnd(
  subscription: Stripe.Subscription
): number | null {
  // SubscriptionItemレベルで現在の期間終了日を取得
  const subscriptionItem = subscription.items.data[0];

  // 終了日の優先順位: SubscriptionItem.current_period_end > cancel_at > canceled_at > ended_at
  return (
    (subscriptionItem as any)?.current_period_end ||
    subscription.cancel_at ||
    subscription.canceled_at ||
    subscription.ended_at ||
    null
  );
}

/**
 * サブスクリプションとクレジット情報を保存
 */
export async function saveSubscriptionAndCredits(
  supabase: any,
  userId: string,
  subscription: Stripe.Subscription,
  customerId: string
) {
  const priceId = subscription.items.data[0]?.price.id;
  const planName = getPlanNameFromPriceId(priceId);
  const monthlyCredits = getMonthlyCreditsFromPlan(planName);
  const { periodStart, periodEnd } = extractPeriods(subscription);

  // まず、stripe_customer_idをprofilesテーブルに保存
  const { error: profileError } = await supabase
    .from("profiles")
    .update({
      stripe_customer_id: customerId,
      updated_at: new Date().toISOString()
    })
    .eq("id", userId);

  if (profileError) {
    console.error("Error updating profile with stripe_customer_id:", profileError);
    // エラーがあっても処理を続行
  }

  // プランIDを取得（subscription_plansテーブルから）
  const { data: planData } = await supabase
    .from("subscription_plans")
    .select("id")
    .eq("name", planName)
    .single();

  if (!planData) {
    console.error(`Plan not found for name: ${planName}`);
    throw new Error(`Plan not found: ${planName}`);
  }

  // サブスクリプション情報を保存
  const subscriptionData = {
    user_id: userId,
    plan_id: planData.id,
    stripe_subscription_id: subscription.id,
    status: subscription.status,
    current_period_start: new Date(periodStart * 1000).toISOString(),
    current_period_end: new Date(periodEnd * 1000).toISOString(),
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  };

  // まず既存のサブスクリプションを確認
  const { data: existingSub } = await supabase
    .from("user_subscriptions")
    .select("id")
    .eq("user_id", userId)
    .single();

  let subError;
  if (existingSub) {
    // 既存のサブスクリプションを更新
    const { error } = await supabase
      .from("user_subscriptions")
      .update(subscriptionData)
      .eq("user_id", userId);
    subError = error;
  } else {
    // 新規サブスクリプションを作成
    const { error } = await supabase
      .from("user_subscriptions")
      .insert(subscriptionData);
    subError = error;
  }

  if (subError) {
    console.error("Error saving subscription:", subError);
    throw subError;
  }

  // クレジット情報を保存/更新
  await updateUserCredits(supabase, userId, monthlyCredits, periodEnd);
}

/**
 * ユーザーのクレジット情報を更新
 */
export async function updateUserCredits(
  supabase: any,
  userId: string,
  monthlyCredits: number,
  periodEnd: number
) {
  const { data: existingCredits } = await supabase
    .from("user_credits")
    .select("*")
    .eq("user_id", userId)
    .single();

  if (existingCredits) {
    // 既存のクレジット情報を更新
    await supabase
      .from("user_credits")
      .update({
        current_credits: monthlyCredits,
        next_reset_date: new Date(periodEnd * 1000).toISOString(),
        last_reset_date: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      })
      .eq("user_id", userId);
  } else {
    // 新規クレジット情報を作成
    await supabase.from("user_credits").insert({
      user_id: userId,
      current_credits: monthlyCredits,
      bonus_credits: 0,
      next_reset_date: new Date(periodEnd * 1000).toISOString(),
      last_reset_date: new Date().toISOString(),
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    });
  }
}

/**
 * Supabaseエラーメッセージをログ出力
 */
export function logSupabaseError() {
  console.error(
    "Supabase client not available - Please set SUPABASE_SERVICE_ROLE_KEY in .env.local"
  );
}
