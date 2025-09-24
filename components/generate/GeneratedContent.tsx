"use client";

import { motion } from "framer-motion";
import { Brain, Copy, Download, RefreshCw, FileText, Zap } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { toast } from "sonner";
import { type GenerateContentResult } from "@/lib/generation/helpers";

interface GeneratedContentProps {
  content: string;
  result: GenerateContentResult | null;
  onRegenerate: () => void;
}

export function GeneratedContent({ content, result, onRegenerate }: GeneratedContentProps) {
  const handleCopy = () => {
    navigator.clipboard.writeText(content);
    toast.success("クリップボードにコピーしました");
  };

  const handleDownload = () => {
    const blob = new Blob([content], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `generated_content_${Date.now()}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    toast.success("ファイルをダウンロードしました");
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <Card className="border-border/50 shadow-lg">
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="text-xl flex items-center gap-2">
              <Brain className="h-5 w-5 text-orange-500" />
              生成結果
            </CardTitle>
            <div className="flex gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={handleCopy}
                className="border-orange-500/20 hover:bg-orange-500/10"
              >
                <Copy className="h-4 w-4 mr-1" />
                コピー
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={handleDownload}
                className="border-orange-500/20 hover:bg-orange-500/10"
              >
                <Download className="h-4 w-4 mr-1" />
                保存
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={onRegenerate}
                className="border-orange-500/20 hover:bg-orange-500/10"
              >
                <RefreshCw className="h-4 w-4 mr-1" />
                再生成
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="p-6 rounded-xl bg-gradient-to-br from-orange-500/5 to-red-500/5 border border-orange-500/10 min-h-[300px]">
            <div className="prose prose-sm max-w-none whitespace-pre-wrap">
              {content}
            </div>
          </div>
          <div className="flex items-center justify-between mt-4 p-3 bg-accent/50 rounded-lg">
            <div className="flex items-center gap-4 text-sm">
              <span className="flex items-center gap-1">
                <FileText className="h-4 w-4 text-muted-foreground" />
                <span className="font-medium">
                  {content.length}
                </span>{" "}
                文字
              </span>
              {result && result.tokensUsed && (
                <span className="flex items-center gap-1">
                  <Zap className="h-4 w-4 text-orange-500" />
                  <span className="font-medium">{result.tokensUsed}</span> トークン使用
                </span>
              )}
            </div>
            <Badge
              variant="secondary"
              className="bg-green-500/10 text-green-600"
            >
              生成完了
            </Badge>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}