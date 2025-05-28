"use client";

import { motion } from "framer-motion";
import {
  LayoutDashboard,
  Shield,
  CreditCard,
  LayoutGrid,
  Moon,
  Zap,
  Database,
  Paintbrush,
  Clock,
  Rocket,
  Code2,
  Sparkles,
  ArrowRight,
} from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const features = [
  {
    title: "⚡ 5分セットアップ",
    description:
      "git clone → npm install → npm run dev で即座に開発開始。面倒な設定は一切不要。",
    icon: <Clock className="h-8 w-8" />,
    color: "from-orange-500 to-red-500",
    bgColor: "from-orange-500/10 to-red-500/10",
    borderColor: "border-orange-500/20",
    delay: 0.1,
  },
  {
    title: "🚀 本番対応アーキテクチャ",
    description:
      "スケーラブルなNext.js App Router + Supabaseで、最初から本番環境を想定した設計。",
    icon: <Rocket className="h-8 w-8" />,
    color: "from-blue-500 to-cyan-500",
    bgColor: "from-blue-500/10 to-cyan-500/10",
    borderColor: "border-blue-500/20",
    delay: 0.2,
  },
  {
    title: "💳 決済システム内蔵",
    description:
      "Stripe統合で、サブスクリプション・単発決済・チェックアウトが数行のコードで実装完了。",
    icon: <CreditCard className="h-8 w-8" />,
    color: "from-green-500 to-emerald-500",
    bgColor: "from-green-500/10 to-emerald-500/10",
    borderColor: "border-green-500/20",
    delay: 0.3,
  },
  {
    title: "🔐 認証・DB完備",
    description:
      "Supabase認証、行レベルセキュリティ、リアルタイムDB、ストレージまで全て設定済み。",
    icon: <Database className="h-8 w-8" />,
    color: "from-purple-500 to-pink-500",
    bgColor: "from-purple-500/10 to-pink-500/10",
    borderColor: "border-purple-500/20",
    delay: 0.4,
  },
  {
    title: "🎨 50+ プレミアムコンポーネント",
    description:
      "shadcn/ui + カスタムコンポーネントで、美しいUIを瞬時に構築。デザインシステム完備。",
    icon: <Paintbrush className="h-8 w-8" />,
    color: "from-indigo-500 to-purple-500",
    bgColor: "from-indigo-500/10 to-purple-500/10",
    borderColor: "border-indigo-500/20",
    delay: 0.5,
  },
  {
    title: "📱 完全レスポンシブ",
    description:
      "モバイルファーストデザイン。全デバイスで完璧に動作するレスポンシブレイアウト。",
    icon: <LayoutGrid className="h-8 w-8" />,
    color: "from-teal-500 to-green-500",
    bgColor: "from-teal-500/10 to-green-500/10",
    borderColor: "border-teal-500/20",
    delay: 0.6,
  },
  {
    title: "🌙 ダークモード対応",
    description:
      "システム設定自動検出、テーマ切り替え、カスタムカラーパレットまで完全対応。",
    icon: <Moon className="h-8 w-8" />,
    color: "from-slate-500 to-gray-500",
    bgColor: "from-slate-500/10 to-gray-500/10",
    borderColor: "border-slate-500/20",
    delay: 0.7,
  },
  {
    title: "⚡ パフォーマンス最適化",
    description:
      "Core Web Vitals最適化、画像最適化、コード分割、キャッシュ戦略まで事前設定済み。",
    icon: <Zap className="h-8 w-8" />,
    color: "from-yellow-500 to-orange-500",
    bgColor: "from-yellow-500/10 to-orange-500/10",
    borderColor: "border-yellow-500/20",
    delay: 0.8,
  },
];

const highlights = [
  {
    icon: <Code2 className="h-6 w-6" />,
    title: "TypeScript完全対応",
    description: "型安全性とDX向上",
  },
  {
    icon: <Sparkles className="h-6 w-6" />,
    title: "Framer Motion",
    description: "滑らかなアニメーション",
  },
  {
    icon: <Shield className="h-6 w-6" />,
    title: "セキュリティ重視",
    description: "ベストプラクティス実装",
  },
];

