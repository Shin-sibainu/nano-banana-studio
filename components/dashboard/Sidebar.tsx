"use client";

import { useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import {
  Settings,
  ChevronLeft,
  PenTool,
  ImageIcon,
  Menu,
  Zap,
  HelpCircle,
  LogOut,
  History,
} from "lucide-react";
import { Button } from "../ui/button";
import { SidebarNavItem } from "./SidebarNavItem";
import { SidebarUsageStats } from "./SidebarUsageStats";
import { SidebarLogo } from "./SidebarLogo";
import Link from "next/link";

interface DashboardSidebarProps {
  currentCredits?: number;
  maxCredits?: number;
}

export function DashboardSidebar({
  currentCredits = 0,
  maxCredits = 100,
}: DashboardSidebarProps) {
  const pathname = usePathname();
  const router = useRouter();
  const [isOpen, setIsOpen] = useState(false);

  const handleLogout = async () => {
    const { createClient } = require("@/lib/supabase/client");
    const supabase = createClient();
    if (supabase) {
      await supabase.auth.signOut();
      router.push("/");
      router.refresh();
    }
  };

  const navigation = [
    {
      name: "AIコンテンツ生成",
      href: "/dashboard/generate",
      icon: PenTool,
      description: "AIでテキスト作成",
    },
    {
      name: "AI画像生成",
      href: "/dashboard/image",
      icon: ImageIcon,
      description: "AI画像を生成",
    },
    {
      name: "履歴",
      href: "/dashboard/history",
      icon: History,
      description: "生成履歴を確認",
    },
    {
      name: "料金プラン",
      href: "/dashboard/pricing",
      icon: Zap,
      description: "プランをアップグレード",
      highlight: true,
    },
    {
      name: "設定",
      href: "/dashboard/settings",
      icon: Settings,
      description: "APIキー・プロフィール",
    },
  ];

  return (
    <>
      {/* Mobile menu button */}
      <Button
        variant="ghost"
        size="icon"
        className="md:hidden fixed top-5 left-4 z-[60]"
        onClick={() => setIsOpen(!isOpen)}
      >
        <Menu className="h-5 w-5" />
      </Button>

      {/* Desktop Sidebar */}
      <motion.aside
        initial={{ x: -280, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{
          duration: 0.5,
          ease: "easeOut",
          opacity: { duration: 0.3 },
        }}
        className="hidden md:flex w-72 h-full bg-gradient-to-b from-background via-background to-background/95 backdrop-blur-xl border-r border-border/50 flex-shrink-0 relative"
      >
        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-orange-500/5 via-transparent to-red-500/5 pointer-events-none" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-orange-500/10 via-transparent to-transparent opacity-50 pointer-events-none" />

        <div className="flex flex-col w-full h-full relative z-10">
          {/* <SidebarLogo /> */}
          {/* Navigation */}
          <nav className="flex-1 space-y-1 px-3 py-6 overflow-y-auto">
            {navigation.map((item, index) => {
              const isActive =
                pathname === item.href ||
                (item.href !== "/dashboard" && pathname.startsWith(item.href));
              return (
                <SidebarNavItem
                  key={item.name}
                  item={item}
                  isActive={isActive}
                  index={index}
                />
              );
            })}
          </nav>

          <SidebarUsageStats
            currentCredits={currentCredits}
            maxCredits={maxCredits}
          />

          {/* Bottom actions */}
          <div className="p-4 border-t border-border space-y-2">
            <Link href="/dashboard/help">
              <Button
                variant="ghost"
                className="w-full justify-start"
                size="sm"
              >
                <HelpCircle className="mr-2 h-4 w-4" />
                ヘルプ
              </Button>
            </Link>
            <Button
              variant="ghost"
              className="w-full justify-start"
              size="sm"
              onClick={handleLogout}
            >
              <LogOut className="mr-2 h-4 w-4" />
              ログアウト
            </Button>
          </div>
        </div>
      </motion.aside>

      {/* Mobile Sidebar */}
      <motion.aside
        initial={{ x: -280 }}
        animate={{ x: isOpen ? 0 : -280 }}
        transition={{ duration: 0.3, ease: "easeInOut" }}
        className="fixed md:hidden top-0 left-0 z-40 h-screen w-64 bg-card border-r border-border shadow-xl"
      >
        <div className="flex h-full flex-col">
          {/* Close button for mobile */}
          <div className="flex h-16 items-center justify-between px-6 border-b border-border">
            <span className="font-bold text-lg">メニュー</span>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setIsOpen(false)}
            >
              <ChevronLeft className="h-5 w-5" />
            </Button>
          </div>

          {/* Navigation */}
          <nav className="flex-1 space-y-2 px-4 py-6 overflow-y-auto scrollbar-thin scrollbar-thumb-border scrollbar-track-transparent">
            {navigation.map((item, index) => {
              const isActive =
                pathname === item.href ||
                (item.href !== "/dashboard" && pathname.startsWith(item.href));
              return (
                <SidebarNavItem
                  key={item.name}
                  item={item}
                  isActive={isActive}
                  index={index}
                  onClick={() => setIsOpen(false)}
                />
              );
            })}
          </nav>

          <SidebarUsageStats
            currentCredits={currentCredits}
            maxCredits={maxCredits}
          />

          {/* Bottom actions */}
          <div className="p-4 border-t border-border space-y-2">
            <Link href="/dashboard/help">
              <Button
                variant="ghost"
                className="w-full justify-start"
                size="sm"
              >
                <HelpCircle className="mr-2 h-4 w-4" />
                ヘルプ
              </Button>
            </Link>
            <Button
              variant="ghost"
              className="w-full justify-start"
              size="sm"
              onClick={handleLogout}
            >
              <LogOut className="mr-2 h-4 w-4" />
              ログアウト
            </Button>
          </div>
        </div>
      </motion.aside>

      {/* Mobile overlay */}
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-30 bg-background/80 backdrop-blur-sm md:hidden"
          onClick={() => setIsOpen(false)}
        />
      )}
    </>
  );
}
