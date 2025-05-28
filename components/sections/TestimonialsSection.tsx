"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import {
  ChevronLeft,
  ChevronRight,
  Star,
  Quote,
  Zap,
  Clock,
  Rocket,
  TrendingUp,
  Users,
  Sparkles,
  ArrowRight,
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const testimonials = [
  {
    name: "田中 健太",
    role: "スタートアップCTO",
    company: "TechFlow株式会社",
    avatar:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face",
    content:
      "SpeedBuildのおかげで開発時間が90%短縮されました！通常3週間かかるセットアップが5分で完了。認証、決済、データベースまで全て設定済みで、すぐにプロダクト開発に集中できました。",
    rating: 5,
    highlight: "90%時間短縮",
    icon: <Clock className="h-5 w-5" />,
    gradient: "from-orange-500 to-red-500",
  },
  {
    name: "佐藤 美咲",
    role: "フリーランス開発者",
    company: "個人事業主",
    avatar:
      "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face",
    content:
      "1週間でMVPをリリースできました！Stripe決済とSupabase認証の統合が完璧で、コードの品質も素晴らしい。他のスターターキットとは比較にならないレベルです。",
    rating: 5,
    highlight: "1週間でMVP完成",
    icon: <Rocket className="h-5 w-5" />,
    gradient: "from-blue-500 to-cyan-500",
  },
  {
    name: "山田 雄介",
    role: "シニアエンジニア",
    company: "DevWorks Inc.",
    avatar:
      "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face",
    content:
      "TypeScriptの型定義から、セキュリティ設定まで全てがプロダクション品質。チーム開発でも安心して使えるアーキテクチャで、新人エンジニアの学習にも最適です。",
    rating: 5,
    highlight: "プロダクション品質",
    icon: <Zap className="h-5 w-5" />,
    gradient: "from-green-500 to-emerald-500",
  },
  {
    name: "鈴木 愛子",
    role: "プロダクトマネージャー",
    company: "InnoTech Solutions",
    avatar:
      "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face",
    content:
      "競合より10倍速くリリースできました。市場投入までの時間短縮は競争優位性そのもの。SpeedBuildは単なるテンプレートではなく、ビジネス成功のためのツールです。",
    rating: 5,
    highlight: "10倍速リリース",
    icon: <TrendingUp className="h-5 w-5" />,
    gradient: "from-purple-500 to-pink-500",
  },
  {
    name: "高橋 大輔",
    role: "テックリード",
    company: "StartupLab",
    avatar:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop&crop=face",
    content:
      "50個以上のプレミアムコンポーネントが全て使いやすく、デザインシステムも完璧。ダークモード対応やレスポンシブデザインで何十時間もの作業時間を節約できました。",
    rating: 5,
    highlight: "50+コンポーネント",
    icon: <Sparkles className="h-5 w-5" />,
    gradient: "from-indigo-500 to-purple-500",
  },
];

const stats = [
  {
    value: "1000+",
    label: "満足した開発者",
    icon: <Users className="h-6 w-6" />,
  },
  { value: "90%", label: "開発時間短縮", icon: <Clock className="h-6 w-6" /> },
  {
    value: "5分",
    label: "セットアップ時間",
    icon: <Zap className="h-6 w-6" />,
  },
  { value: "100%", label: "本番対応", icon: <Rocket className="h-6 w-6" /> },
];

