"use client";

import { useState } from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";
import {
  LayoutDashboard,
  Users,
  Settings,
  BarChart,
  FileText,
  ChevronDown,
} from "lucide-react";

const navigation = [
  {
    name: "ダッシュボード",
    href: "/dashboard",
    icon: LayoutDashboard,
    current: true,
  },
  {
    name: "ユーザー管理",
    href: "/dashboard/users",
    icon: Users,
    current: false,
  },
  {
    name: "レポート",
    href: "/dashboard/reports",
    icon: FileText,
    current: false,
  },
  {
    name: "分析",
    href: "/dashboard/analytics",
    icon: BarChart,
    current: false,
  },
  {
    name: "設定",
    href: "/dashboard/settings",
    icon: Settings,
    current: false,
  },
];

export function DashboardSidebar() {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <div
      className={cn(
        "border-r bg-muted/10 transition-all duration-300 px-2",
        collapsed ? "w-16" : "w-64"
      )}
    >
      <div className="sticky top-0 flex h-screen flex-col overflow-y-auto py-4">
        <div className="space-y-1">
          {navigation.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              className={cn(
                "flex items-center gap-3 rounded-lg px-4 py-2.5 text-sm transition-colors",
                item.current
                  ? "bg-primary text-primary-foreground"
                  : "hover:bg-muted"
              )}
            >
              <item.icon className="h-4 w-4" />
              {!collapsed && <span>{item.name}</span>}
            </Link>
          ))}
        </div>

        <button
          onClick={() => setCollapsed(!collapsed)}
          className="mt-auto flex items-center gap-3 rounded-lg px-4 py-2.5 text-sm hover:bg-muted"
        >
          <ChevronDown
            className={cn(
              "h-4 w-4 transition-transform",
              collapsed && "rotate-180"
            )}
          />
          {!collapsed && <span>サイドバーを折りたたむ</span>}
        </button>
      </div>
    </div>
  );
}