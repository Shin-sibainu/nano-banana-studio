"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Checkbox } from "@/components/ui/checkbox";
import { cn } from "@/lib/utils";

const initialTasks = [
  {
    id: 1,
    title: "新機能のリリース準備",
    completed: false,
    priority: "high",
  },
  {
    id: 2,
    title: "ユーザーフィードバックの分析",
    completed: true,
    priority: "medium",
  },
  {
    id: 3,
    title: "セキュリティ監査の実施",
    completed: false,
    priority: "high",
  },
  {
    id: 4,
    title: "パフォーマンス最適化",
    completed: false,
    priority: "medium",
  },
  {
    id: 5,
    title: "ドキュメントの更新",
    completed: true,
    priority: "low",
  },
];

export function DashboardTasks() {
  const [tasks, setTasks] = useState(initialTasks);

  const toggleTask = (taskId: number) => {
    setTasks(tasks.map(task =>
      task.id === taskId
        ? { ...task, completed: !task.completed }
        : task
    ));
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>タスク管理</CardTitle>
      </CardHeader>
      <CardContent>
        <ScrollArea className="h-[400px] pr-4">
          <div className="space-y-4">
            {tasks.map((task, i) => (
              <motion.div
                key={task.id}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3, delay: i * 0.1 }}
                className="flex items-center gap-4 rounded-lg border p-4"
              >
                <Checkbox
                  checked={task.completed}
                  onCheckedChange={() => toggleTask(task.id)}
                />
                <div className="flex-1">
                  <p className={cn(
                    "font-medium",
                    task.completed && "line-through text-muted-foreground"
                  )}>
                    {task.title}
                  </p>
                  <div className="flex items-center gap-2">
                    <span
                      className={cn(
                        "inline-block h-2 w-2 rounded-full",
                        {
                          "bg-red-500": task.priority === "high",
                          "bg-yellow-500": task.priority === "medium",
                          "bg-green-500": task.priority === "low",
                        }
                      )}
                    />
                    <span className="text-xs text-muted-foreground">
                      {task.priority === "high" && "高"}
                      {task.priority === "medium" && "中"}
                      {task.priority === "low" && "低"}
                      優先度
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </ScrollArea>
      </CardContent>
    </Card>
  );
}