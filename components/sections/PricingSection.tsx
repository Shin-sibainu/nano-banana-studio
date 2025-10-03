"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { createCheckoutSession } from "@/app/actions/stripe";
import { getStripe } from "@/lib/stripe/client";
import {
  Check,
  Github,
  FileVideo2,
  Zap,
  Crown,
  Rocket,
  Star,
  ArrowRight,
  Clock,
  Shield,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import Link from "next/link";

interface PricingSectionProps {
  templatePriceId: string;
  guidePriceId: string;
}

const createPricingPlans = (templatePriceId: string, guidePriceId: string) => [
  {
    name: "スタートアップテンプレート",
    description: "すぐに開発を始めたい方向け",
    price: "¥49,800",
    discountedPrice: "¥34,900",
    discountPercent: "30%OFF",
    popular: false,
    stripePriceId: templatePriceId,
    paymentMode: "payment" as const, // 買い切り
    features: [
      "🚀 フルテンプレート提供",
      "💻 Next.js 15 + TypeScript",
      "🔐 Supabase認証・DB完備",
      "💳 Stripe決済システム",
      "📊 ダッシュボードテンプレート",
      "🌙 ダークモード対応",
      "📱 レスポンシブデザイン",
      "⚡ パフォーマンス最適化",
      "🔄 生涯アップデート",
    ],
    icon: <Rocket className="h-6 w-6" />,
    cta: "今すぐ購入",
    ctaVariant: "outline" as const,
    gradient: "from-blue-500 to-cyan-500",
    bgGradient: "from-blue-500/5 to-cyan-500/5",
    borderColor: "border-blue-500/20",
  },
  {
    name: "完全マスターパック",
    description: "確実に成功させたい方向け",
    price: "¥59,800",
    discountedPrice: "¥39,800",
    discountPercent: "33%OFF",
    popular: true,
    stripePriceId: guidePriceId,
    paymentMode: "payment" as const, // 買い切り
    features: [
      "✨ スタートアップテンプレートの全機能",
      "🎬 1時間の詳細動画解説",
      "📖 完全セットアップガイド",
      "🔧 カスタマイズ方法解説",
      "💡 ベストプラクティス集",
      "📧 30日間メールサポート",
      "🎯 実装のコツとテクニック",
      "🚀 最速デプロイ手順書",
      "💰 実際のアプリの実例紹介",
    ],
    icon: <Crown className="h-6 w-6" />,
    cta: "今すぐ購入",
    ctaVariant: "default" as const,
    gradient: "from-orange-500 to-red-500",
    bgGradient: "from-orange-500/10 to-red-500/10",
    borderColor: "border-orange-500/30",
  },
];

const testimonials = [
  {
    text: "開発時間が90%短縮されました！",
    author: "田中太郎",
    role: "スタートアップCTO",
    avatar: "👨‍💼",
    gradient: "from-blue-500 to-cyan-500",
  },
  {
    text: "1週間でMVPをリリースできました",
    author: "佐藤美咲",
    role: "フリーランス開発者",
    avatar: "👩‍💻",
    gradient: "from-green-500 to-emerald-500",
  },
  {
    text: "コードの品質が素晴らしい",
    author: "山田健一",
    role: "シニアエンジニア",
    avatar: "👨‍🔬",
    gradient: "from-purple-500 to-pink-500",
  },
];

export function PricingSection({
  templatePriceId,
  guidePriceId,
}: PricingSectionProps) {
  const router = useRouter();
  const [loadingPlan, setLoadingPlan] = useState<string | null>(null);
  const [emailDialogOpen, setEmailDialogOpen] = useState(false);
  const [email, setEmail] = useState("");

  const pricingPlans = createPricingPlans(templatePriceId, guidePriceId);

  const [selectedPlan, setSelectedPlan] = useState<
    (typeof pricingPlans)[0] | null
  >(null);

  // Stripe Checkout処理（認証不要）
  const handleCheckout = async (
    plan: (typeof pricingPlans)[0],
    customerEmail?: string
  ) => {
    try {
      setLoadingPlan(plan.name);

      // メールアドレスを含めてCheckout Session作成
      const result = await createCheckoutSession(
        plan.stripePriceId!,
        plan.paymentMode,
        customerEmail // メールアドレスを渡す
      );

      if (result.error) {
        console.error("Checkout error:", result.error);
        alert(result.error);
        setLoadingPlan(null);
        return;
      }

      if (result.sessionId) {
        // Stripe Checkoutへリダイレクト
        const stripe = await getStripe();
        if (stripe) {
          await stripe.redirectToCheckout({ sessionId: result.sessionId });
        }
      }
    } catch (error) {
      console.error("Checkout error:", error);
      alert("決済処理中にエラーが発生しました");
    } finally {
      setLoadingPlan(null);
    }
  };

  // 購入ボタンクリック時の処理
  const handlePurchaseClick = (plan: (typeof pricingPlans)[0]) => {
    setSelectedPlan(plan);
    // メールアドレス入力ダイアログを表示（オプション）
    // 直接Stripeに飛ばしてもOK（Stripeでメール入力）
    handleCheckout(plan); // 直接決済へ
  };

  return (
    <section id="pricing" className="py-20 md:py-32 relative overflow-hidden">
      <div className="container max-w-7xl px-4 mx-auto relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center max-w-4xl mx-auto mb-20"
        >
          <div className="inline-flex items-center px-4 py-2 mb-6 bg-gradient-to-r from-orange-500/10 to-red-500/10 border border-orange-500/20 rounded-full">
            <Star className="h-4 w-4 text-orange-500 mr-2" />
            <span className="text-sm font-semibold bg-gradient-to-r from-orange-600 to-red-600 bg-clip-text text-transparent">
              🔥 早期購入者限定30%OFF特典（自動適用中）
            </span>
          </div>

          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 font-heading">
            <span className="bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 dark:from-white dark:via-gray-100 dark:to-white bg-clip-text text-transparent">
              開発時間を
            </span>
            <br />
            <span className="bg-gradient-to-r from-orange-500 via-red-500 to-pink-500 bg-clip-text text-transparent">
              90%短縮
            </span>
          </h2>

          <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
            数週間かかる開発を数時間に短縮。プロダクション対応のテンプレートで、
            <br />
            <span className="font-semibold text-foreground">
              今日からMVP開発を始められます
            </span>
          </p>

          {/* Quick Stats */}
          <div className="flex flex-wrap justify-center gap-8 mb-8">
            {[
              { icon: Clock, value: "5分", label: "セットアップ時間" },
              { icon: Rocket, value: "90%", label: "開発時間短縮" },
              { icon: Shield, value: "100%", label: "本番対応" },
            ].map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4, delay: 0.2 + index * 0.1 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <div className="flex items-center justify-center w-12 h-12 mx-auto mb-2 bg-gradient-to-r from-orange-500 to-red-500 text-white rounded-full">
                  <stat.icon className="h-6 w-6" />
                </div>
                <div className="text-2xl font-bold text-orange-500">
                  {stat.value}
                </div>
                <div className="text-sm text-muted-foreground">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto mb-20 place-items-center">
          {pricingPlans.map((plan, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              viewport={{ once: true }}
              whileHover={{
                scale: plan.popular ? 1.05 : 1.03,
                y: -10,
                transition: { duration: 0.2 },
              }}
              className="group relative w-full max-w-md"
            >
              {/* Popular Badge */}
              {plan.popular && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5, delay: 0.3 }}
                  className="absolute -top-3 left-1/3 bg-gradient-to-r from-orange-500 to-red-500 text-white text-sm font-bold px-6 py-2 rounded-full shadow-lg z-30"
                >
                  🔥 人気No.1
                </motion.div>
              )}

              <Card
                className={`border-2 ${plan.borderColor} bg-gradient-to-br ${plan.bgGradient} backdrop-blur-sm h-full relative overflow-hidden shadow-lg`}
              >
                {/* Gradient overlay on hover */}
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${plan.bgGradient} opacity-0 group-hover:opacity-100 transition-opacity duration-300`}
                ></div>

                <CardHeader className="relative z-10 pt-6">
                  <div className="flex items-center gap-3 mb-4">
                    <div
                      className={`p-3 rounded-xl bg-gradient-to-br ${plan.gradient} text-white group-hover:scale-110 transition-transform duration-300`}
                    >
                      {plan.icon}
                    </div>
                    <div>
                      <CardTitle className="text-xl font-bold">
                        {plan.name}
                      </CardTitle>
                      <CardDescription className="text-sm">
                        {plan.description}
                      </CardDescription>
                    </div>
                  </div>

                  <div className="mb-6">
                    {/* 割引表示 */}
                    <div className="flex items-center gap-3 mb-4">
                      <div className="inline-flex items-center px-3 py-1.5 bg-gradient-to-r from-orange-500 to-red-500 text-white text-sm font-bold rounded-full shadow-lg">
                        {plan.discountPercent}
                      </div>
                      <span className="text-lg text-muted-foreground line-through">
                        {plan.price}
                      </span>
                    </div>

                    {/* 割引後価格 */}
                    <div className="flex items-baseline gap-2">
                      <span className="text-5xl font-bold bg-gradient-to-r from-orange-600 to-red-600 bg-clip-text text-transparent">
                        {plan.discountedPrice}
                      </span>
                      <span className="text-muted-foreground">/買い切り</span>
                    </div>
                  </div>
                </CardHeader>

                <CardContent className="relative z-10">
                  <ul className="space-y-3 mb-6">
                    {plan.features.map((feature, i) => (
                      <motion.li
                        key={i}
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.3, delay: 0.5 + i * 0.05 }}
                        viewport={{ once: true }}
                        className="flex gap-3 items-start group-hover:text-foreground transition-colors duration-300"
                      >
                        <Check className="h-4 w-4 text-emerald-500 mt-1 flex-shrink-0" />
                        <span className="text-sm font-medium">{feature}</span>
                      </motion.li>
                    ))}
                  </ul>
                </CardContent>

                <CardFooter className="relative z-10">
                  <Button
                    size="lg"
                    className={`w-full gap-2 transition-all duration-300 ${
                      plan.popular
                        ? "bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 text-white border-0 shadow-lg hover:shadow-xl"
                        : ""
                    }`}
                    variant={plan.ctaVariant}
                    onClick={() => handlePurchaseClick(plan)}
                    disabled={loadingPlan === plan.name}
                  >
                    {loadingPlan === plan.name ? (
                      <>処理中...</>
                    ) : (
                      <>
                        {plan.cta}
                        <ArrowRight className="h-4 w-4" />
                      </>
                    )}
                  </Button>
                </CardFooter>

                {/* Hover effect border */}
                <div
                  className={`absolute inset-0 rounded-lg bg-gradient-to-r ${plan.gradient} opacity-0 group-hover:opacity-10 transition-opacity duration-300 -z-10`}
                ></div>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Background Effects */}
      <div className="absolute inset-0 -z-10 overflow-hidden w-full h-full">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808008_1px,transparent_1px),linear-gradient(to_bottom,#80808008_1px,transparent_1px)] bg-[size:32px_32px] w-full h-full"></div>
        <motion.div
          animate={{
            scale: [1, 1.1, 1],
            opacity: [0.1, 0.2, 0.1],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute top-1/3 -right-1/3 h-[500px] w-[500px] rounded-full bg-gradient-to-br from-orange-500/20 to-red-500/20 blur-[100px]"
        />
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.1, 0.15, 0.1],
          }}
          transition={{
            duration: 12,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 2,
          }}
          className="absolute bottom-1/3 -left-1/3 h-[400px] w-[400px] rounded-full bg-gradient-to-br from-purple-500/20 to-pink-500/20 blur-[100px]"
        />
      </div>
    </section>
  );
}
