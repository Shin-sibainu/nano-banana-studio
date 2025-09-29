import { Suspense } from 'react';
import { getCurrentUserWithProfile, getCurrentUserSubscription } from '@/app/actions/user';
import WelcomeClient from './welcome-client';
import { Skeleton } from '@/components/ui/skeleton';

// データ取得コンポーネント
async function WelcomeDataWrapper() {
  // 並列でユーザーとサブスクリプション情報を取得
  const [userWithProfile, subscription] = await Promise.all([
    getCurrentUserWithProfile(),
    getCurrentUserSubscription()
  ]);

  return (
    <WelcomeClient
      userProfile={userWithProfile}
      subscription={subscription}
    />
  );
}

// スケルトンローダー
function WelcomeSkeleton() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6 space-y-6">
      {/* Title Section */}
      <div className="text-center space-y-2">
        <Skeleton className="h-10 w-64 mx-auto" />
        <Skeleton className="h-6 w-96 mx-auto" />
      </div>

      {/* Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 w-full max-w-6xl">
        {[1, 2, 3, 4, 5, 6].map((i) => (
          <Skeleton key={i} className="h-32 w-full rounded-lg" />
        ))}
      </div>

      {/* Action Buttons */}
      <div className="flex gap-4">
        <Skeleton className="h-10 w-32" />
        <Skeleton className="h-10 w-32" />
      </div>
    </div>
  );
}

export default function WelcomePage() {
  return (
    <Suspense fallback={<WelcomeSkeleton />}>
      <WelcomeDataWrapper />
    </Suspense>
  );
}