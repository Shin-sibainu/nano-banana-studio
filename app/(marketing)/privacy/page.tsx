"use client";

import { motion } from "framer-motion";
import { Shield, Lock, Eye, Server, Users, Mail, Globe, Calendar } from "lucide-react";
import Link from "next/link";

export default function PrivacyPage() {
  const sections = [
    {
      icon: Shield,
      title: "1. 収集する情報",
      content: [
        {
          subtitle: "アカウント情報",
          text: "サービスの利用登録時に、お名前、メールアドレス、パスワードなどの基本情報を収集します。"
        },
        {
          subtitle: "支払い情報",
          text: "有料プランをご利用の場合、決済処理はStripe社を通じて行われ、クレジットカード情報は当社のサーバーには保存されません。"
        },
        {
          subtitle: "利用データ",
          text: "サービスの利用状況、生成された画像のプロンプト、使用したクレジット数などを記録します。"
        },
        {
          subtitle: "技術情報",
          text: "IPアドレス、ブラウザの種類、アクセス時間などの技術的な情報を自動的に収集します。"
        }
      ]
    },
    {
      icon: Lock,
      title: "2. 情報の利用目的",
      content: [
        {
          subtitle: "サービスの提供",
          text: "AI画像生成サービスの提供、アカウント管理、カスタマーサポートの提供のために使用します。"
        },
        {
          subtitle: "サービスの改善",
          text: "ユーザー体験の向上、新機能の開発、サービス品質の改善のために利用します。"
        },
        {
          subtitle: "コミュニケーション",
          text: "サービスに関する重要なお知らせ、更新情報、プロモーション情報の送信に使用します（配信停止可能）。"
        },
        {
          subtitle: "法的要件",
          text: "法律上の義務を遵守し、利用規約の執行、不正利用の防止のために必要な場合に使用します。"
        }
      ]
    },
    {
      icon: Eye,
      title: "3. 情報の共有と開示",
      content: [
        {
          subtitle: "第三者サービスプロバイダー",
          text: "決済処理（Stripe）、認証サービス（Supabase）、画像生成API（Google Gemini）など、サービス提供に必要な信頼できる第三者とのみ共有します。"
        },
        {
          subtitle: "法的要求",
          text: "法律、規制、法的手続き、政府の要請に応じる必要がある場合に情報を開示することがあります。"
        },
        {
          subtitle: "事業譲渡",
          text: "合併、買収、資産売却の場合、お客様の情報は譲渡される資産の一部となる可能性があります。"
        },
        {
          subtitle: "同意に基づく共有",
          text: "上記以外の場合、お客様の明示的な同意なしに個人情報を第三者と共有することはありません。"
        }
      ]
    },
    {
      icon: Server,
      title: "4. データの保護",
      content: [
        {
          subtitle: "暗号化",
          text: "すべての通信はSSL/TLS暗号化により保護され、パスワードは安全にハッシュ化されて保存されます。"
        },
        {
          subtitle: "アクセス制限",
          text: "個人情報へのアクセスは、業務上必要な従業員のみに制限されています。"
        },
        {
          subtitle: "定期的な監査",
          text: "セキュリティ対策の有効性を確認するため、定期的な監査とテストを実施しています。"
        },
        {
          subtitle: "インシデント対応",
          text: "データ侵害が発生した場合、72時間以内に影響を受けるユーザーに通知し、適切な対策を講じます。"
        }
      ]
    },
    {
      icon: Users,
      title: "5. お客様の権利",
      content: [
        {
          subtitle: "アクセス権",
          text: "お客様は、当社が保有する自身の個人情報にアクセスし、コピーを要求する権利があります。"
        },
        {
          subtitle: "訂正権",
          text: "不正確または不完全な個人情報の訂正を要求する権利があります。"
        },
        {
          subtitle: "削除権",
          text: "特定の条件下で、個人情報の削除を要求する権利があります（「忘れられる権利」）。"
        },
        {
          subtitle: "データポータビリティ",
          text: "構造化され、一般的に使用される形式で個人情報を受け取る権利があります。"
        }
      ]
    },
    {
      icon: Globe,
      title: "6. Cookieの使用",
      content: [
        {
          subtitle: "必須Cookie",
          text: "サービスの基本的な機能（認証状態の維持など）に必要なCookieを使用します。"
        },
        {
          subtitle: "分析Cookie",
          text: "サービスの利用状況を把握し、改善するためのCookieを使用します（Google Analytics等）。"
        },
        {
          subtitle: "設定の保存",
          text: "言語設定、テーマ設定などのユーザー設定を保存するためにCookieを使用します。"
        },
        {
          subtitle: "Cookie管理",
          text: "ブラウザの設定でCookieを無効にすることができますが、一部の機能が制限される場合があります。"
        }
      ]
    },
    {
      icon: Mail,
      title: "7. 子供のプライバシー",
      content: [
        {
          subtitle: "年齢制限",
          text: "本サービスは13歳未満の方を対象としていません。13歳未満の方から意図的に情報を収集することはありません。"
        },
        {
          subtitle: "保護者の同意",
          text: "13歳以上18歳未満の方は、保護者の同意を得てサービスを利用してください。"
        }
      ]
    },
    {
      icon: Calendar,
      title: "8. ポリシーの変更",
      content: [
        {
          subtitle: "更新通知",
          text: "プライバシーポリシーに重要な変更を加える場合は、メールまたはサービス内通知でお知らせします。"
        },
        {
          subtitle: "施行日",
          text: "変更は通知から30日後に有効となります。継続利用は変更への同意とみなされます。"
        },
        {
          subtitle: "最終更新日",
          text: "2024年12月24日"
        }
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-background via-background/95 to-muted/20">
      {/* ヘッダー */}
      <div className="border-b border-border/50 bg-background/80 backdrop-blur-lg sticky top-0 z-50">
        <div className="container max-w-6xl mx-auto px-4 py-6">
          <Link href="/" className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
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
            <Shield className="w-8 h-8 text-orange-500" />
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-orange-600 to-pink-600 bg-clip-text text-transparent">
            プライバシーポリシー
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            お客様の個人情報の取り扱いについて、以下のとおりプライバシーポリシーを定めます。
          </p>
        </motion.div>

        {/* セクション */}
        <div className="space-y-12">
          {sections.map((section, index) => (
            <motion.section
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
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
                    <h3 className="font-semibold text-foreground/90 mb-2">
                      {item.subtitle}
                    </h3>
                    <p className="text-muted-foreground leading-relaxed">
                      {item.text}
                    </p>
                  </div>
                ))}
              </div>
            </motion.section>
          ))}
        </div>

        {/* お問い合わせセクション */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: sections.length * 0.1 }}
          className="mt-16 text-center bg-gradient-to-br from-orange-500/5 to-pink-500/5 rounded-2xl p-12 border border-border/50"
        >
          <h2 className="text-2xl font-bold mb-4">お問い合わせ</h2>
          <p className="text-muted-foreground mb-8 max-w-2xl mx-auto">
            プライバシーポリシーに関するご質問やご懸念がある場合は、以下の連絡先までお問い合わせください。
          </p>
          <div className="inline-flex items-center gap-3 text-lg">
            <Mail className="w-5 h-5 text-orange-500" />
            <a
              href="mailto:privacy@speedbuild-ai.com"
              className="text-orange-600 hover:text-orange-700 font-medium transition-colors"
            >
              privacy@speedbuild-ai.com
            </a>
          </div>
        </motion.div>
      </div>
    </div>
  );
}