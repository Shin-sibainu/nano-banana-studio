"use client";

import { useState } from "react";
import {
  Bell,
  Search,
  User,
  Zap,
  Sparkles,
  BarChart3,
  Settings,
} from "lucide-react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ThemeToggle } from "@/components/ThemeToggle";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

export function DashboardHeader() {
  const [notifications] = useState([
    {
      id: 1,
      text: "新しいユーザーが登録しました",
      time: "5分前",
      type: "user",
    },
    { id: 2, text: "売上目標を達成しました", time: "1時間前", type: "success" },
    {
      id: 3,
      text: "システムメンテナンスのお知らせ",
      time: "2時間前",
      type: "info",
    },
  ]);

  return (
    <motion.header
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="sticky top-0 z-50 w-full border-b border-border/50 bg-background/80 backdrop-blur-xl shadow-lg shadow-orange-500/5"
    >
      {/* Background Effects */}
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-orange-500/5 via-transparent to-red-500/5"></div>
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808008_1px,transparent_1px),linear-gradient(to_bottom,#80808008_1px,transparent_1px)] bg-[size:32px_32px]"></div>
      </div>

      <div className="container flex h-16 items-center justify-between gap-4 max-w-7xl mx-auto px-6">
        {/* Logo & Brand */}
        <motion.div
          whileHover={{ scale: 1.05 }}
          transition={{ duration: 0.2 }}
          className="flex items-center gap-3 font-bold text-xl group"
        >
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-r from-orange-500 to-red-500 rounded-lg blur-lg opacity-30 group-hover:opacity-50 transition-opacity duration-300"></div>
            <div className="relative bg-gradient-to-r from-orange-500 to-red-500 p-2 rounded-lg">
              <Zap className="h-5 w-5 text-white" />
            </div>
          </div>
          <span className="bg-gradient-to-r from-orange-500 via-red-500 to-pink-500 bg-clip-text text-transparent group-hover:from-orange-600 group-hover:via-red-600 group-hover:to-pink-600 transition-all duration-300">
            Speed Build AI
          </span>
          <div className="flex items-center gap-1 px-2 py-1 bg-gradient-to-r from-orange-500/10 to-red-500/10 border border-orange-500/20 rounded-full">
            <BarChart3 className="h-3 w-3 text-orange-500" />
            <span className="text-xs font-semibold text-orange-600">
              Dashboard
            </span>
          </div>
        </motion.div>

        {/* Search Bar */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.4, delay: 0.2 }}
          className="flex-1 max-w-md"
        >
          <form className="relative group">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground group-focus-within:text-orange-500 transition-colors duration-200" />
            <Input
              type="search"
              placeholder="プロジェクトやタスクを検索..."
              className="w-full bg-background/50 backdrop-blur-sm pl-10 border-border/50 focus:border-orange-500/50 focus:ring-orange-500/20 transition-all duration-300"
            />
            <div className="absolute inset-0 rounded-md bg-gradient-to-r from-orange-500/5 to-red-500/5 opacity-0 group-focus-within:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
          </form>
        </motion.div>

        {/* Actions */}
        <div className="flex items-center gap-3">
          {/* Notifications */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4, delay: 0.3 }}
          >
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  variant="ghost"
                  size="icon"
                  className="relative hover:bg-gradient-to-r hover:from-orange-500/10 hover:to-red-500/10 transition-all duration-300"
                >
                  <Bell className="h-4 w-4" />
                  <motion.span
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="absolute -right-1 -top-1 h-4 w-4 rounded-full bg-gradient-to-r from-orange-500 to-red-500 text-[10px] font-medium text-white flex items-center justify-center"
                  >
                    3
                  </motion.span>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent
                align="end"
                className="w-[350px] bg-background/95 backdrop-blur-xl border-border/50"
              >
                <DropdownMenuLabel className="flex items-center gap-2">
                  <Bell className="h-4 w-4 text-orange-500" />
                  通知
                </DropdownMenuLabel>
                <DropdownMenuSeparator />
                {notifications.map((notification, index) => (
                  <motion.div
                    key={notification.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.3, delay: index * 0.1 }}
                  >
                    <DropdownMenuItem className="flex flex-col items-start p-4 hover:bg-gradient-to-r hover:from-orange-500/5 hover:to-red-500/5">
                      <div className="flex items-center gap-2 w-full">
                        <div
                          className={`h-2 w-2 rounded-full ${
                            notification.type === "success"
                              ? "bg-green-500"
                              : notification.type === "user"
                              ? "bg-blue-500"
                              : "bg-orange-500"
                          }`}
                        ></div>
                        <span className="font-medium">{notification.text}</span>
                      </div>
                      <span className="text-xs text-muted-foreground ml-4">
                        {notification.time}
                      </span>
                    </DropdownMenuItem>
                  </motion.div>
                ))}
                <DropdownMenuSeparator />
                <DropdownMenuItem className="text-center text-orange-600 hover:bg-gradient-to-r hover:from-orange-500/5 hover:to-red-500/5">
                  すべての通知を表示
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </motion.div>

          {/* Theme Toggle */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4, delay: 0.4 }}
          >
            <ThemeToggle />
          </motion.div>

          {/* User Menu */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4, delay: 0.5 }}
          >
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  variant="ghost"
                  size="icon"
                  className="relative hover:bg-gradient-to-r hover:from-orange-500/10 hover:to-red-500/10 transition-all duration-300"
                >
                  <div className="h-8 w-8 rounded-full bg-gradient-to-r from-orange-500 to-red-500 flex items-center justify-center">
                    <User className="h-4 w-4 text-white" />
                  </div>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent
                align="end"
                className="w-[200px] bg-background/95 backdrop-blur-xl border-border/50"
              >
                <DropdownMenuLabel className="flex items-center gap-2">
                  <div className="h-6 w-6 rounded-full bg-gradient-to-r from-orange-500 to-red-500 flex items-center justify-center">
                    <User className="h-3 w-3 text-white" />
                  </div>
                  アカウント
                </DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem className="hover:bg-gradient-to-r hover:from-orange-500/5 hover:to-red-500/5">
                  <User className="h-4 w-4 mr-2" />
                  プロフィール
                </DropdownMenuItem>
                <DropdownMenuItem className="hover:bg-gradient-to-r hover:from-orange-500/5 hover:to-red-500/5">
                  <Settings className="h-4 w-4 mr-2" />
                  設定
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem className="text-red-600 hover:bg-gradient-to-r hover:from-red-500/5 hover:to-red-500/10">
                  ログアウト
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </motion.div>
        </div>
      </div>
    </motion.header>
  );
}
