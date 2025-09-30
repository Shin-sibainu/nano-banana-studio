import { Suspense } from "react";
import { getCurrentUserWithProfile } from "@/app/actions/user";
import { getGenerationHistory } from "@/app/actions/generate";
import { GeneratePageClient } from "@/components/generate/GeneratePageClient";
import { Skeleton } from "@/components/ui/skeleton";
import { Zap } from "lucide-react";
import { Badge } from "@/components/ui/badge";

function formatTimeAgo(date: string | Date): string {
  const now = new Date();
  const past = new Date(date);
  const diffInSeconds = Math.floor((now.getTime() - past.getTime()) / 1000);

  if (diffInSeconds < 60) {
    return `${diffInSeconds}秒前`;
  } else if (diffInSeconds < 3600) {
    const minutes = Math.floor(diffInSeconds / 60);
    return `${minutes}分前`;
  } else if (diffInSeconds < 86400) {
    const hours = Math.floor(diffInSeconds / 3600);
    return `${hours}時間前`;
  } else {
    const days = Math.floor(diffInSeconds / 86400);
    return `${days}日前`;
  }
}

// クレジットバッジコンポーネント（独立してストリーミング）
async function CreditsBadge() {
  const userData = await getCurrentUserWithProfile();
  const credits = userData?.credits?.total_credits || 0;

  return (
    <Badge variant="outline" className="border-orange-500/20 px-4 py-2">
      <Zap className="h-4 w-4 mr-2 text-orange-500" />
      <span className="text-sm font-medium">
        残り {credits} クレジット
      </span>
    </Badge>
  );
}

// サイドバーコンテンツ（履歴と統計）
async function SidebarContent() {
  const historyData = await getGenerationHistory(10, 0);

  // 今日の使用統計を計算
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const todayHistory = historyData.history.filter(
    (item) => new Date(item.created_at) >= today
  );

  const generationsToday = todayHistory.length;
  const tokensUsedToday = todayHistory.reduce(
    (sum, item) => sum + (item.tokens_used || 0),
    0
  );

  // 履歴データを整形
  const recentHistory = historyData.history.map((item) => ({
    id: item.id,
    title:
      item.topic.length > 30 ? item.topic.substring(0, 30) + "..." : item.topic,
    time: formatTimeAgo(item.created_at),
    words: item.content.length,
    type: item.content_type,
  }));

  return {
    recentHistory,
    usageStats: {
      generationsToday,
      tokensUsed: tokensUsedToday,
    },
  };
}

// GeneratePageWrapperを修正してストリーミング対応
async function GeneratePageContent() {
  // すぐに利用可能なデータ
  const userData = await getCurrentUserWithProfile();
  const initialCredits = userData?.credits?.total_credits || 0;

  // 履歴は並列で取得
  const sidebarDataPromise = SidebarContent();
  const sidebarData = await sidebarDataPromise;

  return (
    <GeneratePageClient
      initialCredits={initialCredits}
      recentHistory={sidebarData.recentHistory}
      usageStats={sidebarData.usageStats}
    />
  );
}

// ローディングスケルトン
function GeneratePageSkeleton() {
  return (
    <div className="space-y-6 p-6">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <Skeleton className="h-[400px] w-full" />
        </div>
        <div className="space-y-6">
          <Skeleton className="h-[200px] w-full" />
          <Skeleton className="h-[300px] w-full" />
        </div>
      </div>
    </div>
  );
}

// メインコンポーネント（ストリーミング対応）
export default function GeneratePage() {
  return (
    <Suspense fallback={<GeneratePageSkeleton />}>
      <GeneratePageContent />
    </Suspense>
  );
}