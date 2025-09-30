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
import { cn } from '@/lib/utils';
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
      credits: 100,
    },
    yearly: {
      price: 9800,
      credits: 1200,
      savings: 1960,
    },
    features: [
      { name: 'AIコンテンツ生成', value: '100クレジット/月', included: true },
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
      credits: 500,
    },
    yearly: {
      price: 29800,
      credits: 6000,
      savings: 5960,
    },
    features: [
      { name: 'AIコンテンツ生成', value: '500クレジット/月', included: true },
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
      credits: 2000,
    },
    yearly: {
      price: 98000,
      credits: 24000,
      savings: 19600,
    },
    features: [
      { name: 'AIコンテンツ生成', value: '2,000クレジット/月', included: true },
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

interface PricingClientProps {
  userEmail?: string;
}

export default function PricingClient({ userEmail }: PricingClientProps) {
  const router = useRouter();
  const [billing, setBilling] = useState<'monthly' | 'yearly'>('monthly');
  const [loadingPlan, setLoadingPlan] = useState<string | null>(null);

  const handleSubscribe = async (planId: string) => {
    setLoadingPlan(planId);

    try {
      // Stripe Checkoutセッションを作成（ユーザーのメールを自動的に渡す）
      const result = await createPlanCheckoutSession(
        planId as 'starter' | 'professional' | 'enterprise',
        billing,
        userEmail // Google認証済みユーザーのメールを渡す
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
    <div className="space-y-8 pb-12">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="text-center space-y-3 md:space-y-4 px-4"
      >
        <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold bg-gradient-to-r from-orange-500 via-red-500 to-pink-500 bg-clip-text text-transparent">
          料金プラン
        </h1>
        <p className="text-base md:text-lg lg:text-xl text-muted-foreground max-w-2xl mx-auto">
          あなたのニーズに合わせた柔軟なプランをご用意。
          いつでもプラン変更・解約が可能です。
        </p>
      </motion.div>

      {/* Stats */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4"
      >
        {stats.map((stat, index) => (
          <Card key={stat.label} className="border-border/50">
            <CardContent className="p-3 md:p-6">
              <div className="flex flex-col md:flex-row items-start md:items-center gap-2 md:gap-4">
                <div className="p-1.5 md:p-2 rounded-lg bg-gradient-to-br from-orange-500/10 to-red-500/10">
                  <stat.icon className="h-4 w-4 md:h-5 md:w-5 text-orange-500" />
                </div>
                <div>
                  <p className="text-lg md:text-2xl font-bold">{stat.value}</p>
                  <p className="text-[10px] md:text-xs text-muted-foreground">{stat.label}</p>
                </div>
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
        className="flex flex-col sm:flex-row items-center justify-center gap-2 sm:gap-4"
      >
        <Label htmlFor="billing" className={cn(
          "text-sm md:text-base",
          billing === 'monthly' ? 'text-foreground' : 'text-muted-foreground'
        )}>
          月額プラン
        </Label>
        <Switch
          id="billing"
          checked={billing === 'yearly'}
          onCheckedChange={(checked) => setBilling(checked ? 'yearly' : 'monthly')}
        />
        <Label htmlFor="billing" className={cn(
          "text-sm md:text-base",
          billing === 'yearly' ? 'text-foreground' : 'text-muted-foreground'
        )}>
          <span>年額プラン</span>
          <span className="ml-1 sm:ml-2 text-[10px] sm:text-xs text-green-500 font-medium">2ヶ月分お得</span>
        </Label>
      </motion.div>

      {/* Pricing Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
        {plans.map((plan, index) => {
          const Icon = plan.icon;
          const isLoading = loadingPlan === plan.id;
          const currentPlan = billing === 'monthly' ? plan.monthly : plan.yearly;

          return (
            <motion.div
              key={plan.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 * (index + 1) }}
            >
              <Card className={cn(
                'relative h-full transition-all duration-300 md:hover:scale-105',
                plan.popular ? 'border-purple-500/50 shadow-lg shadow-purple-500/10' : 'border-border/50'
              )}>
                {plan.badge && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                    <BadgeUI className="bg-gradient-to-r from-purple-500 to-pink-500 text-white border-0 px-3 py-1">
                      {plan.badge}
                    </BadgeUI>
                  </div>
                )}

                <CardHeader className="space-y-3 md:space-y-4 p-4 md:p-6">
                  <div className="flex items-center justify-between">
                    <div className={`p-2 md:p-3 rounded-xl bg-gradient-to-br ${plan.color} shadow-lg`}>
                      <Icon className="h-5 w-5 md:h-6 md:w-6 text-white" />
                    </div>
                    {plan.popular && (
                      <Badge className="bg-purple-500/10 text-purple-500 border-purple-500/20 text-xs">
                        人気
                      </Badge>
                    )}
                  </div>

                  <div>
                    <CardTitle className="text-xl md:text-2xl">{plan.name}</CardTitle>
                    <CardDescription className="text-sm">{plan.description}</CardDescription>
                  </div>

                  <div className="space-y-1 md:space-y-2">
                    <div className="flex items-baseline gap-1">
                      <span className="text-3xl md:text-4xl font-bold">¥{currentPlan.price.toLocaleString()}</span>
                      <span className="text-sm md:text-base text-muted-foreground">/{billing === 'monthly' ? '月' : '年'}</span>
                    </div>
                    <p className="text-xs md:text-sm text-muted-foreground">
                      {currentPlan.credits.toLocaleString()}クレジット/{billing === 'monthly' ? '月' : '年'}
                    </p>
                    {billing === 'yearly' && plan.yearly.savings && (
                      <p className="text-xs md:text-sm text-green-500 font-medium">
                        ¥{plan.yearly.savings.toLocaleString()}節約
                      </p>
                    )}
                  </div>
                </CardHeader>

                <CardContent className="space-y-3 md:space-y-4 p-4 md:p-6">
                  <div className="space-y-2 md:space-y-3">
                    {plan.features.map((feature) => (
                      <div key={feature.name} className="flex items-start gap-2 md:gap-3">
                        {feature.included ? (
                          <div className="rounded-full p-0.5 md:p-1 bg-green-500/10 mt-0.5 flex-shrink-0">
                            <Check className="h-3 w-3 text-green-500" />
                          </div>
                        ) : (
                          <div className="rounded-full p-0.5 md:p-1 bg-muted mt-0.5 flex-shrink-0">
                            <X className="h-3 w-3 text-muted-foreground" />
                          </div>
                        )}
                        <div className="flex-1">
                          <p className={cn(
                            'text-xs md:text-sm',
                            !feature.included && 'text-muted-foreground'
                          )}>
                            {feature.name}
                            {feature.value && (
                              <span className="text-[10px] md:text-xs text-muted-foreground ml-1">
                                ({feature.value})
                              </span>
                            )}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>

                <CardFooter className="p-4 md:p-6">
                  <Button
                    className={cn(
                      'w-full',
                      plan.popular
                        ? 'bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600'
                        : ''
                    )}
                    size="lg"
                    onClick={() => handleSubscribe(plan.id)}
                    disabled={isLoading}
                  >
                    {isLoading ? (
                      <>処理中...</>
                    ) : (
                      <>
                        プランを選択
                        <ArrowRight className="ml-2 h-3 w-3 md:h-4 md:w-4" />
                      </>
                    )}
                  </Button>
                </CardFooter>
              </Card>
            </motion.div>
          );
        })}
      </div>

      {/* FAQ or Additional Info */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.4 }}
        className="mt-8 md:mt-12"
      >
        <Card className="border-border/50">
          <CardContent className="p-4 md:p-8">
            <div className="flex flex-col md:flex-row items-start gap-3 md:gap-4">
              <div className="p-2 rounded-lg bg-gradient-to-br from-orange-500/10 to-red-500/10 flex-shrink-0">
                <Info className="h-4 w-4 md:h-5 md:w-5 text-orange-500" />
              </div>
              <div className="flex-1 space-y-3 md:space-y-4">
                <h3 className="text-base md:text-lg font-semibold">よくある質問</h3>
                <div className="space-y-2 md:space-y-3 text-xs md:text-sm text-muted-foreground">
                  <p>
                    <strong className="text-foreground">Q: いつでもプランを変更できますか？</strong><br />
                    A: はい、いつでもアップグレード・ダウングレードが可能です。日割り計算で調整されます。
                  </p>
                  <p>
                    <strong className="text-foreground">Q: 返金保証はありますか？</strong><br />
                    A: 初回購入から7日以内であれば、全額返金いたします。お気軽にお問い合わせください。
                  </p>
                  <p>
                    <strong className="text-foreground">Q: クレジットの繰り越しは可能ですか？</strong><br />
                    A: プロフェッショナル以上のプランでは、未使用クレジットの一部を翌月に繰り越せます。
                  </p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}