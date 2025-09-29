import { Suspense } from "react";
import { getCurrentUserWithProfile } from "@/app/actions/user";
import { getGenerationHistory } from "@/app/actions/generate";
import { GeneratePageClient } from "@/components/generate/GeneratePageClient";
import { Skeleton } from "@/components/ui/skeleton";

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

// ユーザーデータ取得コンポーネント
async function UserDataSection() {
  const userData = await getCurrentUserWithProfile();
  return userData?.credits?.total_credits || 0;
}

// 履歴データ取得コンポーネント
async function HistorySection() {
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

// ローディングコンポーネント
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
export default async function GeneratePage() {
  return (
    <Suspense fallback={<GeneratePageSkeleton />}>
      <GeneratePageWrapper />
    </Suspense>
  );
}

// ラッパーコンポーネント
async function GeneratePageWrapper() {
  // 並列でデータ取得を開始
  const creditsPromise = UserDataSection();
  const historyPromise = HistorySection();

  // 並列で待機
  const [credits, historyData] = await Promise.all([
    creditsPromise,
    historyPromise,
  ]);

  return (
    <GeneratePageClient
      initialCredits={credits}
      recentHistory={historyData.recentHistory}
      usageStats={historyData.usageStats}
    />
  );
}