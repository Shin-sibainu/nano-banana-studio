"use client";

import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";

const activities = [
  {
    id: 1,
    user: "田中太郎",
    action: "新規登録",
    time: "5分前",
  },
  {
    id: 2,
    user: "山田花子",
    action: "プレミアムプランにアップグレード",
    time: "23分前",
  },
  {
    id: 3,
    user: "佐藤次郎",
    action: "新規プロジェクトを作成",
    time: "1時間前",
  },
  {
    id: 4,
    user: "鈴木美咲",
    action: "チームメンバーを招待",
    time: "2時間前",
  },
  {
    id: 5,
    user: "高橋健一",
    action: "APIキーを生成",
    time: "3時間前",
  },
];

export function DashboardActivity() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>最近のアクティビティ</CardTitle>
      </CardHeader>
      <CardContent>
        <ScrollArea className="h-[400px] pr-4">
          <div className="space-y-4">
            {activities.map((activity, i) => (
              <motion.div
                key={activity.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3, delay: i * 0.1 }}
                className="flex items-center gap-4 rounded-lg border p-4"
              >
                <div className="h-2 w-2 rounded-full bg-primary" />
                <div className="flex-1">
                  <p className="font-medium">{activity.user}</p>
                  <p className="text-sm text-muted-foreground">
                    {activity.action}
                  </p>
                </div>
                <p className="text-sm text-muted-foreground">{activity.time}</p>
              </motion.div>
            ))}
          </div>
        </ScrollArea>
      </CardContent>
    </Card>
  );
}