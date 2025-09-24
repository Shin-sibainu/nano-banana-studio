"use client";

import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { LogIn } from "lucide-react";
import { AuthDialog } from "@/components/AuthDialog";
import Image from "next/image";

export default function SettingsAuthPrompt() {
  const [authOpen, setAuthOpen] = useState(false);

  return (
    <>
      <div className="flex flex-col items-center justify-center py-16">
        <Card className="max-w-md w-full p-8 text-center">
          <div className="mb-4">
            <LogIn className="w-12 h-12 mx-auto text-muted-foreground" />
          </div>
          <h2 className="text-2xl font-bold mb-2">ログインが必要です</h2>
          <p className="text-muted-foreground mb-6">
            設定ページにアクセスするには、ログインしてください。
          </p>

          {/* Google認証ボタン */}
          <Button
            onClick={() => setAuthOpen(true)}
            size="lg"
            className="w-full bg-white dark:bg-gray-900 text-gray-900 dark:text-white border-2 border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800 hover:border-orange-500/50 transition-all duration-300 group"
          >
            <Image
              src="https://www.vectorlogo.zone/logos/google/google-icon.svg"
              alt="Google"
              width={20}
              height={20}
              className="mr-2"
            />
            <span className="font-medium">Googleでログイン</span>
          </Button>

          <p className="text-xs text-muted-foreground mt-4">
            Googleアカウントで簡単にログインできます
          </p>
        </Card>
      </div>

      {/* AuthDialog */}
      <AuthDialog
        open={authOpen}
        onOpenChange={setAuthOpen}
        redirectTo="/dashboard/settings"
      />
    </>
  );
}