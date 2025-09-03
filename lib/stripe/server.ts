import Stripe from "stripe";

// Stripeサーバーサイドクライアント
export const stripe = new Stripe(
  process.env.STRIPE_SECRET_KEY || "sk_test_placeholder",
  {
    apiVersion: "2025-08-27.basil",
    typescript: true,
  }
);

// Stripe環境変数が設定されているか確認
export const isStripeConfigured = () => {
  return !!(
    process.env.STRIPE_SECRET_KEY &&
    process.env.STRIPE_SECRET_KEY !== "sk_test_placeholder"
  );
};
