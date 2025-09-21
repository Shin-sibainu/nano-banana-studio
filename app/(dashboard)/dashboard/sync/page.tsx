"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { syncUserProfileWithAuth } from "@/app/actions/user";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

export default function SyncPage() {
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleSync = async () => {
    setLoading(true);
    try {
      const result = await syncUserProfileWithAuth();
      if (result.success) {
        toast.success("プロフィールが同期されました！");
        router.push("/dashboard");
      } else {
        toast.error("同期に失敗しました: " + result.error);
      }
    } catch (error) {
      toast.error("エラーが発生しました");
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-[50vh] gap-4">
      <h1 className="text-2xl font-bold">プロフィール同期</h1>
      <p className="text-muted-foreground text-center max-w-md">
        Googleアカウントの情報（アバター画像や名前）をプロフィールに同期します。
      </p>
      <Button onClick={handleSync} disabled={loading} size="lg">
        {loading ? "同期中..." : "プロフィールを同期"}
      </Button>
    </div>
  );
}