"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { createCheckoutSession } from "@/app/actions/stripe";
import { getStripe } from "@/lib/stripe/client";
import { AuthDialog } from "@/components/AuthDialog";
import { createClient } from "@/lib/supabase/client";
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

const pricingPlans = [
  {
    name: "テンプレートのみ",
    description: "すぐに開発を始めたい方向け",
    price: "¥24,900",
    originalPrice: null,
    popular: false,
    // Stripe価格ID（環境変数から取得、またはダミー値）
    stripePriceId:
      process.env.NEXT_PUBLIC_STRIPE_PRICE_ID_TEMPLATE ||
      "price_template_placeholder",
    paymentMode: "payment" as const, // 買い切り
    features: [
      "🚀 フルテンプレート提供",
      "💻 Next.js 14 + TypeScript",
      "🔐 Supabase認証・DB完備",
      "💳 Stripe決済システム",
      "🎨 50+ プレミアムコンポーネント",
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
    name: "使い方ガイド付き",
    description: "確実に成功させたい方向け",
    price: "¥29,800",
    originalPrice: "¥39,800",
    popular: true,
    // Stripe価格ID（環境変数から取得、またはダミー値）
    stripePriceId:
      process.env.NEXT_PUBLIC_STRIPE_PRICE_ID_GUIDE ||
      "price_guide_placeholder",
    paymentMode: "payment" as const, // 買い切り
    features: [
      "✨ テンプレートのみプランの全機能",
      "🎬 1時間の詳細動画解説",
      "📖 完全セットアップガイド",
      "📚 コンポーネント使用例集",
      "🔧 カスタマイズ方法解説",
      "💡 ベストプラクティス集",
      "📧 30日間メールサポート",
      "🎯 実装のコツとテクニック",
      "🚀 最速デプロイ手順書",
      "💰 収益化戦略ガイド",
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

export function PricingSection() {
  const router = useRouter();
  const [loadingPlan, setLoadingPlan] = useState<string | null>(null);
  const [authDialogOpen, setAuthDialogOpen] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState<
    (typeof pricingPlans)[0] | null
  >(null);
  const [pendingCheckout, setPendingCheckout] = useState<
    (typeof pricingPlans)[0] | null
  >(null);
  const supabase = createClient();

  // 認証状態の監視とlocalStorageからの復元
  useEffect(() => {
    // ページ読み込み時にlocalStorageから保留中のプランを確認
    const storedPlan = localStorage.getItem("pendingCheckoutPlan");
    if (storedPlan) {
      const plan = JSON.parse(storedPlan);
      // ユーザーが認証済みか確認
      if (supabase) {
        supabase.auth.getUser().then(({ data: { user } }) => {
          if (user) {
            // 認証済みなら即座にチェックアウト実行
            handleCheckout(plan);
            localStorage.removeItem("pendingCheckoutPlan");
          }
        });
      }
    }

    const authListener = supabase?.auth.onAuthStateChange(
      (event, session) => {
        if (event === "SIGNED_IN") {
          // 認証完了時、localStorageから保留中のプランを確認
          const storedPlan = localStorage.getItem("pendingCheckoutPlan");
          if (storedPlan) {
            const plan = JSON.parse(storedPlan);
            handleCheckout(plan);
            localStorage.removeItem("pendingCheckoutPlan");
          } else if (pendingCheckout) {
            // またはstateに保留中のプランがある場合
            handleCheckout(pendingCheckout);
            setPendingCheckout(null);
          }
        }
      }
    );

    return () => {
      authListener?.data.subscription.unsubscribe();
    };
  }, [pendingCheckout]);

  // Stripe Checkout処理
  const handleCheckout = async (plan: (typeof pricingPlans)[0]) => {
    try {
      setLoadingPlan(plan.name);

      // 認証チェック
      const {
        data: { user },
      } = await supabase!.auth.getUser();

      if (!user) {
        // 未認証の場合は認証ダイアログを表示
        setSelectedPlan(plan);
        setPendingCheckout(plan); // 認証後に実行するプランを保存
        // OAuth認証でリダイレクトされる場合のためにlocalStorageにも保存
        localStorage.setItem("pendingCheckoutPlan", JSON.stringify(plan));
        setAuthDialogOpen(true);
        setLoadingPlan(null);
        return;
      }

      // Stripe Checkout Session作成
      const result = await createCheckoutSession(
        plan.stripePriceId,
        plan.paymentMode
      );

      if (result.error) {
        // エラー表示（本番環境ではToastなどで表示）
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

  // 認証後のチェックアウト再実行
  const handleAuthSuccess = async () => {
    setAuthDialogOpen(false);
    if (selectedPlan) {
      await handleCheckout(selectedPlan);
      setSelectedPlan(null);
    }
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
              特別価格で提供中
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
                    <div className="flex items-baseline gap-2">
                      <span className="text-4xl font-bold">{plan.price}</span>
                      {plan.originalPrice && (
                        <span className="text-lg text-muted-foreground line-through">
                          {plan.originalPrice}
                        </span>
                      )}
                    </div>
                    {plan.originalPrice && (
                      <div className="text-sm text-green-600 font-semibold">
                        30%オフ 期間限定
                      </div>
                    )}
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
                    onClick={() => handleCheckout(plan)}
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

        {/* Testimonials */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h3 className="text-2xl font-bold mb-8">開発者の声</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.4 + index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -5, scale: 1.02 }}
                className="group"
              >
                <Card className="relative overflow-hidden border-border/50 bg-background/50 backdrop-blur-sm hover:shadow-xl hover:shadow-orange-500/10 transition-all duration-300 h-full">
                  {/* Background Effects */}
                  <div className="absolute inset-0 -z-10">
                    <div
                      className={`absolute inset-0 bg-gradient-to-br from-${
                        testimonial.gradient.split(" ")[1]
                      }/5 to-${
                        testimonial.gradient.split(" ")[3]
                      }/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300`}
                    ></div>
                    <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808008_1px,transparent_1px),linear-gradient(to_bottom,#80808008_1px,transparent_1px)] bg-[size:16px_16px]"></div>
                  </div>

                  <CardContent className="p-6 text-center relative z-10">
                    {/* Avatar */}
                    <div className="relative mb-4">
                      <div
                        className={`absolute inset-0 rounded-full blur-lg opacity-0 group-hover:opacity-30 transition-opacity duration-300 bg-gradient-to-r ${testimonial.gradient}`}
                      ></div>
                      <div
                        className={`relative w-16 h-16 mx-auto rounded-full flex items-center justify-center transition-all duration-300 group-hover:bg-gradient-to-r group-hover:text-white bg-muted ${testimonial.gradient}`}
                      >
                        <span className="text-2xl group-hover:scale-110 transition-transform duration-200">
                          {testimonial.avatar}
                        </span>
                      </div>
                    </div>

                    {/* Quote */}
                    <p className="text-sm mb-4 italic text-muted-foreground group-hover:text-foreground transition-colors duration-300">
                      &ldquo;{testimonial.text}&rdquo;
                    </p>

                    {/* Author Info */}
                    <div className="text-sm">
                      <div className="font-semibold group-hover:text-foreground transition-colors duration-300">
                        {testimonial.author}
                      </div>
                      <div className="text-muted-foreground group-hover:text-muted-foreground/80 transition-colors duration-300">
                        {testimonial.role}
                      </div>
                    </div>

                    {/* Badge */}
                    <div className="mt-4">
                      <div
                        className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-medium border transition-all duration-300 bg-gradient-to-r ${testimonial.gradient.replace(
                          "500",
                          "500/10"
                        )} border-${testimonial.gradient.split(" ")[1]}/20`}
                      >
                        <span className="text-lg">⭐</span>
                        認定ユーザー
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Custom Solution CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <div className="bg-gradient-to-r from-purple-500/10 to-pink-500/10 border border-purple-500/20 rounded-2xl p-8 md:p-12 max-w-4xl mx-auto">
            <h3 className="text-2xl md:text-3xl font-bold mb-4">
              カスタムソリューションが必要ですか？
            </h3>
            <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
              大規模プロジェクトや特別な要件がある場合は、
              専門チームがカスタムソリューションを提供いたします。
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild variant="outline" size="lg" className="border-2">
                <Link href="mailto:contact@speedbuild.dev">お問い合わせ</Link>
              </Button>
              <Button
                asChild
                size="lg"
                className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white border-0"
              >
                <Link href="/consultation">無料相談を予約</Link>
              </Button>
            </div>
          </div>
        </motion.div>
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

      {/* 認証ダイアログ */}
      <AuthDialog
        open={authDialogOpen}
        onOpenChange={(open) => {
          setAuthDialogOpen(open);
          if (!open) {
            // ダイアログを閉じた時、認証状態の変更はuseEffectで監視しているので
            // ここでは何もしない（onAuthStateChangeで処理される）
          }
        }}
        preventRedirect={true} // 決済フローではダッシュボードへのリダイレクトを防ぐ
      />
    </section>
  );
}
