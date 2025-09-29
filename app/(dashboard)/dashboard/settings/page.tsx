import { Suspense } from "react";
import {
  getCurrentUserWithProfile,
  getCurrentUserSubscription,
} from "@/app/actions/user";
import { getPaymentHistory } from "@/app/actions/stripe";
import SettingsClient from "./settings-client";
import SettingsAuthPrompt from "./settings-auth-prompt";
import { Skeleton } from "@/components/ui/skeleton";

// ユーザーデータと設定を取得するコンポーネント
async function SettingsDataWrapper() {
  // 並列でデータを取得
  const [userWithProfile, subscription, paymentHistoryResult] = await Promise.all([
    getCurrentUserWithProfile(),
    getCurrentUserSubscription(),
    getPaymentHistory(5),
  ]);

  // If no user, show login prompt
  if (!userWithProfile) {
    return <SettingsAuthPrompt />;
  }

  return (
    <SettingsClient
      initialProfile={userWithProfile.profile || undefined}
      initialCredits={userWithProfile.credits || undefined}
      initialSubscription={subscription || undefined}
      userEmail={userWithProfile.user.email || ""}
      paymentHistory={paymentHistoryResult.payments}
    />
  );
}

// スケルトンローダーコンポーネント
function SettingsSkeleton() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="space-y-2">
        <Skeleton className="h-8 w-32" />
        <Skeleton className="h-4 w-64" />
      </div>

      {/* Tabs */}
      <Skeleton className="h-10 w-full max-w-md" />

      {/* Content Areas */}
      <div className="space-y-6">
        {/* Profile Section */}
        <div className="space-y-4">
          <Skeleton className="h-6 w-24" />
          <div className="grid gap-4">
            <Skeleton className="h-20 w-full" />
            <Skeleton className="h-20 w-full" />
          </div>
        </div>

        {/* Subscription Section */}
        <div className="space-y-4">
          <Skeleton className="h-6 w-32" />
          <Skeleton className="h-32 w-full" />
        </div>

        {/* Payment History */}
        <div className="space-y-4">
          <Skeleton className="h-6 w-40" />
          <div className="space-y-2">
            {[1, 2, 3].map((i) => (
              <Skeleton key={i} className="h-16 w-full" />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function SettingsPage() {
  return (
    <Suspense fallback={<SettingsSkeleton />}>
      <SettingsDataWrapper />
    </Suspense>
  );
}