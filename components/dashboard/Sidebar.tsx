"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import {
  LayoutDashboard,
  Users,
  Settings,
  BarChart,
  FileText,
  ChevronLeft,
  ChevronRight,
  Sparkles,
} from "lucide-react";

const navigation = [
  {
    name: "ダッシュボード",
    href: "/dashboard",
    icon: LayoutDashboard,
    emoji: "📊",
    gradient: "from-blue-500 to-cyan-500",
  },
  {
    name: "ユーザー管理",
    href: "/dashboard/users",
    icon: Users,
    emoji: "👥",
    gradient: "from-green-500 to-emerald-500",
  },
  {
    name: "レポート",
    href: "/dashboard/reports",
    icon: FileText,
    emoji: "📋",
    gradient: "from-purple-500 to-violet-500",
  },
  {
    name: "分析",
    href: "/dashboard/analytics",
    icon: BarChart,
    emoji: "📈",
    gradient: "from-orange-500 to-red-500",
  },
  {
    name: "設定",
    href: "/dashboard/settings",
    icon: Settings,
    emoji: "⚙️",
    gradient: "from-gray-500 to-slate-500",
  },
];

export function DashboardSidebar() {
  const [collapsed, setCollapsed] = useState(false);
  const pathname = usePathname();

  return (
    <motion.div
      initial={{ x: -100, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className={cn(
        "relative border-r border-border/50 bg-background/50 backdrop-blur-xl transition-all duration-300",
        collapsed ? "w-16" : "w-64"
      )}
    >
      {/* Background Effects */}
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-orange-500/5 via-transparent to-red-500/5"></div>
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808005_1px,transparent_1px),linear-gradient(to_bottom,#80808005_1px,transparent_1px)] bg-[size:32px_32px]"></div>
      </div>

      <div className="sticky top-0 flex h-screen flex-col overflow-y-auto py-6">
        {/* Brand Section */}
        {!collapsed && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.2 }}
            className="px-4 mb-8"
          >
            <div className="flex items-center gap-2 p-3 rounded-lg bg-gradient-to-r from-orange-500/10 to-red-500/10 border border-orange-500/20">
              <Sparkles className="h-5 w-5 text-orange-500" />
              <span className="font-semibold text-sm bg-gradient-to-r from-orange-500 to-red-500 bg-clip-text text-transparent">
                管理パネル
              </span>
            </div>
          </motion.div>
        )}

        {/* Navigation */}
        <nav className="space-y-2 px-3 flex-1">
          {navigation.map((item, index) => {
            const isActive = pathname === item.href;
            return (
              <motion.div
                key={item.name}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.4, delay: 0.1 + index * 0.1 }}
              >
                <Link
                  href={item.href}
                  className={cn(
                    "group relative flex items-center gap-3 rounded-lg px-3 py-3 text-sm font-medium transition-all duration-300 overflow-hidden",
                    isActive
                      ? "bg-gradient-to-r from-orange-500/20 to-red-500/20 text-orange-600 shadow-lg shadow-orange-500/10"
                      : "hover:bg-gradient-to-r hover:from-orange-500/10 hover:to-red-500/10 hover:text-orange-600"
                  )}
                >
                  {/* Active indicator */}
                  {isActive && (
                    <motion.div
                      layoutId="activeTab"
                      className="absolute left-0 top-0 h-full w-1 bg-gradient-to-b from-orange-500 to-red-500 rounded-r-full"
                      transition={{
                        type: "spring",
                        bounce: 0.2,
                        duration: 0.6,
                      }}
                    />
                  )}

                  {/* Icon/Emoji */}
                  <div className="relative flex items-center justify-center">
                    {collapsed ? (
                      <span className="text-lg group-hover:scale-110 transition-transform duration-200">
                        {item.emoji}
                      </span>
                    ) : (
                      <div className="relative">
                        <div
                          className={cn(
                            "absolute inset-0 rounded-lg blur-lg opacity-0 group-hover:opacity-30 transition-opacity duration-300",
                            `bg-gradient-to-r ${item.gradient}`
                          )}
                        ></div>
                        <div
                          className={cn(
                            "relative p-2 rounded-lg transition-all duration-300",
                            isActive
                              ? `bg-gradient-to-r ${item.gradient} text-white shadow-lg`
                              : "group-hover:bg-gradient-to-r group-hover:from-orange-500/20 group-hover:to-red-500/20"
                          )}
                        >
                          {isActive ? (
                            <item.icon className="h-4 w-4" />
                          ) : (
                            <span className="text-sm">{item.emoji}</span>
                          )}
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Label */}
                  {!collapsed && (
                    <span className="group-hover:translate-x-1 transition-transform duration-200">
                      {item.name}
                    </span>
                  )}

                  {/* Hover effect */}
                  <div className="absolute inset-0 rounded-lg bg-gradient-to-r from-orange-500/5 to-red-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
                </Link>
              </motion.div>
            );
          })}
        </nav>

        {/* Collapse Toggle */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.8 }}
          className="px-3 mt-auto"
        >
          <button
            onClick={() => setCollapsed(!collapsed)}
            className="group w-full flex items-center gap-3 rounded-lg px-3 py-3 text-sm font-medium hover:bg-gradient-to-r hover:from-orange-500/10 hover:to-red-500/10 hover:text-orange-600 transition-all duration-300"
          >
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-orange-500 to-red-500 rounded-lg blur-lg opacity-0 group-hover:opacity-30 transition-opacity duration-300"></div>
              <div className="relative p-2 rounded-lg group-hover:bg-gradient-to-r group-hover:from-orange-500/20 group-hover:to-red-500/20 transition-all duration-300">
                {collapsed ? (
                  <ChevronRight className="h-4 w-4 group-hover:scale-110 transition-transform duration-200" />
                ) : (
                  <ChevronLeft className="h-4 w-4 group-hover:scale-110 transition-transform duration-200" />
                )}
              </div>
            </div>
            {!collapsed && (
              <span className="group-hover:translate-x-1 transition-transform duration-200">
                サイドバーを{collapsed ? "展開" : "折りたたむ"}
              </span>
            )}
          </button>
        </motion.div>
      </div>
    </motion.div>
  );
}
