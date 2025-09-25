/**
 * Stripe Webhook イベントハンドラー
 * 各Webhookイベントに対する処理
 */

import Stripe from "stripe";
import { createAdminClient } from "@/lib/supabase/admin";
import {
  findUserByEmail,
  saveSubscriptionAndCredits,
  extractPeriodEnd,
  logSupabaseError,
} from "./webhook-helpers";
import { getPlanNameFromPriceId, getMonthlyCreditsFromPlan } from "./plans";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!);

/**
 * Checkout完了時の処理
 * サブスクリプション登録とクレジット付与を行う
 */
export async function handleCheckoutCompleted(
  session: Stripe.Checkout.Session
) {
  const supabase = createAdminClient();
  if (!supabase) {
    logSupabaseError();
    return;
  }

  const customerEmail =
    session.customer_email || session.customer_details?.email;
  if (!customerEmail) {
    console.error("No customer email found in session");
    return;
  }

  try {
    // サブスクリプションモードの場合
    if (session.mode === "subscription" && session.subscription) {
      const user = await findUserByEmail(supabase, customerEmail);
      if (!user) {
        console.error(`User not found for email: ${customerEmail}`);
        return;
      }

      const subscriptionId = session.subscription as string;
      const subscription = await stripe.subscriptions.retrieve(subscriptionId);

      await saveSubscriptionAndCredits(
        supabase,
        user.id,
        subscription,
        session.customer as string
      );

      console.log(`Successfully processed subscription for ${customerEmail}`);
    } 
    // 単発決済（テンプレート購入）の場合
    else if (session.mode === "payment") {
      await handleTemplatePurchase(session);
    } else {
      console.log(
        `Successfully processed one-time payment for ${customerEmail}`
      );
    }
  } catch (error) {
    console.error("Error processing checkout completion:", error);
  }
}

// テンプレート購入処理
async function handleTemplatePurchase(session: Stripe.Checkout.Session) {
  const supabase = createAdminClient();
  if (!supabase) {
    console.error("Supabase admin client creation failed");
    return;
  }

  const customerEmail =
    session.customer_email || session.customer_details?.email;

  if (!customerEmail) {
    console.error("No customer email found in session");
    return;
  }

  try {
    // メタデータから商品タイプを取得
    const priceId = session.metadata?.priceId;
    let productType = "template"; // デフォルト

    // 価格IDから商品タイプを判定
    if (priceId === process.env.NEXT_PUBLIC_STRIPE_PRICE_ID_GUIDE) {
      productType = "guide";
    }

    // 購入情報をデータベースに保存
    const { data, error } = await supabase
      .from("template_purchases")
      .insert({
        email: customerEmail,
        stripe_session_id: session.id,
        stripe_payment_intent: session.payment_intent as string,
        stripe_customer_id: session.customer as string,
        product_type: productType,
        metadata: {
          amount: session.amount_total,
          currency: session.currency,
          payment_status: session.payment_status,
        },
      })
      .select()
      .single();

    if (error) {
      console.error("Error saving template purchase:", error);
      return;
    }

    console.log(
      `Successfully saved template purchase for ${customerEmail}:`,
      data
    );

    // TODO: 購入確認メールを送信（Resend/SendGrid実装後）
    // await sendPurchaseConfirmationEmail(customerEmail, data);

    // TODO: 管理者に通知
    // await notifyAdmin(customerEmail, productType);

  } catch (error) {
    console.error("Error processing template purchase:", error);
  }
}

/**
 * サブスクリプション作成時の処理
 * customer.subscription.createdイベント用
 */
