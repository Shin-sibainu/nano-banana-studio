import { Suspense } from 'react';
import { getCurrentUserWithProfile, getCurrentUserSubscription } from '@/app/actions/user';
import WelcomeClient from './welcome-client';

export default async function WelcomePage() {
  // サーバーサイドでユーザーとサブスクリプション情報を取得
  const [userWithProfile, subscription] = await Promise.all([
    getCurrentUserWithProfile(),
    getCurrentUserSubscription()
  ]);

  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center">Loading...</div>}>
      <WelcomeClient
        userProfile={userWithProfile}
        subscription={subscription}
      />
    </Suspense>
  );
}