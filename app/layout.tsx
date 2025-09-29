import "./globals.css";
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { ThemeProvider } from "@/components/ThemeProvider";
import { GoogleAnalytics } from "@/components/analytics/google-analytics";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: {
    default: "Speed Build AI - Next.js AI SaaS Boilerplate",
    template: "%s | Speed Build AI",
  },
  description:
    "プロダクション対応のNext.js AI SaaSボイラーテンプレート。Supabase認証、Stripe決済、AI機能統合済み。数分でAIプロダクトを立ち上げ可能。",
  keywords: [
    "Next.js",
    "AI SaaS",
    "ボイラーテンプレート",
    "Supabase",
    "Stripe",
    "TypeScript",
    "Tailwind CSS",
    "shadcn/ui",
    "GPT",
    "Gemini",
    "Claude",
    "スターターキット",
    "テンプレート",
  ],
  authors: [{ name: "Speed Build AI" }],
  creator: "Speed Build AI",
  publisher: "Speed Build AI",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_APP_URL || "https://speed-build-ai.com"
  ),
  openGraph: {
    title: "Speed Build AI - Next.js AI SaaS Boilerplate",
    description:
      "プロダクション対応のAI SaaSボイラーテンプレート。認証・決済・AI機能を統合済み。今すぐAIプロダクトの開発を開始。",
    url: "/",
    siteName: "Speed Build AI",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Speed Build AI - Next.js AI SaaS Boilerplate",
      },
    ],
    locale: "ja_JP",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Speed Build AI - Next.js AI SaaS Boilerplate",
    description:
      "プロダクション対応のAI SaaSテンプレート。認証・決済・AI機能統合済み。",
    images: ["/twitter-image.png"],
    creator: "@speedbuildai",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: [
      { url: "/favicon.ico" },
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
    ],
    apple: [
      { url: "/apple-touch-icon.png" },
      { url: "/apple-touch-icon-180x180.png", sizes: "180x180" },
    ],
    other: [
      {
        rel: "mask-icon",
        url: "/safari-pinned-tab.svg",
        color: "#ea580c",
      },
    ],
  },
  manifest: "/site.webmanifest",
  alternates: {
    canonical: "/",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.className} antialiased`}>
        {process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID && (
          <GoogleAnalytics
            measurementId={process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID}
          />
        )}
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
