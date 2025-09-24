import { getCurrentUserWithProfile } from "@/app/actions/user";
import { getGenerationHistory } from "@/app/actions/generate";
import { GeneratePageClient } from "@/components/generate/GeneratePageClient";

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

export default async function GeneratePage() {
  // サーバーサイドでユーザーデータと履歴を取得
  const userData = await getCurrentUserWithProfile();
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

  return (
    <GeneratePageClient
      initialCredits={userData?.credits?.total_credits || 0}
      recentHistory={recentHistory}
      usageStats={{
        generationsToday,
        tokensUsed: tokensUsedToday,
      }}
    />
  );
}
