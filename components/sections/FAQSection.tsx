"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import {
  HelpCircle,
  MessageCircle,
  Mail,
  ArrowRight,
  Clock,
  Zap,
  Shield,
  Code2,
  Sparkles,
  Rocket,
} from "lucide-react";
import Link from "next/link";

const faqs = [
  {
    question: "Speed Build AIで本当に90%の開発時間を短縮できますか？",
    answer:
      "はい！通常3-4週間かかる開発環境構築（認証、決済、データベース、UI設定）が5分で完了します。実際に1000人以上の開発者が平均90%の時間短縮を実感しています。セットアップからデプロイまで、全てが事前設定済みです。",
    icon: <Clock className="h-5 w-5" />,
    category: "効果・メリット",
  },
  {
    question: "どのような技術スタックが含まれていますか？",
    answer:
      "Next.js 13+ App Router、TypeScript、Tailwind CSS、shadcn/ui、Supabase（認証・DB）、Stripe（決済）、Framer Motion（アニメーション）、Radix UI、ESLint、Prettier等、モダンな技術スタックを完全統合。全て最新バージョンで本番対応済みです。",
    icon: <Code2 className="h-5 w-5" />,
    category: "技術仕様",
  },
  {
    question: "初心者でも使えますか？",
    answer:
      "もちろんです！React/TypeScriptの基本知識があれば十分。詳細なドキュメント、5時間の動画解説、ステップバイステップガイドが付属。コードは読みやすく構造化されており、学習しながら開発できます。",
    icon: <Sparkles className="h-5 w-5" />,
    category: "学習・サポート",
  },
  {
    question: "商用利用は可能ですか？",
    answer:
      "はい！購入と同時に商用ライセンスが付与されます。クライアントワーク、SaaS開発、スタートアップ、企業プロジェクトなど、制限なく利用可能。何個でもプロジェクトを作成できます。",
    icon: <Shield className="h-5 w-5" />,
    category: "ライセンス",
  },
  {
    question: "アップデートは提供されますか？",
    answer:
      "生涯無料アップデートを提供！新機能追加、セキュリティ更新、技術スタックのバージョンアップなど、常に最新状態を維持できます。一度購入すれば、永続的にサポートを受けられます。",
    icon: <Rocket className="h-5 w-5" />,
    category: "サポート",
  },
  {
    question: "カスタマイズは簡単ですか？",
    answer:
      "非常に簡単です！モジュラー設計により、必要な部分だけを使用可能。コンポーネントは独立しており、色、レイアウト、機能を自由に変更できます。カスタマイズガイドも充実しています。",
    icon: <Zap className="h-5 w-5" />,
    category: "カスタマイズ",
  },
  {
    question: "SupabaseとStripeのアカウントは必要ですか？",
    answer:
      "はい、これらのサービスを利用するには個別にアカウント作成が必要です。両サービスとも無料プランがあり、小規模開発には十分です。詳細な連携手順とベストプラクティスを提供しています。",
    icon: <MessageCircle className="h-5 w-5" />,
    category: "外部サービス",
  },
  {
    question: "サポートはどの程度受けられますか？",
    answer:
      "プロプランには優先メールサポートが含まれます。実装に関する質問、カスタマイズのアドバイス、トラブルシューティングまで対応。エンタープライズプランでは1対1コンサルティングも利用可能です。",
    icon: <HelpCircle className="h-5 w-5" />,
    category: "サポート",
  },
];

const categories = [
  { name: "効果・メリット", color: "from-orange-500 to-red-500" },
  { name: "技術仕様", color: "from-blue-500 to-cyan-500" },
  { name: "学習・サポート", color: "from-green-500 to-emerald-500" },
  { name: "ライセンス", color: "from-purple-500 to-pink-500" },
  { name: "サポート", color: "from-indigo-500 to-purple-500" },
  { name: "カスタマイズ", color: "from-yellow-500 to-orange-500" },
  { name: "外部サービス", color: "from-teal-500 to-green-500" },
];

