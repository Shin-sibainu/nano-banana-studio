"use client";

import { useState, Suspense } from "react";
import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";

import {
  BarChart3,
  TrendingUp,
  TrendingDown,
  Download,
  Calendar,
} from "lucide-react";

import { cn } from "@/lib/utils";

// Dynamic import for charts component
const ChartsWrapper = dynamic(
  () => import("./AnalyticsCharts"),
  {
    loading: () => (
      <div className="space-y-6">
        <Skeleton className="h-[300px] w-full" />
        <Skeleton className="h-[300px] w-full" />
      </div>
    ),
    ssr: false
  }
);

const pageViews = Array.from({ length: 30 }, (_, i) => ({
  date: `${i + 1}日`,
  views: Math.floor(Math.random() * 1000) + 500,
  uniqueVisitors: Math.floor(Math.random() * 800) + 300,
  bounceRate: Math.floor(Math.random() * 30) + 40,
  avgDuration: Math.floor(Math.random() * 180) + 120,
}));

const conversionData = [
  { name: "ホーム", value: 1000 },
  { name: "製品", value: 800 },
  { name: "カート", value: 400 },
  { name: "チェックアウト", value: 300 },
  { name: "完了", value: 200 },
];

const deviceData = [
  { name: "デスクトップ", value: 45 },
  { name: "モバイル", value: 35 },
  { name: "タブレット", value: 20 },
];

const metrics = [
  {
    title: "総ページビュー",
    value: "23,456",
    change: "+12.3%",
    trend: "up",
    emoji: "👁️",
    gradient: "from-blue-500 to-cyan-500",
    bgGradient: "from-blue-500/10 to-cyan-500/10",
  },
  {
    title: "平均滞在時間",
    value: "3分42秒",
    change: "+8.7%",
    trend: "up",
    emoji: "⏱️",
    gradient: "from-green-500 to-emerald-500",
    bgGradient: "from-green-500/10 to-emerald-500/10",
  },
  {
    title: "直帰率",
    value: "42.1%",
    change: "-5.2%",
    trend: "down",
    emoji: "📉",
    gradient: "from-orange-500 to-red-500",
    bgGradient: "from-orange-500/10 to-red-500/10",
  },
  {
    title: "コンバージョン率",
    value: "3.8%",
    change: "+1.4%",
    trend: "up",
    emoji: "🎯",
    gradient: "from-purple-500 to-violet-500",
    bgGradient: "from-purple-500/10 to-violet-500/10",
  },
];

export default function AnalyticsPage() {
  const [timeRange, setTimeRange] = useState("30");

  return (
    <div className="space-y-8 relative">
      {/* Background Effects */}
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-orange-500/5 via-transparent to-red-500/5"></div>
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808005_1px,transparent_1px),linear-gradient(to_bottom,#80808005_1px,transparent_1px)] bg-[size:32px_32px]"></div>
      </div>

      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4"
      >
        <div className="flex items-center gap-3">
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-r from-orange-500 to-red-500 rounded-lg blur-lg opacity-30"></div>
            <div className="relative bg-gradient-to-r from-orange-500 to-red-500 p-3 rounded-lg">
              <BarChart3 className="h-6 w-6 text-white" />
            </div>
          </div>
          <div>
            <h1 className="text-3xl font-bold bg-gradient-to-r from-orange-500 via-red-500 to-pink-500 bg-clip-text text-transparent">
              分析
            </h1>
            <p className="text-muted-foreground">
              詳細なデータ分析とインサイト
            </p>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4, delay: 0.2 }}
          >
            <Select defaultValue={timeRange} onValueChange={setTimeRange}>
              <SelectTrigger className="w-[180px] bg-background/50 backdrop-blur-sm border-border/50 hover:border-orange-500/30 transition-all duration-300">
                <Calendar className="h-4 w-4 mr-2 text-orange-500" />
                <SelectValue placeholder="期間を選択" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="7">過去7日間</SelectItem>
                <SelectItem value="30">過去30日間</SelectItem>
                <SelectItem value="90">過去90日間</SelectItem>
              </SelectContent>
            </Select>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4, delay: 0.3 }}
          >
            <Button className="bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 text-white shadow-lg hover:shadow-xl hover:shadow-orange-500/25 transition-all duration-300">
              <Download className="mr-2 h-4 w-4" />
              レポートをエクスポート
            </Button>
          </motion.div>
        </div>
      </motion.div>

      {/* Metrics Cards */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {metrics.map((metric, i) => (
          <motion.div
            key={metric.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.1 + i * 0.1 }}
            whileHover={{ y: -5, scale: 1.02 }}
            className="group"
          >
            <Card className="relative overflow-hidden border-border/50 bg-background/50 backdrop-blur-sm hover:shadow-xl hover:shadow-orange-500/10 transition-all duration-300">
              {/* Background Effects */}
              <div className="absolute inset-0 -z-10">
                <div
                  className={cn(
                    "absolute inset-0 bg-gradient-to-br opacity-0 group-hover:opacity-100 transition-opacity duration-300",
                    metric.bgGradient
                  )}
                ></div>
                <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808008_1px,transparent_1px),linear-gradient(to_bottom,#80808008_1px,transparent_1px)] bg-[size:16px_16px]"></div>
              </div>

              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div className="space-y-2">
                    <p className="text-sm font-medium text-muted-foreground group-hover:text-foreground transition-colors duration-300">
                      {metric.title}
                    </p>
                    <p className="text-3xl font-bold group-hover:scale-105 transition-transform duration-300">
                      {metric.value}
                    </p>
                    <div className="flex items-center gap-1">
                      {metric.trend === "up" ? (
                        <TrendingUp className="h-3 w-3 text-green-500" />
                      ) : (
                        <TrendingDown className="h-3 w-3 text-red-500" />
                      )}
                      <span
                        className={cn(
                          "text-sm font-medium",
                          metric.trend === "up"
                            ? "text-green-500"
                            : "text-red-500"
                        )}
                      >
                        {metric.change}
                      </span>
                    </div>
                  </div>
                  <div className="relative">
                    <div
                      className={cn(
                        "absolute inset-0 rounded-full blur-lg opacity-0 group-hover:opacity-30 transition-opacity duration-300 bg-gradient-to-r",
                        metric.gradient
                      )}
                    ></div>
                    <div
                      className={cn(
                        "relative h-12 w-12 rounded-full flex items-center justify-center transition-all duration-300 group-hover:bg-gradient-to-r group-hover:text-white bg-muted",
                        metric.gradient
                      )}
                    >
                      <span className="text-2xl group-hover:scale-110 transition-transform duration-200">
                        {metric.emoji}
                      </span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Charts Grid with Dynamic Loading */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.5 }}
        className="grid gap-6 md:grid-cols-2 lg:grid-cols-3"
      >
        <Suspense
          fallback={
            <>
              <Skeleton className="h-[400px] w-full" />
              <Skeleton className="h-[400px] w-full" />
              <Skeleton className="h-[400px] w-full" />
            </>
          }
        >
          <ChartsWrapper
            pageViews={pageViews}
            conversionData={conversionData}
            deviceData={deviceData}
          />
        </Suspense>
      </motion.div>
    </div>
  );
}
