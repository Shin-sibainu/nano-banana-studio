import { headers } from "next/headers";
import Stripe from "stripe";
import { createAdminClient } from "@/lib/supabase/admin";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!);

const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET!;

export async function POST(request: Request) {
  try {
    const body = await request.text();
    const signature = (await headers()).get("stripe-signature")!;

    let event: Stripe.Event;

    try {
      // Webhook署名を検証
      event = stripe.webhooks.constructEvent(body, signature, webhookSecret);
    } catch (err) {
      console.error("Webhook signature verification failed:", err);
      return new Response("Invalid signature", { status: 400 });
    }

    // イベントタイプごとの処理
    switch (event.type) {
      case "checkout.session.completed": {
        const session = event.data.object as Stripe.Checkout.Session;

        // 決済完了時の処理
        await handleCheckoutCompleted(session);
        break;
      }

      case "customer.subscription.updated":
      case "customer.subscription.deleted": {
        const subscription = event.data.object as Stripe.Subscription;

        // サブスクリプション更新時の処理
        await handleSubscriptionUpdate(subscription);
        break;
      }

      default:
        console.log(`Unhandled event type: ${event.type}`);
    }

    return new Response(null, { status: 200 });
  } catch (error) {
    console.error("Webhook error:", error);
    return new Response("Webhook handler failed", { status: 500 });
  }
}

// 決済完了時の処理
async function handleCheckoutCompleted(session: Stripe.Checkout.Session) {
  const supabase = createAdminClient();

  if (!supabase) {
    console.error("Supabase client not available");
    return;
  }

  const customerEmail =
    session.customer_email || session.customer_details?.email;

  if (!customerEmail) {
    console.error("No customer email found in session");
    return;
  }

  try {
    // 既存ユーザーか確認
    const { data: existingUser } = await supabase
      .from("profiles")
      .select("id")
      .eq("email", customerEmail)
      .single();

    if (!existingUser) {
      // 新規ユーザーの場合、アカウントを作成
      const randomPassword = generateRandomPassword();

      // Supabase Admin APIを使用してユーザーを作成
      const { data: newUser, error: createError } =
        await supabase.auth.admin.createUser({
          email: customerEmail,
          password: randomPassword,
          email_confirm: true, // メール確認をスキップ
          user_metadata: {
            stripe_customer_id: session.customer as string,
            purchased_price_id: session.metadata?.priceId,
            purchase_date: new Date().toISOString(),
          },
        });

      if (createError) {
        console.error("Failed to create user:", createError);
        return;
      }

      // プロフィールレコードを作成
      await supabase.from("profiles").insert({
        id: newUser.user.id,
        email: customerEmail,
        stripe_customer_id: session.customer as string,
        subscription_status:
          session.mode === "subscription" ? "active" : "purchased",
        purchased_products: [session.metadata?.priceId],
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      });

      // パスワードリセットメールを送信（ユーザーが自分でパスワード設定）
      await sendWelcomeEmail(customerEmail, randomPassword);
    } else {
      // 既存ユーザーの場合、購入情報を更新
      const { data: profile } = await supabase
        .from("profiles")
        .select("purchased_products")
        .eq("email", customerEmail)
        .single();

      const currentProducts = profile?.purchased_products || [];
      const newProducts = [...currentProducts, session.metadata?.priceId];

      await supabase
        .from("profiles")
        .update({
          stripe_customer_id: session.customer as string,
          subscription_status:
            session.mode === "subscription" ? "active" : "purchased",
          purchased_products: newProducts,
          updated_at: new Date().toISOString(),
        })
        .eq("email", customerEmail);
    }

    console.log(`Successfully processed payment for ${customerEmail}`);
  } catch (error) {
    console.error("Error processing checkout completion:", error);
  }
}

// サブスクリプション更新時の処理
async function handleSubscriptionUpdate(subscription: Stripe.Subscription) {
  const supabase = createAdminClient();

  if (!supabase) {
    console.error("Supabase client not available");
    return;
  }

  try {
    // サブスクリプションの終了日を計算
    // current_period_endはsubscription.items.data[0]から取得
    let subscriptionEndDate = null;
    
    // アクティブなサブスクリプションの場合、現在の期間終了日を使用
    if (subscription.items && subscription.items.data && subscription.items.data[0]) {
      const subscriptionItem = subscription.items.data[0] as any; // 型定義が不完全な場合のため
      if (subscriptionItem.current_period_end) {
        subscriptionEndDate = new Date(subscriptionItem.current_period_end * 1000).toISOString();
      }
    }
    
    // キャンセル予定がある場合はcancel_atを優先
    if (subscription.cancel_at) {
      subscriptionEndDate = new Date(subscription.cancel_at * 1000).toISOString();
    }

    await supabase
      .from("profiles")
      .update({
        subscription_status: subscription.status,
        subscription_end_date: subscriptionEndDate,
        updated_at: new Date().toISOString(),
      })
      .eq("stripe_customer_id", subscription.customer as string);

    console.log(
      `Updated subscription status for customer ${subscription.customer}`
    );
  } catch (error) {
    console.error("Error updating subscription:", error);
  }
}

// ランダムパスワード生成
function generateRandomPassword(): string {
  const length = 16;
  const charset =
    "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*";
  let password = "";
  for (let i = 0; i < length; i++) {
    password += charset.charAt(Math.floor(Math.random() * charset.length));
  }
  return password;
}

// ウェルカムメール送信（実装は別途必要）
async function sendWelcomeEmail(email: string, temporaryPassword: string) {
  // TODO: メール送信サービス（SendGrid、Resend等）を使用して実装
  console.log(`Welcome email would be sent to ${email}`);
  // メール内容：
  // - 購入のお礼
  // - アカウント情報（メールアドレス、一時パスワード）
  // - ダッシュボードへのログインリンク
  // - パスワード変更の案内
}
