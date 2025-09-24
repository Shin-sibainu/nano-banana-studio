/**
 * Stripe Webhook エンドポイント
 *
 * このファイルはWebhookのメインエントリーポイントです。
 * 実際の処理ロジックは lib/stripe/ に分離されています。
 */

import { headers } from "next/headers";
import Stripe from "stripe";
import {
  handleCheckoutCompleted,
  handleSubscriptionCreated,
  handleSubscriptionUpdate,
  handleInvoicePaymentSucceeded,
} from "@/lib/stripe/webhook-handlers";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!);
const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET!;

/**
 * Stripe Webhook POSTハンドラー
 *
 * 処理フロー:
 * 1. Webhook署名を検証
 * 2. イベントタイプに応じて適切なハンドラーを呼び出し
 * 3. エラーハンドリング
 */
export async function POST(request: Request) {
  try {
    const body = await request.text();
    const signature = (await headers()).get("stripe-signature");

    if (!signature) {
      console.error("Missing stripe-signature header");
      return new Response("Missing signature", { status: 400 });
    }

    let event: Stripe.Event;

    try {
      // Webhook署名を検証
      event = stripe.webhooks.constructEvent(body, signature, webhookSecret);
    } catch (err) {
      console.error("Webhook signature verification failed:", err);
      return new Response("Invalid signature", { status: 400 });
    }

    // デバッグ用ログ（本番環境では削除を検討）
    console.log(`Processing webhook event: ${event.type}`);

    // イベントタイプごとの処理
    switch (event.type) {
      case "checkout.session.completed": {
        const session = event.data.object as Stripe.Checkout.Session;
        await handleCheckoutCompleted(session);
        break;
      }

      case "customer.subscription.created": {
        const subscription = event.data.object as Stripe.Subscription;
        await handleSubscriptionCreated(subscription);
        break;
      }

      case "customer.subscription.updated": {
        const subscription = event.data.object as Stripe.Subscription;

        // カスタマーポータル経由でのキャンセル判定
        if (subscription.cancel_at_period_end) {
          console.log(
            `Subscription scheduled for cancellation at period end: ${subscription.id}`
          );
        } else if (
          subscription.status === "active" &&
          !subscription.cancel_at_period_end
        ) {
          console.log(
            `Subscription reactivated or plan changed: ${subscription.id}`
          );
        }

        await handleSubscriptionUpdate(subscription);
        break;
      }

      case "customer.subscription.deleted": {
        const subscription = event.data.object as Stripe.Subscription;
        console.log(`Subscription deleted: ${subscription.id}`);
        await handleSubscriptionUpdate(subscription);
        break;
      }

      case "invoice.payment_succeeded": {
        const invoice = event.data.object as Stripe.Invoice;
        await handleInvoicePaymentSucceeded(invoice);
        break;
      }

      // カスタマーポータル関連のイベント
      case "payment_method.attached":
      case "payment_method.detached": {
        const paymentMethod = event.data.object as Stripe.PaymentMethod;
        const eventType =
          event.type === "payment_method.attached" ? "追加" : "削除";
        console.log(
          `Payment method ${eventType}: ${paymentMethod.id} for customer ${paymentMethod.customer}`
        );
        // 必要に応じてDBに記録
        break;
      }

      case "customer.updated": {
        const customer = event.data.object as Stripe.Customer;
        console.log(`Customer updated: ${customer.id}`);
        // デフォルト支払い方法の変更などを処理
        if (customer.invoice_settings?.default_payment_method) {
          console.log(
            `Default payment method updated: ${customer.invoice_settings.default_payment_method}`
          );
        }
        break;
      }

      // 支払い失敗・トライアル関連
      case "invoice.payment_failed": {
        const invoice = event.data.object as Stripe.Invoice;
        console.log(`Invoice payment failed for ${invoice.customer_email}`);
        // TODO: 支払い失敗時の処理（メール通知、クレジット停止など）
        break;
      }

      case "customer.subscription.trial_will_end": {
        const subscription = event.data.object as Stripe.Subscription;
        console.log(`Trial ending soon for subscription ${subscription.id}`);
        // TODO: トライアル終了前の通知
        break;
      }

      default:
        console.log(`Unhandled event type: ${event.type}`);
    }

    return new Response(null, { status: 200 });
  } catch (error) {
    console.error("Webhook processing error:", error);

    // Stripeに再試行を促すため、500エラーを返す
    return new Response("Webhook handler failed", { status: 500 });
  }
}
