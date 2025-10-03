import { Metadata } from "next";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { HeroSection } from "@/components/sections/HeroSection";
import { FeaturesSection } from "@/components/sections/FeaturesSection";
import { BenefitsSection } from "@/components/sections/BenefitsSection";
import { MCPSection } from "@/components/sections/MCPSection";
import { PricingSection } from "@/components/sections/PricingSection";
import { TestimonialsSection } from "@/components/sections/TestimonialsSection";
import { FAQSection } from "@/components/sections/FAQSection";

export const metadata: Metadata = {
  title: "AIコンテンツ生成で業務効率を10倍に",
  description: "Speed Build AIは、最新のAI技術を活用して高品質なコンテンツを瞬時に生成。ブログ記事、メール、SNS投稿など、あらゆるコンテンツ作成を効率化します。今なら14日間無料トライアル実施中。",
  keywords: ["AI コンテンツ生成", "自動ライティング", "SEO最適化", "ブログ自動化", "メール作成", "SNS投稿", "コピーライティング AI"],
  openGraph: {
    title: "Speed Build AI - 次世代AIコンテンツ生成プラットフォーム",
    description: "業務時間を90%削減。AIが高品質なコンテンツを自動生成し、ビジネスの成長を加速させます。",
    images: [
      {
        url: "/og-image-home.png",
        width: 1200,
        height: 630,
        alt: "Speed Build AI - AIコンテンツ生成プラットフォーム",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Speed Build AI - 業務効率を10倍にするAIツール",
    description: "最新のAI技術でコンテンツ作成を自動化。今なら14日間無料でお試しいただけます。",
    images: ["/twitter-image-home.png"],
  },
  alternates: {
    canonical: "/",
  },
};

export default function MarketingPage() {
  // Stripe価格IDをサーバーサイドで取得
  const templatePriceId = process.env.STRIPE_PRICE_ID_TEMPLATE || "";
  const guidePriceId = process.env.STRIPE_PRICE_ID_GUIDE || "";

  return (
    <>
      <Header />
      <HeroSection />
      <FeaturesSection />
      <BenefitsSection />
      <MCPSection />
      <PricingSection
        templatePriceId={templatePriceId}
        guidePriceId={guidePriceId}
      />
      <TestimonialsSection />
      <FAQSection />
      <Footer />
    </>
  );
}
