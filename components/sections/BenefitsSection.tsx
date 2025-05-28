"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ClockIcon,
  FileCode2,
  GraduationCap,
  BarChart4,
  Code2,
  ChevronsRight,
  Zap,
  Rocket,
  Target,
  TrendingUp,
  Shield,
  Sparkles,
  ArrowRight,
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const benefits = [
  {
    title: "⚡ 開発時間90%短縮",
    description:
      "通常3-4週間かかる開発環境構築を5分で完了。今日からプロダクト開発に集中できます。",
    icon: <Zap className="h-8 w-8" />,
    gradient: "from-orange-500 to-red-500",
    bgGradient: "from-orange-500/10 to-red-500/10",
    borderColor: "border-orange-500/20",
    stats: { value: "90%", label: "時間短縮" },
  },
  {
    title: "🚀 本番対応アーキテクチャ",
    description:
      "スケーラビリティ、セキュリティ、パフォーマンスを考慮した実証済みの設計パターンを採用。",
    icon: <Rocket className="h-8 w-8" />,
    gradient: "from-blue-500 to-cyan-500",
    bgGradient: "from-blue-500/10 to-cyan-500/10",
    borderColor: "border-blue-500/20",
    stats: { value: "100%", label: "本番対応" },
  },
  {
    title: "🎯 実践的な学習",
    description:
      "実際のプロダクトで使われているコードパターンから、ベストプラクティスを習得。",
    icon: <Target className="h-8 w-8" />,
    gradient: "from-green-500 to-emerald-500",
    bgGradient: "from-green-500/10 to-emerald-500/10",
    borderColor: "border-green-500/20",
    stats: { value: "50+", label: "コンポーネント" },
  },
  {
    title: "📈 競合優位性の確保",
    description:
      "市場投入までの時間を大幅短縮し、競合他社より早くユーザーフィードバックを獲得。",
    icon: <TrendingUp className="h-8 w-8" />,
    gradient: "from-purple-500 to-pink-500",
    bgGradient: "from-purple-500/10 to-pink-500/10",
    borderColor: "border-purple-500/20",
    stats: { value: "10x", label: "リリース速度" },
  },
];

const comparisonData = [
  {
    category: "開発環境構築",
    traditional: "2-3週間",
    speedBuild: "5分",
    improvement: "99%短縮",
  },
  {
    category: "認証システム",
    traditional: "1-2週間",
    speedBuild: "設定済み",
    improvement: "100%短縮",
  },
  {
    category: "決済システム",
    traditional: "2-3週間",
    speedBuild: "設定済み",
    improvement: "100%短縮",
  },
  {
    category: "UIコンポーネント",
    traditional: "3-4週間",
    speedBuild: "50+個利用可能",
    improvement: "95%短縮",
  },
  {
    category: "デプロイ設定",
    traditional: "1週間",
    speedBuild: "設定済み",
    improvement: "100%短縮",
  },
];