export function TestimonialsSection() {
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  // Auto-play functionality
  useEffect(() => {
    if (!isAutoPlaying) return;

    const interval = setInterval(() => {
      setDirection(1);
      setCurrent((prev) => (prev + 1) % testimonials.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [isAutoPlaying]);

  const next = () => {
    setDirection(1);
    setCurrent((current + 1) % testimonials.length);
    setIsAutoPlaying(false);
  };

  const prev = () => {
    setDirection(-1);
    setCurrent((current - 1 + testimonials.length) % testimonials.length);
    setIsAutoPlaying(false);
  };

  const goTo = (index: number) => {
    setDirection(index > current ? 1 : -1);
    setCurrent(index);
    setIsAutoPlaying(false);
  };

  const variants = {
    enter: (direction: number) => ({
      x: direction > 0 ? 1000 : -1000,
      opacity: 0,
      scale: 0.8,
    }),
    center: {
      x: 0,
      opacity: 1,
      scale: 1,
    },
    exit: (direction: number) => ({
      x: direction < 0 ? 1000 : -1000,
      opacity: 0,
      scale: 0.8,
    }),
  };

  return (
    <section className="py-20 md:py-32 relative overflow-hidden">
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
            <Quote className="h-4 w-4 text-orange-500 mr-2" />
            <span className="text-sm font-semibold bg-gradient-to-r from-orange-600 to-red-600 bg-clip-text text-transparent">
              開発者の声
            </span>
          </div>

          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 font-heading">
            <span className="bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 dark:from-white dark:via-gray-100 dark:to-white bg-clip-text text-transparent">
              1000人以上の
            </span>
            <br />
            <span className="bg-gradient-to-r from-orange-500 via-red-500 to-pink-500 bg-clip-text text-transparent">
              開発者が実感
            </span>
          </h2>

          <p className="text-xl text-muted-foreground leading-relaxed">
            SpeedBuildで開発を加速した開発者たちの生の声をお聞きください。
            <br />
            <span className="font-semibold text-foreground">
              あなたも今日から爆速開発を始められます
            </span>
          </p>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
          className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16"
        >
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4, delay: 0.3 + index * 0.1 }}
              viewport={{ once: true }}
              className="text-center p-6 bg-gradient-to-br from-muted/30 to-muted/10 rounded-xl border border-border/50"
            >
              <div className="flex items-center justify-center w-12 h-12 mx-auto mb-3 bg-gradient-to-r from-orange-500 to-red-500 text-white rounded-full">
                {stat.icon}
              </div>
              <div className="text-3xl font-bold bg-gradient-to-r from-orange-500 to-red-500 bg-clip-text text-transparent mb-1">
                {stat.value}
              </div>
              <div className="text-sm text-muted-foreground">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>

        {/* Main Testimonial */}
        <div className="relative max-w-5xl mx-auto mb-16">
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={current}
              custom={direction}
              variants={variants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{
                x: { type: "spring", stiffness: 300, damping: 30 },
                opacity: { duration: 0.2 },
                scale: { duration: 0.2 },
              }}
              className="w-full"
            >
              <Card className="border-2 border-orange-500/20 bg-gradient-to-br from-orange-500/5 to-red-500/5 backdrop-blur-sm shadow-2xl shadow-orange-500/10 relative overflow-hidden">
                {/* Background gradient */}
                <div className="absolute inset-0 bg-gradient-to-br from-orange-500/10 to-red-500/10 opacity-50"></div>

                <CardContent className="p-8 md:p-12 relative z-10">
                  <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-center">
                    {/* Avatar and Info */}
                    <div className="text-center lg:text-left">
                      <div className="relative inline-block mb-4">
                        <div className="absolute inset-0 bg-gradient-to-r from-orange-500 to-red-500 rounded-full blur-lg opacity-30"></div>
                        <div className="relative w-24 h-24 mx-auto lg:mx-0 rounded-full overflow-hidden border-4 border-white dark:border-gray-800 shadow-xl">
                          <Image
                            src={testimonials[current].avatar}
                            alt={testimonials[current].name}
                            width={96}
                            height={96}
                            className="object-cover"
                          />
                        </div>
                      </div>

                      <h3 className="text-xl font-bold mb-1">
                        {testimonials[current].name}
                      </h3>
                      <p className="text-muted-foreground mb-2">
                        {testimonials[current].role}
                      </p>
                      <p className="text-sm text-muted-foreground mb-4">
                        {testimonials[current].company}
                      </p>

                      {/* Highlight Badge */}
                      <div
                        className={`inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r ${testimonials[current].gradient} text-white rounded-full text-sm font-semibold`}
                      >
                        {testimonials[current].icon}
                        {testimonials[current].highlight}
                      </div>
                    </div>

                    {/* Quote */}
                    <div className="lg:col-span-2">
                      <div className="relative">
                        <Quote className="absolute -top-4 -left-4 h-12 w-12 text-orange-500/20" />
                        <blockquote className="text-lg md:text-xl leading-relaxed italic pl-8">
                          &ldquo;{testimonials[current].content}&rdquo;
                        </blockquote>
                      </div>

                      {/* Rating */}
                      <div className="flex items-center gap-1 mt-6">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            className="h-5 w-5 text-yellow-500 fill-yellow-500"
                          />
                        ))}
                        <span className="ml-2 text-sm text-muted-foreground">
                          5.0 / 5.0
                        </span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </AnimatePresence>

          {/* Navigation */}
          <div className="flex justify-center items-center gap-4 mt-8">
            <Button
              onClick={prev}
              variant="outline"
              size="icon"
              className="rounded-full h-12 w-12 border-2 hover:bg-orange-500 hover:text-white hover:border-orange-500 transition-all duration-300"
            >
              <ChevronLeft className="h-5 w-5" />
            </Button>

            {/* Dots */}
            <div className="flex gap-2">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => goTo(index)}
                  className={`w-3 h-3 rounded-full transition-all duration-300 ${
                    index === current
                      ? "bg-gradient-to-r from-orange-500 to-red-500 scale-125"
                      : "bg-muted-foreground/30 hover:bg-muted-foreground/50"
                  }`}
                />
              ))}
            </div>

            <Button
              onClick={next}
              variant="outline"
              size="icon"
              className="rounded-full h-12 w-12 border-2 hover:bg-orange-500 hover:text-white hover:border-orange-500 transition-all duration-300"
            >
              <ChevronRight className="h-5 w-5" />
            </Button>
          </div>
        </div>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <div className="bg-gradient-to-r from-orange-500/10 to-red-500/10 border border-orange-500/20 rounded-2xl p-8 md:p-12 max-w-4xl mx-auto">
            <h3 className="text-2xl md:text-3xl font-bold mb-4">
              あなたも成功事例の仲間入りを
            </h3>
            <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
              1000人以上の開発者が実感した爆速開発を、今すぐ体験してください。
              数週間かかる開発を数時間に短縮しましょう。
            </p>
            <Button
              size="lg"
              className="gap-2 bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 text-white border-0 shadow-lg hover:shadow-xl transition-all duration-300"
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
