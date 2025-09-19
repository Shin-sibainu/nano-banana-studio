import "./globals.css";
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { ThemeProvider } from "@/components/ThemeProvider";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: {
    default: "Speed Build AI - AIコンテンツ生成プラットフォーム",
    template: "%s | Speed Build AI",
  },
  description:
    "AIを活用して高品質なコンテンツを瞬時に生成。ブログ記事、メール、SNS投稿など、あらゆるコンテンツ作成を効率化するプラットフォーム。",
  keywords: [
    "AI",
    "コンテンツ生成",
    "ブログ",
    "記事作成",
    "自動生成",
    "GPT",
    "Gemini",
    "ライティング支援",
    "SEO",
    "コピーライティング",
  ],
  authors: [{ name: "Speed Build AI Team" }],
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
    title: "Speed Build AI - AIコンテンツ生成プラットフォーム",
    description:
      "AIを活用して高品質なコンテンツを瞬時に生成。ブログ記事、メール、SNS投稿など、あらゆるコンテンツ作成を効率化。",
    url: "/",
    siteName: "Speed Build AI",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Speed Build AI - AIコンテンツ生成プラットフォーム",
      },
    ],
    locale: "ja_JP",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Speed Build AI - AIコンテンツ生成プラットフォーム",
    description:
      "AIを活用して高品質なコンテンツを瞬時に生成。効率的なコンテンツ作成を実現。",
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
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
