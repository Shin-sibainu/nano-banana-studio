"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Checkbox } from "@/components/ui/checkbox";
import {
  CheckSquare,
  Plus,
  AlertTriangle,
  Clock,
  CheckCircle,
} from "lucide-react";
import { cn } from "@/lib/utils";

const initialTasks = [
  {
    id: 1,
    title: "新機能のリリース準備",
    completed: false,
    priority: "high",
    emoji: "🚀",
    gradient: "from-red-500 to-pink-500",
  },
  {
    id: 2,
    title: "ユーザーフィードバックの分析",
    completed: true,
    priority: "medium",
    emoji: "📊",
    gradient: "from-yellow-500 to-orange-500",
  },
  {
    id: 3,
    title: "セキュリティ監査の実施",
    completed: false,
    priority: "high",
    emoji: "🔒",
    gradient: "from-red-500 to-pink-500",
  },
  {
    id: 4,
    title: "パフォーマンス最適化",
    completed: false,
    priority: "medium",
    emoji: "⚡",
    gradient: "from-yellow-500 to-orange-500",
  },
  {
    id: 5,
    title: "ドキュメントの更新",
    completed: true,
    priority: "low",
    emoji: "📝",
    gradient: "from-green-500 to-emerald-500",
  },
  {
    id: 6,
    title: "UI/UXの改善",
    completed: false,
    priority: "medium",
    emoji: "🎨",
    gradient: "from-yellow-500 to-orange-500",
  },
];

export function DashboardTasks() {
  const [tasks, setTasks] = useState(initialTasks);

  const toggleTask = (taskId: number) => {
    setTasks(
      tasks.map((task) =>
        task.id === taskId ? { ...task, completed: !task.completed } : task
      )
    );
  };

  const completedCount = tasks.filter((task) => task.completed).length;
  const totalCount = tasks.length;
  const progressPercentage = (completedCount / totalCount) * 100;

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
            ✅
          </span>
          タスク管理
        </CardTitle>
        <div className="flex items-center gap-2">
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-r from-orange-500 to-red-500 rounded-lg blur-lg opacity-0 group-hover:opacity-30 transition-opacity duration-300"></div>
            <div className="relative p-2 rounded-lg group-hover:bg-gradient-to-r group-hover:from-orange-500 group-hover:to-red-500 group-hover:text-white transition-all duration-300">
              <CheckSquare className="h-5 w-5" />
            </div>
          </div>
        </div>
      </CardHeader>

      <CardContent className="space-y-4">
        {/* Progress Section */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="p-4 rounded-lg bg-gradient-to-r from-orange-500/10 to-red-500/10 border border-orange-500/20"
        >
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium">進捗状況</span>
            <span className="text-sm text-muted-foreground">
              {completedCount}/{totalCount} 完了
            </span>
          </div>
          <div className="w-full bg-muted rounded-full h-2">
            <motion.div
              className="h-2 bg-gradient-to-r from-orange-500 to-red-500 rounded-full"
              initial={{ width: 0 }}
              animate={{ width: `${progressPercentage}%` }}
              transition={{ duration: 0.8, delay: 0.2 }}
            />
          </div>
        </motion.div>

        {/* Tasks List */}
        <ScrollArea className="h-[350px] pr-4">
          <div className="space-y-3">
            {tasks.map((task, i) => (
              <motion.div
                key={task.id}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3, delay: i * 0.1 }}
                whileHover={{ x: -5, scale: 1.02 }}
                className="group/task relative overflow-hidden rounded-lg border border-border/50 p-4 hover:shadow-lg transition-all duration-300"
              >
                {/* Background Gradient on Hover */}
                <div
                  className={cn(
                    "absolute inset-0 bg-gradient-to-r opacity-0 group-hover/task:opacity-10 transition-opacity duration-300",
                    task.gradient
                  )}
                ></div>

                <div className="relative flex items-center gap-4">
                  {/* Custom Checkbox */}
                  <div className="relative">
                    <Checkbox
                      checked={task.completed}
                      onCheckedChange={() => toggleTask(task.id)}
                      className="h-5 w-5 border-2 data-[state=checked]:bg-gradient-to-r data-[state=checked]:from-orange-500 data-[state=checked]:to-red-500 data-[state=checked]:border-orange-500"
                    />
                    {task.completed && (
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        className="absolute -top-1 -right-1"
                      >
                        <CheckCircle className="h-3 w-3 text-green-500" />
                      </motion.div>
                    )}
                  </div>

                  {/* Task Icon */}
                  <div className="relative">
                    <div
                      className={cn(
                        "absolute inset-0 rounded-full blur-lg opacity-0 group-hover/task:opacity-30 transition-opacity duration-300 bg-gradient-to-r",
                        task.gradient
                      )}
                    ></div>
                    <div
                      className={cn(
                        "relative h-8 w-8 rounded-full flex items-center justify-center transition-all duration-300",
                        task.completed
                          ? "bg-green-500/20 text-green-600"
                          : `group-hover/task:bg-gradient-to-r ${task.gradient} group-hover/task:text-white bg-muted`
                      )}
                    >
                      <span className="text-sm group-hover/task:scale-110 transition-transform duration-200">
                        {task.emoji}
                      </span>
                    </div>
                  </div>

                  {/* Task Content */}
                  <div className="flex-1 space-y-1">
                    <p
                      className={cn(
                        "font-medium transition-all duration-300",
                        task.completed
                          ? "line-through text-muted-foreground"
                          : "group-hover/task:text-foreground"
                      )}
                    >
                      {task.title}
                    </p>

                    {/* Priority Badge */}
                    <div className="flex items-center gap-2">
                      <div
                        className={cn(
                          "flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium transition-all duration-300",
                          {
                            "bg-red-500/10 text-red-600 border border-red-500/20":
                              task.priority === "high",
                            "bg-yellow-500/10 text-yellow-600 border border-yellow-500/20":
                              task.priority === "medium",
                            "bg-green-500/10 text-green-600 border border-green-500/20":
                              task.priority === "low",
                          }
                        )}
                      >
                        {task.priority === "high" && (
                          <AlertTriangle className="h-3 w-3" />
                        )}
                        {task.priority === "medium" && (
                          <Clock className="h-3 w-3" />
                        )}
                        {task.priority === "low" && (
                          <CheckCircle className="h-3 w-3" />
                        )}
                        {task.priority === "high" && "高"}
                        {task.priority === "medium" && "中"}
                        {task.priority === "low" && "低"}
                        優先度
                      </div>
                    </div>
                  </div>

                  {/* Completion Animation */}
                  {task.completed && (
                    <motion.div
                      initial={{ scale: 0, rotate: 0 }}
                      animate={{ scale: 1, rotate: 360 }}
                      transition={{ duration: 0.5 }}
                      className="text-green-500"
                    >
                      <CheckCircle className="h-5 w-5" />
                    </motion.div>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </ScrollArea>

        {/* Add Task Button */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.8 }}
          className="pt-4 border-t border-border/50"
        >
          <button className="w-full flex items-center justify-center gap-2 text-sm text-muted-foreground hover:text-orange-600 transition-colors duration-300 py-3 rounded-lg hover:bg-gradient-to-r hover:from-orange-500/5 hover:to-red-500/5 border border-dashed border-border/50 hover:border-orange-500/30">
            <Plus className="h-4 w-4" />
            新しいタスクを追加
          </button>
        </motion.div>
      </CardContent>
    </Card>
  );
}
