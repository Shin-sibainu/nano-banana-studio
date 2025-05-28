"use client";

import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Search, Plus, Users, Filter, UserCheck, UserX } from "lucide-react";
import { cn } from "@/lib/utils";

const users = [
  {
    id: 1,
    name: "田中太郎",
    email: "tanaka@example.com",
    role: "管理者",
    status: "アクティブ",
    lastLogin: "2024/03/20 15:30",
    avatar: "👨‍💼",
    gradient: "from-blue-500 to-cyan-500",
  },
  {
    id: 2,
    name: "山田花子",
    email: "yamada@example.com",
    role: "ユーザー",
    status: "アクティブ",
    lastLogin: "2024/03/19 12:45",
    avatar: "👩‍💻",
    gradient: "from-green-500 to-emerald-500",
  },
  {
    id: 3,
    name: "佐藤次郎",
    email: "sato@example.com",
    role: "ユーザー",
    status: "停止中",
    lastLogin: "2024/03/15 09:20",
    avatar: "👨‍🔬",
    gradient: "from-red-500 to-pink-500",
  },
  {
    id: 4,
    name: "鈴木美咲",
    email: "suzuki@example.com",
    role: "エディター",
    status: "アクティブ",
    lastLogin: "2024/03/21 10:15",
    avatar: "👩‍🎨",
    gradient: "from-purple-500 to-violet-500",
  },
  {
    id: 5,
    name: "高橋健一",
    email: "takahashi@example.com",
    role: "ユーザー",
    status: "アクティブ",
    lastLogin: "2024/03/20 18:30",
    avatar: "👨‍💻",
    gradient: "from-orange-500 to-red-500",
  },
];

