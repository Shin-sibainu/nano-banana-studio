import { Metadata } from "next";

// ダッシュボード用の共通メタデータ設定
export const dashboardMetadata: Metadata = {
  robots: {
    index: false,
    follow: false,
    googleBot: {
      index: false,
      follow: false,
    },
  },
};

// 各ダッシュボードページ用のメタデータ
export const generatePageMetadata: Metadata = {
  title: "コンテンツ生成",
  description: "AIを使用して高品質なコンテンツを瞬時に生成。ブログ記事、メール、SNS投稿などをワンクリックで作成。",
  ...dashboardMetadata,
};

export const improvePageMetadata: Metadata = {
  title: "文章改善",
  description: "既存の文章をAIで分析・改善。読みやすさ、SEO最適化、文法チェックなどを自動で実行。",
  ...dashboardMetadata,
};

export const translatePageMetadata: Metadata = {
  title: "翻訳",
  description: "AIによる高精度な多言語翻訳。100以上の言語に対応し、文脈を理解した自然な翻訳を提供。",
  ...dashboardMetadata,
};

export const historyPageMetadata: Metadata = {
  title: "生成履歴",
  description: "過去に生成したコンテンツの履歴を確認。再利用、編集、ダウンロードが可能。",
  ...dashboardMetadata,
};

export const syncPageMetadata: Metadata = {
  title: "同期・連携",
  description: "外部サービスとの連携設定。WordPress、Medium、SNSなどへの自動投稿を設定。",
  ...dashboardMetadata,
};

export const welcomePageMetadata: Metadata = {
  title: "ようこそ",
  description: "Speed Build AIへようこそ。初期設定とクイックスタートガイド。",
  ...dashboardMetadata,
};