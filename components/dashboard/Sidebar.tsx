"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import {
  LayoutDashboard,
  Settings,
  FileText,
  ChevronLeft,
  PenTool,
  ImageIcon,
  Globe,
  Menu,
  Zap,
  HelpCircle,
  LogOut,
  History,
} from "lucide-react";
import { Button } from "../ui/button";

interface DashboardSidebarProps {
  currentCredits?: number;
  maxCredits?: number;
}

export function DashboardSidebar({
  currentCredits = 0,
  maxCredits = 10000
}: DashboardSidebarProps) {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);

  const navigation = [
    {
      name: "コンテンツ生成",
      href: "/dashboard/generate",
      icon: PenTool,
      description: "AIでテキスト作成",
    },
    {
      name: "画像生成",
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
  ];;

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
      <aside className="hidden md:flex w-64 h-full bg-card border-r border-border flex-shrink-0">
        <div className="flex flex-col w-full h-full">
          {/* Navigation */}
          <nav className="flex-1 space-y-1 px-3 py-6 overflow-y-auto">
            {navigation.map((item) => {
              const isActive =
                pathname === item.href ||
                (item.href !== "/dashboard" && pathname.startsWith(item.href));
              return (
                <Link
                  key={item.name}
                  href={item.href}
                  className={cn(
                    "group flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-all duration-200 relative",
                    isActive
                      ? "bg-gradient-to-r from-orange-500/10 to-red-500/10 text-orange-500 border border-orange-500/20"
                      : "text-muted-foreground hover:text-foreground hover:bg-accent"
                  )}
                >
                  {item.icon &&
                    React.createElement(item.icon, {
                      className: cn(
                        "h-5 w-5 flex-shrink-0 transition-colors",
                        isActive
                          ? "text-orange-500"
                          : "text-muted-foreground group-hover:text-foreground"
                      ),
                    })}
                  <div className="flex-1">
                    <div>{item.name}</div>
                    <div className="text-xs text-muted-foreground/70">
                      {item.description}
                    </div>
                  </div>
                </Link>
              );
            })}
          </nav>

          {/* Usage Stats */}
          <div className="p-4 border-t border-border">
            <div className="bg-gradient-to-r from-orange-500/10 to-red-500/10 rounded-lg p-3 border border-orange-500/20">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-medium">今月の使用量</span>
                <Zap className="h-4 w-4 text-orange-500" />
              </div>
              <div className="text-2xl font-bold">{currentCredits.toLocaleString()}</div>
              <div className="text-xs text-muted-foreground">
                クレジット / {maxCredits.toLocaleString()}
              </div>
              <div className="mt-2 h-2 bg-background rounded-full overflow-hidden">
                <motion.div
                  className="h-full bg-gradient-to-r from-orange-500 to-red-500"
                  initial={{ width: 0 }}
                  animate={{ width: "25%" }}
                  transition={{ duration: 1, ease: "easeOut" }}
                />
              </div>
            </div>
          </div>

          {/* Bottom actions */}
          <div className="p-4 border-t border-border space-y-2">
            <Button variant="ghost" className="w-full justify-start" size="sm">
              <HelpCircle className="mr-2 h-4 w-4" />
              ヘルプ
            </Button>
            <Button variant="ghost" className="w-full justify-start" size="sm">
              <LogOut className="mr-2 h-4 w-4" />
              ログアウト
            </Button>
          </div>
        </div>
      </aside>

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
          <nav className="flex-1 space-y-1 px-3 py-6 overflow-y-auto">
            {navigation.map((item) => {
              const isActive =
                pathname === item.href ||
                (item.href !== "/dashboard" && pathname.startsWith(item.href));
              return (
                <Link
                  key={item.name}
                  href={item.href}
                  onClick={() => setIsOpen(false)}
                  className={cn(
                    "group flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-all duration-200",
                    isActive
                      ? "bg-gradient-to-r from-orange-500/10 to-red-500/10 text-orange-500 border border-orange-500/20"
                      : "text-muted-foreground hover:text-foreground hover:bg-accent"
                  )}
                >
                  {item.icon &&
                    React.createElement(item.icon, {
                      className: cn(
                        "h-5 w-5 flex-shrink-0 transition-colors",
                        isActive
                          ? "text-orange-500"
                          : "text-muted-foreground group-hover:text-foreground"
                      ),
                    })}
                  <div className="flex-1">
                    <div>{item.name}</div>
                    <div className="text-xs text-muted-foreground/70">
                      {item.description}
                    </div>
                  </div>
                </Link>
              );
            })}
          </nav>

          {/* Usage Stats */}
          <div className="p-4 border-t border-border">
            <div className="bg-gradient-to-r from-orange-500/10 to-red-500/10 rounded-lg p-3 border border-orange-500/20">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-medium">今月の使用量</span>
                <Zap className="h-4 w-4 text-orange-500" />
              </div>
              <div className="text-2xl font-bold">{currentCredits.toLocaleString()}</div>
              <div className="text-xs text-muted-foreground">
                クレジット / {maxCredits.toLocaleString()}
              </div>
              <div className="mt-2 h-2 bg-background rounded-full overflow-hidden">
                <motion.div
                  className="h-full bg-gradient-to-r from-orange-500 to-red-500"
                  initial={{ width: 0 }}
                  animate={{ width: "25%" }}
                  transition={{ duration: 1, ease: "easeOut" }}
                />
              </div>
            </div>
          </div>

          {/* Bottom actions */}
          <div className="p-4 border-t border-border space-y-2">
            <Button variant="ghost" className="w-full justify-start" size="sm">
              <HelpCircle className="mr-2 h-4 w-4" />
              ヘルプ
            </Button>
            <Button variant="ghost" className="w-full justify-start" size="sm">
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
