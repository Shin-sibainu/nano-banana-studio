import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { getGenerationHistory, getGenerationStats } from "@/app/actions/generation-history";
import { getImageGenerationHistory, getImageGenerationStats } from "@/app/actions/image-history";
import HistoryClient from "./history-client";
import ImageHistoryClient from "./image-history-client";
import { FileText, ImageIcon } from "lucide-react";

export default async function HistoryPage() {
  // サーバーサイドでデータを取得
  const [historyResult, stats, imageHistoryResult, imageStats] = await Promise.all([
    getGenerationHistory(50, 0),
    getGenerationStats(),
    getImageGenerationHistory(50, 0),
    getImageGenerationStats()
  ]);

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
          <HistoryClient
            initialHistory={historyResult.data}
            initialStats={stats}
          />
        </TabsContent>

        <TabsContent value="image" className="mt-6">
          <ImageHistoryClient />
        </TabsContent>
      </Tabs>
    </div>
  );
}