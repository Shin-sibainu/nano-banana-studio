import { Metadata } from "next";
import { redirect } from "next/navigation";

export const metadata: Metadata = {
  title: "ダッシュボード",
  description: "Speed Build AIのダッシュボード。コンテンツ生成状況、使用統計、クレジット残高などを確認できます。",
  robots: {
    index: false,
    follow: false,
  },
};

export default function DashboardPage() {
  redirect("/dashboard/generate");
}