export function BenefitsSection() {
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], [50, -50]);

  return (
    <section
      id="benefits"
      className="py-20 md:py-32 relative overflow-hidden"
      ref={sectionRef}
    >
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
              なぜSpeedBuildなのか？
            </span>
          </div>

          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 font-heading">
            <span className="bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 dark:from-white dark:via-gray-100 dark:to-white bg-clip-text text-transparent">
              競合より
            </span>
            <br />
            <span className="bg-gradient-to-r from-orange-500 via-red-500 to-pink-500 bg-clip-text text-transparent">
              10倍速く
            </span>
          </h2>

          <p className="text-xl text-muted-foreground leading-relaxed">
            従来の開発手法では数週間かかる作業を数時間に短縮。
            <br />
            <span className="font-semibold text-foreground">
              市場投入までの時間を劇的に短縮します
            </span>
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-20">
          {/* Benefits Cards */}
          <div className="space-y-6">
            {benefits.map((benefit, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                whileHover={{
                  scale: 1.02,
                  x: 10,
                  transition: { duration: 0.2 },
                }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                viewport={{ once: true }}
                className="group"
              >
                <Card
                  className={`border-2 ${benefit.borderColor} bg-gradient-to-br ${benefit.bgGradient} backdrop-blur-sm transition-all duration-300 hover:shadow-xl hover:shadow-orange-500/10 relative overflow-hidden`}
                >
                  {/* Gradient overlay on hover */}
                  <div
                    className={`absolute inset-0 bg-gradient-to-br ${benefit.bgGradient} opacity-0 group-hover:opacity-100 transition-opacity duration-300`}
                  ></div>

                  <CardContent className="flex p-6 relative z-10">
                    <div className="mr-6 flex-shrink-0">
                      <div
                        className={`p-3 rounded-xl bg-gradient-to-br ${benefit.gradient} text-white group-hover:scale-110 transition-transform duration-300`}
                      >
                        {benefit.icon}
                      </div>
                    </div>
                    <div className="flex-1">
                      <div className="flex items-start justify-between mb-2">
                        <h3 className="font-bold text-lg group-hover:text-foreground transition-colors duration-300">
                          {benefit.title}
                        </h3>
                        <div className="text-right ml-4">
                          <div
                            className={`text-2xl font-bold bg-gradient-to-r ${benefit.gradient} bg-clip-text text-transparent`}
                          >
                            {benefit.stats.value}
                          </div>
                          <div className="text-xs text-muted-foreground">
                            {benefit.stats.label}
                          </div>
                        </div>
                      </div>
                      <p className="text-muted-foreground group-hover:text-foreground/80 transition-colors duration-300 leading-relaxed">
                        {benefit.description}
                      </p>
                    </div>
                  </CardContent>

                  {/* Hover effect border */}
                  <div
                    className={`absolute inset-0 rounded-lg bg-gradient-to-r ${benefit.gradient} opacity-0 group-hover:opacity-20 transition-opacity duration-300 -z-10`}
                  ></div>
                </Card>
              </motion.div>
            ))}
          </div>

          {/* Code Preview */}
          <motion.div
            style={{ y }}
            whileHover={{
              scale: 1.02,
              rotate: -1,
              transition: { duration: 0.3 },
            }}
            className="relative rounded-2xl border-2 border-border/50 shadow-2xl bg-gradient-to-br from-background via-background to-muted/30"
          >
            {/* Browser Chrome */}
            <div className="flex items-center gap-2 p-4 border-b border-border/30 bg-muted/30 rounded-t-2xl">
              <div className="flex gap-1.5">
                <div className="h-3 w-3 rounded-full bg-red-500"></div>
                <div className="h-3 w-3 rounded-full bg-yellow-500"></div>
                <div className="h-3 w-3 rounded-full bg-green-500"></div>
              </div>
              <div className="flex-1 mx-4">
                <div className="bg-background border border-border/50 rounded-md px-3 py-1 text-xs text-muted-foreground text-center">
                  speedbuild.dev/dashboard
                </div>
              </div>
            </div>

            {/* Dashboard Preview */}
            <div className="p-6 space-y-4 h-[400px] overflow-hidden rounded-b-2xl">
              <div className="flex items-center justify-between">
                <div className="space-y-2">
                  <div className="h-6 bg-gradient-to-r from-orange-500 to-red-500 rounded w-40"></div>
                  <div className="h-4 bg-muted rounded w-32"></div>
                </div>
                <div className="h-10 w-24 bg-gradient-to-r from-orange-500 to-red-500 rounded"></div>
              </div>

              <div className="grid grid-cols-3 gap-4">
                {[1, 2, 3].map((i) => (
                  <div
                    key={i}
                    className="p-4 bg-muted/50 rounded-lg border border-border/30"
                  >
                    <div className="h-4 bg-muted rounded w-full mb-2"></div>
                    <div className="h-8 bg-gradient-to-r from-orange-500/20 to-red-500/20 rounded"></div>
                  </div>
                ))}
              </div>

              <div className="h-40 bg-gradient-to-br from-orange-500/10 to-red-500/10 rounded-lg border border-orange-500/20 p-4">
                <div className="h-4 bg-muted rounded w-1/3 mb-4"></div>
                <div className="space-y-2">
                  {[1, 2, 3, 4].map((i) => (
                    <div
                      key={i}
                      className="h-3 bg-muted/50 rounded"
                      style={{ width: `${Math.random() * 60 + 40}%` }}
                    ></div>
                  ))}
                </div>
              </div>
            </div>

            {/* Floating badges */}
            <div className="absolute -top-3 -right-3 bg-gradient-to-r from-green-500 to-emerald-500 text-white px-3 py-1 rounded-full text-xs font-semibold shadow-lg z-30">
              ✅ 本番対応
            </div>
            <div className="absolute -bottom-3 -left-3 bg-gradient-to-r from-orange-500 to-red-500 text-white px-3 py-1 rounded-full text-xs font-semibold shadow-lg z-30">
              ⚡ 爆速開発
            </div>
          </motion.div>
        </div>

        {/* Comparison Table */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
          className="bg-gradient-to-br from-muted/30 to-muted/10 rounded-2xl border-2 border-border/50 p-4 md:p-8 lg:p-12"
        >
          <div className="text-center mb-8 md:mb-12">
            <h3 className="text-2xl md:text-3xl lg:text-4xl font-bold mb-4 font-heading">
              <span className="bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 dark:from-white dark:via-gray-100 dark:to-white bg-clip-text text-transparent">
                従来の開発 vs
              </span>
              <br className="md:hidden" />
              <span className="bg-gradient-to-r from-orange-500 via-red-500 to-pink-500 bg-clip-text text-transparent">
                SpeedBuild
              </span>
            </h3>
            <p className="text-muted-foreground text-base md:text-lg">
              開発時間の劇的な短縮を実現
            </p>
          </div>

          {/* Desktop Table */}
          <div className="hidden lg:block overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border/50">
                  <th className="text-left py-4 px-6 font-semibold">
                    開発項目
                  </th>
                  <th className="text-center py-4 px-6 font-semibold text-muted-foreground">
                    従来の方法
                  </th>
                  <th className="text-center py-4 px-6 font-semibold">
                    SpeedBuild
                  </th>
                  <th className="text-center py-4 px-6 font-semibold text-green-600">
                    改善効果
                  </th>
                </tr>
              </thead>
              <tbody>
                {comparisonData.map((item, index) => (
                  <motion.tr
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.4, delay: 0.3 + index * 0.1 }}
                    viewport={{ once: true }}
                    className="border-b border-border/30 hover:bg-muted/20 transition-colors duration-200"
                  >
                    <td className="py-4 px-6 font-medium">{item.category}</td>
                    <td className="py-4 px-6 text-center text-muted-foreground">
                      {item.traditional}
                    </td>
                    <td className="py-4 px-6 text-center">
                      <span className="bg-gradient-to-r from-orange-500 to-red-500 bg-clip-text text-transparent font-semibold">
                        {item.speedBuild}
                      </span>
                    </td>
                    <td className="py-4 px-6 text-center">
                      <span className="bg-gradient-to-r from-green-500 to-emerald-500 bg-clip-text text-transparent font-bold">
                        {item.improvement}
                      </span>
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Mobile/Tablet Cards */}
          <div className="lg:hidden space-y-4">
            {comparisonData.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.3 + index * 0.1 }}
                viewport={{ once: true }}
                className="bg-background/50 backdrop-blur-sm border border-border/50 rounded-xl p-4 md:p-6 hover:shadow-lg transition-all duration-300"
              >
                <div className="flex flex-col space-y-3">
                  {/* Category */}
                  <div className="text-center md:text-left">
                    <h4 className="font-bold text-lg text-foreground mb-2">
                      {item.category}
                    </h4>
                  </div>

                  {/* Comparison Grid */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {/* Traditional */}
                    <div className="text-center p-3 bg-muted/30 rounded-lg">
                      <div className="text-xs font-semibold text-muted-foreground mb-1 uppercase tracking-wide">
                        従来の方法
                      </div>
                      <div className="text-sm font-medium text-muted-foreground">
                        {item.traditional}
                      </div>
                    </div>

                    {/* SpeedBuild */}
                    <div className="text-center p-3 bg-gradient-to-r from-orange-500/10 to-red-500/10 border border-orange-500/20 rounded-lg">
                      <div className="text-xs font-semibold text-orange-600 mb-1 uppercase tracking-wide">
                        SpeedBuild
                      </div>
                      <div className="text-sm font-semibold bg-gradient-to-r from-orange-500 to-red-500 bg-clip-text text-transparent">
                        {item.speedBuild}
                      </div>
                    </div>

                    {/* Improvement */}
                    <div className="text-center p-3 bg-gradient-to-r from-green-500/10 to-emerald-500/10 border border-green-500/20 rounded-lg">
                      <div className="text-xs font-semibold text-green-600 mb-1 uppercase tracking-wide">
                        改善効果
                      </div>
                      <div className="text-sm font-bold bg-gradient-to-r from-green-500 to-emerald-500 bg-clip-text text-transparent">
                        {item.improvement}
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="mt-8 md:mt-12 text-center">
            <div className="inline-flex flex-col md:flex-row items-center gap-4 p-4 md:p-6 bg-gradient-to-r from-orange-500/10 to-red-500/10 border border-orange-500/20 rounded-xl">
              <div className="text-3xl md:text-4xl">🚀</div>
              <div className="text-center md:text-left">
                <div className="font-bold text-base md:text-lg">
                  総合的な開発時間短縮
                </div>
                <div className="text-muted-foreground text-sm md:text-base">
                  3-4週間 → 1-2日間
                </div>
              </div>
              <div className="text-center md:text-right">
                <div className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-orange-500 to-red-500 bg-clip-text text-transparent">
                  90%
                </div>
                <div className="text-xs md:text-sm text-muted-foreground">
                  短縮
                </div>
              </div>
            </div>
          </div>

          <div className="mt-6 md:mt-8 text-center">
            <Button
              size="lg"
              className="w-full md:w-auto gap-2 bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 text-white border-0 shadow-lg hover:shadow-xl transition-all duration-300"
              asChild
            >
              <Link
                href="https://skinny-talos-8be.notion.site/1af1dcf229c2808a9e10e81a0bd69d1d?pvs=105"
                target="_blank"
                rel="noopener noreferrer"
              >
                無料で早期予約する <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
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
            duration: 15,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute top-1/4 -left-1/4 h-[600px] w-[600px] rounded-full bg-gradient-to-br from-orange-500/20 to-red-500/20 blur-[120px]"
        />
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.1, 0.15, 0.1],
          }}
          transition={{
            duration: 18,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 4,
          }}
          className="absolute bottom-1/4 -right-1/4 h-[500px] w-[500px] rounded-full bg-gradient-to-br from-purple-500/20 to-pink-500/20 blur-[100px]"
        />
      </div>
    </section>
  );
}
