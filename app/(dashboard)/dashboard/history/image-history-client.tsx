"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";
import {
  Calendar,
  Clock,
  ImageIcon,
  Download,
  Trash2,
  Search,
  Eye,
  Palette,
  Sparkles,
  CreditCard,
} from "lucide-react";
import {
  getImageGenerationHistory,
  deleteImageGenerationHistory,
  getImageGenerationStats,
} from "@/app/actions/image-history";
import { getOptimizedImageUrl } from "@/lib/r2/client";

interface ImageGenerationHistory {
  id: string;
  user_id: string;
  prompt: string;
  style: string | null;
  aspect_ratio: string | null;
  negative_prompt: string | null;
  enhance_prompt: boolean;
  number_of_images: number;
  image_urls: string[];
  credits_used: number;
  model_name: string;
  created_at: string;
}

interface ImageGenerationStats {
  totalImages: number;
  totalCreditsUsed: number;
  mostUsedStyle: { style: string; count: number } | null;
  styleBreakdown: { [key: string]: number };
  thisMonthImages: number;
  todayImages: number;
}

const styleLabels: { [key: string]: string } = {
  realistic: "リアル",
  anime: "アニメ",
  illustration: "イラスト",
  watercolor: "水彩画",
  "oil-painting": "油絵",
  "3d-render": "3Dレンダー",
  minimalist: "ミニマリスト",
  abstract: "抽象画",
  default: "デフォルト",
};

interface ImageHistoryClientProps {
  initialHistory?: ImageGenerationHistory[];
  initialStats?: ImageGenerationStats | null;
}

