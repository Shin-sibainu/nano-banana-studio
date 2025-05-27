"use client";

import { useState } from "react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    question: "Speed Buildスターターキットには何が含まれていますか？",
    answer: "Speed Buildには、Next.js 13+ App Routerプロジェクト、Supabase認証とデータベース連携、Stripeサブスクリプション決済処理、shadcn/uiコンポーネント、Framer Motionアニメーション、ダークモード対応が含まれています。全て事前設定済みですぐに使用でき、セットアップに要する数週間を節約できます。",
  },
  {
    question: "Speed Buildを使用するには、含まれる全ての技術を知っている必要がありますか？",
    answer: "いいえ、全ての技術に関する深い専門知識は必要ありません。スターターキットには詳細なドキュメントが付属しており、完全パッケージを選択した場合は、動画講座で全ての機能の仕組みを解説します。ReactとJavaScript/TypeScriptの基本的な知識があれば十分です。",
  },
  {
    question: "Speed Buildを商用プロジェクトで使用できますか？",
    answer: "もちろんです！購入には商用ライセンスが含まれており、クライアントワークや商用製品を含む、好きなだけのプロジェクトでSpeed Buildを使用できます。",
  },
  {
    question: "今後、スターターキットのアップデートは提供されますか？",
    answer: "はい、購入には Speed Build スターターキットの生涯アップデートが含まれています。新機能の追加や含まれる技術の進化に応じて、最新バージョンにアクセスできます。",
  },
  {
    question: "スターターキットを自分のニーズに合わせてカスタマイズするにはどうすればよいですか？",
    answer: "Speed Buildは簡単にカスタマイズできるように設計されています。コードはクリーンで構造化されており、ベストプラクティスに従っています。必要に応じて任意の部分を修正し、新機能を追加したり、不要な機能を削除したりできます。完全パッケージには詳細なカスタマイズチュートリアルが含まれています。",
  },
  {
    question: "購入にはテクニカルサポートが含まれていますか？",
    answer: "完全パッケージには、スターターキットの実装やカスタマイズに関する質問に対応するメールサポートが含まれています。GitHubリポジトリオプションには直接のサポートは含まれませんが、GitHubで問題を報告することができます。",
  },
  {
    question: "2つの料金プランの違いは何ですか？",
    answer: "両プランとも同じSpeed Buildスターターキットが含まれています。完全パッケージには、コードベースの全ての部分を説明し、ベストプラクティスを教え、特定のニーズに合わせてスターターキットをカスタマイズおよび拡張する方法を示す包括的な動画講座も含まれています。",
  },
  {
    question: "Speed Buildを使用するにはSupabaseとStripeのアカウントが必要ですか？",
    answer: "はい、これらの機能を使用するには独自のSupabaseとStripeアカウントを作成する必要があります。両サービスとも、開発や小規模プロジェクトに十分な無料プランを提供しています。スターターキットにはアカウントの接続手順が含まれています。",
  },
];

export function FAQSection() {
  return (
    <section id="faqs" className="py-20 md:py-28">
      <div className="container max-w-6xl px-4 mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 font-heading">
            よくある質問
          </h2>
          <p className="text-muted-foreground text-lg">
            Speed Buildに関する一般的な質問への回答をご覧ください。
          </p>
        </div>

        <div className="max-w-3xl mx-auto">
          <Accordion type="single" collapsible className="w-full">
            {faqs.map((faq, i) => (
              <AccordionItem key={i} value={`item-${i}`}>
                <AccordionTrigger className="text-left">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>

        <div className="text-center mt-12">
          <p className="text-muted-foreground mb-4">
            まだ質問がありますか？お気軽にお問い合わせください。
          </p>
          <p className="font-medium">
            メールアドレス：{" "}
            <a
              href="mailto:contact@speedbuild.dev"
              className="text-primary underline underline-offset-4"
            >
              contact@speedbuild.dev
            </a>
          </p>
        </div>
      </div>
    </section>
  );
}