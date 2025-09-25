"use client";

import { useEffect, useState, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { motion } from "framer-motion";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import {
  CheckCircle,
  Github,
  Copy,
  Mail,
  Book,
  Rocket,
  FileDown,
  AlertCircle,
  Loader2,
} from "lucide-react";
import { submitGithubUsername, verifyPurchase } from "@/app/actions/github";
import Link from "next/link";

function ThankYouContent() {
  const searchParams = useSearchParams();
  const sessionId = searchParams.get("session_id");
  const [githubUsername, setGithubUsername] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [invitationSent, setInvitationSent] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [purchaseDetails, setPurchaseDetails] = useState<any>(null);
  const [isVerifying, setIsVerifying] = useState(true);

  useEffect(() => {
    if (sessionId) {
      verifyPurchaseSession();
    }
  }, [sessionId]);

  const verifyPurchaseSession = async () => {
    try {
      setIsVerifying(true);
      const result = await verifyPurchase(sessionId!);
      if (result.success && result.data) {
        setPurchaseDetails(result.data);
        if (result.data.github_username) {
          setInvitationSent(true);
        }
      } else {
        setError("購入情報の確認に失敗しました");
      }
    } catch (err) {
      setError("エラーが発生しました");
    } finally {
      setIsVerifying(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!githubUsername.trim() || !sessionId) return;

    setIsSubmitting(true);
    setError(null);

    try {
      const result = await submitGithubUsername(sessionId, githubUsername);

      if (result.success) {
        setInvitationSent(true);
      } else {
        setError(result.error || "エラーが発生しました");
      }
    } catch (err) {
      setError("送信中にエラーが発生しました");
    } finally {
      setIsSubmitting(false);
    }
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
  };

  if (isVerifying) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin" />
      </div>
    );
  }

  if (!sessionId || !purchaseDetails) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Card className="max-w-lg">
          <CardHeader>
            <CardTitle>エラー</CardTitle>
          </CardHeader>
          <CardContent>
            <p>有効な購入情報が見つかりません</p>
            <Link href="/">
              <Button className="mt-4">ホームに戻る</Button>
            </Link>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-green-50/50 to-white dark:from-green-950/20 dark:to-background">
      <div className="container max-w-4xl mx-auto px-4 py-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          {/* Success Header */}
          <div className="text-center mb-8">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: "spring" }}
              className="inline-flex items-center justify-center w-20 h-20 bg-green-100 dark:bg-green-900/20 rounded-full mb-4"
            >
              <CheckCircle className="h-10 w-10 text-green-600" />
            </motion.div>
            <h1 className="text-4xl font-bold mb-2">ご購入ありがとうございます！</h1>
            <p className="text-muted-foreground text-lg">
              Speed Build AIテンプレートへようこそ
            </p>
          </div>

          {/* Main Content */}
          <div className="grid gap-6">
            {/* GitHub Access Card */}
            <Card className="border-2 border-green-500/20">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Github className="h-5 w-5" />
                  GitHubリポジトリアクセス
                </CardTitle>
                <CardDescription>
                  プライベートリポジトリへのアクセス権を取得
                </CardDescription>
              </CardHeader>
              <CardContent>
                {!invitationSent ? (
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="github">GitHubユーザー名</Label>
                      <Input
                        id="github"
                        placeholder="your-github-username"
                        value={githubUsername}
                        onChange={(e) => setGithubUsername(e.target.value)}
                        disabled={isSubmitting}
                        required
                      />
                      <p className="text-sm text-muted-foreground">
                        招待を送信するGitHubアカウントのユーザー名を入力してください
                      </p>
                    </div>

                    {error && (
                      <Alert variant="destructive">
                        <AlertCircle className="h-4 w-4" />
                        <AlertDescription>{error}</AlertDescription>
                      </Alert>
                    )}

                    <Button
                      type="submit"
                      className="w-full"
                      disabled={isSubmitting || !githubUsername.trim()}
                    >
                      {isSubmitting ? (
                        <>
                          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                          送信中...
                        </>
                      ) : (
                        <>
                          <Github className="mr-2 h-4 w-4" />
                          招待を送信
                        </>
                      )}
                    </Button>
                  </form>
                ) : (
                  <Alert className="border-green-500/50 bg-green-50/50 dark:bg-green-950/20">
                    <CheckCircle className="h-4 w-4 text-green-600" />
                    <AlertTitle>招待を送信しました！</AlertTitle>
                    <AlertDescription className="mt-2">
                      <p className="mb-2">
                        GitHubアカウント <strong>@{purchaseDetails.github_username || githubUsername}</strong> に
                        リポジトリへの招待を送信しました。
                      </p>
                      <p>GitHubからの招待メールをご確認ください。</p>
                    </AlertDescription>
                  </Alert>
                )}
              </CardContent>
            </Card>

            {/* Next Steps */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Rocket className="h-5 w-5" />
                  次のステップ
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <div className="flex gap-3">
                    <div className="flex-shrink-0 w-8 h-8 bg-blue-100 dark:bg-blue-900/20 rounded-full flex items-center justify-center text-sm font-semibold">
                      1
                    </div>
                    <div>
                      <p className="font-medium">メールを確認</p>
                      <p className="text-sm text-muted-foreground">
                        購入確認メールとGitHub招待メールが届きます
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-3">
                    <div className="flex-shrink-0 w-8 h-8 bg-blue-100 dark:bg-blue-900/20 rounded-full flex items-center justify-center text-sm font-semibold">
                      2
                    </div>
                    <div>
                      <p className="font-medium">リポジトリをクローン</p>
                      <div className="mt-2 p-2 bg-muted rounded-md font-mono text-sm">
                        git clone https://github.com/Shin-sibainu/Speed-Build-AI.git
                      </div>
                      <Button
                        size="sm"
                        variant="ghost"
                        className="mt-1"
                        onClick={() =>
                          copyToClipboard(
                            "git clone https://github.com/Shin-sibainu/Speed-Build-AI.git"
                          )
                        }
                      >
                        <Copy className="h-3 w-3 mr-1" />
                        コピー
                      </Button>
                    </div>
                  </div>

                  <div className="flex gap-3">
                    <div className="flex-shrink-0 w-8 h-8 bg-blue-100 dark:bg-blue-900/20 rounded-full flex items-center justify-center text-sm font-semibold">
                      3
                    </div>
                    <div>
                      <p className="font-medium">セットアップ</p>
                      <div className="mt-2 space-y-1">
                        <div className="p-2 bg-muted rounded-md font-mono text-sm">
                          npm install
                        </div>
                        <div className="p-2 bg-muted rounded-md font-mono text-sm">
                          cp .env.example .env.local
                        </div>
                        <div className="p-2 bg-muted rounded-md font-mono text-sm">
                          npm run dev
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Resources */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Book className="h-5 w-5" />
                  リソース
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid gap-3">
                  <Link
                    href="https://github.com/Shin-sibainu/Speed-Build-AI#readme"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Button variant="outline" className="w-full justify-start">
                      <FileDown className="mr-2 h-4 w-4" />
                      セットアップドキュメント
                    </Button>
                  </Link>

                  {purchaseDetails?.product_type === "guide" && (
                    <Link
                      href="#"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <Button variant="outline" className="w-full justify-start">
                        <Book className="mr-2 h-4 w-4" />
                        動画ガイド & チュートリアル
                      </Button>
                    </Link>
                  )}

                  <Button
                    variant="outline"
                    className="w-full justify-start"
                    onClick={() =>
                      (window.location.href = `mailto:support@example.com?subject=Speed Build AI - 購入ID: ${sessionId}`)
                    }
                  >
                    <Mail className="mr-2 h-4 w-4" />
                    サポートに連絡
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

export default function ThankYouPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin" />
      </div>
    }>
      <ThankYouContent />
    </Suspense>
  );
}