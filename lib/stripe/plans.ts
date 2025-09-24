/**
 * Stripe プラン設定
 * 料金プランの定義とマッピング
 */

// Stripe価格IDの環境変数マッピング
export const STRIPE_PRICES = {
  starter: {
    monthly: process.env.STRIPE_PRICE_STARTER_MONTHLY!,
    yearly: process.env.STRIPE_PRICE_STARTER_YEARLY,
  },
  professional: {
    monthly: process.env.STRIPE_PRICE_PRO_MONTHLY!,
    yearly: process.env.STRIPE_PRICE_PRO_YEARLY,
  },
  enterprise: {
    monthly: process.env.STRIPE_PRICE_ENTERPRISE_MONTHLY!,
    yearly: process.env.STRIPE_PRICE_ENTERPRISE_YEARLY,
  },
} as const;

// プラン情報の定義
export const PLAN_CONFIG = {
  starter: {
    name: "スターター",
    monthlyCredits: 100,
    dbPlanId: "plan_starter",
    stripePriceId: {
      monthly: STRIPE_PRICES.starter.monthly,
      yearly: STRIPE_PRICES.starter.yearly,
    },
  },
  professional: {
    name: "プロフェッショナル",
    monthlyCredits: 500,
    dbPlanId: "plan_professional",
    stripePriceId: {
      monthly: STRIPE_PRICES.professional.monthly,
      yearly: STRIPE_PRICES.professional.yearly,
    },
  },
  enterprise: {
    name: "エンタープライズ",
    monthlyCredits: 2000,
    dbPlanId: "plan_enterprise",
    stripePriceId: {
      monthly: STRIPE_PRICES.enterprise.monthly,
      yearly: STRIPE_PRICES.enterprise.yearly,
    },
  },
} as const;

export type PlanName = keyof typeof PLAN_CONFIG;

/**
 * 価格IDからプラン名を取得
 */
export function getPlanNameFromPriceId(priceId: string): PlanName {
  for (const [planName, config] of Object.entries(PLAN_CONFIG)) {
    if (
      config.stripePriceId.monthly === priceId ||
      config.stripePriceId.yearly === priceId
    ) {
      return planName as PlanName;
    }
  }
  return "starter";
}

/**
 * プラン名から月間クレジットを取得
 */
export function getMonthlyCreditsFromPlan(planName: PlanName): number {
  return (
    PLAN_CONFIG[planName]?.monthlyCredits || PLAN_CONFIG.starter.monthlyCredits
  );
}

/**
 * プラン名からデータベース用プランIDを取得
 */
export function getPlanIdFromName(planName: PlanName): string {
  return PLAN_CONFIG[planName]?.dbPlanId || PLAN_CONFIG.starter.dbPlanId;
}
