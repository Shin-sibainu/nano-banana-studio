"use client";

import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";
import {
  Activity,
  User,
  Star,
  Rocket,
  Users,
  Key,
  BarChart3,
} from "lucide-react";
import { cn } from "@/lib/utils";

const activities = [
  {
    id: 1,
    user: "田中太郎",
    action: "新規登録",
    time: "5分前",
    type: "user",
    emoji: "👤",
    gradient: "from-blue-500 to-cyan-500",
    bgGradient: "from-blue-500/10 to-cyan-500/10",
    icon: User,
  },
  {
    id: 2,
    user: "山田花子",
    action: "プレミアムプランにアップグレード",
    time: "23分前",
    type: "upgrade",
    emoji: "⭐",
    gradient: "from-yellow-500 to-orange-500",
    bgGradient: "from-yellow-500/10 to-orange-500/10",
    icon: Star,
  },
  {
    id: 3,
    user: "佐藤次郎",
    action: "新規プロジェクトを作成",
    time: "1時間前",
    type: "project",
    emoji: "🚀",
    gradient: "from-purple-500 to-violet-500",
    bgGradient: "from-purple-500/10 to-violet-500/10",
    icon: Rocket,
  },
  {
    id: 4,
    user: "鈴木美咲",
    action: "チームメンバーを招待",
    time: "2時間前",
    type: "team",
    emoji: "👥",
    gradient: "from-green-500 to-emerald-500",
    bgGradient: "from-green-500/10 to-emerald-500/10",
    icon: Users,
  },
  {
    id: 5,
    user: "高橋健一",
    action: "APIキーを生成",
    time: "3時間前",
    type: "api",
    emoji: "🔑",
    gradient: "from-red-500 to-pink-500",
    bgGradient: "from-red-500/10 to-pink-500/10",
    icon: Key,
  },
  {
    id: 6,
    user: "伊藤愛子",
    action: "レポートをダウンロード",
    time: "4時間前",
    type: "report",
    emoji: "📊",
    gradient: "from-orange-500 to-red-500",
    bgGradient: "from-orange-500/10 to-red-500/10",
    icon: BarChart3,
  },
];

export function DashboardActivity() {
  return (
    <Card className="relative overflow-hidden border-border/50 bg-background/50 backdrop-blur-sm hover:shadow-xl hover:shadow-orange-500/10 transition-all duration-300 group">
      {/* Background Effects */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-gradient-to-br from-orange-500/5 to-red-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808008_1px,transparent_1px),linear-gradient(to_bottom,#80808008_1px,transparent_1px)] bg-[size:16px_16px]"></div>
      </div>

      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-4">
        <CardTitle className="text-lg font-semibold flex items-center gap-2">
          <span className="text-2xl group-hover:scale-110 transition-transform duration-200">
            📈
          </span>
          最近のアクティビティ
        </CardTitle>
        <div className="relative">
          <div className="absolute inset-0 bg-gradient-to-r from-orange-500 to-red-500 rounded-lg blur-lg opacity-0 group-hover:opacity-30 transition-opacity duration-300"></div>
          <div className="relative p-2 rounded-lg group-hover:bg-gradient-to-r group-hover:from-orange-500 group-hover:to-red-500 group-hover:text-white transition-all duration-300">
            <Activity className="h-5 w-5" />
          </div>
        </div>
      </CardHeader>

      <CardContent>
        <ScrollArea className="h-[400px] pr-4">
          <div className="space-y-3">
            {activities.map((activity, i) => (
              <motion.div
                key={activity.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3, delay: i * 0.1 }}
                whileHover={{ x: 5, scale: 1.02 }}
                className="group/activity relative overflow-hidden rounded-lg border border-border/50 p-4 hover:shadow-lg transition-all duration-300"
              >
                {/* Background Gradient on Hover */}
                <div
                  className={cn(
                    "absolute inset-0 bg-gradient-to-r opacity-0 group-hover/activity:opacity-10 transition-opacity duration-300",
                    activity.gradient
                  )}
                ></div>

                <div className="relative flex items-center gap-4">
                  {/* Activity Icon */}
                  <div className="relative">
                    <div
                      className={cn(
                        "absolute inset-0 rounded-full blur-lg opacity-0 group-hover/activity:opacity-30 transition-opacity duration-300 bg-gradient-to-r",
                        activity.gradient
                      )}
                    ></div>
                    <div
                      className={cn(
                        "relative h-10 w-10 rounded-full flex items-center justify-center transition-all duration-300 group-hover/activity:bg-gradient-to-r group-hover/activity:text-white bg-muted",
                        activity.gradient
                      )}
                    >
                      <span className="text-lg group-hover/activity:hidden">
                        {activity.emoji}
                      </span>
                      <activity.icon className="h-4 w-4 hidden group-hover/activity:block" />
                    </div>
                  </div>

                  {/* Activity Content */}
                  <div className="flex-1 space-y-1">
                    <p className="font-medium group-hover/activity:text-foreground transition-colors duration-300">
                      {activity.user}
                    </p>
                    <p className="text-sm text-muted-foreground group-hover/activity:text-muted-foreground/80 transition-colors duration-300">
                      {activity.action}
                    </p>
                  </div>

                  {/* Time & Status */}
                  <div className="flex flex-col items-end gap-1">
                    <p className="text-sm text-muted-foreground group-hover/activity:text-muted-foreground/80 transition-colors duration-300">
                      {activity.time}
                    </p>

                    {/* Real-time indicator for recent activities */}
                    {i < 2 && (
                      <motion.div
                        animate={{ scale: [1, 1.2, 1] }}
                        transition={{ duration: 2, repeat: Infinity }}
                        className="h-2 w-2 rounded-full bg-gradient-to-r from-green-500 to-emerald-500"
                      />
                    )}
                  </div>
                </div>

                {/* Activity Type Badge */}
                <div className="relative mt-3 flex justify-end">
                  <div
                    className={cn(
                      "px-2 py-1 rounded-full text-xs font-medium border transition-all duration-300",
                      `bg-gradient-to-r ${activity.bgGradient} border-opacity-20`,
                      {
                        "border-blue-500/20 text-blue-600":
                          activity.type === "user",
                        "border-yellow-500/20 text-yellow-600":
                          activity.type === "upgrade",
                        "border-purple-500/20 text-purple-600":
                          activity.type === "project",
                        "border-green-500/20 text-green-600":
                          activity.type === "team",
                        "border-red-500/20 text-red-600":
                          activity.type === "api",
                        "border-orange-500/20 text-orange-600":
                          activity.type === "report",
                      }
                    )}
                  >
                    {activity.type === "user" && "新規ユーザー"}
                    {activity.type === "upgrade" && "アップグレード"}
                    {activity.type === "project" && "プロジェクト"}
                    {activity.type === "team" && "チーム"}
                    {activity.type === "api" && "API"}
                    {activity.type === "report" && "レポート"}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </ScrollArea>

        {/* View All Button */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.8 }}
          className="pt-4 border-t border-border/50 mt-4"
        >
          <button className="w-full flex items-center justify-center gap-2 text-sm text-muted-foreground hover:text-orange-600 transition-colors duration-300 py-3 rounded-lg hover:bg-gradient-to-r hover:from-orange-500/5 hover:to-red-500/5 border border-dashed border-border/50 hover:border-orange-500/30">
            <Activity className="h-4 w-4" />
            すべてのアクティビティを表示
          </button>
        </motion.div>
      </CardContent>
    </Card>
  );
}
