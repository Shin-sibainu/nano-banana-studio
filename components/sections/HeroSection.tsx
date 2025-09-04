"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { AuthDialog } from "@/components/AuthDialog";
import {
  ArrowRight,
  CheckCircle2,
  Zap,
  Clock,
  Rocket,
  Code2,
} from "lucide-react";

import { useRouter } from "next/navigation";
import { checkAuthStatus } from "@/app/actions/auth";
const techStacks = [
  {
    name: "Next.js",
    logo: "https://assets.vercel.com/image/upload/v1662130559/nextjs/Icon_light_background.png",
    darkLogo:
      "https://assets.vercel.com/image/upload/v1662130559/nextjs/Icon_dark_background.png",
  },
  {
    name: "Supabase",
    logo: "https://seeklogo.com/images/S/supabase-logo-DCC676FFE2-seeklogo.com.png",
    darkLogo:
      "https://seeklogo.com/images/S/supabase-logo-DCC676FFE2-seeklogo.com.png",
  },
  {
    name: "Stripe",
    logo: "https://www.vectorlogo.zone/logos/stripe/stripe-icon.svg",
    darkLogo: "https://www.vectorlogo.zone/logos/stripe/stripe-icon.svg",
  },
  {
    name: "Framer Motion",
    logo: "https://seeklogo.com/images/F/framer-motion-logo-DA1E33CAA1-seeklogo.com.png",
    darkLogo:
      "https://seeklogo.com/images/F/framer-motion-logo-DA1E33CAA1-seeklogo.com.png",
  },
  {
    name: "shadcn/ui",
    logo: "https://avatars.githubusercontent.com/u/124599?v=4",
    darkLogo: "https://avatars.githubusercontent.com/u/124599?v=4",
  },
];

const stats = [
  { icon: Clock, value: "90%", label: "開発時間短縮" },
  { icon: Rocket, value: "10x", label: "リリース速度向上" },
  { icon: Code2, value: "50+", label: "即使用可能コンポーネント" },
];

