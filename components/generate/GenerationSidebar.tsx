"use client";

import { motion } from "framer-motion";
import { Wand2, Clock, Heart, TrendingUp, ArrowRight, Check } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { type ContentType } from "@/lib/gemini/client";
import { templates } from "./templates";

interface GenerationSidebarProps {
  selectedTemplate: ContentType;
  onPromptClick: (prompt: string) => void;
  recentHistory?: Array<{
    id: string;
    title: string;
    time: string;
    words: number;
    type: string;
  }>;
  usageStats?: {
    generationsToday: number;
    generationsLimit: number;
    tokensUsed: number;
    tokensLimit: number;
  };
}

export function GenerationSidebar({
  selectedTemplate,
  onPromptClick,
  recentHistory = [],
  usageStats = {
    generationsToday: 0,
    generationsLimit: 50,
    tokensUsed: 0,
    tokensLimit: 10000,
  },
}: GenerationSidebarProps) {
  const selectedTemplateData = templates.find((t) => t.id === selectedTemplate);

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.5, delay: 0.3 }}
      className="space-y-6"
    >
      {/* Quick Prompts */}
      <Card className="border-border/50 shadow-lg">
        <CardHeader>
          <CardTitle className="text-lg flex items-center gap-2">
            <Wand2 className="h-4 w-4 text-orange-500" />
            クイックプロンプト
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-2">
          {selectedTemplateData?.prompts.map((prompt, index) => (
            <motion.div
              key={prompt}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.3, delay: index * 0.1 }}
              className="w-full"
            >
              <Button
                variant="outline"
                className="w-full justify-start text-sm border-orange-500/20 hover:bg-gradient-to-r hover:from-orange-500/10 hover:to-red-500/10 hover:border-orange-500/50 transition-all duration-300"
                onClick={() => onPromptClick(prompt)}
              >
                <ArrowRight className="h-3 w-3 mr-2" />
                {prompt}
              </Button>
            </motion.div>
          ))}
        </CardContent>
      </Card>

      {/* Recent Generations */}
      {recentHistory.length > 0 && (
        <Card className="border-border/50 shadow-lg">
          <CardHeader>
            <CardTitle className="text-lg flex items-center gap-2">
              <Clock className="h-4 w-4 text-orange-500" />
              最近の生成
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {recentHistory.slice(0, 5).map((item, index) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3, delay: 0.4 + index * 0.1 }}
                className="flex items-center justify-between p-3 rounded-lg hover:bg-gradient-to-r hover:from-orange-500/5 hover:to-red-500/5 transition-all duration-300 cursor-pointer group"
              >
                <div className="flex-1">
                  <p className="text-sm font-medium group-hover:text-orange-500 transition-colors">
                    {item.title}
                  </p>
                  <div className="flex items-center gap-3 mt-1">
                    <span className="text-xs text-muted-foreground">
                      {item.time}
                    </span>
                    <Badge variant="secondary" className="text-xs">
                      {item.words} 文字
                    </Badge>
                  </div>
                </div>
                <ArrowRight className="h-4 w-4 text-muted-foreground group-hover:text-orange-500 transition-colors" />
              </motion.div>
            ))}
            <Button
              variant="outline"
              className="w-full mt-2 border-orange-500/20 hover:bg-orange-500/10"
            >
              すべての履歴を見る
            </Button>
          </CardContent>
        </Card>
      )}

      {/* Tips Card */}
      <Card className="bg-gradient-to-br from-orange-500/10 to-red-500/10 border-orange-500/20 shadow-lg">
        <CardHeader>
          <CardTitle className="text-lg flex items-center gap-2">
            <Heart className="h-4 w-4 text-orange-500" />
            プロのヒント
          </CardTitle>
        </CardHeader>
        <CardContent>
          <ul className="space-y-3 text-sm">
            <li className="flex items-start gap-2">
              <div className="mt-0.5 p-1 rounded-full bg-green-500/20">
                <Check className="h-3 w-3 text-green-500" />
              </div>
              <span>具体的なキーワードを含めると精度が向上します</span>
            </li>
            <li className="flex items-start gap-2">
              <div className="mt-0.5 p-1 rounded-full bg-green-500/20">
                <Check className="h-3 w-3 text-green-500" />
              </div>
              <span>ターゲット読者を明確にすると効果的です</span>
            </li>
            <li className="flex items-start gap-2">
              <div className="mt-0.5 p-1 rounded-full bg-green-500/20">
                <Check className="h-3 w-3 text-green-500" />
              </div>
              <span>生成後は必ず内容を確認・編集しましょう</span>
            </li>
          </ul>
        </CardContent>
      </Card>

      {/* Usage Stats */}
      <Card className="border-border/50 shadow-lg">
        <CardHeader>
          <CardTitle className="text-lg flex items-center gap-2">
            <TrendingUp className="h-4 w-4 text-orange-500" />
            今日の使用状況
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm">生成回数</span>
              <span className="text-sm font-medium">
                {usageStats.generationsToday} / {usageStats.generationsLimit}
              </span>
            </div>
            <Progress
              value={(usageStats.generationsToday / usageStats.generationsLimit) * 100}
              className="h-2"
            />
          </div>
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm">トークン</span>
              <span className="text-sm font-medium">
                {usageStats.tokensUsed.toLocaleString()} / {usageStats.tokensLimit.toLocaleString()}
              </span>
            </div>
            <Progress
              value={(usageStats.tokensUsed / usageStats.tokensLimit) * 100}
              className="h-2"
            />
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}