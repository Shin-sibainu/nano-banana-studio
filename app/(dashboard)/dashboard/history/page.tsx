import { getGenerationHistory, getGenerationStats } from "@/app/actions/generation-history";
import HistoryClient from "./history-client";

export default async function HistoryPage() {
  // サーバーサイドでデータを取得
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