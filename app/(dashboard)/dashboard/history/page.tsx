import { Suspense } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { getGenerationHistory, getGenerationStats } from "@/app/actions/generation-history";
import { getImageGenerationHistory, getImageGenerationStats } from "@/app/actions/image-history";
import HistoryClient from "./history-client";
import ImageHistoryClient from "./image-history-client";
import { FileText, ImageIcon } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";

// テキスト履歴セクション
async function TextHistorySection() {
  const [historyResult, stats] = await Promise.all([
    getGenerationHistory(50, 0),
    getGenerationStats()
  ]);

  return (
    <HistoryClient
      initialHistory={historyResult.data}
      initialStats={stats}
    />
  );
}

// 画像履歴セクション
async function ImageHistorySection() {
  const [historyResult, stats] = await Promise.all([
    getImageGenerationHistory(50, 0),
    getImageGenerationStats()
  ]);

  return (
    <ImageHistoryClient
      initialHistory={historyResult.data}
      initialStats={stats}
    />
  );
}

// スケルトンローダーコンポーネント
function HistorySkeleton() {
  return (
    <div className="space-y-6">
      {/* Stats Cards Skeleton */}
      <div className="grid gap-4 md:grid-cols-3">
        {[1, 2, 3].map((i) => (
          <Skeleton key={i} className="h-24 w-full" />
        ))}
      </div>

      {/* History List Skeleton */}
      <div className="space-y-4">
        {[1, 2, 3, 4, 5].map((i) => (
          <Skeleton key={i} className="h-20 w-full" />
        ))}
      </div>
    </div>
  );
}

export default function HistoryPage() {
  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold bg-gradient-to-r from-orange-500 to-red-500 bg-clip-text text-transparent">
          生成履歴
        </h1>
        <p className="text-muted-foreground mt-2">
          過去に生成したコンテンツを管理・再利用
        </p>
      </div>

      {/* Tabs */}
      <Tabs defaultValue="text" className="w-full">
        <TabsList className="grid w-full grid-cols-2 max-w-md">
          <TabsTrigger value="text" className="flex items-center gap-2">
            <FileText className="h-4 w-4" />
            テキスト生成
          </TabsTrigger>
          <TabsTrigger value="image" className="flex items-center gap-2">
            <ImageIcon className="h-4 w-4" />
            画像生成
          </TabsTrigger>
        </TabsList>

        <TabsContent value="text" className="mt-6">
          <Suspense fallback={<HistorySkeleton />}>
            <TextHistorySection />
          </Suspense>
        </TabsContent>

        <TabsContent value="image" className="mt-6">
          <Suspense fallback={<HistorySkeleton />}>
            <ImageHistorySection />
          </Suspense>
        </TabsContent>
      </Tabs>
    </div>
  );
}