export async function handleSubscriptionCreated(
  subscription: Stripe.Subscription
) {
  const supabase = createAdminClient();
  if (!supabase) {
    logSupabaseError();
    return;
  }

  try {
    console.log("Processing subscription creation:", subscription.id);

    // 顧客情報からメールアドレスを取得
    const customer = await stripe.customers.retrieve(
      subscription.customer as string
    );
    const customerEmail = (customer as Stripe.Customer).email;

    if (!customerEmail) {
      console.error("No customer email found in subscription");
      return;
    }

    const user = await findUserByEmail(supabase, customerEmail);
    if (!user) {
      console.error(`User not found for email: ${customerEmail}`);
      return;
    }

    await saveSubscriptionAndCredits(
      supabase,
      user.id,
      subscription,
      subscription.customer as string
    );

    console.log(`Successfully created subscription for ${customerEmail}`);
  } catch (error) {
    console.error("Error handling subscription creation:", error);
  }
}

/**
 * サブスクリプション更新時の処理
 * ステータス変更やキャンセル時の処理
 * カスタマーポータル経由の変更にも対応
 */
export async function handleSubscriptionUpdate(
  subscription: Stripe.Subscription
) {
  const supabase = createAdminClient();
  if (!supabase) {
    logSupabaseError();
    return;
  }

  try {
    const periodEnd = extractPeriodEnd(subscription);

    // キャンセル予定の場合はcanceled_atも記録
    const canceledAt = subscription.cancel_at_period_end
      ? subscription.cancel_at
      : null;

    const updateData: any = {
      status: subscription.status,
      current_period_end: periodEnd
        ? new Date(periodEnd * 1000).toISOString()
        : null,
      updated_at: new Date().toISOString(),
    };

    // カスタマーポータル経由でのキャンセルの場合
    if (subscription.cancel_at_period_end) {
      updateData.canceled_at = canceledAt
        ? new Date(canceledAt * 1000).toISOString()
        : new Date().toISOString();
    } else if (subscription.status === "active") {
      // キャンセルが取り消された場合
      updateData.canceled_at = null;
    }

    await supabase
      .from("user_subscriptions")
      .update(updateData)
      .eq("stripe_subscription_id", subscription.id);

    // プラン変更の場合は新しいプランIDを取得して更新
    if (subscription.items.data[0]?.price.id) {
      const priceId = subscription.items.data[0].price.id;
      const planName = getPlanNameFromPriceId(priceId);
      const monthlyCredits = getMonthlyCreditsFromPlan(planName);

      // プランIDの更新が必要な場合
      const { data: plans } = await supabase
        .from("subscription_plans")
        .select("id")
        .eq("name", planName)
        .single();

      if (plans) {
        // 現在のサブスクリプション情報を取得してユーザーIDを取得
        const { data: currentSub } = await supabase
          .from("user_subscriptions")
          .select("user_id, plan_id")
          .eq("stripe_subscription_id", subscription.id)
          .single();

        if (currentSub) {
          // プランIDを更新
          await supabase
            .from("user_subscriptions")
            .update({ plan_id: plans.id })
            .eq("stripe_subscription_id", subscription.id);

          // プランが実際に変更された場合（アップグレード/ダウングレード）
          if (currentSub.plan_id !== plans.id) {
            // 現在のクレジット情報を取得
            const { data: currentCredits } = await supabase
              .from("user_credits")
              .select("*")
              .eq("user_id", currentSub.user_id)
              .single();

            if (currentCredits) {
              // プラン変更時は即座に新プランのクレジットに更新
              // 新しい期間終了日を取得（SubscriptionItemから）
              const newPeriodEnd =
                subscription.items.data[0]?.current_period_end;

              const { error } = await supabase
                .from("user_credits")
                .update({
                  current_credits: monthlyCredits,
                  last_reset_date: new Date().toISOString(),
                  next_reset_date: newPeriodEnd
                    ? new Date(newPeriodEnd * 1000).toISOString()
                    : periodEnd
                    ? new Date(periodEnd * 1000).toISOString()
                    : null,
                  updated_at: new Date().toISOString(),
                })
                .eq("user_id", currentSub.user_id);

              if (!error) {
                // クレジット取引履歴に記録
                await supabase.from("credit_transactions").insert({
                  user_id: currentSub.user_id,
                  type: "plan_change",
                  amount:
                    monthlyCredits - (currentCredits.current_credits || 0),
                  balance_after: monthlyCredits,
                  description: `プラン変更 - ${planName}プランへ`,
                  created_at: new Date().toISOString(),
                });

                console.log(
                  `Credits updated for plan change: ${planName} (${monthlyCredits} credits)`
                );
              }
            }
          }
        }
      }
    }

    console.log(
      `Updated subscription status for ${subscription.id}: ${
        subscription.status
      }${
        subscription.cancel_at_period_end ? " (will cancel at period end)" : ""
      }`
    );
  } catch (error) {
    console.error("Error updating subscription:", error);
  }
}

