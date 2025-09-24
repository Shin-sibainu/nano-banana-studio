'use client';

import { useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import {
  CheckCircle2,
  Zap,
  Crown,
  Rocket,
  ArrowRight,
  Sparkles,
  TrendingUp,
  Gift,
  CreditCard,
  PenTool,
  ImageIcon,
  Languages,
  FileEdit
} from 'lucide-react';
import Link from 'next/link';
import confetti from 'canvas-confetti';

interface WelcomeClientProps {
  userProfile: any;
  subscription: any;
}

export default function WelcomeClient({ userProfile, subscription }: WelcomeClientProps) {
  const searchParams = useSearchParams();
  const paymentStatus = searchParams.get('payment');
  const sessionId = searchParams.get('session_id');

  // プラン詳細の定義
  const planDetails = {
    starter: {
      name: 'スターター',
      icon: Zap,
      color: 'from-blue-500 to-cyan-500',
      credits: 100,
      features: ['基本的なAI機能', 'メールサポート', '月100クレジット']
    },
    professional: {
      name: 'プロフェッショナル',
      icon: Crown,
      color: 'from-purple-500 to-pink-500',
      credits: 500,
      features: ['高度なAI機能', '優先サポート', '月500クレジット', 'API アクセス']
    },
    enterprise: {
      name: 'エンタープライズ',
      icon: Rocket,
      color: 'from-orange-500 to-red-500',
      credits: 2000,
      features: ['全機能アクセス', '専任サポート', '月2,000クレジット', 'フルAPI', 'カスタムモデル']
    }
  };

  const currentPlan = subscription?.subscription_plans?.name || 'starter';
  const plan = planDetails[currentPlan as keyof typeof planDetails] || planDetails.starter;
  const PlanIcon = plan.icon;

  // クレジット情報
  const currentCredits = userProfile?.credits?.current_credits || 0;
  const bonusCredits = userProfile?.credits?.bonus_credits || 0;
  const totalCredits = currentCredits + bonusCredits;
  const maxCredits = subscription?.subscription_plans?.monthly_credits || plan.credits;

  // 使い方のステップ
  const quickStartSteps = [
    {
      icon: PenTool,
      title: 'コンテンツ生成',
      description: 'ブログ記事、商品説明、メールなど様々なコンテンツをAIで生成',
      href: '/dashboard/generate',
      color: 'from-blue-500 to-cyan-500'
    },
    {
      icon: ImageIcon,
      title: 'AI画像生成',
      description: 'テキストから高品質な画像を生成',
      href: '/dashboard/image',
      color: 'from-purple-500 to-pink-500'
    },
    {
      icon: Languages,
      title: '翻訳機能',
      description: '多言語対応の高精度翻訳',
      href: '/dashboard/translate',
      color: 'from-green-500 to-emerald-500'
    },
    {
      icon: FileEdit,
      title: 'テキスト改善',
      description: '既存のテキストを改善・最適化',
      href: '/dashboard/improve',
      color: 'from-orange-500 to-red-500'
    }
  ];

  useEffect(() => {
    // 成功時に紙吹雪アニメーション
    if (paymentStatus === 'success') {
      const duration = 3 * 1000;
      const animationEnd = Date.now() + duration;
      const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 };

      const randomInRange = (min: number, max: number) => {
        return Math.random() * (max - min) + min;
      };

      const interval: any = setInterval(function() {
        const timeLeft = animationEnd - Date.now();

        if (timeLeft <= 0) {
          return clearInterval(interval);
        }

        const particleCount = 50 * (timeLeft / duration);
        confetti({
          ...defaults,
          particleCount,
          origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 }
        });
        confetti({
          ...defaults,
          particleCount,
          origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 }
        });
      }, 250);
    }
  }, [paymentStatus]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-background/95">
      <div className="container max-w-6xl mx-auto py-12 px-4">
        {/* Success Message */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-emerald-500 to-green-600 text-white rounded-full mb-6 shadow-lg shadow-emerald-500/25">
            <CheckCircle2 className="h-10 w-10" />
          </div>

          <h1 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-orange-500 via-red-500 to-pink-500 bg-clip-text text-transparent">
            🎉 サブスクリプション登録完了！
          </h1>

          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            <span className="font-semibold text-foreground">{plan.name}プラン</span>へようこそ！
            <br />
            月間{maxCredits.toLocaleString()}クレジットが利用可能になりました。
          </p>
        </motion.div>

        {/* Plan & Credits Info */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="grid md:grid-cols-2 gap-6 mb-8"
        >
          {/* Current Plan Card */}
          <Card className="border-border/50 shadow-lg overflow-hidden">
            <div className={`h-2 bg-gradient-to-r ${plan.color}`} />
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="flex items-center gap-2">
                  <PlanIcon className="h-5 w-5" />
                  現在のプラン
                </CardTitle>
                <Badge variant="outline" className="border-green-500/50 text-green-500">
                  アクティブ
                </Badge>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div>
                  <h3 className="text-2xl font-bold">{plan.name}プラン</h3>
                  <p className="text-sm text-muted-foreground mt-1">
                    次回更新日: {subscription?.current_period_end
                      ? new Date(subscription.current_period_end).toLocaleDateString('ja-JP')
                      : '30日後'}
                  </p>
                </div>
                <div className="space-y-2">
                  {plan.features.map((feature, idx) => (
                    <div key={idx} className="flex items-center gap-2 text-sm">
                      <CheckCircle2 className="h-4 w-4 text-green-500" />
                      <span>{feature}</span>
                    </div>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Credits Card */}
          <Card className="border-border/50 shadow-lg overflow-hidden">
            <div className="h-2 bg-gradient-to-r from-orange-500 to-red-500" />
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Sparkles className="h-5 w-5" />
                クレジット残高
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div>
                  <div className="flex items-baseline gap-2 mb-2">
                    <span className="text-3xl font-bold">{totalCredits.toLocaleString()}</span>
                    <span className="text-muted-foreground">/ {maxCredits.toLocaleString()}</span>
                  </div>
                  {bonusCredits > 0 && (
                    <div className="flex items-center gap-2 text-sm text-green-500">
                      <Gift className="h-4 w-4" />
                      <span>ボーナス: +{bonusCredits.toLocaleString()}</span>
                    </div>
                  )}
                </div>
                <Progress value={(totalCredits / maxCredits) * 100} className="h-2" />
                <p className="text-xs text-muted-foreground">
                  毎月{maxCredits.toLocaleString()}クレジットが自動的に付与されます
                </p>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Quick Start Guide */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="mb-8"
        >
          <Card className="border-border/50 shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Rocket className="h-5 w-5" />
                クイックスタート
              </CardTitle>
              <CardDescription>
                今すぐAI機能を使い始めましょう
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {quickStartSteps.map((step, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3, delay: 0.5 + index * 0.1 }}
                  >
                    <Link href={step.href}>
                      <Card className="h-full hover:shadow-lg transition-all duration-300 hover:scale-105 cursor-pointer border-border/50">
                        <CardContent className="p-4">
                          <div className={`w-12 h-12 rounded-lg bg-gradient-to-br ${step.color} flex items-center justify-center mb-3`}>
                            <step.icon className="h-6 w-6 text-white" />
                          </div>
                          <h4 className="font-semibold text-sm mb-1">{step.title}</h4>
                          <p className="text-xs text-muted-foreground">
                            {step.description}
                          </p>
                        </CardContent>
                      </Card>
                    </Link>
                  </motion.div>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Tips Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.6 }}
          className="mb-8"
        >
          <Card className="border-orange-500/20 bg-gradient-to-br from-orange-500/5 to-red-500/5">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <TrendingUp className="h-5 w-5 text-orange-500" />
                プロのヒント
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-start gap-3">
                <div className="rounded-full p-1 bg-orange-500/10">
                  <Sparkles className="h-4 w-4 text-orange-500" />
                </div>
                <div>
                  <p className="text-sm font-medium">クレジットを効率的に使う</p>
                  <p className="text-xs text-muted-foreground">
                    短いテキストから始めて、必要に応じて拡張することで、クレジットを節約できます。
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="rounded-full p-1 bg-orange-500/10">
                  <Zap className="h-4 w-4 text-orange-500" />
                </div>
                <div>
                  <p className="text-sm font-medium">テンプレートを活用</p>
                  <p className="text-xs text-muted-foreground">
                    事前に用意されたテンプレートを使うと、より良い結果を素早く得られます。
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.8 }}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <Button asChild size="lg" className="bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600">
            <Link href="/dashboard/generate">
              <PenTool className="mr-2 h-4 w-4" />
              コンテンツ生成を始める
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>

          <Button asChild variant="outline" size="lg">
            <Link href="/dashboard/settings">
              <CreditCard className="mr-2 h-4 w-4" />
              サブスクリプション管理
            </Link>
          </Button>
        </motion.div>
      </div>
    </div>
  );
}