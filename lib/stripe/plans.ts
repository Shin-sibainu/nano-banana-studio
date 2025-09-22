/**
 * Stripe プラン設定
 * 料金プランの定義とマッピング
 */

// プラン情報の定義
export const PLAN_CONFIG = {
  starter: {
    name: "スターター",
    monthlyCredits: 100,
    dbPlanId: "plan_starter",
  },
  professional: {
    name: "プロフェッショナル",
    monthlyCredits: 500,
    dbPlanId: "plan_professional",
  },
  enterprise: {
    name: "エンタープライズ",
    monthlyCredits: 2000,
    dbPlanId: "plan_enterprise",
  },
} as const;

export type PlanName = keyof typeof PLAN_CONFIG;

/**
 * 価格IDからプラン名を取得
 */
export function getPlanNameFromPriceId(priceId: string): PlanName {
  const priceIdMap: Record<string, PlanName> = {
    [process.env.STRIPE_PRICE_STARTER_MONTHLY!]: "starter",
    [process.env.STRIPE_PRICE_PRO_MONTHLY!]: "professional",
    [process.env.STRIPE_PRICE_ENTERPRISE_MONTHLY!]: "enterprise",
  };
  return priceIdMap[priceId] || "starter";
}

/**
 * プラン名から月間クレジットを取得
 */
export function getMonthlyCreditsFromPlan(planName: PlanName): number {
  return PLAN_CONFIG[planName]?.monthlyCredits || PLAN_CONFIG.starter.monthlyCredits;
}

/**
 * プラン名からデータベース用プランIDを取得
 */
export function getPlanIdFromName(planName: PlanName): string {
  return PLAN_CONFIG[planName]?.dbPlanId || PLAN_CONFIG.starter.dbPlanId;
}