export function HeroSection() {
  const [currentStat, setCurrentStat] = useState(0);
  const [isAuthDialogOpen, setIsAuthDialogOpen] = useState(false);
  const [isCheckingAuth, setIsCheckingAuth] = useState(false);
  const router = useRouter();

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentStat((prev) => (prev + 1) % stats.length);
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  const handleDemoClick = async () => {
    setIsCheckingAuth(true);
    
    // Server Actionで認証状態をチェック
    const { isAuthenticated } = await checkAuthStatus();
    
    if (isAuthenticated) {
      // 既にログイン済みならダッシュボードへ
      router.push('/dashboard');
    } else {
      // 未ログインなら認証ダイアログを表示
      setIsAuthDialogOpen(true);
    }
    
    setIsCheckingAuth(false);
  };

  return (
    <section className="relative pt-24 md:pt-32 pb-16 md:pb-24 overflow-hidden">
      <div className="container max-w-7xl px-4 mx-auto relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="flex flex-col"
          >
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="inline-flex items-center px-4 py-2 mb-8 bg-gradient-to-r from-orange-500/10 to-red-500/10 border border-orange-500/20 rounded-full w-fit"
            >
              <Zap className="h-4 w-4 text-orange-500 mr-2" />
              <span className="text-sm font-semibold bg-gradient-to-r from-orange-600 to-red-600 bg-clip-text text-transparent">
                爆速MVP開発プラットフォーム
              </span>
            </motion.div>

            {/* Main Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight mb-6 font-heading"
            >
              <span className="bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 dark:from-white dark:via-gray-100 dark:to-white bg-clip-text text-transparent">
                アイデアから
              </span>
              <br />
              <span className="bg-gradient-to-r from-orange-500 via-red-500 to-pink-500 bg-clip-text text-transparent">
                リリースまで
              </span>
              <br />
              <span className="bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 dark:from-white dark:via-gray-100 dark:to-white bg-clip-text text-transparent">
                最速で
              </span>
            </motion.h1>

            {/* Subtitle */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="text-xl text-muted-foreground mb-8 max-w-2xl leading-relaxed"
            >
              プロダクション対応のテンプレートとコンポーネントで、
              <span className="font-semibold text-foreground">
                数週間かかる開発を数時間に短縮
              </span>
              。
              認証、決済、データベース、UIまで全て揃った完全なスターターキット。
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="flex flex-col sm:flex-row gap-4 mb-12"
            >
              <Button
                asChild
                size="lg"
                className="gap-2 bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 text-white border-0 shadow-lg hover:shadow-xl transition-all duration-300"
              >
                <Link
                  href="#pricing"
                >
                  Speed Build AIを利用する <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
              <Button
                variant="outline"
                size="lg"
                className="border-2 hover:bg-muted/50"
                onClick={handleDemoClick}
                disabled={isCheckingAuth}
              >
                {isCheckingAuth ? "確認中..." : "ライブデモを見る"}
              </Button>
            </motion.div>

            {/* Animated Stats */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="grid grid-cols-3 gap-6 mb-8"
            >
              {stats.map((stat, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5, delay: 0.6 + index * 0.1 }}
                  className={`text-center p-4 rounded-lg border transition-all duration-500 ${
                    currentStat === index
                      ? "bg-gradient-to-br from-orange-500/10 to-red-500/10 border-orange-500/30 scale-105"
                      : "bg-muted/30 border-border/50"
                  }`}
                >
                  <stat.icon
                    className={`h-6 w-6 mx-auto mb-2 transition-colors duration-500 ${
                      currentStat === index
                        ? "text-orange-500"
                        : "text-muted-foreground"
                    }`}
                  />
                  <div
                    className={`text-2xl font-bold transition-colors duration-500 ${
                      currentStat === index
                        ? "text-orange-500"
                        : "text-foreground"
                    }`}
                  >
                    {stat.value}
                  </div>
                  <div className="text-xs text-muted-foreground">
                    {stat.label}
                  </div>
                </motion.div>
              ))}
            </motion.div>

            {/* Features List */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="space-y-3"
            >
              {[
                "🚀 5分でセットアップ完了",
                "💳 Stripe決済システム内蔵",
                "🔐 Supabase認証・DB完備",
                "🎨 50+ プレミアムコンポーネント",
                "📱 完全レスポンシブデザイン",
                "⚡ TypeScript + 最新技術スタック",
              ].map((feature, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.4, delay: 0.7 + i * 0.1 }}
                  className="flex items-center gap-3 group"
                >
                  <CheckCircle2 className="h-5 w-5 text-emerald-500 flex-shrink-0 group-hover:scale-110 transition-transform duration-200" />
                  <span className="text-sm font-medium">{feature}</span>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>

          {/* Right Side - Visual */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="relative lg:pl-10"
          >
            {/* Main Dashboard Preview */}
            <motion.div
              className="relative"
              whileHover={{ scale: 1.02 }}
              transition={{ duration: 0.3 }}
            >
              <div className="absolute inset-0 bg-gradient-to-r from-orange-500/20 to-red-500/20 rounded-2xl blur-xl"></div>
              <div className="relative bg-gradient-to-br from-background via-background to-muted/30 p-1 rounded-2xl border-2 border-border/50 shadow-2xl">
                <div className="aspect-[4/3] rounded-xl bg-background overflow-hidden relative border border-border/30">
                  {/* Browser Chrome */}
                  <div className="flex items-center gap-2 p-3 border-b border-border/30 bg-muted/30">
                    <div className="flex gap-1.5">
                      <div className="w-3 h-3 rounded-full bg-red-500"></div>
                      <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                      <div className="w-3 h-3 rounded-full bg-green-500"></div>
                    </div>
                    <div className="flex-1 mx-4">
                      <div className="bg-background border border-border/50 rounded-md px-3 py-1 text-xs text-muted-foreground">
                        speedbuild.dev/dashboard
                      </div>
                    </div>
                  </div>

                  {/* Dashboard Content */}
                  <div className="p-6 space-y-4">
                    <div className="flex items-center justify-between">
                      <div className="space-y-1">
                        <div className="h-4 bg-gradient-to-r from-orange-500 to-red-500 rounded w-32"></div>
                        <div className="h-3 bg-muted rounded w-24"></div>
                      </div>
                      <div className="h-8 w-20 bg-gradient-to-r from-orange-500 to-red-500 rounded"></div>
                    </div>

                    <div className="grid grid-cols-3 gap-3">
                      {[1, 2, 3].map((i) => (
                        <div
                          key={i}
                          className="p-3 bg-muted/50 rounded-lg border border-border/30"
                        >
                          <div className="h-3 bg-muted rounded w-full mb-2"></div>
                          <div className="h-6 bg-gradient-to-r from-orange-500/20 to-red-500/20 rounded"></div>
                        </div>
                      ))}
                    </div>

                    <div className="h-32 bg-gradient-to-br from-orange-500/10 to-red-500/10 rounded-lg border border-orange-500/20"></div>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Floating Elements */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.8 }}
              className="absolute -top-4 -right-4 bg-gradient-to-r from-orange-500 to-red-500 text-white px-4 py-2 rounded-full text-sm font-semibold shadow-lg"
            >
              ⚡ 爆速開発
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 1 }}
              className="absolute -bottom-4 -left-4 bg-background border-2 border-emerald-500/30 px-4 py-2 rounded-full text-sm font-semibold shadow-lg"
            >
              ✅ 本番対応
            </motion.div>

            {/* Tech Stack */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.9 }}
              className="flex items-center justify-center gap-4 mt-8 p-4 bg-muted/30 rounded-xl border border-border/50"
            >
              <span className="text-sm font-medium text-muted-foreground">
                技術スタック:
              </span>
              {techStacks.map((tech, index) => (
                <motion.div
                  key={tech.name}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.4, delay: 1 + index * 0.1 }}
                  whileHover={{ scale: 1.1 }}
                  className="relative h-8 w-8 group"
                >
                  <Image
                    src={tech.logo}
                    alt={tech.name}
                    width={32}
                    height={32}
                    className="object-contain dark:hidden transition-transform duration-200 group-hover:scale-110"
                  />
                  <Image
                    src={tech.darkLogo}
                    alt={tech.name}
                    width={32}
                    height={32}
                    className="object-contain hidden dark:block transition-transform duration-200 group-hover:scale-110"
                  />
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Enhanced Background */}
      <div className="absolute inset-0 -z-10 overflow-hidden w-full h-full">
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-orange-500/20 to-transparent" />
        <motion.div
          animate={{
            scale: [1, 1.1, 1],
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute right-0 -top-[400px] -z-10 h-[800px] w-[800px] rounded-full bg-gradient-to-br from-orange-500/10 to-red-500/10 blur-[120px]"
        />
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.2, 0.4, 0.2],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 2,
          }}
          className="absolute left-0 top-[300px] -z-10 h-[600px] w-[600px] rounded-full bg-gradient-to-br from-purple-500/10 to-pink-500/10 blur-[100px]"
        />

        {/* Grid Pattern */}
        <div className="absolute inset-0 w-full h-full bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"></div>
      </div>

      {/* Authentication Dialog */}
      <AuthDialog
        open={isAuthDialogOpen}
        onOpenChange={setIsAuthDialogOpen}
      />
    </section>
  );
}
