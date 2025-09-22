import { getCurrentUserWithProfile } from '@/app/actions/user';
import PricingClient from './pricing-client';

export default async function PricingPage() {
  // サーバーサイドでユーザー情報を取得
  const userWithProfile = await getCurrentUserWithProfile();

  // Google認証済みユーザーのメールアドレスを取得
  const userEmail = userWithProfile?.user?.email || undefined;

  return <PricingClient userEmail={userEmail} />;
}