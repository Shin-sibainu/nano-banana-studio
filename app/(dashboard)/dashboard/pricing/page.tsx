'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { loadStripe } from '@stripe/stripe-js';
import {
  Check,
  X,
  Zap,
  Sparkles,
  Crown,
  Rocket,
  ArrowRight,
  Badge,
  Shield,
  Clock,
  Users,
  TrendingUp,
  Info
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge as BadgeUI } from '@/components/ui/badge';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { toast } from 'sonner';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { createPlanCheckoutSession } from '@/app/actions/stripe';

// Stripe公開キーを使用してStripeインスタンスを初期化
const stripePromise = loadStripe(process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY!);

const plans = [
  {
    id: 'starter',
    name: 'スターター',
    description: '個人利用や試用に最適',
    icon: Zap,
    color: 'from-blue-500 to-cyan-500',
    borderColor: 'border-blue-500/20',
    monthly: {
      price: 980,
      credits: 10000,
    },
    yearly: {
      price: 9800,
      credits: 120000,
      savings: 1960,
    },
    features: [
      { name: 'AIコンテンツ生成', value: '10,000クレジット/月', included: true },
      { name: 'AI画像生成', value: '基本機能', included: true },
      { name: '基本テンプレート', value: '全て利用可', included: true },
      { name: 'データエクスポート', value: 'CSV形式', included: true },
      { name: 'サポート', value: 'メールサポート', included: true },
      { name: 'API アクセス', value: null, included: false },
      { name: '優先処理', value: null, included: false },
      { name: 'カスタムモデル', value: null, included: false },
    ],
    popular: false,
  },
  {
    id: 'professional',
    name: 'プロフェッショナル',
    description: 'プロフェッショナル向け',
    icon: Crown,
    color: 'from-purple-500 to-pink-500',
    borderColor: 'border-purple-500/20',
    monthly: {
      price: 2980,
      credits: 50000,
    },
    yearly: {
      price: 29800,
      credits: 600000,
      savings: 5960,
    },
    features: [
      { name: 'AIコンテンツ生成', value: '50,000クレジット/月', included: true },
      { name: 'AI画像生成', value: '高度な機能', included: true },
      { name: '全テンプレート', value: 'プロ版含む', included: true },
      { name: 'データエクスポート', value: '全形式対応', included: true },
      { name: 'サポート', value: '優先サポート', included: true },
      { name: 'API アクセス', value: '基本API', included: true },
      { name: '優先処理', value: '高速生成', included: true },
      { name: 'カスタムモデル', value: null, included: false },
    ],
    popular: true,
    badge: 'おすすめ',
  },
  {
    id: 'enterprise',
    name: 'エンタープライズ',
    description: 'チーム・企業向け',
    icon: Rocket,
    color: 'from-orange-500 to-red-500',
    borderColor: 'border-orange-500/20',
    monthly: {
      price: 9800,
      credits: 200000,
    },
    yearly: {
      price: 98000,
      credits: 2400000,
      savings: 19600,
    },
    features: [
      { name: 'AIコンテンツ生成', value: '200,000クレジット/月', included: true },
      { name: 'AI画像生成', value: '全機能利用可', included: true },
      { name: '全テンプレート', value: 'カスタム含む', included: true },
      { name: 'データエクスポート', value: 'API連携', included: true },
      { name: 'サポート', value: '専任担当', included: true },
      { name: 'API アクセス', value: 'フルアクセス', included: true },
      { name: '優先処理', value: '最優先', included: true },
      { name: 'カスタムモデル', value: '専用調整', included: true },
    ],
    popular: false,
  },
];

const stats = [
  { label: 'アクティブユーザー', value: '10,000+', icon: Users },
  { label: 'コンテンツ生成', value: '500万+', icon: TrendingUp },
  { label: '満足度', value: '98%', icon: Shield },
  { label: '平均応答時間', value: '2秒', icon: Clock },
];

