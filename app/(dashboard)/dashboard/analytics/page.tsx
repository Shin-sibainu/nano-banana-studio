'use client';

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  AreaChart,
  Area,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import { motion } from "framer-motion";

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

const COLORS = ["hsl(var(--chart-1))", "hsl(var(--chart-2))", "hsl(var(--chart-3))", "hsl(var(--chart-4))"];

const metrics = [
  { title: "総ページビュー", value: "23,456", change: "+12.3%", trend: "up" },
  { title: "平均滞在時間", value: "3分42秒", change: "+8.7%", trend: "up" },
  { title: "直帰率", value: "42.1%", change: "-5.2%", trend: "down" },
  { title: "コンバージョン率", value: "3.8%", change: "+1.4%", trend: "up" },
];

export default function AnalyticsPage() {
  const [timeRange, setTimeRange] = useState("30");

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <h1 className="text-3xl font-bold">分析</h1>
        <div className="flex items-center gap-4">
          <Select defaultValue={timeRange} onValueChange={setTimeRange}>
            <SelectTrigger className="w-[180px]">
              <SelectValue placeholder="期間を選択" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="7">過去7日間</SelectItem>
              <SelectItem value="30">過去30日間</SelectItem>
              <SelectItem value="90">過去90日間</SelectItem>
            </SelectContent>
          </Select>
          <Button>レポートをエクスポート</Button>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {metrics.map((metric, i) => (
          <motion.div
            key={metric.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: i * 0.1 }}
          >
            <Card>
              <CardContent className="pt-6">
                <div className="text-2xl font-bold mb-2">{metric.value}</div>
                <div className="text-sm text-muted-foreground mb-1">{metric.title}</div>
                <div className={`text-sm ${metric.trend === "up" ? "text-emerald-500" : "text-red-500"}`}>
                  {metric.change}
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <Card>
          <CardHeader>
            <CardTitle>ページビュー</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={pageViews}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis dataKey="date" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Line
                  type="monotone"
                  dataKey="views"
                  stroke="hsl(var(--chart-1))"
                  name="総ビュー数"
                  strokeWidth={2}
                  dot={false}
                />
                <Line
                  type="monotone"
                  dataKey="uniqueVisitors"
                  stroke="hsl(var(--chart-2))"
                  name="ユニークビジター"
                  strokeWidth={2}
                  dot={false}
                />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>コンバージョンファネル</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart
                data={conversionData}
                layout="vertical"
                margin={{ top: 5, right: 30, left: 20, bottom: 5 }}
              >
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis
                  type="number"
                  tickFormatter={(value) => `${value.toLocaleString()}`}
                />
                <YAxis
                  dataKey="name"
                  type="category"
                  width={100}
                />
                <Tooltip />
                <Bar
                  dataKey="value"
                  fill="hsl(var(--chart-3))"
                  radius={[0, 4, 4, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>デバイス分布</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={deviceData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  fill="#8884d8"
                  paddingAngle={5}
                  dataKey="value"
                  label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                >
                  {deviceData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}