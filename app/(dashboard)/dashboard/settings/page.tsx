import {
  getCurrentUserWithProfile,
  getCurrentUserSubscription,
} from "@/app/actions/user";
import { getPaymentHistory } from "@/app/actions/stripe";
import SettingsClient from "./settings-client";
import SettingsAuthPrompt from "./settings-auth-prompt";

export default async function SettingsPage() {
  // Fetch user data server-side
  const userWithProfile = await getCurrentUserWithProfile();
  
  // If no user, show login prompt in main content area
  if (!userWithProfile) {
    return <SettingsAuthPrompt />;
  }
  
  const subscription = await getCurrentUserSubscription();
  const { payments } = await getPaymentHistory(5);

  return (
    <SettingsClient
      initialProfile={userWithProfile.profile}
      initialCredits={userWithProfile.credits}
      initialSubscription={subscription}
      userEmail={userWithProfile.user.email || ""}
      paymentHistory={payments}
    />
  );
}