export default function PricingPage() {
  const router = useRouter();
  const [billing, setBilling] = useState<'monthly' | 'yearly'>('monthly');
  const [loadingPlan, setLoadingPlan] = useState<string | null>(null);

  const handleSubscribe = async (planId: string) => {
    setLoadingPlan(planId);

    try {
      // Stripe Checkoutセッションを作成
      const result = await createPlanCheckoutSession(
        planId as 'starter' | 'professional' | 'enterprise',
        billing
      );

      if (result.error) {
        toast.error(result.error);
        setLoadingPlan(null);
        return;
      }

      if (!result.sessionId) {
        toast.error('セッション作成に失敗しました');
        setLoadingPlan(null);
        return;
      }

      // Stripeチェックアウトページにリダイレクト
      const stripe = await stripePromise;
      if (!stripe) {
        toast.error('Stripeの初期化に失敗しました');
        setLoadingPlan(null);
        return;
      }

      const { error } = await stripe.redirectToCheckout({
        sessionId: result.sessionId,
      });

      if (error) {
        toast.error(error.message || '決済ページへの移動に失敗しました');
        setLoadingPlan(null);
      }
    } catch (err) {
      console.error('Subscription error:', err);
      toast.error('エラーが発生しました');
      setLoadingPlan(null);
    }
  };

  return (
    <div className="space-y-8">
      {/* Header with gradient */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="relative"
      >
        <div className="absolute inset-0 bg-gradient-to-r from-orange-500/10 to-red-500/10 rounded-2xl blur-3xl" />
        <div className="relative text-center">
          <BadgeUI className="mb-4 border-orange-500/20">
            <Sparkles className="h-3 w-3 mr-1" />
            期間限定20%OFF
          </BadgeUI>
          <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-orange-500 via-red-500 to-pink-500 bg-clip-text text-transparent">
            最適なプランを選択
          </h1>
          <p className="text-lg text-muted-foreground mt-4 max-w-2xl mx-auto">
            あなたのニーズに合わせた柔軟な料金プラン。
            いつでもアップグレード・ダウングレード可能です。
          </p>
        </div>
      </motion.div>

      {/* Stats */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className="grid grid-cols-2 md:grid-cols-4 gap-4"
      >
        {stats.map((stat, index) => (
          <Card key={index} className="border-border/50">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-2xl font-bold">{stat.value}</p>
                  <p className="text-xs text-muted-foreground">{stat.label}</p>
                </div>
                <stat.icon className="h-8 w-8 text-orange-500 opacity-50" />
              </div>
            </CardContent>
          </Card>
        ))}
      </motion.div>

      {/* Billing Toggle */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="flex items-center justify-center gap-4"
      >
        <Label htmlFor="billing" className={billing === 'monthly' ? 'font-semibold' : ''}>
          月払い
        </Label>
        <Switch
          id="billing"
          checked={billing === 'yearly'}
          onCheckedChange={(checked) => setBilling(checked ? 'yearly' : 'monthly')}
        />
        <Label htmlFor="billing" className={billing === 'yearly' ? 'font-semibold' : ''}>
          年払い
          <BadgeUI className="ml-2" variant="secondary">
            2ヶ月分お得
          </BadgeUI>
        </Label>
      </motion.div>

      {/* Pricing Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {plans.map((plan, index) => {
          const Icon = plan.icon;
          const currentPlan = billing === 'monthly' ? plan.monthly : plan.yearly;

          return (
            <motion.div
              key={plan.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
              className="relative"
            >
              {plan.popular && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 z-10">
                  <BadgeUI className="bg-gradient-to-r from-purple-500 to-pink-500 text-white border-0">
                    {plan.badge}
                  </BadgeUI>
                </div>
              )}

              <Card
                className={`relative h-full ${plan.borderColor} ${
                  plan.popular ? 'border-2 shadow-xl' : 'border'
                }`}
              >
                <CardHeader>
                  <div className="flex items-center justify-between mb-2">
                    <Icon className="h-8 w-8" />
                    {plan.popular && (
                      <Crown className="h-5 w-5 text-yellow-500" />
                    )}
                  </div>
                  <CardTitle className="text-2xl">{plan.name}</CardTitle>
                  <CardDescription>{plan.description}</CardDescription>
                </CardHeader>

                <CardContent className="space-y-6">
                  {/* Price */}
                  <div>
                    <div className="flex items-baseline gap-1">
                      <span className="text-4xl font-bold">
                        ¥{currentPlan.price.toLocaleString()}
                      </span>
                      <span className="text-muted-foreground">
                        /{billing === 'monthly' ? '月' : '年'}
                      </span>
                    </div>
                    <p className="text-sm text-muted-foreground mt-1">
                      {currentPlan.credits.toLocaleString()} クレジット
                    </p>
                    {billing === 'yearly' && plan.yearly.savings && (
                      <BadgeUI variant="secondary" className="mt-2">
                        ¥{plan.yearly.savings.toLocaleString()} お得
                      </BadgeUI>
                    )}
                  </div>

                  {/* Features */}
                  <ul className="space-y-3">
                    {plan.features.map((feature, i) => (
                      <li key={i} className="flex items-start gap-2">
                        {feature.included ? (
                          <Check className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                        ) : (
                          <X className="h-5 w-5 text-muted-foreground/50 mt-0.5 flex-shrink-0" />
                        )}
                        <div className="flex-1">
                          <span className={!feature.included ? 'text-muted-foreground/50 line-through' : ''}>
                            {feature.name}
                          </span>
                          {feature.value && (
                            <span className="text-xs text-muted-foreground ml-1">
                              ({feature.value})
                            </span>
                          )}
                        </div>
                      </li>
                    ))}
                  </ul>
                </CardContent>

                <CardFooter>
                  <Button
                    onClick={() => handleSubscribe(plan.id)}
                    disabled={loadingPlan === plan.id}
                    className={`w-full ${
                      plan.popular
                        ? 'bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600'
                        : ''
                    }`}
                    variant={plan.popular ? 'default' : 'outline'}
                    size="lg"
                  >
                    {loadingPlan === plan.id ? (
                      <>処理中...</>
                    ) : (
                      <>
                        プランを選択
                        <ArrowRight className="ml-2 h-4 w-4" />
                      </>
                    )}
                  </Button>
                </CardFooter>
              </Card>
            </motion.div>
          );
        })}
      </div>

      {/* FAQ Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.6 }}
        className="mt-16"
      >
        <Card className="border-border/50">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Info className="h-5 w-5 text-orange-500" />
              よくある質問
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <h3 className="font-semibold mb-2">いつでもプラン変更できますか？</h3>
              <p className="text-sm text-muted-foreground">
                はい、いつでもアップグレード・ダウングレードが可能です。日割り計算で調整されます。
              </p>
            </div>
            <div>
              <h3 className="font-semibold mb-2">クレジットの繰り越しはできますか？</h3>
              <p className="text-sm text-muted-foreground">
                月間クレジットは翌月に繰り越されません。年間プランの場合は年度内で自由に使用できます。
              </p>
            </div>
            <div>
              <h3 className="font-semibold mb-2">無料トライアルはありますか？</h3>
              <p className="text-sm text-muted-foreground">
                新規登録時に14日間の無料トライアル（50クレジット付き）をご利用いただけます。
              </p>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}