/**
 * インボイス支払い成功時の処理
 * サブスクリプションの月次更新時にクレジットをリセット
 */
export async function handleInvoicePaymentSucceeded(invoice: Stripe.Invoice) {
  console.log(`Invoice payment succeeded for ${invoice.customer_email}`);
  // デバッグ用：受信したインボイスの構造を確認
  if (process.env.NODE_ENV === "development") {
    console.log("Invoice data:", {
      id: invoice.id,
      customer_email: invoice.customer_email,
      subscription: (invoice as any).subscription,
      lines_subscription: invoice.lines?.data[0]?.subscription,
    });
  }

  const supabase = createAdminClient();
  if (!supabase) {
    logSupabaseError();
    return;
  }

  // サブスクリプションのインボイスかチェック
  // 実際のAPIレスポンスにはsubscriptionフィールドが存在するが、TypeScriptの型定義に含まれていない
  const invoiceData = invoice as any;

  // invoice.linesからサブスクリプションIDを取得（Stripe APIの標準的な方法）
  const subscriptionId =
    invoiceData.subscription ||
    invoice.lines?.data[0]?.subscription ||
    (invoice.lines?.data[0] as any)?.subscription;

  if (!subscriptionId) {
    console.log("Not a subscription invoice, skipping credit reset");
    return;
  }

  try {
    // サブスクリプション情報を取得
    const subscription = await stripe.subscriptions.retrieve(
      subscriptionId as string
    );

    // ユーザーを検索
    const customerEmail = invoice.customer_email;
    if (!customerEmail) {
      console.error("No customer email in invoice");
      return;
    }

    const user = await findUserByEmail(supabase, customerEmail);
    if (!user) {
      console.error(`User not found for email: ${customerEmail}`);
      return;
    }

    // プラン情報を取得
    const priceId = subscription.items.data[0]?.price.id;
    const planName = getPlanNameFromPriceId(priceId);
    const monthlyCredits = getMonthlyCreditsFromPlan(planName);

    // 現在のクレジット情報を取得
    const { data: currentCredits } = await supabase
      .from("user_credits")
      .select("*")
      .eq("user_id", user.id)
      .single();

    if (currentCredits) {
      // 月次更新：クレジットをリセット
      const { error } = await supabase
        .from("user_credits")
        .update({
          current_credits: monthlyCredits,
          last_reset_date: new Date().toISOString(),
          next_reset_date: new Date(
            Date.now() + 30 * 24 * 60 * 60 * 1000
          ).toISOString(),
          updated_at: new Date().toISOString(),
        })
        .eq("user_id", user.id);

      if (error) {
        console.error("Error resetting credits:", error);
      } else {
        console.log(
          `Credits reset for ${customerEmail}: ${monthlyCredits} credits`
        );

        // クレジット取引履歴に記録
        await supabase.from("credit_transactions").insert({
          user_id: user.id,
          type: "monthly_reset",
          amount: monthlyCredits,
          balance_after: monthlyCredits,
          description: `月次更新 - ${planName}プラン`,
          created_at: new Date().toISOString(),
        });
      }
    }
  } catch (error) {
    console.error("Error handling invoice payment:", error);
  }
}
