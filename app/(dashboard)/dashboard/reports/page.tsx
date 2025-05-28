"use client";

import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Download, FileText, Filter, Calendar, TrendingUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const reports = [
  {
    id: 1,
    name: "月次売上レポート",
    date: "2024/03/01",
    type: "財務",
    status: "完了",
    emoji: "💰",
    gradient: "from-green-500 to-emerald-500",
    size: "2.4MB",
  },
  {
    id: 2,
    name: "ユーザー利用状況",
    date: "2024/03/15",
    type: "分析",
    status: "処理中",
    emoji: "📊",
    gradient: "from-blue-500 to-cyan-500",
    size: "1.8MB",
  },
  {
    id: 3,
    name: "システムパフォーマンス",
    date: "2024/03/20",
    type: "技術",
    status: "完了",
    emoji: "⚡",
    gradient: "from-purple-500 to-violet-500",
    size: "3.2MB",
  },
  {
    id: 4,
    name: "マーケティング効果分析",
    date: "2024/03/18",
    type: "分析",
    status: "完了",
    emoji: "📈",
    gradient: "from-orange-500 to-red-500",
    size: "1.5MB",
  },
  {
    id: 5,
    name: "セキュリティ監査レポート",
    date: "2024/03/22",
    type: "技術",
    status: "処理中",
    emoji: "🔒",
    gradient: "from-red-500 to-pink-500",
    size: "4.1MB",
  },
];

const reportTypes = [
  { id: "all", label: "すべて", count: reports.length, emoji: "📋" },
  {
    id: "financial",
    label: "財務",
    count: reports.filter((r) => r.type === "財務").length,
    emoji: "💰",
  },
  {
    id: "analytics",
    label: "分析",
    count: reports.filter((r) => r.type === "分析").length,
    emoji: "📊",
  },
  {
    id: "technical",
    label: "技術",
    count: reports.filter((r) => r.type === "技術").length,
    emoji: "⚡",
  },
];

