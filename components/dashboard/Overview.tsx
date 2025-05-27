"use client";

import { motion } from "framer-motion";
import { Users, DollarSign, TrendingUp, Repeat } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";

const stats = [
  {
    name: "月間アクティブユーザー",
    value: "2,420",
    change: "+12.5%",
    trend: "up",
    icon: Users,
  },
  {
    name: "売上高",
    value: "¥4.2M",
    change: "+23.1%",
    trend: "up",
    icon: DollarSign,
  },
  {
    name: "新規登録者数",
    value: "485",
    change: "+42.3%",
    trend: "up",
    icon: TrendingUp,
  },
  {
    name: "継続率",
    value: "92%",
    change: "-2.1%",
    trend: "down",
    icon: Repeat,
  },
];

export function DashboardOverview() {
  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      {stats.map((stat, i) => (
        <motion.div
          key={stat.name}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: i * 0.1 }}
        >
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                {stat.name}
              </CardTitle>
              <stat.icon className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stat.value}</div>
              <p className={cn(
                "text-xs",
                stat.trend === "up" ? "text-emerald-500" : "text-red-500"
              )}>
                {stat.change} vs 先月
              </p>
            </CardContent>
          </Card>
        </motion.div>
      ))}
    </div>
  );
}