export default function UsersPage() {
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
              <Users className="h-6 w-6 text-white" />
            </div>
          </div>
          <div>
            <h1 className="text-3xl font-bold bg-gradient-to-r from-orange-500 via-red-500 to-pink-500 bg-clip-text text-transparent">
              ユーザー管理
            </h1>
            <p className="text-muted-foreground">
              システムユーザーの管理と監視
            </p>
          </div>
        </div>
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.4, delay: 0.2 }}
        >
          <Button className="bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 text-white shadow-lg hover:shadow-xl hover:shadow-orange-500/25 transition-all duration-300">
            <Plus className="mr-2 h-4 w-4" />
            ユーザーを追加
          </Button>
        </motion.div>
      </motion.div>

      {/* Stats Cards */}
      <div className="grid gap-6 md:grid-cols-3">
        {[
          {
            title: "総ユーザー数",
            value: users.length.toString(),
            emoji: "👥",
            gradient: "from-blue-500 to-cyan-500",
            bgGradient: "from-blue-500/10 to-cyan-500/10",
          },
          {
            title: "アクティブユーザー",
            value: users
              .filter((u) => u.status === "アクティブ")
              .length.toString(),
            emoji: "✅",
            gradient: "from-green-500 to-emerald-500",
            bgGradient: "from-green-500/10 to-emerald-500/10",
          },
          {
            title: "停止中ユーザー",
            value: users.filter((u) => u.status === "停止中").length.toString(),
            emoji: "⏸️",
            gradient: "from-red-500 to-pink-500",
            bgGradient: "from-red-500/10 to-pink-500/10",
          },
        ].map((stat, i) => (
          <motion.div
            key={stat.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.1 + i * 0.1 }}
            whileHover={{ y: -5, scale: 1.02 }}
            className="group"
          >
            <Card className="relative overflow-hidden border-border/50 bg-background/50 backdrop-blur-sm hover:shadow-xl hover:shadow-orange-500/10 transition-all duration-300">
              <div className="absolute inset-0 -z-10">
                <div
                  className={cn(
                    "absolute inset-0 bg-gradient-to-br opacity-0 group-hover:opacity-100 transition-opacity duration-300",
                    stat.bgGradient
                  )}
                ></div>
                <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808008_1px,transparent_1px),linear-gradient(to_bottom,#80808008_1px,transparent_1px)] bg-[size:16px_16px]"></div>
              </div>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground group-hover:text-foreground transition-colors duration-300">
                      {stat.title}
                    </p>
                    <p className="text-3xl font-bold group-hover:scale-105 transition-transform duration-300">
                      {stat.value}
                    </p>
                  </div>
                  <div className="relative">
                    <div
                      className={cn(
                        "absolute inset-0 rounded-full blur-lg opacity-0 group-hover:opacity-30 transition-opacity duration-300 bg-gradient-to-r",
                        stat.gradient
                      )}
                    ></div>
                    <div
                      className={cn(
                        "relative h-12 w-12 rounded-full flex items-center justify-center transition-all duration-300 group-hover:bg-gradient-to-r group-hover:text-white bg-muted",
                        stat.gradient
                      )}
                    >
                      <span className="text-2xl group-hover:scale-110 transition-transform duration-200">
                        {stat.emoji}
                      </span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Users Table */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.4 }}
      >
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
              ユーザー一覧
            </CardTitle>
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-orange-500 to-red-500 rounded-lg blur-lg opacity-0 group-hover:opacity-30 transition-opacity duration-300"></div>
              <div className="relative p-2 rounded-lg group-hover:bg-gradient-to-r group-hover:from-orange-500 group-hover:to-red-500 group-hover:text-white transition-all duration-300">
                <Users className="h-5 w-5" />
              </div>
            </div>
          </CardHeader>

          <CardContent className="space-y-4">
            {/* Search and Filter */}
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="relative flex-1 group/search">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground group-focus-within/search:text-orange-500 transition-colors duration-200" />
                <Input
                  placeholder="ユーザーを検索..."
                  className="pl-10 bg-background/50 backdrop-blur-sm border-border/50 focus:border-orange-500/50 focus:ring-orange-500/20 transition-all duration-300"
                />
                <div className="absolute inset-0 rounded-md bg-gradient-to-r from-orange-500/5 to-red-500/5 opacity-0 group-focus-within/search:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
              </div>
              <Button
                variant="outline"
                className="hover:bg-gradient-to-r hover:from-orange-500/10 hover:to-red-500/10 hover:border-orange-500/30 transition-all duration-300"
              >
                <Filter className="mr-2 h-4 w-4" />
                フィルター
              </Button>
            </div>

            {/* Table */}
            <div className="rounded-lg border border-border/50 overflow-hidden">
              <Table>
                <TableHeader>
                  <TableRow className="hover:bg-gradient-to-r hover:from-orange-500/5 hover:to-red-500/5">
                    <TableHead>ユーザー</TableHead>
                    <TableHead>メールアドレス</TableHead>
                    <TableHead>役割</TableHead>
                    <TableHead>ステータス</TableHead>
                    <TableHead>最終ログイン</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {users.map((user, i) => (
                    <motion.tr
                      key={user.id}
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
                                user.gradient
                              )}
                            ></div>
                            <div
                              className={cn(
                                "relative h-8 w-8 rounded-full flex items-center justify-center transition-all duration-300 group-hover/row:bg-gradient-to-r group-hover/row:text-white bg-muted",
                                user.gradient
                              )}
                            >
                              <span className="text-sm">{user.avatar}</span>
                            </div>
                          </div>
                          <span className="group-hover/row:text-foreground transition-colors duration-300">
                            {user.name}
                          </span>
                        </div>
                      </TableCell>
                      <TableCell className="group-hover/row:text-foreground transition-colors duration-300">
                        {user.email}
                      </TableCell>
                      <TableCell>
                        <div
                          className={cn(
                            "inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium border transition-all duration-300",
                            {
                              "bg-blue-500/10 text-blue-600 border-blue-500/20":
                                user.role === "管理者",
                              "bg-green-500/10 text-green-600 border-green-500/20":
                                user.role === "エディター",
                              "bg-gray-500/10 text-gray-600 border-gray-500/20":
                                user.role === "ユーザー",
                            }
                          )}
                        >
                          {user.role === "管理者" && "👑"}
                          {user.role === "エディター" && "✏️"}
                          {user.role === "ユーザー" && "👤"}
                          {user.role}
                        </div>
                      </TableCell>
                      <TableCell>
                        <div
                          className={cn(
                            "inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium border transition-all duration-300",
                            user.status === "アクティブ"
                              ? "bg-green-500/10 text-green-600 border-green-500/20"
                              : "bg-red-500/10 text-red-600 border-red-500/20"
                          )}
                        >
                          {user.status === "アクティブ" ? (
                            <UserCheck className="h-3 w-3" />
                          ) : (
                            <UserX className="h-3 w-3" />
                          )}
                          {user.status}
                        </div>
                      </TableCell>
                      <TableCell className="text-muted-foreground group-hover/row:text-muted-foreground/80 transition-colors duration-300">
                        {user.lastLogin}
                      </TableCell>
                    </motion.tr>
                  ))}
                </TableBody>
              </Table>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}
