"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { Check, Github, FileVideo2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import Link from "next/link";

const pricingPlans = [
  {
    name: "GitHubリポジトリ",
    description: "Speed Buildスターターキットの完全なリポジトリへのアクセス",
    price: "$49",
    popular: false,
    features: [
      "Next.js App Router完全スターターコード",
      "Supabase認証・データベース設定",
      "Stripeサブスクリプション連携",
      "shadcnコンポーネントによるレスポンシブUI",
      "ダークモード対応",
      "TypeScript設定",
      "すぐに使えるアニメーション",
      "クリーンで本番環境対応のアーキテクチャ",
      "一括払い、生涯アップデート",
    ],
    icon: <Github className="h-6 w-6" />,
    cta: "リポジトリへアクセス",
  },
  {
    name: "完全パッケージ",
    description: "リポジトリアクセス + 包括的な動画講座",
    price: "$99",
    popular: true,
    features: [
      "GitHubリポジトリの全機能",
      "5時間以上の詳細な動画解説",
      "ステップバイステップの実装ガイド",
      "高度なカスタマイズチュートリアル",
      "パフォーマンス最適化戦略",
      "デプロイメントワークフロー",
      "実践的なプロジェクト実装",
      "アーキテクチャ設計原則",
      "メールサポート",
    ],
    icon: <FileVideo2 className="h-6 w-6" />,
    cta: "完全パッケージを入手",
  },
];

export function PricingSection() {
  const [annualBilling, setAnnualBilling] = useState(true);
  const router = useRouter();

  return (
    <section id="pricing" className="py-20 md:py-28">
      <div className="container max-w-6xl px-4 mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 font-heading">
            シンプルで透明な料金プラン
          </h2>
          <p className="text-muted-foreground text-lg">
            ニーズに合わせたプランをお選びください。どちらのオプションでも、
            開発時間を数週間短縮できる高品質なスターターコードにアクセスできます。
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {pricingPlans.map((plan, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
              viewport={{ once: true }}
              whileHover={{
                scale: 1.03,
                y: -5,
                transition: { duration: 0.2 }
              }}
            >
              <Card className={`border shadow-sm h-full ${plan.popular ? 'border-primary shadow-lg relative' : ''}`}>
                {plan.popular && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-primary text-primary-foreground text-xs font-semibold px-3 py-1 rounded-full">
                    人気プラン
                  </div>
                )}
                
                <CardHeader className={plan.popular ? 'pt-8' : ''}>
                  <div className="flex items-center gap-2 mb-2">
                    <div className={`p-2 rounded-full bg-primary/10 ${plan.popular ? 'text-primary' : ''}`}>
                      {plan.icon}
                    </div>
                    <CardTitle>{plan.name}</CardTitle>
                  </div>
                  <CardDescription>{plan.description}</CardDescription>
                </CardHeader>
                
                <CardContent>
                  <div className="mb-4">
                    <span className="text-4xl font-bold">{plan.price}</span>
                    <span className="text-muted-foreground"> 一括払い</span>
                  </div>
                  
                  <ul className="space-y-3 mb-6">
                    {plan.features.map((feature, i) => (
                      <li key={i} className="flex gap-2 items-start">
                        <Check className="h-4 w-4 text-emerald-500 mt-1" />
                        <span className={i < 4 ? "font-medium" : "text-muted-foreground"}>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
                
                <CardFooter>
                  <Button 
                    size="lg" 
                    className="w-full" 
                    variant={plan.popular ? "default" : "outline"}
                    onClick={() => {
                      router.push('/dashboard');
                    }}
                  >
                    {plan.cta}
                  </Button>
                </CardFooter>
              </Card>
            </motion.div>
          ))}
        </div>
        
        <div className="mt-20 text-center">
          <div className="inline-block px-4 py-3 bg-muted/50 rounded-lg border">
            <h3 className="font-medium mb-1">カスタムソリューションが必要ですか？</h3>
            <p className="text-sm text-muted-foreground mb-3">
              コンサルティングやカスタム実装サービスも提供しています。
            </p>
            <Button asChild variant="outline" size="sm">
              <Link href="mailto:contact@speedbuild.dev">お問い合わせ</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}