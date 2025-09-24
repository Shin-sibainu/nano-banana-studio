'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { createClient } from '@/lib/supabase/client';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Separator } from '@/components/ui/separator';
import { AlertCircle, Github, Mail, Sparkles, Zap, ArrowRight, CheckCircle2, Loader2, Shield, Lock, Eye, EyeOff } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';

export function AuthDialog({
  open,
  onOpenChange,
  redirectTo = '/dashboard',
  preventRedirect = false,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  redirectTo?: string;
  preventRedirect?: boolean;
}) {
  const supabase = createClient();
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const [loadingProvider, setLoadingProvider] = useState<string | null>(null);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [message, setMessage] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState('signin');
  
  // クライアントサイドでのみ実行される処理
  const redirectUrl = typeof window !== 'undefined' 
    ? `${window.location.origin}${redirectTo}`
    : `http://localhost:3000${redirectTo}`;

  // OAuthサインイン処理
  const handleOAuthSignIn = async (provider: 'google' | 'github') => {
    if (!supabase) return;
    
    setLoadingProvider(provider);
    setError(null);
    
    const { error } = await supabase.auth.signInWithOAuth({
      provider,
      options: {
        redirectTo: preventRedirect ? window.location.href : redirectUrl,
      },
    });
    
    if (error) {
      setError(error.message);
      setLoadingProvider(null);
    } else if (!preventRedirect) {
      // OAuthの場合は自動的にリダイレクトされる
    }
  };

  // メールサインイン処理
  const handleEmailSignIn = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!supabase) return;
    
    setIsLoading(true);
    setError(null);
    
    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });
    
    if (error) {
      setError(error.message);
    } else {
      // 認証成功
      onOpenChange(false);
      // 即座にページをリフレッシュ
      router.refresh();

      // 少し待ってからリダイレクト（データ反映を確実にするため）
      if (!preventRedirect) {
        setTimeout(() => {
          window.location.href = redirectTo;
        }, 100);
      }
    }
    setIsLoading(false);
  };

  // メールサインアップ処理
  const handleEmailSignUp = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!supabase) return;
    
    setIsLoading(true);
    setError(null);
    setMessage(null);
    
    const { error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        emailRedirectTo: preventRedirect ? window.location.href : redirectUrl,
      },
    });
    
    if (error) {
      setError(error.message);
    } else {
      // サインアップ成功（メール確認なしで自動ログインの場合）
      const { data: { user } } = await supabase.auth.getUser();
      if (user) {
        // 自動ログインされた場合
        onOpenChange(false);
        router.refresh();

        if (!preventRedirect) {
          setTimeout(() => {
            window.location.href = redirectTo;
          }, 100);
        }
      } else {
        // メール確認が必要な場合
        setMessage('確認メールを送信しました。メールを確認してください。');
      }
    }
    setIsLoading(false);
  };

  // If Supabase is not configured, show a placeholder
  if (!supabase) {
    return (
      <Dialog open={open} onOpenChange={onOpenChange}>
        <DialogContent className="sm:max-w-[425px] bg-gradient-to-br from-background via-background to-orange-50/5 dark:to-orange-950/10 border-orange-200/20">
          <DialogHeader>
            <DialogTitle className="text-xl font-bold">認証設定が必要です</DialogTitle>
          </DialogHeader>
          <div className="flex items-center gap-3 p-4 bg-gradient-to-r from-orange-500/10 to-red-500/10 border border-orange-500/20 rounded-lg">
            <AlertCircle className="h-5 w-5 text-orange-500" />
            <div className="text-sm">
              <p className="font-medium text-orange-800 dark:text-orange-200">
                Supabase環境変数が設定されていません
              </p>
              <p className="text-orange-600 dark:text-orange-300 mt-1">
                .env.localファイルに環境変数を設定してください。
              </p>
            </div>
          </div>
          <div className="flex justify-end">
            <Button 
              variant="outline" 
              onClick={() => onOpenChange(false)}
              className="border-orange-200/50 hover:bg-orange-50/50 dark:hover:bg-orange-950/20"
            >
              閉じる
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    );
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[500px] p-0 overflow-hidden bg-gradient-to-br from-background via-background to-orange-50/5 dark:to-orange-950/10 border border-orange-200/20 shadow-2xl">
        {/* 背景エフェクト */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-40 -right-40 w-80 h-80 bg-gradient-to-br from-orange-500/10 to-red-500/10 rounded-full blur-3xl" />
          <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-gradient-to-br from-purple-500/10 to-pink-500/10 rounded-full blur-3xl" />
        </div>

        {/* ヘッダー部分 */}
        <div className="relative p-6 pb-4 bg-gradient-to-br from-orange-500/[0.08] via-red-500/[0.05] to-pink-500/[0.08] border-b border-orange-200/20 backdrop-blur-sm">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.3 }}
            className="flex items-center gap-3 mb-4"
          >
            <motion.div 
              className="relative"
              whileHover={{ scale: 1.05 }}
              transition={{ type: "spring", stiffness: 400, damping: 10 }}
            >
              <div className="absolute inset-0 bg-gradient-to-br from-orange-500 to-red-500 rounded-xl blur-lg opacity-60" />
              <div className="relative p-2.5 bg-gradient-to-br from-orange-500 to-red-500 rounded-xl shadow-lg">
                <Sparkles className="h-6 w-6 text-white" />
              </div>
            </motion.div>
            <div>
              <span className="text-sm font-bold bg-gradient-to-r from-orange-600 to-red-600 bg-clip-text text-transparent">
                SPEED BUILD AI
              </span>
              <p className="text-xs text-muted-foreground mt-0.5">
                爆速MVP開発プラットフォーム
              </p>
            </div>
          </motion.div>
          <DialogHeader>
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
            >
              <DialogTitle className="text-2xl font-bold bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 dark:from-white dark:via-gray-100 dark:to-white bg-clip-text text-transparent">
                {activeTab === 'signin' ? 'おかえりなさい' : '始めましょう'}
              </DialogTitle>
              <DialogDescription className="text-muted-foreground mt-1">
                {activeTab === 'signin' 
                  ? 'アカウントにログインして続ける'
                  : 'アカウントを作成して、爆速開発を体験'}
              </DialogDescription>
            </motion.div>
          </DialogHeader>
        </div>

        <div className="p-6">
          {/* エラーメッセージ */}
          <AnimatePresence>
            {error && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="mb-4 p-3 bg-red-50 dark:bg-red-950/20 border border-red-200 dark:border-red-800 rounded-lg"
              >
                <div className="flex items-center gap-2">
                  <AlertCircle className="h-4 w-4 text-red-500" />
                  <p className="text-sm text-red-800 dark:text-red-200">{error}</p>
                </div>
              </motion.div>
            )}
            {message && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="mb-4 p-3 bg-emerald-50 dark:bg-emerald-950/20 border border-emerald-200 dark:border-emerald-800 rounded-lg"
              >
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-emerald-500" />
                  <p className="text-sm text-emerald-800 dark:text-emerald-200">{message}</p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* OAuth ボタン */}
          <div className="space-y-3">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 }}
            >
              <Button
                onClick={() => handleOAuthSignIn('google')}
                disabled={loadingProvider !== null}
                className="relative w-full h-12 bg-white dark:bg-gray-900 text-gray-900 dark:text-white border-2 border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800 hover:border-orange-500/50 transition-all duration-300 group overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-orange-500/0 via-orange-500/10 to-orange-500/0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700" />
                {loadingProvider === 'google' ? (
                  <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                ) : (
                  <>
                    <Image
                      src="https://www.vectorlogo.zone/logos/google/google-icon.svg"
                      alt="Google"
                      width={20}
                      height={20}
                      className="mr-2 group-hover:scale-110 transition-transform"
                    />
                    <span className="font-medium">Googleで続ける</span>
                    <ArrowRight className="ml-auto h-4 w-4 opacity-0 group-hover:opacity-100 transition-all group-hover:translate-x-1" />
                  </>
                )}
              </Button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
            >
              <Button
                onClick={() => handleOAuthSignIn('github')}
                disabled={loadingProvider !== null}
                className="relative w-full h-12 bg-gray-900 dark:bg-white text-white dark:text-gray-900 hover:bg-gray-800 dark:hover:bg-gray-100 border-2 border-gray-900 dark:border-white transition-all duration-300 group overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-gray-700/0 via-gray-700/20 to-gray-700/0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700" />
                {loadingProvider === 'github' ? (
                  <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                ) : (
                  <>
                    <Github className="mr-2 h-5 w-5 group-hover:scale-110 transition-transform" />
                    <span className="font-medium">GitHubで続ける</span>
                    <ArrowRight className="ml-auto h-4 w-4 opacity-0 group-hover:opacity-100 transition-all group-hover:translate-x-1" />
                  </>
                )}
              </Button>
            </motion.div>
          </div>

          <div className="relative my-6">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-gray-200 dark:border-gray-700" />
            </div>
            <div className="relative flex justify-center text-xs uppercase">
              <span className="bg-background px-3 text-muted-foreground flex items-center gap-2">
                <Lock className="h-3 w-3" />
                または
              </span>
            </div>
          </div>

          {/* メールフォーム */}
          <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
            <TabsList className="grid w-full grid-cols-2 bg-gradient-to-r from-gray-100 to-gray-50 dark:from-gray-800 dark:to-gray-900 p-1 rounded-lg">
              <TabsTrigger 
                value="signin" 
                className="relative data-[state=active]:bg-gradient-to-r data-[state=active]:from-orange-500 data-[state=active]:to-red-500 data-[state=active]:text-white data-[state=active]:shadow-lg transition-all"
              >
                <span className="relative z-10">ログイン</span>
              </TabsTrigger>
              <TabsTrigger 
                value="signup" 
                className="relative data-[state=active]:bg-gradient-to-r data-[state=active]:from-orange-500 data-[state=active]:to-red-500 data-[state=active]:text-white data-[state=active]:shadow-lg transition-all"
              >
                <span className="relative z-10">新規登録</span>
              </TabsTrigger>
            </TabsList>

            <TabsContent value="signin" className="mt-4 space-y-4">
              <form onSubmit={handleEmailSignIn} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="email-signin">メールアドレス</Label>
                  <Input
                    id="email-signin"
                    type="email"
                    placeholder="name@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    className="h-11 border-gray-200 dark:border-gray-700 focus:border-orange-500 dark:focus:border-orange-500"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="password-signin">パスワード</Label>
                  <div className="relative">
                    <Input
                      id="password-signin"
                      type={showPassword ? "text" : "password"}
                      placeholder="••••••••"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      required
                      className="h-11 pr-10 border-gray-200 dark:border-gray-700 focus:border-orange-500 dark:focus:border-orange-500"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700 dark:hover:text-gray-300 transition-colors"
                    >
                      {showPassword ? (
                        <EyeOff className="h-4 w-4" />
                      ) : (
                        <Eye className="h-4 w-4" />
                      )}
                    </button>
                  </div>
                </div>
                <Button
                  type="submit"
                  disabled={isLoading}
                  className="relative w-full h-11 bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 text-white font-medium transition-all duration-300 shadow-lg hover:shadow-xl overflow-hidden group"
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/20 to-white/0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700" />
                  {isLoading ? (
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  ) : (
                    <>
                      <Mail className="mr-2 h-4 w-4 group-hover:scale-110 transition-transform" />
                      メールでログイン
                    </>
                  )}
                </Button>
              </form>
            </TabsContent>

            <TabsContent value="signup" className="mt-4 space-y-4">
              <form onSubmit={handleEmailSignUp} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="email-signup">メールアドレス</Label>
                  <Input
                    id="email-signup"
                    type="email"
                    placeholder="name@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    className="h-11 border-gray-200 dark:border-gray-700 focus:border-orange-500 dark:focus:border-orange-500"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="password-signup">パスワード</Label>
                  <div className="relative">
                    <Input
                      id="password-signup"
                      type={showPassword ? "text" : "password"}
                      placeholder="••••••••"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      required
                      className="h-11 pr-10 border-gray-200 dark:border-gray-700 focus:border-orange-500 dark:focus:border-orange-500"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700 dark:hover:text-gray-300 transition-colors"
                    >
                      {showPassword ? (
                        <EyeOff className="h-4 w-4" />
                      ) : (
                        <Eye className="h-4 w-4" />
                      )}
                    </button>
                  </div>
                  <p className="text-xs text-muted-foreground">8文字以上で設定してください</p>
                </div>
                <Button
                  type="submit"
                  disabled={isLoading}
                  className="relative w-full h-11 bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 text-white font-medium transition-all duration-300 shadow-lg hover:shadow-xl overflow-hidden group"
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/20 to-white/0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700" />
                  {isLoading ? (
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  ) : (
                    <>
                      <Zap className="mr-2 h-4 w-4 group-hover:scale-110 transition-transform" />
                      アカウントを作成
                    </>
                  )}
                </Button>
              </form>
            </TabsContent>
          </Tabs>

          {/* セキュリティバッジ */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="mt-4 p-3 bg-gradient-to-r from-emerald-500/5 to-blue-500/5 rounded-lg border border-emerald-500/20"
          >
            <div className="flex items-center justify-center gap-4 text-xs">
              <div className="flex items-center gap-1 text-emerald-600 dark:text-emerald-400">
                <Shield className="h-3.5 w-3.5" />
                <span>SSL暗号化</span>
              </div>
              <Separator orientation="vertical" className="h-4" />
              <div className="flex items-center gap-1 text-blue-600 dark:text-blue-400">
                <Lock className="h-3.5 w-3.5" />
                <span>安全な認証</span>
              </div>
            </div>
          </motion.div>

          {/* フッター */}
          <div className="mt-6 pt-4 border-t border-border/50">
            <p className="text-xs text-center text-muted-foreground">
              続行することで、
              <Link href="/terms" className="text-orange-600 hover:underline font-medium">利用規約</Link>
              と
              <Link href="/privacy" className="text-orange-600 hover:underline font-medium">プライバシーポリシー</Link>
              に同意したものとみなされます
            </p>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}