export function FeaturesSection() {
  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const item = {
    hidden: { opacity: 0, y: 30 },
    show: { opacity: 1, y: 0 },
  };

  return (
    <section id="features" className="py-20 md:py-32 relative overflow-hidden">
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
            <Sparkles className="h-4 w-4 text-orange-500 mr-2" />
            <span className="text-sm font-semibold bg-gradient-to-r from-orange-600 to-red-600 bg-clip-text text-transparent">
              完全装備のスターターキット
            </span>
          </div>

          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 font-heading">
            <span className="bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 dark:from-white dark:via-gray-100 dark:to-white bg-clip-text text-transparent">
              開発に必要な
            </span>
            <br />
            <span className="bg-gradient-to-r from-orange-500 via-red-500 to-pink-500 bg-clip-text text-transparent">
              全てが揃っています
            </span>
          </h2>

          <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
            認証、決済、データベース、UI、アニメーション、セキュリティまで。
            <br />
            <span className="font-semibold text-foreground">
              プロダクション対応の機能を最初から利用可能
            </span>
          </p>

          {/* Quick Highlights */}
          <div className="flex flex-wrap justify-center gap-6 mb-8">
            {highlights.map((highlight, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4, delay: 0.2 + index * 0.1 }}
                viewport={{ once: true }}
                className="flex items-center gap-2 px-4 py-2 bg-muted/50 rounded-full border border-border/50"
              >
                <div className="text-orange-500">{highlight.icon}</div>
                <div className="text-sm">
                  <span className="font-semibold">{highlight.title}</span>
                  <span className="text-muted-foreground ml-1">
                    • {highlight.description}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Features Grid */}
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16"
        >
          {features.map((feature, i) => (
            <motion.div
              key={i}
              variants={item}
              transition={{ duration: 0.5, delay: feature.delay }}
              whileHover={{
                scale: 1.05,
                transition: { duration: 0.2 },
              }}
              className="group"
            >
              <Card
                className={`h-full border-2 ${feature.borderColor} bg-gradient-to-br ${feature.bgColor} backdrop-blur-sm transition-all duration-300 hover:shadow-xl hover:shadow-orange-500/10 relative overflow-hidden`}
              >
                {/* Gradient overlay on hover */}
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${feature.bgColor} opacity-0 group-hover:opacity-100 transition-opacity duration-300`}
                ></div>

                <CardHeader className="relative z-10">
                  <div
                    className={`mb-4 p-3 rounded-xl bg-gradient-to-br ${feature.color} text-white w-fit group-hover:scale-110 transition-transform duration-300`}
                  >
                    {feature.icon}
                  </div>
                  <CardTitle className="text-lg font-bold group-hover:text-foreground transition-colors duration-300">
                    {feature.title}
                  </CardTitle>
                </CardHeader>
                <CardContent className="relative z-10">
                  <CardDescription className="text-muted-foreground group-hover:text-foreground/80 transition-colors duration-300 leading-relaxed">
                    {feature.description}
                  </CardDescription>
                </CardContent>

                {/* Hover effect border */}
                <div
                  className={`absolute inset-0 rounded-lg bg-gradient-to-r ${feature.color} opacity-0 group-hover:opacity-20 transition-opacity duration-300 -z-10`}
                ></div>
              </Card>
            </motion.div>
          ))}
        </motion.div>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <div className="bg-gradient-to-r from-orange-500/10 to-red-500/10 border border-orange-500/20 rounded-2xl p-8 md:p-12">
            <h3 className="text-2xl md:text-3xl font-bold mb-4">
              今すぐ開発を始めませんか？
            </h3>
            <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
              数週間かかる開発環境構築を5分で完了。今日からプロダクト開発に集中できます。
            </p>
            <Button
              size="lg"
              className="gap-2 bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 text-white border-0 shadow-lg hover:shadow-xl transition-all duration-300"
            >
              無料で始める <ArrowRight className="h-4 w-4" />
            </Button>
          </div>
        </motion.div>
      </div>

      {/* Background Effects */}
      <div className="absolute inset-0 -z-10 overflow-hidden w-full h-full">
        <motion.div
          animate={{
            scale: [1, 1.1, 1],
            opacity: [0.1, 0.2, 0.1],
          }}
          transition={{
            duration: 12,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute top-1/4 -right-1/4 h-[600px] w-[600px] rounded-full bg-gradient-to-br from-orange-500/20 to-red-500/20 blur-[100px]"
        />
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.1, 0.15, 0.1],
          }}
          transition={{
            duration: 15,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 3,
          }}
          className="absolute bottom-1/4 -left-1/4 h-[500px] w-[500px] rounded-full bg-gradient-to-br from-purple-500/20 to-pink-500/20 blur-[100px]"
        />

        {/* Grid Pattern */}
        <div className="absolute inset-0 w-full h-full bg-[linear-gradient(to_right,#80808008_1px,transparent_1px),linear-gradient(to_bottom,#80808008_1px,transparent_1px)] bg-[size:32px_32px]"></div>
      </div>
    </section>
  );
}
