"use client";

import { motion } from "framer-motion";
import {
  FileText,
  Building2,
  User,
  MapPin,
  Mail,
  CreditCard,
  Package,
  RefreshCw,
  Shield,
  Scale,
  Calendar,
  Globe,
} from "lucide-react";
import Link from "next/link";

export default function LegalPage() {
  const sections = [
    {
      icon: Building2,
      title: "販売事業者",
      content: [
        {
          text: "ShinCode",
        },
      ],
    },
    {
      icon: User,
      title: "代表者",
      content: [
        {
          text: "Shin",
        },
      ],
    },
    {
      icon: MapPin,
      title: "所在地",
      content: [
        {
          text: "請求があった場合に遅滞なく開示いたします",
        },
      ],
    },
    {
      icon: Mail,
      title: "電話番号",
      content: [
        {
          text: "請求があった場合に遅滞なく開示いたします",
        },
      ],
    },
    {
      icon: Mail,
      title: "メールアドレス",
      content: [
        {
          text: "shincodeinc@gmail.com",
        },
        {
          subtitle: "サポート対応",
          text: "24時間受付、原則24時間以内に回答\n※お問い合わせはメールにて受け付けております。",
        },
      ],
    },
    {
      icon: Globe,
      title: "ウェブサイト",
      content: [
        {
          text: process.env.NEXT_PUBLIC_APP_URL || "https://speed-build-ai.com",
        },
      ],
    },
    {
      icon: CreditCard,
      title: "販売価格",
      content: [
        {
          subtitle: "買い切り商品",
          text: "• スタートアップテンプレート: ¥34,900（税込）\n• 完全マスターパック: ¥39,800（税込）",
        },
        {
          text: "※価格は予告なく変更する場合がございます。\n※商品代金以外に別途料金が発生することはありません。",
        },
      ],
    },
    {
      icon: Package,
      title: "商品代金以外の必要料金",
      content: [
        {
          text: "なし\n※インターネット接続料金、通信料金等はお客様のご負担となります。",
        },
      ],
    },
    {
      icon: CreditCard,
      title: "お支払い方法",
      content: [
        {
          subtitle: "クレジットカード決済（Stripe）",
          text: "VISA / MasterCard / American Express / JCB / Diners Club / Discover",
        },
        {
          text: "※決済処理はStripe社のセキュアな決済システムを利用しています。",
        },
      ],
    },
    {
      icon: Calendar,
      title: "お支払い時期",
      content: [
        {
          text: "商品購入時に即時決済されます。",
        },
      ],
    },
    {
      icon: Package,
      title: "商品の引渡時期",
      content: [
        {
          text: "決済完了後、即時（GitHubリポジトリへのアクセス権付与および動画講座へのアクセス権）",
        },
      ],
    },
    {
      icon: RefreshCw,
      title: "返品・交換・キャンセルについて",
      content: [
        {
          text: "デジタルコンテンツの性質上、購入後の返品・返金は原則として受け付けておりません。",
        },
        {
          subtitle: "ただし、以下の場合は個別対応いたします",
          text: "• 商品に重大な瑕疵がある場合\n• アクセス権が正常に付与されない場合",
        },
        {
          subtitle: "キャンセルについて",
          text: "決済完了前であればキャンセル可能です。\n決済完了後のキャンセルは上記の条件に該当する場合のみ対応いたします。",
        },
        {
          subtitle: "お問い合わせ",
          text: "返金をご希望の場合は、購入後7日以内にshincodeinc@gmail.comまでご連絡ください。",
        },
      ],
    },
    {
      icon: Shield,
      title: "動作環境",
      content: [
        {
          subtitle: "推奨ブラウザ",
          text: "Google Chrome（最新版）/ Mozilla Firefox（最新版）/ Safari（最新版）/ Microsoft Edge（最新版）",
        },
        {
          subtitle: "その他の要件",
          text: "• 安定したインターネット接続\n• JavaScriptおよびCookieが有効であること",
        },
      ],
    },
    {
      icon: FileText,
      title: "表現および商品に関する注意事項",
      content: [
        {
          text: "本商品に示された表現や効果は、個人の感想であり、必ずしも成果や効果を保証するものではありません。\n本サービスは技術学習およびビジネス支援を目的としたツールであり、ご利用者様の努力や工夫によって得られる成果は異なります。",
        },
      ],
    },
    {
      icon: Shield,
      title: "個人情報の取り扱い",
      content: [
        {
          text: "お客様からお預かりした個人情報は、商品の発送、サービスの提供、お客様へのご連絡以外の目的には使用いたしません。",
        },
        {
          text: "詳細はプライバシーポリシーをご確認ください。",
        },
      ],
    },
    {
      icon: Shield,
      title: "免責事項",
      content: [
        {
          text: "当サービスは、サービスの内容について万全を期しておりますが、その内容の正確性、安全性等を保証するものではありません。",
        },
        {
          text: "当サービスの利用により発生した損害について、当方は一切の責任を負いかねます。ただし、法律で定められた範囲内においては、この限りではありません。",
        },
        {
          text: "システムメンテナンス、通信障害等により、サービスが一時的に利用できない場合がございます。予めご了承ください。",
        },
      ],
    },
    {
      icon: FileText,
      title: "知的財産権",
      content: [
        {
          text: "本サービスで提供される全てのコンテンツ（テキスト、画像、動画、ソースコード等）の著作権は、ShinCodeまたは正当な権利者に帰属します。\n個人利用の範囲を超えた複製、転載、配布等は固く禁じます。",
        },
      ],
    },
    {
      icon: Scale,
      title: "準拠法・管轄裁判所",
      content: [
        {
          text: "本規約の解釈および適用は、日本国法に準拠するものとします。\n本サービスに関する一切の紛争については、那覇地方裁判所を第一審の専属的合意管轄裁判所とします。",
        },
      ],
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-background via-background/95 to-muted/20">
      {/* ヘッダー */}
      <div className="border-b border-border/50 bg-background/80 backdrop-blur-lg sticky top-0 z-50">
        <div className="container max-w-6xl mx-auto px-4 py-6">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
          >
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M15 19l-7-7 7-7"
              />
            </svg>
            <span>トップページへ戻る</span>
          </Link>
        </div>
      </div>

      {/* メインコンテンツ */}
      <div className="container max-w-6xl mx-auto px-4 py-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <div className="inline-flex p-3 rounded-2xl bg-gradient-to-br from-orange-500/10 to-pink-500/10 mb-6">
            <FileText className="w-8 h-8 text-orange-500" />
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-orange-600 to-pink-600 bg-clip-text text-transparent">
            特定商取引法に基づく表記
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            特定商取引法に基づき、以下の通り表記いたします。
          </p>
        </motion.div>

        {/* セクション */}
        <div className="space-y-12">
          {sections.map((section, index) => (
            <motion.section
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.05 }}
              className="bg-card/50 backdrop-blur-sm rounded-2xl border border-border/50 p-8 hover:border-orange-500/20 transition-colors"
            >
              <div className="flex items-start gap-4 mb-6">
                <div className="p-2 rounded-lg bg-gradient-to-br from-orange-500/10 to-pink-500/10">
                  <section.icon className="w-6 h-6 text-orange-500" />
                </div>
                <h2 className="text-2xl font-bold flex-1">{section.title}</h2>
              </div>

              <div className="space-y-4 ml-14">
                {section.content.map((item, itemIndex) => (
                  <div key={itemIndex}>
                    {item.subtitle && (
                      <h3 className="font-semibold text-foreground/90 mb-2">
                        {item.subtitle}
                      </h3>
                    )}
                    <p className="text-muted-foreground leading-relaxed whitespace-pre-line">
                      {item.text}
                    </p>
                  </div>
                ))}
              </div>
            </motion.section>
          ))}
        </div>

        {/* 最終更新日 */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: sections.length * 0.05 }}
          className="mt-16 text-center bg-gradient-to-br from-orange-500/5 to-pink-500/5 rounded-2xl p-8 border border-border/50"
        >
          <div className="flex items-center justify-center gap-2 text-sm text-muted-foreground">
            <Calendar className="w-4 h-4" />
            <span>最終更新日: 2025年10月5日</span>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