export function FAQSection() {
  const [selectedCategory, setSelectedCategory] = useState("全て");

  const filteredFaqs =
    selectedCategory === "全て"
      ? faqs
      : faqs.filter((faq) => faq.category === selectedCategory);

  const getCategoryColor = (category: string) => {
    const found = categories.find((c) => c.name === category);
    return found ? found.color : "from-gray-500 to-gray-600";
  };

  return (
    <section id="faqs" className="py-20 md:py-32 relative overflow-hidden">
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
            <HelpCircle className="h-4 w-4 text-orange-500 mr-2" />
            <span className="text-sm font-semibold bg-gradient-to-r from-orange-600 to-red-600 bg-clip-text text-transparent">
              よくある質問
            </span>
          </div>

          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 font-heading">
            <span className="bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 dark:from-white dark:via-gray-100 dark:to-white bg-clip-text text-transparent">
              疑問を
            </span>
            <br />
            <span className="bg-gradient-to-r from-orange-500 via-red-500 to-pink-500 bg-clip-text text-transparent">
              解決します
            </span>
          </h2>

          <p className="text-xl text-muted-foreground leading-relaxed">
            Speed Build AIに関するよくある質問にお答えします。
            <br />
            <span className="font-semibold text-foreground">
              他にご質問があれば、お気軽にお問い合わせください
            </span>
          </p>
        </motion.div>

        {/* Category Filter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
          className="flex flex-wrap justify-center gap-3 mb-12"
        >
          <button
            onClick={() => setSelectedCategory("全て")}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
              selectedCategory === "全て"
                ? "bg-gradient-to-r from-orange-500 to-red-500 text-white shadow-lg"
                : "bg-muted/50 text-muted-foreground hover:bg-muted"
            }`}
          >
            全て ({faqs.length})
          </button>
          {categories.map((category) => {
            const count = faqs.filter(
              (faq) => faq.category === category.name
            ).length;
            return (
              <button
                key={category.name}
                onClick={() => setSelectedCategory(category.name)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                  selectedCategory === category.name
                    ? `bg-gradient-to-r ${category.color} text-white shadow-lg`
                    : "bg-muted/50 text-muted-foreground hover:bg-muted"
                }`}
              >
                {category.name} ({count})
              </button>
            );
          })}
        </motion.div>

        {/* FAQ Accordion */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          viewport={{ once: true }}
          className="max-w-4xl mx-auto mb-16"
        >
          <Accordion type="single" collapsible className="w-full space-y-4">
            {filteredFaqs.map((faq, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.4 + i * 0.1 }}
                viewport={{ once: true }}
              >
                <AccordionItem
                  value={`item-${i}`}
                  className="border-2 border-border/50 rounded-xl bg-gradient-to-br from-muted/30 to-muted/10 backdrop-blur-sm hover:border-orange-500/30 transition-all duration-300"
                >
                  <AccordionTrigger className="text-left px-6 py-4 hover:no-underline group">
                    <div className="flex items-center gap-4">
                      <div
                        className={`p-2 rounded-lg bg-gradient-to-r ${getCategoryColor(
                          faq.category
                        )} text-white group-hover:scale-110 transition-transform duration-300`}
                      >
                        {faq.icon}
                      </div>
                      <div className="flex-1">
                        <div className="font-semibold text-lg group-hover:text-orange-500 transition-colors duration-300">
                          {faq.question}
                        </div>
                        <div className="text-sm text-muted-foreground mt-1">
                          {faq.category}
                        </div>
                      </div>
                    </div>
                  </AccordionTrigger>
                  <AccordionContent className="px-6 pb-6 text-muted-foreground leading-relaxed">
                    <div className="pl-16">{faq.answer}</div>
                  </AccordionContent>
                </AccordionItem>
              </motion.div>
            ))}
          </Accordion>
        </motion.div>

        {/* Contact CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <div className="bg-gradient-to-r from-orange-500/10 to-red-500/10 border border-orange-500/20 rounded-2xl p-8 md:p-12 max-w-4xl mx-auto">
            <div className="flex items-center justify-center w-16 h-16 mx-auto mb-6 bg-gradient-to-r from-orange-500 to-red-500 text-white rounded-full">
              <MessageCircle className="h-8 w-8" />
            </div>

            <h3 className="text-2xl md:text-3xl font-bold mb-4">
              まだ質問がありますか？
            </h3>
            <p className="text-muted-foreground mb-8 max-w-2xl mx-auto">
              Speed Build AIに関するご質問、技術的なサポート、カスタマイズのご相談など、
              お気軽にお問い合わせください。専門チームが迅速にサポートいたします。
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                asChild
                variant="outline"
                size="lg"
                className="border-2 gap-2"
              >
                <Link href="mailto:contact@speedbuild.dev">
                  <Mail className="h-4 w-4" />
                  メールで問い合わせ
                </Link>
              </Button>
              <Button
                asChild
                size="lg"
                className="gap-2 bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 text-white border-0 shadow-lg hover:shadow-xl transition-all duration-300"
              >
                <Link href="/contact">
                  無料相談を予約 <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
            </div>

            <div className="mt-8 pt-8 border-t border-border/50">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-sm">
                <div className="text-center">
                  <div className="font-semibold mb-1">📧 メールサポート</div>
                  <div className="text-muted-foreground">24時間以内に返信</div>
                </div>
                <div className="text-center">
                  <div className="font-semibold mb-1">📚 詳細ドキュメント</div>
                  <div className="text-muted-foreground">
                    包括的なガイド付き
                  </div>
                </div>
                <div className="text-center">
                  <div className="font-semibold mb-1">🎥 動画解説</div>
                  <div className="text-muted-foreground">
                    5時間の詳細チュートリアル
                  </div>
                </div>
              </div>
            </div>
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

        {/* Grid Pattern */}
        <div className="absolute inset-0 w-full h-full bg-[linear-gradient(to_right,#80808008_1px,transparent_1px),linear-gradient(to_bottom,#80808008_1px,transparent_1px)] bg-[size:32px_32px]"></div>
      </div>
    </section>
  );
}