export default function ReportsPage() {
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
              <FileText className="h-6 w-6 text-white" />
            </div>
          </div>
          <div>
            <h1 className="text-3xl font-bold bg-gradient-to-r from-orange-500 via-red-500 to-pink-500 bg-clip-text text-transparent">
              レポート
            </h1>
            <p className="text-muted-foreground">
              生成されたレポートの管理とダウンロード
            </p>
          </div>
        </div>
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.4, delay: 0.2 }}
        >
          <Button className="bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 text-white shadow-lg hover:shadow-xl hover:shadow-orange-500/25 transition-all duration-300">
            <Download className="mr-2 h-4 w-4" />
            エクスポート
          </Button>
        </motion.div>
      </motion.div>

      {/* Stats Cards */}
      <div className="grid gap-6 md:grid-cols-4">
        {reportTypes.map((type, i) => (
          <motion.div
            key={type.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.1 + i * 0.1 }}
            whileHover={{ y: -5, scale: 1.02 }}
            className="group"
          >
            <Card className="relative overflow-hidden border-border/50 bg-background/50 backdrop-blur-sm hover:shadow-xl hover:shadow-orange-500/10 transition-all duration-300">
              <div className="absolute inset-0 -z-10">
                <div className="absolute inset-0 bg-gradient-to-br from-orange-500/5 to-red-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808008_1px,transparent_1px),linear-gradient(to_bottom,#80808008_1px,transparent_1px)] bg-[size:16px_16px]"></div>
              </div>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground group-hover:text-foreground transition-colors duration-300">
                      {type.label}
                    </p>
                    <p className="text-3xl font-bold group-hover:scale-105 transition-transform duration-300">
                      {type.count}
                    </p>
                  </div>
                  <div className="relative">
                    <div className="absolute inset-0 bg-gradient-to-r from-orange-500 to-red-500 rounded-full blur-lg opacity-0 group-hover:opacity-30 transition-opacity duration-300"></div>
                    <div className="relative h-12 w-12 rounded-full flex items-center justify-center transition-all duration-300 group-hover:bg-gradient-to-r group-hover:from-orange-500 group-hover:to-red-500 group-hover:text-white bg-muted">
                      <span className="text-2xl group-hover:scale-110 transition-transform duration-200">
                        {type.emoji}
                      </span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Reports Table */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.5 }}
      >
        <Tabs defaultValue="all" className="space-y-6">
          <TabsList className="grid w-full grid-cols-4 bg-background/50 backdrop-blur-sm border border-border/50">
            {reportTypes.map((type) => (
              <TabsTrigger
                key={type.id}
                value={type.id}
                className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-orange-500/20 data-[state=active]:to-red-500/20 data-[state=active]:text-orange-600 transition-all duration-300"
              >
                <span className="mr-2">{type.emoji}</span>
                {type.label}
              </TabsTrigger>
            ))}
          </TabsList>

          <TabsContent value="all" className="space-y-4">
            <Card className="relative overflow-hidden border-border/50 bg-background/50 backdrop-blur-sm hover:shadow-xl hover:shadow-orange-500/10 transition-all duration-300 group">
              {/* Background Effects */}
              <div className="absolute inset-0 -z-10">
                <div className="absolute inset-0 bg-gradient-to-br from-orange-500/5 to-red-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808008_1px,transparent_1px),linear-gradient(to_bottom,#80808008_1px,transparent_1px)] bg-[size:16px_16px]"></div>
              </div>

              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-4">
                <CardTitle className="text-lg font-semibold flex items-center gap-2">
                  <span className="text-2xl group-hover:scale-110 transition-transform duration-200">
                    📋
                  </span>
                  レポート一覧
                </CardTitle>
                <div className="flex items-center gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    className="hover:bg-gradient-to-r hover:from-orange-500/10 hover:to-red-500/10 hover:border-orange-500/30 transition-all duration-300"
                  >
                    <Filter className="mr-2 h-4 w-4" />
                    フィルター
                  </Button>
                  <div className="relative">
                    <div className="absolute inset-0 bg-gradient-to-r from-orange-500 to-red-500 rounded-lg blur-lg opacity-0 group-hover:opacity-30 transition-opacity duration-300"></div>
                    <div className="relative p-2 rounded-lg group-hover:bg-gradient-to-r group-hover:from-orange-500 group-hover:to-red-500 group-hover:text-white transition-all duration-300">
                      <FileText className="h-5 w-5" />
                    </div>
                  </div>
                </div>
              </CardHeader>

              <CardContent>
                <div className="rounded-lg border border-border/50 overflow-hidden">
                  <Table>
                    <TableHeader>
                      <TableRow className="hover:bg-gradient-to-r hover:from-orange-500/5 hover:to-red-500/5">
                        <TableHead>レポート名</TableHead>
                        <TableHead>生成日</TableHead>
                        <TableHead>タイプ</TableHead>
                        <TableHead>サイズ</TableHead>
                        <TableHead>ステータス</TableHead>
                        <TableHead></TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {reports.map((report, i) => (
                        <motion.tr
                          key={report.id}
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ duration: 0.3, delay: i * 0.1 }}
                          className="group/row hover:bg-gradient-to-r hover:from-orange-500/5 hover:to-red-500/5 transition-all duration-300"
                        >
                          <TableCell className="font-medium">
                            <div className="flex items-center gap-3">
                              <div className="relative">
                                <div
                                  className={cn(
                                    "absolute inset-0 rounded-full blur-lg opacity-0 group-hover/row:opacity-30 transition-opacity duration-300 bg-gradient-to-r",
                                    report.gradient
                                  )}
                                ></div>
                                <div
                                  className={cn(
                                    "relative h-8 w-8 rounded-full flex items-center justify-center transition-all duration-300 group-hover/row:bg-gradient-to-r group-hover/row:text-white bg-muted",
                                    report.gradient
                                  )}
                                >
                                  <span className="text-sm">
                                    {report.emoji}
                                  </span>
                                </div>
                              </div>
                              <span className="group-hover/row:text-foreground transition-colors duration-300">
                                {report.name}
                              </span>
                            </div>
                          </TableCell>
                          <TableCell className="group-hover/row:text-foreground transition-colors duration-300">
                            <div className="flex items-center gap-2">
                              <Calendar className="h-4 w-4 text-muted-foreground" />
                              {report.date}
                            </div>
                          </TableCell>
                          <TableCell>
                            <div
                              className={cn(
                                "inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium border transition-all duration-300",
                                {
                                  "bg-green-500/10 text-green-600 border-green-500/20":
                                    report.type === "財務",
                                  "bg-blue-500/10 text-blue-600 border-blue-500/20":
                                    report.type === "分析",
                                  "bg-purple-500/10 text-purple-600 border-purple-500/20":
                                    report.type === "技術",
                                }
                              )}
                            >
                              {report.type === "財務" && "💰"}
                              {report.type === "分析" && "📊"}
                              {report.type === "技術" && "⚡"}
                              {report.type}
                            </div>
                          </TableCell>
                          <TableCell className="text-muted-foreground group-hover/row:text-muted-foreground/80 transition-colors duration-300">
                            {report.size}
                          </TableCell>
                          <TableCell>
                            <div
                              className={cn(
                                "inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium border transition-all duration-300",
                                report.status === "完了"
                                  ? "bg-green-500/10 text-green-600 border-green-500/20"
                                  : "bg-yellow-500/10 text-yellow-600 border-yellow-500/20"
                              )}
                            >
                              {report.status === "完了" ? (
                                <TrendingUp className="h-3 w-3" />
                              ) : (
                                <div className="h-3 w-3 rounded-full bg-yellow-500 animate-pulse" />
                              )}
                              {report.status}
                            </div>
                          </TableCell>
                          <TableCell>
                            <Button
                              variant="ghost"
                              size="sm"
                              disabled={report.status !== "完了"}
                              className="hover:bg-gradient-to-r hover:from-orange-500/10 hover:to-red-500/10 transition-all duration-300 disabled:opacity-50"
                            >
                              <Download className="h-4 w-4" />
                            </Button>
                          </TableCell>
                        </motion.tr>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Other tab contents would be similar with filtered data */}
          {reportTypes.slice(1).map((type) => (
            <TabsContent key={type.id} value={type.id} className="space-y-4">
              <Card className="relative overflow-hidden border-border/50 bg-background/50 backdrop-blur-sm">
                <CardContent className="p-6">
                  <div className="text-center py-8">
                    <span className="text-4xl mb-4 block">{type.emoji}</span>
                    <h3 className="text-lg font-semibold mb-2">
                      {type.label}レポート
                    </h3>
                    <p className="text-muted-foreground">
                      {type.label}カテゴリのレポートが表示されます
                    </p>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          ))}
        </Tabs>
      </motion.div>
    </div>
  );
}
