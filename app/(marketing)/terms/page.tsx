"use client";

import { motion } from "framer-motion";
import { FileText, CheckCircle, AlertCircle, Ban, CreditCard, Shield, Scale, MessageSquare } from "lucide-react";
import Link from "next/link";

export default function TermsPage() {
  const sections = [
    {
      icon: FileText,
      title: "1. サービスの概要",
      content: [
        {
          subtitle: "サービス内容",
          text: "Speed Build AI（以下「本サービス」）は、AI技術を活用した画像生成サービスです。ユーザーはテキストプロンプトを入力することで、AIが画像を生成します。"
        },
        {
          subtitle: "利用資格",
          text: "本サービスは13歳以上の方がご利用いただけます。法人としてご利用の場合は、法的に有効な契約を締結する権限を持つ方が登録してください。"
        },
        {
          subtitle: "アカウント登録",
          text: "サービスの利用には、有効なメールアドレスによるアカウント登録が必要です。登録情報は正確かつ最新の状態を維持してください。"
        },
        {
          subtitle: "契約の成立",
          text: "利用規約への同意をもって、お客様と当社の間で利用契約が成立します。"
        }
      ]
    },
    {
      icon: CheckCircle,
      title: "2. 利用規則",
      content: [
        {
          subtitle: "適切な利用",
          text: "本サービスは、創造的な目的、教育、研究、個人的な楽しみのために使用してください。商業利用も可能ですが、生成された画像の権利については後述の条項をご確認ください。"
        },
        {
          subtitle: "アカウントの管理",
          text: "アカウントのセキュリティを維持する責任はユーザーにあります。パスワードは定期的に変更し、他者と共有しないでください。"
        },
        {
          subtitle: "クレジットシステム",
          text: "画像生成にはクレジットを消費します。各プランに応じて月次でクレジットが付与され、未使用分は翌月に繰り越されません。"
        },
        {
          subtitle: "フェアユース",
          text: "サービスの品質維持のため、過度な利用や自動化ツールの使用を制限する場合があります。"
        }
      ]
    },
    {
      icon: Ban,
      title: "3. 禁止事項",
      content: [
        {
          subtitle: "違法コンテンツ",
          text: "違法、有害、脅迫的、虐待的、嫌がらせ、中傷的、卑猥、わいせつ、または他者のプライバシーを侵害するコンテンツの生成は禁止です。"
        },
        {
          subtitle: "知的財産権の侵害",
          text: "他者の著作権、商標権、特許権、その他の知的財産権を侵害するコンテンツの生成は禁止です。"
        },
        {
          subtitle: "なりすまし・詐欺",
          text: "他人になりすます、または虚偽の情報を流布する目的での使用は禁止です。ディープフェイクや誤解を招く画像の生成も含まれます。"
        },
        {
          subtitle: "システムへの干渉",
          text: "サービスの正常な運営を妨げる行為、不正アクセス、リバースエンジニアリング、自動化ツールの不正使用は禁止です。"
        },
        {
          subtitle: "未成年者の保護",
          text: "未成年者を性的に描写したり、搾取したりするコンテンツの生成は厳格に禁止され、法執行機関に報告されます。"
        }
      ]
    },
    {
      icon: Shield,
      title: "4. 知的財産権",
      content: [
        {
          subtitle: "生成コンテンツの所有権",
          text: "有料プランのユーザーが生成した画像の著作権は、適用法の範囲内でユーザーに帰属します。無料プランで生成された画像は、当社とユーザーの共有権利となります。"
        },
        {
          subtitle: "ライセンス付与",
          text: "ユーザーは、生成した画像を当社がサービス改善、マーケティング、プロモーションの目的で使用することを許諾します（有料プランユーザーはオプトアウト可能）。"
        },
        {
          subtitle: "サービスの知的財産",
          text: "本サービスのソフトウェア、デザイン、ロゴ、その他のコンテンツは当社または第三者の知的財産であり、無断使用は禁止されます。"
        },
        {
          subtitle: "第三者の権利",
          text: "生成された画像が第三者の権利を侵害しないことを確認する責任はユーザーにあります。"
        }
      ]
    },
    {
      icon: CreditCard,
      title: "5. 料金と支払い",
      content: [
        {
          subtitle: "料金体系",
          text: "サービスは無料プランと複数の有料プランを提供しています。各プランの詳細は価格ページでご確認ください。"
        },
        {
          subtitle: "支払い方法",
          text: "有料プランの支払いは、Stripe経由でクレジットカード、デビットカードで行われます。支払い情報は安全に処理され、当社のサーバーには保存されません。"
        },
        {
          subtitle: "自動更新",
          text: "有料プランは自動更新されます。キャンセルは次回更新日の24時間前までに行ってください。"
        },
        {
          subtitle: "返金ポリシー",
          text: "月額料金は原則として返金不可です。ただし、サービスの重大な不具合により利用できなかった場合は、日割り計算での返金を検討します。"
        },
        {
          subtitle: "価格変更",
          text: "価格変更の場合は30日前に通知します。継続利用は新価格への同意とみなされます。"
        }
      ]
    },
    {
      icon: AlertCircle,
      title: "6. 免責事項と責任制限",
      content: [
        {
          subtitle: "サービスの提供",
          text: "本サービスは「現状のまま」提供され、明示的または黙示的な保証（商品性、特定目的への適合性、権利非侵害を含む）は一切ありません。"
        },
        {
          subtitle: "責任の制限",
          text: "法律で認められる最大限の範囲で、当社の責任は直近12ヶ月間にお客様が支払った金額を上限とします。"
        },
        {
          subtitle: "間接損害の免責",
          text: "いかなる場合も、間接的、偶発的、特別、懲罰的、または結果的損害について責任を負いません。"
        },
        {
          subtitle: "第三者コンテンツ",
          text: "第三者のサービスやコンテンツへのリンクは便宜のために提供されており、当社はその内容について責任を負いません。"
        }
      ]
    },
    {
      icon: Scale,
      title: "7. 契約の終了",
      content: [
        {
          subtitle: "ユーザーによる解約",
          text: "ユーザーはいつでもアカウントを削除し、サービスの利用を終了できます。有料プランの場合、現在の請求期間の終了まで利用可能です。"
        },
        {
          subtitle: "当社による終了",
          text: "利用規約違反、不正利用、長期間の未使用の場合、当社は事前通知なしにアカウントを停止または削除する権利を有します。"
        },
        {
          subtitle: "終了後の処理",
          text: "契約終了後、ユーザーデータは30日間保持された後、完全に削除されます。この期間中にデータのエクスポートをリクエストできます。"
        },
        {
          subtitle: "存続条項",
          text: "知的財産権、免責事項、責任制限、準拠法に関する条項は、契約終了後も有効です。"
        }
      ]
    },
    {
      icon: MessageSquare,
      title: "8. その他の条項",
      content: [
        {
          subtitle: "準拠法と管轄",
          text: "本規約は日本法に準拠し、東京地方裁判所を専属的合意管轄裁判所とします。"
        },
        {
          subtitle: "規約の変更",
          text: "当社は必要に応じて利用規約を変更できます。重要な変更は30日前に通知し、継続利用は変更への同意とみなされます。"
        },
        {
          subtitle: "完全合意",
          text: "本規約は、お客様と当社の間の完全な合意を構成し、以前のすべての合意に優先します。"
        },
        {
          subtitle: "分離可能性",
          text: "本規約のいずれかの条項が無効とされた場合でも、残りの条項は有効に存続します。"
        },
        {
          subtitle: "権利放棄",
          text: "当社が権利を行使しなかった場合でも、将来における権利の放棄とはみなされません。"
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
            <FileText className="w-8 h-8 text-orange-500" />
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-orange-600 to-pink-600 bg-clip-text text-transparent">
            利用規約
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Speed Build AIサービスのご利用にあたり、以下の利用規約にご同意いただく必要があります。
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

        {/* 同意セクション */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: sections.length * 0.1 }}
          className="mt-16 text-center bg-gradient-to-br from-orange-500/5 to-pink-500/5 rounded-2xl p-12 border border-border/50"
        >
          <h2 className="text-2xl font-bold mb-4">お問い合わせ</h2>
          <p className="text-muted-foreground mb-8 max-w-2xl mx-auto">
            利用規約に関するご質問がある場合は、以下の連絡先までお問い合わせください。
          </p>
          <div className="space-y-4">
            <div className="inline-flex items-center gap-3 text-lg">
              <MessageSquare className="w-5 h-5 text-orange-500" />
              <a
                href="mailto:support@speedbuild-ai.com"
                className="text-orange-600 hover:text-orange-700 font-medium transition-colors"
              >
                support@speedbuild-ai.com
              </a>
            </div>
            <div className="pt-4 border-t border-border/50 mt-8">
              <p className="text-sm text-muted-foreground">
                本サービスをご利用いただくことで、これらの利用規約に同意したものとみなされます。
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}