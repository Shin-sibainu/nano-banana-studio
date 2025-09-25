import Stripe from "stripe";
import { createAdminClient } from "@/lib/supabase/admin";

/**
 * テンプレート購入の決済完了処理
 */
export async function handleTemplatePurchaseCompleted(
  session: Stripe.Checkout.Session
) {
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