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
  Paintbrush
} from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

const features = [
  {
    title: "Next.js App Router対応",
    description: "最新のReactサーバーコンポーネントを活用し、ストリーミング、ネストされたレイアウト、シンプルなデータ取得を実現。",
    icon: <LayoutDashboard className="h-12 w-12 text-primary p-2 bg-primary/10 rounded-lg" />,
  },
  {
    title: "Supabase連携",
    description: "すぐに使える認証、データベース、ストレージ機能。行レベルセキュリティと型安全性を確保。",
    icon: <Database className="h-12 w-12 text-primary p-2 bg-primary/10 rounded-lg" />,
  },
  {
    title: "Stripe決済",
    description: "サブスクリプションプラン、単発決済、チェックアウトフローを最小限の労力で実装。",
    icon: <CreditCard className="h-12 w-12 text-primary p-2 bg-primary/10 rounded-lg" />,
  },
  {
    title: "shadcn/ui Components",
    description: "美しくアクセシブルなUIコンポーネント。すぐに使え、完全にカスタマイズ可能。",
    icon: <Paintbrush className="h-12 w-12 text-primary p-2 bg-primary/10 rounded-lg" />,
  },
  {
    title: "Framer Motionアニメーション",
    description: "ユーザー体験を向上させる、流動的なアニメーションとインタラクション。",
    icon: <LayoutGrid className="h-12 w-12 text-primary p-2 bg-primary/10 rounded-lg" />,
  },
  {
    title: "ダークモード対応",
    description: "システム設定の検出と保持機能を備えた、ライト/ダークテーマの組み込み。",
    icon: <Moon className="h-12 w-12 text-primary p-2 bg-primary/10 rounded-lg" />,
  },
  {
    title: "パフォーマンス最適化",
    description: "最適なパフォーマンススコアと高速な読み込み時間を実現する事前設定。",
    icon: <Zap className="h-12 w-12 text-primary p-2 bg-primary/10 rounded-lg" />,
  },
  {
    title: "セキュリティ重視",
    description: "適切な認証フローとデータ保護を含む、セキュリティのベストプラクティスを実装。",
    icon: <Shield className="h-12 w-12 text-primary p-2 bg-primary/10 rounded-lg" />,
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
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 },
  };

  return (
    <section id="features" className="py-20 md:py-28 bg-muted/30">
      <div className="container max-w-6xl px-4 mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 font-heading">
            モダンなWebアプリ開発に必要な全てが揃っています
          </h2>
          <p className="text-muted-foreground text-lg">
            Speed Buildは、最高のモダンツールとフレームワークを組み合わせ、
            本番環境対応の開発環境を提供します。
          </p>
        </div>

        <motion.div 
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {features.map((feature, i) => (
            <motion.div 
              key={i} 
              variants={item}
              whileHover={{
                scale: 1.03,
                transition: { duration: 0.2 }
              }}
            >
              <Card className="h-full border bg-background/60 backdrop-blur-sm transition-all duration-300 hover:scale-[1.02] hover:shadow-lg hover:border-primary/20">
                <CardHeader>
                  <div className="mb-4">{feature.icon}</div>
                  <CardTitle>{feature.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-muted-foreground">
                    {feature.description}
                  </CardDescription>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}