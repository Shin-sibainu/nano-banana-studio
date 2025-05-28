"use client";

import { motion } from "framer-motion";
import {
  Users,
  DollarSign,
  TrendingUp,
  Repeat,
  ArrowUp,
  ArrowDown,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";

const stats = [
  {
    name: "月間アクティブユーザー",
    value: "2,420",
    change: "+12.5%",
    trend: "up",
    icon: Users,
    emoji: "👥",
    gradient: "from-blue-500 to-cyan-500",
    bgGradient: "from-blue-500/10 to-cyan-500/10",
  },
  {
    name: "売上高",
    value: "¥4.2M",
    change: "+23.1%",
    trend: "up",
    icon: DollarSign,
    emoji: "💰",
    gradient: "from-green-500 to-emerald-500",
    bgGradient: "from-green-500/10 to-emerald-500/10",
  },
  {
    name: "新規登録者数",
    value: "485",
    change: "+42.3%",
    trend: "up",
    icon: TrendingUp,
    emoji: "📈",
    gradient: "from-orange-500 to-red-500",
    bgGradient: "from-orange-500/10 to-red-500/10",
  },
  {
    name: "継続率",
    value: "92%",
    change: "-2.1%",
    trend: "down",
    icon: Repeat,
    emoji: "🔄",
    gradient: "from-purple-500 to-violet-500",
    bgGradient: "from-purple-500/10 to-violet-500/10",
  },
];

export function DashboardOverview() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="flex items-center gap-3"
      >
        <div className="relative">
          <div className="absolute inset-0 bg-gradient-to-r from-orange-500 to-red-500 rounded-lg blur-lg opacity-30"></div>
          <div className="relative bg-gradient-to-r from-orange-500 to-red-500 p-3 rounded-lg">
            <TrendingUp className="h-6 w-6 text-white" />
          </div>
        </div>
        <div>
          <h1 className="text-3xl font-bold bg-gradient-to-r from-orange-500 via-red-500 to-pink-500 bg-clip-text text-transparent">
            ダッシュボード概要
          </h1>
          <p className="text-muted-foreground">
            リアルタイムの重要指標をご確認ください
          </p>
        </div>
      </motion.div>

      {/* Stats Grid */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat, i) => (
          <motion.div
            key={stat.name}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: i * 0.1 }}
            whileHover={{ y: -5, scale: 1.02 }}
            className="group"
          >
            <Card className="relative overflow-hidden border-border/50 bg-background/50 backdrop-blur-sm hover:shadow-xl hover:shadow-orange-500/10 transition-all duration-300">
              {/* Background Effects */}
              <div className="absolute inset-0 -z-10">
                <div
                  className={cn(
                    "absolute inset-0 bg-gradient-to-br opacity-0 group-hover:opacity-100 transition-opacity duration-300",
                    stat.bgGradient
                  )}
                ></div>
                <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808008_1px,transparent_1px),linear-gradient(to_bottom,#80808008_1px,transparent_1px)] bg-[size:16px_16px]"></div>
              </div>

              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-3">
                <CardTitle className="text-sm font-medium text-muted-foreground group-hover:text-foreground transition-colors duration-300">
                  {stat.name}
                </CardTitle>
                <div className="relative">
                  <div
                    className={cn(
                      "absolute inset-0 rounded-lg blur-lg opacity-0 group-hover:opacity-30 transition-opacity duration-300 bg-gradient-to-r",
                      stat.gradient
                    )}
                  ></div>
                  <div
                    className={cn(
                      "relative p-2 rounded-lg transition-all duration-300 group-hover:bg-gradient-to-r group-hover:text-white",
                      stat.gradient
                    )}
                  >
                    <span className="text-xl group-hover:hidden">
                      {stat.emoji}
                    </span>
                    <stat.icon className="h-4 w-4 hidden group-hover:block" />
                  </div>
                </div>
              </CardHeader>

              <CardContent className="space-y-3">
                <div className="text-3xl font-bold group-hover:scale-105 transition-transform duration-300">
                  {stat.value}
                </div>

                <div className="flex items-center gap-2">
                  <div
                    className={cn(
                      "flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium",
                      stat.trend === "up"
                        ? "bg-green-500/10 text-green-600 border border-green-500/20"
                        : "bg-red-500/10 text-red-600 border border-red-500/20"
                    )}
                  >
                    {stat.trend === "up" ? (
                      <ArrowUp className="h-3 w-3" />
                    ) : (
                      <ArrowDown className="h-3 w-3" />
                    )}
                    {stat.change}
                  </div>
                  <span className="text-xs text-muted-foreground">vs 先月</span>
                </div>
              </CardContent>

              {/* Hover Glow Effect */}
              <div
                className={cn(
                  "absolute inset-0 rounded-lg opacity-0 group-hover:opacity-20 transition-opacity duration-300 bg-gradient-to-r",
                  stat.gradient,
                  "pointer-events-none"
                )}
              ></div>
            </Card>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
