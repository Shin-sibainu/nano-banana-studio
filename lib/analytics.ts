// Google Analytics tracking functions

declare global {
  interface Window {
    gtag?: (...args: any[]) => void;
  }
}

// ページビューをトラッキング
export const pageview = (url: string) => {
  if (typeof window !== 'undefined' && window.gtag) {
    window.gtag('config', process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID!, {
      page_path: url,
    });
  }
};

// イベントをトラッキング
export const event = ({
  action,
  category,
  label,
  value,
}: {
  action: string;
  category: string;
  label?: string;
  value?: number;
}) => {
  if (typeof window !== 'undefined' && window.gtag) {
    window.gtag('event', action, {
      event_category: category,
      event_label: label,
      value: value,
    });
  }
};

// コンバージョンをトラッキング
export const conversion = ({
  transaction_id,
  value,
  currency = 'JPY',
}: {
  transaction_id: string;
  value: number;
  currency?: string;
}) => {
  if (typeof window !== 'undefined' && window.gtag) {
    window.gtag('event', 'conversion', {
      send_to: `${process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID}/conversion`,
      transaction_id,
      value,
      currency,
    });
  }
};

// カスタムイベント例
export const trackEvents = {
  // コンテンツ生成関連
  generateContent: (contentType: string, tokensUsed: number) => {
    event({
      action: 'generate_content',
      category: 'engagement',
      label: contentType,
      value: tokensUsed,
    });
  },

  // 画像生成関連
  generateImage: (model: string) => {
    event({
      action: 'generate_image',
      category: 'engagement',
      label: model,
    });
  },

  // サブスクリプション関連
  startSubscription: (planName: string, value: number) => {
    event({
      action: 'start_subscription',
      category: 'conversion',
      label: planName,
      value,
    });
  },

  // 決済関連
  completePayment: (transactionId: string, value: number) => {
    conversion({
      transaction_id: transactionId,
      value,
    });
  },

  // ユーザー登録
  signUp: (method: string) => {
    event({
      action: 'sign_up',
      category: 'user',
      label: method,
    });
  },

  // ログイン
  login: (method: string) => {
    event({
      action: 'login',
      category: 'user',
      label: method,
    });
  },

  // エラートラッキング
  trackError: (errorType: string, errorMessage: string) => {
    event({
      action: 'error',
      category: 'technical',
      label: `${errorType}: ${errorMessage}`,
    });
  },
};