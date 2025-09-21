import {
  getCurrentUserWithProfile,
  getCurrentUserSubscription,
} from "@/app/actions/user";

import SettingsClient from "./settings-client";

export default async function SettingsPage() {
  // Fetch user data server-side
  const userWithProfile = await getCurrentUserWithProfile();
  const subscription = await getCurrentUserSubscription();

  if (!userWithProfile) {
    return (
      <div className="flex items-center justify-center h-96">
        <p className="text-muted-foreground">
          ユーザー情報を取得できませんでした
        </p>
      </div>
    );
  }

  return (
    <SettingsClient
      initialProfile={userWithProfile.profile}
      initialCredits={userWithProfile.credits}
      initialSubscription={subscription}
      userEmail={userWithProfile.user.email || ""}
    />
  );
}