export default function ImageHistoryClient({
  initialHistory = [],
  initialStats = null
}: ImageHistoryClientProps) {
  const [history, setHistory] = useState<ImageGenerationHistory[]>(initialHistory);
  const [stats, setStats] = useState<ImageGenerationStats | null>(initialStats);
  const [isLoading, setIsLoading] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [filterStyle, setFilterStyle] = useState("all");
  const [selectedImage, setSelectedImage] =
    useState<ImageGenerationHistory | null>(null);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [expandedImage, setExpandedImage] = useState<string | null>(null);

  // データの取得
  const fetchData = async () => {
    setIsLoading(true);
    try {
      const [historyResult, statsResult] = await Promise.all([
        getImageGenerationHistory(50, 0, {
          style: filterStyle === "all" ? undefined : filterStyle,
          searchQuery: searchQuery || undefined,
        }),
        getImageGenerationStats(),
      ]);

      if (historyResult.error) {
        toast.error("履歴の取得に失敗しました");
      } else {
        setHistory(historyResult.data);
      }

      setStats(statsResult);
    } catch (error) {
      toast.error("データの取得中にエラーが発生しました");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (!initialHistory || initialHistory.length === 0) {
      fetchData();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // 検索とフィルタリング
  useEffect(() => {
    const timer = setTimeout(() => {
      fetchData();
    }, 500);

    return () => clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchQuery, filterStyle]);

  // 画像削除
  const handleDelete = async (id: string) => {
    setDeletingId(id);
    try {
      const result = await deleteImageGenerationHistory(id);
      if (result.success) {
        setHistory(history.filter((item) => item.id !== id));
        toast.success("画像履歴を削除しました");
      } else {
        toast.error(result.error || "削除に失敗しました");
      }
    } catch (error) {
      toast.error("削除中にエラーが発生しました");
    } finally {
      setDeletingId(null);
    }
  };

  // 画像ダウンロード
  const handleDownload = async (imageUrl: string, prompt: string) => {
    try {
      // APIルート経由でダウンロード（CORS回避）
      const response = await fetch(`/api/download/image?url=${encodeURIComponent(imageUrl)}`);

      if (!response.ok) {
        throw new Error("Download failed");
      }

      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;

      // ファイル名を生成（日本語対応）
      const timestamp = new Date().toISOString().split('T')[0];
      const shortPrompt = prompt.substring(0, 20);
      // 日本語を含むファイル名をそのまま使用（ブラウザが自動的にエンコード）
      a.download = `AI画像_${shortPrompt}_${timestamp}.png`;

      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      window.URL.revokeObjectURL(url);
      toast.success("画像をダウンロードしました");
    } catch (error) {
      console.error("Download error:", error);
      toast.error("ダウンロードに失敗しました");
    }
  };

  // 日付フォーマット
  const formatDate = (date: string) => {
    return new Intl.DateTimeFormat("ja-JP", {
      year: "numeric",
      month: "long",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    }).format(new Date(date));
  };

  return (
    <div className="space-y-6">
      {/* 統計情報 */}
      {stats && (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                今日の生成数
              </CardTitle>
              <ImageIcon className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.todayImages}</div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                今月の生成数
              </CardTitle>
              <Calendar className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.thisMonthImages}</div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">総生成数</CardTitle>
              <Sparkles className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.totalImages}</div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                使用クレジット
              </CardTitle>
              <CreditCard className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.totalCreditsUsed}</div>
              {stats.mostUsedStyle && (
                <p className="text-xs text-muted-foreground mt-1">
                  最多スタイル:{" "}
                  {styleLabels[stats.mostUsedStyle.style] ||
                    stats.mostUsedStyle.style}
                </p>
              )}
            </CardContent>
          </Card>
        </div>
      )}

      {/* 検索とフィルター */}
      <Card>
        <CardHeader>
          <CardTitle>画像生成履歴</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col sm:flex-row gap-4 mb-6">
            <div className="relative flex-1">
              <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="プロンプトで検索..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-8"
              />
            </div>
            <Select value={filterStyle} onValueChange={setFilterStyle}>
              <SelectTrigger className="w-full sm:w-[180px]">
                <SelectValue placeholder="スタイルでフィルター" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">すべてのスタイル</SelectItem>
                {Object.entries(styleLabels).map(([value, label]) => (
                  <SelectItem key={value} value={value}>
                    {label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* 画像グリッド */}
          {isLoading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
              {[...Array(8)].map((_, i) => (
                <Skeleton key={i} className="aspect-square rounded-lg" />
              ))}
            </div>
          ) : history.length === 0 ? (
            <div className="text-center py-12">
              <ImageIcon className="mx-auto h-12 w-12 text-muted-foreground" />
              <h3 className="mt-2 text-sm font-semibold">履歴がありません</h3>
              <p className="mt-1 text-sm text-muted-foreground">
                {searchQuery || filterStyle !== "all"
                  ? "検索条件に一致する画像が見つかりません"
                  : "画像を生成すると、ここに履歴が表示されます"}
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
              {history.map((item) => (
                <Card key={item.id} className="overflow-hidden group">
                  <div className="relative aspect-square">
                    {item.image_urls[0] ? (
                      <Image
                        src={getOptimizedImageUrl(item.image_urls[0], {
                          width: 400,
                          height: 400,
                          quality: 80,
                          format: "webp",
                        })}
                        alt={item.prompt}
                        fill
                        className="object-cover cursor-pointer transition-transform group-hover:scale-105"
                        onClick={() => setExpandedImage(item.image_urls[0])}
                      />
                    ) : (
                      <div className="w-full h-full bg-muted flex items-center justify-center">
                        <ImageIcon className="h-12 w-12 text-muted-foreground" />
                      </div>
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity">
                      <div className="absolute bottom-2 left-2 right-2 flex justify-between">
                        <Button
                          size="icon"
                          variant="secondary"
                          className="h-8 w-8"
                          onClick={(e) => {
                            e.stopPropagation();
                            setSelectedImage(item);
                          }}
                        >
                          <Eye className="h-4 w-4" />
                        </Button>
                        <div className="flex gap-1">
                          <Button
                            size="icon"
                            variant="secondary"
                            className="h-8 w-8"
                            onClick={(e) => {
                              e.stopPropagation();
                              handleDownload(item.image_urls[0], item.prompt);
                            }}
                          >
                            <Download className="h-4 w-4" />
                          </Button>
                          <Button
                            size="icon"
                            variant="secondary"
                            className="h-8 w-8"
                            onClick={(e) => {
                              e.stopPropagation();
                              handleDelete(item.id);
                            }}
                            disabled={deletingId === item.id}
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    </div>
                  </div>
                  <CardContent className="p-3">
                    <p className="text-sm line-clamp-2 mb-2">{item.prompt}</p>
                    <div className="flex items-center justify-between">
                      <div className="flex gap-1">
                        {item.style && (
                          <Badge variant="secondary" className="text-xs">
                            {styleLabels[item.style] || item.style}
                          </Badge>
                        )}
                        {item.enhance_prompt && (
                          <Badge variant="secondary" className="text-xs">
                            <Sparkles className="h-3 w-3 mr-1" />
                            強化
                          </Badge>
                        )}
                      </div>
                      <div className="flex items-center text-xs text-muted-foreground">
                        <Clock className="h-3 w-3 mr-1" />
                        {new Date(item.created_at).toLocaleDateString("ja-JP")}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      {/* 詳細ダイアログ */}
      <Dialog
        open={!!selectedImage}
        onOpenChange={() => setSelectedImage(null)}
      >
        <DialogContent className="max-w-4xl">
          <DialogHeader>
            <DialogTitle>画像詳細</DialogTitle>
          </DialogHeader>
          {selectedImage && (
            <div className="grid md:grid-cols-2 gap-4">
              <div className="space-y-4">
                {selectedImage.image_urls.map((url, index) => (
                  <div
                    key={index}
                    className="relative aspect-square rounded-lg overflow-hidden"
                  >
                    <Image
                      src={url}
                      alt={`${selectedImage.prompt} - ${index + 1}`}
                      fill
                      className="object-cover"
                    />
                    <Button
                      size="icon"
                      variant="secondary"
                      className="absolute bottom-2 right-2"
                      onClick={() => handleDownload(url, selectedImage.prompt)}
                    >
                      <Download className="h-4 w-4" />
                    </Button>
                  </div>
                ))}
              </div>
              <div className="space-y-3">
                <div>
                  <h3 className="font-semibold mb-1">プロンプト</h3>
                  <p className="text-sm text-muted-foreground">
                    {selectedImage.prompt}
                  </p>
                </div>
                {selectedImage.negative_prompt && (
                  <div>
                    <h3 className="font-semibold mb-1">ネガティブプロンプト</h3>
                    <p className="text-sm text-muted-foreground">
                      {selectedImage.negative_prompt}
                    </p>
                  </div>
                )}
                <div>
                  <h3 className="font-semibold mb-1">設定</h3>
                  <div className="space-y-1 text-sm">
                    {selectedImage.style && (
                      <p>
                        <Palette className="inline h-4 w-4 mr-2" />
                        スタイル:{" "}
                        {styleLabels[selectedImage.style] ||
                          selectedImage.style}
                      </p>
                    )}
                    {selectedImage.aspect_ratio && (
                      <p>アスペクト比: {selectedImage.aspect_ratio}</p>
                    )}
                    <p>
                      <Sparkles className="inline h-4 w-4 mr-2" />
                      プロンプト強化:{" "}
                      {selectedImage.enhance_prompt ? "有効" : "無効"}
                    </p>
                    <p>
                      <CreditCard className="inline h-4 w-4 mr-2" />
                      使用クレジット: {selectedImage.credits_used}
                    </p>
                  </div>
                </div>
                <div>
                  <h3 className="font-semibold mb-1">生成情報</h3>
                  <div className="space-y-1 text-sm text-muted-foreground">
                    <p>モデル: {selectedImage.model_name}</p>
                    <p>生成日時: {formatDate(selectedImage.created_at)}</p>
                  </div>
                </div>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* 拡大表示ダイアログ */}
      <Dialog
        open={!!expandedImage}
        onOpenChange={() => setExpandedImage(null)}
      >
        <DialogContent className="max-w-5xl">
          {expandedImage && (
            <div className="relative w-full h-[80vh]">
              <Image
                src={expandedImage}
                alt="拡大画像"
                fill
                className="object-contain"
              />
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
