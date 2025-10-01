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
  Shield,
  Twitter,
} from "lucide-react";
import { verifyPurchase, linkGithubAccount } from "@/app/actions/github";
import Link from "next/link";
import { createClient } from "@/lib/supabase/client";
import { toast } from "sonner";
import { authLogger } from "@/lib/logger";

function ThankYouContent() {
  const searchParams = useSearchParams();
  const sessionId = searchParams.get("session_id");
  const githubAuth = searchParams.get("github_auth");
  const githubUsername = searchParams.get("github_username");
  const githubEmail = searchParams.get("github_email");
  const [invitationSent, setInvitationSent] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [purchaseDetails, setPurchaseDetails] = useState<any>(null);
  const [isVerifying, setIsVerifying] = useState(true);
  const [isAuthenticating, setIsAuthenticating] = useState(false);
  const [githubUser, setGithubUser] = useState<any>(null);
  const supabase = createClient();

  useEffect(() => {
    if (sessionId) {
      verifyPurchaseSession();
    }
    // GitHubユーザー名がパラメータで渡された場合、直接リンク処理を実行
    if (githubAuth === "success" && githubUsername && sessionId) {
      authLogger.log("GitHub auth success with username:", githubUsername);
      authLogger.log("GitHub email:", githubEmail);
      handleGithubLink(githubUsername, githubEmail || undefined);
    } else if (githubAuth === "success" && sessionId) {
      // パラメータにユーザー名がない場合は、セッションから取得を試みる
      checkGithubAuth();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [sessionId, githubAuth, githubUsername, githubEmail]);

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

  const checkGithubAuth = async () => {
    if (!supabase) {
      console.error("Supabase client not available");
      return;
    }

    authLogger.log("Checking GitHub auth...");
    const {
      data: { user },
      error,
    } = await supabase.auth.getUser();

    if (error) {
      console.error("Error getting user:", error);
      return;
    }

    authLogger.log("User data:", user);
    authLogger.log("User metadata:", user?.user_metadata);
    authLogger.log("App metadata:", user?.app_metadata);

    if (user && user.app_metadata?.provider === "github") {
      setGithubUser(user);

      // GitHub認証成功後、自動的にリポジトリアクセスを付与
      const username =
        user.user_metadata?.user_name || user.user_metadata?.preferred_username;
      authLogger.log("GitHub username:", username);

      if (username && sessionId) {
        authLogger.log("Linking GitHub account...");
        await handleGithubLink(username);
      } else {
        authLogger.log("Missing username or sessionId:", {
          username,
          sessionId,
        });
      }
    } else {
      authLogger.log("User not from GitHub provider or no user");
    }
  };

  const handleGithubAuth = async () => {
    if (!supabase) {
      toast.error("Supabaseが設定されていません");
      return;
    }

    setIsAuthenticating(true);
    setError(null);

    try {
      const { data, error } = await supabase.auth.signInWithOAuth({
        provider: "github",
        options: {
          redirectTo: `${window.location.origin}/auth/callback?session_id=${sessionId}`,
          scopes: "read:user user:email",
        },
      });

      if (error) {
        setError("GitHub認証に失敗しました");
        console.error("GitHub auth error:", error);
      }
    } catch (err) {
      setError("認証中にエラーが発生しました");
      console.error("Auth error:", err);
    } finally {
      setIsAuthenticating(false);
    }
  };

  const handleGithubLink = async (username: string, email?: string) => {
    if (!sessionId) {
      console.error("No sessionId available");
      return;
    }

    authLogger.log("Linking GitHub account:", { sessionId, username, email });

    try {
      const result = await linkGithubAccount(sessionId, username, email);
      authLogger.log("Link result:", result);

      if (result.success) {
        setInvitationSent(true);
        toast.success("GitHubリポジトリへのアクセス権を付与しました！");
      } else {
        console.error("Link failed:", result.error);
        setError(result.error || "リポジトリアクセスの設定に失敗しました");
      }
    } catch (err) {
      console.error("Error linking GitHub account:", err);
      setError("エラーが発生しました");
    }
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    toast.success("コピーしました");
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
            <h1 className="text-4xl font-bold mb-2">
              ご購入ありがとうございます！
            </h1>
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
                  購入者限定のプライベートリポジトリへアクセス
                </CardDescription>
              </CardHeader>
              <CardContent>
                {!invitationSent ? (
                  <div className="space-y-4">
                    <Alert className="border-blue-500/50 bg-blue-50/50 dark:bg-blue-950/20">
                      <Shield className="h-4 w-4 text-blue-600" />
                      <AlertTitle>セキュアなアクセス管理</AlertTitle>
                      <AlertDescription className="mt-2">
                        GitHubアカウントで認証することで、購入者のみがリポジトリにアクセスできるようになります。
                        あなたのGitHubユーザー名が自動的に取得され、アクセス権が付与されます。
                      </AlertDescription>
                    </Alert>

                    {githubUser || githubUsername ? (
                      <Alert className="border-green-500/50 bg-green-50/50 dark:bg-green-950/20">
                        <CheckCircle className="h-4 w-4 text-green-600" />
                        <AlertTitle>GitHub認証完了</AlertTitle>
                        <AlertDescription className="mt-2">
                          <p>
                            GitHubアカウント:{" "}
                            <strong>
                              @
                              {githubUsername ||
                                githubUser?.user_metadata?.user_name}
                            </strong>
                          </p>
                          <p>アクセス権を設定中...</p>
                        </AlertDescription>
                      </Alert>
                    ) : (
                      <>
                        {error && (
                          <Alert variant="destructive">
                            <AlertCircle className="h-4 w-4" />
                            <AlertDescription>{error}</AlertDescription>
                          </Alert>
                        )}

                        <Button
                          onClick={handleGithubAuth}
                          className="w-full"
                          size="lg"
                          disabled={isAuthenticating}
                        >
                          {isAuthenticating ? (
                            <>
                              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                              認証中...
                            </>
                          ) : (
                            <>
                              <Github className="mr-2 h-4 w-4" />
                              GitHubで認証してアクセス権を取得
                            </>
                          )}
                        </Button>

                        <p className="text-sm text-muted-foreground text-center">
                          認証後、自動的にリポジトリへのアクセス権が付与されます
                        </p>
                      </>
                    )}
                  </div>
                ) : (
                  <Alert className="border-green-500/50 bg-green-50/50 dark:bg-green-950/20">
                    <CheckCircle className="h-4 w-4 text-green-600" />
                    <AlertTitle>アクセス権を付与しました！</AlertTitle>
                    <AlertDescription className="mt-2 space-y-3">
                      <p>
                        GitHubアカウント{" "}
                        <strong>
                          @
                          {purchaseDetails.github_username ||
                            githubUsername ||
                            githubUser?.user_metadata?.user_name}
                        </strong>{" "}
                        に リポジトリへのアクセス権を付与しました。
                      </p>
                      <div className="space-y-2">
                        <p className="text-sm">
                          以下のリンクから招待を確認できます：
                        </p>
                        <div className="flex flex-col gap-2">
                          <Link
                            href="https://github.com/notifications"
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            <Button
                              variant="outline"
                              size="sm"
                              className="w-full justify-start"
                            >
                              <Github className="mr-2 h-4 w-4" />
                              GitHub通知で招待を確認する
                            </Button>
                          </Link>
                          <Link
                            href={`https://github.com/${
                              process.env.NEXT_PUBLIC_GITHUB_REPO_OWNER ||
                              "Shin-sibainu"
                            }/${
                              process.env.NEXT_PUBLIC_GITHUB_REPO_NAME ||
                              "speed-build-ai-template"
                            }`}
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            <Button
                              variant="outline"
                              size="sm"
                              className="w-full justify-start"
                            >
                              <Github className="mr-2 h-4 w-4" />
                              リポジトリを表示（招待承認後）
                            </Button>
                          </Link>
                        </div>
                      </div>
                      <p className="text-sm text-muted-foreground">
                        ※
                        メールが届かない場合は、上のボタンから直接確認してください
                      </p>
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
                      <p className="font-medium">GitHub認証を完了</p>
                      <p className="text-sm text-muted-foreground">
                        上のボタンからGitHubで認証してください
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-3">
                    <div className="flex-shrink-0 w-8 h-8 bg-blue-100 dark:bg-blue-900/20 rounded-full flex items-center justify-center text-sm font-semibold">
                      2
                    </div>
                    <div>
                      <p className="font-medium">メールを確認</p>
                      <p className="text-sm text-muted-foreground">
                        GitHubからのリポジトリ招待メールを確認して承認
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-3">
                    <div className="flex-shrink-0 w-8 h-8 bg-blue-100 dark:bg-blue-900/20 rounded-full flex items-center justify-center text-sm font-semibold">
                      3
                    </div>
                    <div>
                      <p className="font-medium">リポジトリをクローン</p>
                      <div className="mt-2 p-2 bg-muted rounded-md font-mono text-sm">
                        git clone
                        https://github.com/Shin-sibainu/Speed-Build-AI.git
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
                      4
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
                  Githubリポジトリにアクセスできない場合
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid gap-3">
                  <Link
                    href="https://x.com/Shin_Engineer"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Button variant="outline" className="w-full justify-start">
                      <Twitter className="mr-2 h-4 w-4" />
                      開発者のDMへ問い合わせる
                    </Button>
                  </Link>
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
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center">
          <Loader2 className="h-8 w-8 animate-spin" />
        </div>
      }
    >
      <ThankYouContent />
    </Suspense>
  );
}
