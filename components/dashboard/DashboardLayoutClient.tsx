"use client";

import { useState, ReactNode } from "react";
import { DashboardHeaderClient } from "./DashboardHeaderClient";
import { DashboardSidebar } from "./Sidebar";
import { User as SupabaseUser } from "@supabase/supabase-js";
import { UserProfile, UserCredits } from "@/lib/dal/user";

interface DashboardLayoutClientProps {
  children: ReactNode;
  currentCredits: number;
  maxCredits: number;
  userData: {
    user: SupabaseUser;
    profile: UserProfile | null;
    credits?: UserCredits | null;
  } | null;
}

export function DashboardLayoutClient({
  children,
  currentCredits,
  maxCredits,
  userData,
}: DashboardLayoutClientProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <>
      <DashboardHeaderClient
        userData={userData}
        onMenuToggle={() => setSidebarOpen(!sidebarOpen)}
      />
      <div className="flex flex-1 overflow-hidden">
        <DashboardSidebar
          currentCredits={currentCredits}
          maxCredits={maxCredits}
          mobileOpen={sidebarOpen}
          onMobileClose={() => setSidebarOpen(false)}
        />
        <main className="flex-1 overflow-y-auto bg-background">
          <div className="container max-w-7xl mx-auto p-6 lg:p-8">{children}</div>
        </main>
      </div>
    </>
  );
}