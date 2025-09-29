"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import {
  PenTool,
  Sparkles,
  RefreshCw,
  Settings2,
  AlertCircle,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Slider } from "@/components/ui/slider";
import { Switch } from "@/components/ui/switch";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { toast } from "sonner";
import { generateContent } from "@/app/actions/generate";
import { type GenerateContentResult } from "@/lib/generation/helpers";
import { type ContentType } from "@/lib/gemini/client";
import { toneOptions } from "./templates";
import { AuthDialog } from "@/components/AuthDialog";

interface GenerationFormProps {
  selectedTemplate: ContentType;
  onGenerated: (content: string, result: GenerateContentResult) => void;
}

export function GenerationForm({
  selectedTemplate,
  onGenerated,
}: GenerationFormProps) {
  const router = useRouter();
  const [topic, setTopic] = useState("");
  const [tone, setTone] = useState("professional");
  const [length, setLength] = useState([500]);
  const [creativity, setCreativity] = useState([50]);
  const [isGenerating, setIsGenerating] = useState(false);
  const [additionalInstructions, setAdditionalInstructions] = useState("");
  const [keywords, setKeywords] = useState("");
  const [showAdvanced, setShowAdvanced] = useState(false);
  const [authDialogOpen, setAuthDialogOpen] = useState(false);

  const handleGenerate = async () => {
    if (!topic) {
      toast.error("トピックを入力してください");
      return;
    }

    setIsGenerating(true);

    try {
      const lengthSetting =
        length[0] < 800 ? "short" : length[0] > 1500 ? "long" : "medium";

      const result = await generateContent({
        type: selectedTemplate,
        topic,
        tone,
        length: lengthSetting,
        language: "日本語",
        keywords: keywords
          ? keywords
              .split(",")
              .map((k) => k.trim())
              .filter((k) => k)
          : undefined,
        additionalInstructions: additionalInstructions || undefined,
      });

      if (result.success && result.content) {
        onGenerated(result.content, result);
        toast.success("コンテンツが生成されました！");
        // ヘッダーのクレジット表示を更新
        router.refresh();
      } else {
        // デバッグ用ログ
        console.log("Generation error:", result.error);

        // ログインが必要な場合は認証ダイアログを表示
        if (result.error === "ログインが必要です") {
          console.log("Opening auth dialog...");
          setAuthDialogOpen(true);
        } else {
          toast.error(result.error || "生成に失敗しました");
        }
      }
    } catch (err) {
      toast.error(
        err instanceof Error ? err.message : "生成中にエラーが発生しました"
      );
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.5, delay: 0.2 }}
    >
      <Card className="border-border/50 shadow-lg">
        <CardHeader>
          <CardTitle className="text-xl flex items-center gap-2">
            <PenTool className="h-5 w-5 text-orange-500" />
            コンテンツ設定
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="topic" className="text-base font-medium">
              トピック・題材 <span className="text-red-500">*</span>
            </Label>
            <Textarea
              id="topic"
              placeholder="例：AIがもたらす教育の革新について..."
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              className="min-h-[120px] resize-none border-border/50 focus:border-orange-500/50"
            />
            <p className="text-xs text-muted-foreground">
              具体的に記述するほど、より良い結果が得られます
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label htmlFor="tone" className="text-base font-medium">
                トーン・文体
              </Label>
              <Select value={tone} onValueChange={setTone}>
                <SelectTrigger id="tone" className="border-border/50">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {toneOptions.map((option) => (
                    <SelectItem key={option.value} value={option.value}>
                      {option.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="keywords" className="text-base font-medium">
                キーワード（任意）
              </Label>
              <Input
                id="keywords"
                placeholder="SEO, AI, 革新..."
                value={keywords}
                onChange={(e) => setKeywords(e.target.value)}
                className="border-border/50 focus:border-orange-500/50"
              />
            </div>
          </div>

          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <Label className="text-base font-medium">文字数</Label>
              <span className="text-sm font-medium px-2 py-1 bg-orange-500/10 rounded-md">
                {length[0]} 文字
              </span>
            </div>
            <Slider
              value={length}
              onValueChange={setLength}
              min={100}
              max={3000}
              step={100}
              className="w-full"
            />
            <div className="flex justify-between text-xs text-muted-foreground">
              <span>短い</span>
              <span>中程度</span>
              <span>長い</span>
            </div>
          </div>

          {showAdvanced && (
            <>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <Label className="text-base font-medium flex items-center gap-2">
                    創造性
                    <TooltipProvider>
                      <Tooltip>
                        <TooltipTrigger>
                          <AlertCircle className="h-3 w-3 text-muted-foreground" />
                        </TooltipTrigger>
                        <TooltipContent>
                          <p>
                            高いほど創造的で、低いほど事実に基づいた内容になります
                          </p>
                        </TooltipContent>
                      </Tooltip>
                    </TooltipProvider>
                  </Label>
                  <span className="text-sm font-medium px-2 py-1 bg-orange-500/10 rounded-md">
                    {creativity[0]}%
                  </span>
                </div>
                <Slider
                  value={creativity}
                  onValueChange={setCreativity}
                  min={0}
                  max={100}
                  step={10}
                  className="w-full"
                />
                <div className="flex justify-between text-xs text-muted-foreground">
                  <span>事実重視</span>
                  <span>バランス</span>
                  <span>創造的</span>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="instructions" className="text-base font-medium">
                  追加の指示（任意）
                </Label>
                <Textarea
                  id="instructions"
                  placeholder="特定の構成、含めたい要素、避けたい表現など..."
                  value={additionalInstructions}
                  onChange={(e) => setAdditionalInstructions(e.target.value)}
                  rows={3}
                  className="resize-none border-border/50 focus:border-orange-500/50"
                />
              </div>
            </>
          )}

          <div className="flex items-center justify-between p-4 rounded-lg bg-gradient-to-r from-orange-500/5 to-red-500/5 border border-orange-500/20">
            <div className="flex items-center gap-3">
              <Settings2 className="h-5 w-5 text-orange-500" />
              <div>
                <Label
                  htmlFor="advanced"
                  className="text-base font-medium cursor-pointer"
                >
                  高度な設定
                </Label>
                <p className="text-xs text-muted-foreground">
                  詳細なパラメータを調整
                </p>
              </div>
            </div>
            <Switch
              id="advanced"
              checked={showAdvanced}
              onCheckedChange={setShowAdvanced}
            />
          </div>

          <Button
            onClick={handleGenerate}
            disabled={!topic || isGenerating}
            className="w-full h-12 text-base bg-gradient-to-r from-orange-500 to-red-500 text-white hover:from-orange-600 hover:to-red-600 shadow-lg hover:shadow-xl transition-all duration-300"
            size="lg"
          >
            {isGenerating ? (
              <>
                <RefreshCw className="mr-2 h-5 w-5 animate-spin" />
                生成中...
              </>
            ) : (
              <>
                <Sparkles className="mr-2 h-5 w-5" />
                コンテンツを生成
              </>
            )}
          </Button>
        </CardContent>
      </Card>

      {/* Auth Dialog */}
      <AuthDialog
        open={authDialogOpen}
        onOpenChange={setAuthDialogOpen}
        redirectTo="/dashboard/generate"
        preventRedirect={false}
      />
    </motion.div>
  );
}
