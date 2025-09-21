import { DashboardHeaderClient } from "./DashboardHeaderClient";
import { getCurrentUserWithProfile } from "@/app/actions/user";

export async function DashboardHeader() {
  // サーバーサイドでユーザー情報を取得
  const userData = await getCurrentUserWithProfile();

  // クライアントコンポーネントにユーザー情報を渡す
  return <DashboardHeaderClient userData={userData} />;
}