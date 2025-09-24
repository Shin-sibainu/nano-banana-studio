import { ThemeProvider } from "@/components/ThemeProvider";
import { Toaster } from "@/components/ui/sonner";
import { DashboardHeader } from "@/components/dashboard/DashboardHeader";
import { DashboardSidebar } from "@/components/dashboard/Sidebar";
import {
  getCurrentUserWithProfile,
  getCurrentUserSubscription,
} from "@/app/actions/user";

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // Fetch user data server-side
  const userWithProfile = await getCurrentUserWithProfile();
  const subscription = await getCurrentUserSubscription();

  // Calculate credits for sidebar display (with fallback for no user)
  const currentCredits = userWithProfile?.credits?.current_credits || 0;
  const bonusCredits = userWithProfile?.credits?.bonus_credits || 0;
  const totalCredits = currentCredits + bonusCredits;
  const planCredits = subscription?.subscription_plans?.monthly_credits || 100; // Default to starter

  return (
    <div className="h-screen overflow-hidden bg-background">
      {/* Background Effects */}
      <div className="fixed inset-0 -z-10">
        <div className="absolute inset-0 bg-gradient-to-br from-orange-500/5 via-transparent to-red-500/5"></div>
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808005_1px,transparent_1px),linear-gradient(to_bottom,#80808005_1px,transparent_1px)] bg-[size:32px_32px]"></div>

        {/* Floating Elements */}
        <div className="absolute top-20 left-10 w-32 h-32 bg-gradient-to-r from-orange-500/10 to-red-500/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-10 w-40 h-40 bg-gradient-to-r from-red-500/10 to-pink-500/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-1/3 w-24 h-24 bg-gradient-to-r from-orange-500/5 to-yellow-500/5 rounded-full blur-2xl animate-pulse delay-500"></div>
      </div>

      <div className="flex flex-col h-full">
        <DashboardHeader />
        <div className="flex flex-1 overflow-hidden">
          <DashboardSidebar
            currentCredits={totalCredits}
            maxCredits={planCredits}
          />
          <main className="flex-1 overflow-y-auto bg-background">
            <div className="container max-w-7xl mx-auto p-6 lg:p-8">
              {children}
            </div>
          </main>
        </div>
      </div>
      <Toaster />
    </div>
  );
}
