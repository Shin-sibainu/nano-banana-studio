"use client";

import { motion } from "framer-motion";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  BookOpen,
  MessageCircle,
  FileQuestion,
  Sparkles,
  CreditCard,
  Settings,
  Shield,
  Zap,
  HelpCircle,
  ExternalLink,
  Mail,
} from "lucide-react";

const faqs = [
  {
    category: "はじめに",
    icon: <Sparkles className="h-4 w-4" />,
    questions: [
      {
        question: "Speed Build AIとは何ですか？",
        answer:
          "Speed Build AIは、AIを活用してコンテンツ生成を支援するプラットフォームです。ブログ記事、SNS投稿、メール、スクリプトなど、様々なタイプのコンテンツを素早く生成できます。",
      },
      {
        question: "どのようなコンテンツを生成できますか？",
        answer:
          "ブログ記事、ソーシャルメディア投稿、ビジネスメール、動画スクリプト、プロダクト説明など、多様なコンテンツタイプに対応しています。各コンテンツはプロフェッショナル、カジュアル、クリエイティブなど、異なるトーンで生成可能です。",
      },
      {
        question: "無料で使えますか？",
        answer:
          "新規登録時に無料クレジットを提供しています。その後は、月額プランまたは追加クレジットの購入により継続してご利用いただけます。",
      },
    ],
  },
  {
    category: "クレジットとプラン",
    icon: <CreditCard className="h-4 w-4" />,
    questions: [
      {
        question: "クレジットシステムはどのように機能しますか？",
        answer:
          "1回のコンテンツ生成につき1クレジットを消費します。月額プランには毎月一定数のクレジットが含まれ、未使用分は翌月に繰り越されます（プランごとに上限あり）。",
      },
      {
        question: "どのプランを選ぶべきですか？",
        answer:
          "スタータープラン（100クレジット/月）は個人利用に最適です。プロフェッショナルプラン（500クレジット/月）は小規模ビジネス向け、エンタープライズプラン（2,000クレジット/月）は大量のコンテンツが必要な組織向けです。",
      },
      {
        question: "プランの変更はできますか？",
        answer:
          "はい、いつでもプランをアップグレードまたはダウングレードできます。変更は次の請求サイクルから適用されます。",
      },
    ],
  },
  {
    category: "生成機能",
    icon: <Zap className="h-4 w-4" />,
    questions: [
      {
        question: "生成結果の品質を向上させるには？",
        answer:
          "詳細で具体的なトピックを入力し、適切なトーンと長さを選択してください。また、生成後に結果を編集して、さらにカスタマイズすることも可能です。",
      },
      {
        question: "生成履歴は保存されますか？",
        answer:
          "はい、すべての生成履歴は自動的に保存され、履歴ページからいつでも確認できます。履歴から過去の生成結果をコピーして再利用することも可能です。",
      },
      {
        question: "複数の言語に対応していますか？",
        answer:
          "現在は日本語と英語に対応しています。今後、さらに多くの言語サポートを追加予定です。",
      },
    ],
  },
  {
    category: "技術的な問題",
    icon: <Settings className="h-4 w-4" />,
    questions: [
      {
        question: "生成が失敗する場合はどうすればよいですか？",
        answer:
          "ネットワーク接続を確認し、ページを更新してください。問題が続く場合は、ブラウザのキャッシュをクリアするか、別のブラウザでお試しください。",
      },
      {
        question: "対応しているブラウザは？",
        answer:
          "Chrome、Firefox、Safari、Edgeの最新版に対応しています。最適なパフォーマンスのため、最新バージョンのブラウザをご利用ください。",
      },
      {
        question: "APIアクセスは提供していますか？",
        answer:
          "現在、エンタープライズプランのお客様向けにAPI アクセスを提供しています。詳細についてはお問い合わせください。",
      },
    ],
  },
  {
    category: "セキュリティとプライバシー",
    icon: <Shield className="h-4 w-4" />,
    questions: [
      {
        question: "生成したコンテンツの所有権は？",
        answer:
          "生成されたコンテンツの著作権はお客様に帰属します。当社はコンテンツを保存しますが、お客様の許可なく使用することはありません。",
      },
      {
        question: "データは安全ですか？",
        answer:
          "はい、すべてのデータは暗号化され、安全に保管されています。詳細はプライバシーポリシーをご確認ください。",
      },
    ],
  },
];

const guides = [
  {
    title: "クイックスタートガイド",
    description: "Speed Build AIを使い始めるための基本的な手順",
    icon: <BookOpen className="h-5 w-5" />,
    link: "#",
  },
  {
    title: "ビデオチュートリアル",
    description: "機能の使い方を動画で学ぶ",
    icon: <FileQuestion className="h-5 w-5" />,
    link: "#",
  },
  {
    title: "APIドキュメント",
    description: "開発者向けAPI仕様書",
    icon: <ExternalLink className="h-5 w-5" />,
    link: "#",
  },
];

export default function HelpPage() {
  return (
    <div className="container mx-auto py-8 px-4 max-w-6xl">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
      >
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">ヘルプセンター</h1>
          <p className="text-muted-foreground">
            よくある質問と使い方ガイドをご確認ください
          </p>
        </div>

        {/* FAQs */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <HelpCircle className="h-5 w-5" />
              よくある質問
            </CardTitle>
          </CardHeader>
          <CardContent>
            {faqs.map((category, categoryIndex) => (
              <motion.div
                key={category.category}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: categoryIndex * 0.1 }}
                className="mb-6"
              >
                <div className="flex items-center gap-2 mb-3">
                  <div className="p-1.5 bg-primary/10 rounded">
                    {category.icon}
                  </div>
                  <h3 className="font-semibold text-lg">{category.category}</h3>
                </div>
                <Accordion type="single" collapsible className="w-full">
                  {category.questions.map((item, index) => (
                    <AccordionItem
                      key={index}
                      value={`item-${categoryIndex}-${index}`}
                    >
                      <AccordionTrigger className="text-left">
                        {item.question}
                      </AccordionTrigger>
                      <AccordionContent className="text-muted-foreground">
                        {item.answer}
                      </AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              </motion.div>
            ))}
          </CardContent>
        </Card>

        {/* Contact Support */}
        {/* <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <MessageCircle className="h-5 w-5" />
              お問い合わせ
            </CardTitle>
            <CardDescription>
              ヘルプセンターで解決しない場合は、サポートチームにお問い合わせください
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button className="flex items-center gap-2">
                <Mail className="h-4 w-4" />
                メールで問い合わせ
              </Button>
              <Button variant="outline" className="flex items-center gap-2">
                <MessageCircle className="h-4 w-4" />
                チャットサポート
              </Button>
            </div>
            <div className="mt-4 p-4 bg-muted/50 rounded-lg">
              <p className="text-sm text-muted-foreground">
                サポート営業時間: 平日 9:00-18:00 (JST)
              </p>
              <p className="text-sm text-muted-foreground mt-1">
                通常、24時間以内に返信いたします
              </p>
            </div>
          </CardContent>
        </Card> */}
      </motion.div>
    </div>
  );
}
