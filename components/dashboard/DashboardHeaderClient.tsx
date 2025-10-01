"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import {
  Search,
  User,
  Zap,
  Sparkles,
  BarChart3,
  Settings,
  Coins,
  LogOut,
  LogIn,
  UserPlus,
  Menu,
  X,
} from "lucide-react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ThemeToggle } from "@/components/ThemeToggle";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import Image from "next/image";
import { User as SupabaseUser } from "@supabase/supabase-js";
import { UserProfile, UserCredits } from "@/lib/dal/user";
import { AuthDialog } from "@/components/AuthDialog";

interface DashboardHeaderProps {
  userData: {
    user: SupabaseUser;
    profile: UserProfile | null;
    credits?: UserCredits | null;
  } | null;
  onMenuToggle?: () => void;
}

export function DashboardHeaderClient({ userData, onMenuToggle }: DashboardHeaderProps) {
  const [authDialogOpen, setAuthDialogOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const router = useRouter();

  // 認証状態の変更を監視
  useEffect(() => {
    const { createClient } = require('@/lib/supabase/client');
    const supabase = createClient();

    if (!supabase) return;

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((event: any, session: any) => {
      if (event === 'SIGNED_IN' || event === 'USER_UPDATED') {
        // ログインまたはユーザー情報更新時にリフレッシュ
        router.refresh();
      } else if (event === 'SIGNED_OUT') {
        // ログアウト時
        router.refresh();
      }
    });

    return () => {
      subscription.unsubscribe();
    };
  }, [router]);

  const handleLoginClick = () => {
    setAuthDialogOpen(true);
  };

  const handleSignupClick = () => {
    setAuthDialogOpen(true);
  };

  const handleLogout = async () => {
    const { createClient } = require('@/lib/supabase/client');
    const supabase = createClient();
    if (supabase) {
      await supabase.auth.signOut();
      // ログアウト後、ホームページへリダイレクトして強制的にリロード
      window.location.href = '/';
    }
  };

  // 認証成功後のコールバック
  const handleAuthDialogChange = (open: boolean) => {
    setAuthDialogOpen(open);
  };

  return (
    <motion.header
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="sticky top-0 z-50 w-full border-b border-border/50 bg-background/80 backdrop-blur-xl shadow-lg shadow-orange-500/5"
    >
      {/* Background Effects */}
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-orange-500/5 via-transparent to-red-500/5"></div>
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808008_1px,transparent_1px),linear-gradient(to_bottom,#80808008_1px,transparent_1px)] bg-[size:32px_32px]"></div>
      </div>

      <div className="container flex h-16 items-center justify-between gap-2 md:gap-4 max-w-7xl mx-auto px-4 md:px-6">
        {/* Mobile Menu Button (Left) & Logo */}
        <div className="flex items-center gap-3">
          {/* Mobile Menu Button - Left side */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4, delay: 0.1 }}
            className="md:hidden"
          >
            <Button
              variant="ghost"
              size="icon"
              onClick={onMenuToggle}
              className="hover:bg-gradient-to-r hover:from-orange-500/10 hover:to-red-500/10"
            >
              <Menu className="h-5 w-5" />
            </Button>
          </motion.div>

          {/* Logo & Brand - Hidden on mobile */}
          <motion.div
            whileHover={{ scale: 1.05 }}
            transition={{ duration: 0.2 }}
            className="hidden md:block flex-shrink-0"
          >
            <Link href="/" className="flex items-center gap-2 md:gap-3 font-bold text-lg md:text-xl group">
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-r from-orange-500 to-red-500 rounded-lg blur-lg opacity-30 group-hover:opacity-50 transition-opacity duration-300"></div>
                <div className="relative bg-gradient-to-r from-orange-500 to-red-500 p-1.5 md:p-2 rounded-lg">
                  <Zap className="h-4 w-4 md:h-5 md:w-5 text-white" />
                </div>
              </div>
              <span className="bg-gradient-to-r from-orange-500 via-red-500 to-pink-500 bg-clip-text text-transparent group-hover:from-orange-600 group-hover:via-red-600 group-hover:to-pink-600 transition-all duration-300">
                Speed Build AI
              </span>
              <div className="hidden lg:flex items-center gap-1 px-2 py-1 bg-gradient-to-r from-orange-500/10 to-red-500/10 border border-orange-500/20 rounded-full">
                <BarChart3 className="h-3 w-3 text-orange-500" />
                <span className="text-xs font-semibold text-orange-600">
                  Dashboard
                </span>
              </div>
            </Link>
          </motion.div>
        </div>

        {/* Search Bar - Hidden on mobile */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.4, delay: 0.2 }}
          className="hidden md:flex flex-1 max-w-md"
        >
          <form className="relative group w-full">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground group-focus-within:text-orange-500 transition-colors duration-200" />
            <Input
              type="search"
              placeholder="プロジェクトやタスクを検索..."
              className="w-full bg-background/50 backdrop-blur-sm pl-10 border-border/50 focus:border-orange-500/50 focus:ring-orange-500/20 transition-all duration-300"
            />
            <div className="absolute inset-0 rounded-md bg-gradient-to-r from-orange-500/5 to-red-500/5 opacity-0 group-focus-within:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
          </form>
        </motion.div>

        {/* Actions */}
        <div className="flex items-center gap-1.5 md:gap-3">
          {/* Credits Display - Simplified on mobile */}
          {userData && (
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4, delay: 0.35 }}
              className="flex items-center gap-1 md:gap-2 px-2 md:px-3 py-1 md:py-1.5 bg-gradient-to-r from-yellow-500/10 to-orange-500/10 border border-yellow-500/20 rounded-full"
            >
              <Coins className="h-3.5 w-3.5 md:h-4 md:w-4 text-yellow-600" />
              <span className="text-xs md:text-sm font-semibold text-yellow-700 dark:text-yellow-500">
                <span className="hidden sm:inline">{userData.credits?.total_credits || 0} クレジット</span>
                <span className="sm:hidden">{userData.credits?.total_credits || 0}</span>
              </span>
            </motion.div>
          )}

          {/* Theme Toggle - Hidden on small mobile */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4, delay: 0.4 }}
            className="hidden sm:block"
          >
            <ThemeToggle />
          </motion.div>

          {/* User Menu / Auth Buttons */}
          {userData ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4, delay: 0.5 }}
            >
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="relative hover:bg-gradient-to-r hover:from-orange-500/10 hover:to-red-500/10 transition-all duration-300"
                  >
                    {userData?.profile?.avatar_url ? (
                      <Image
                        src={userData.profile.avatar_url}
                        alt={userData.profile.full_name || "User avatar"}
                        width={32}
                        height={32}
                        className="h-8 w-8 rounded-full object-cover"
                      />
                    ) : (
                      <div className="h-8 w-8 rounded-full bg-gradient-to-r from-orange-500 to-red-500 flex items-center justify-center">
                        <User className="h-4 w-4 text-white" />
                      </div>
                    )}
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent
                  align="end"
                  className="w-[280px] bg-background/95 backdrop-blur-xl border-border/50"
                >
                  <DropdownMenuLabel>
                    <div className="flex items-center gap-3">
                      {userData?.profile?.avatar_url ? (
                        <Image
                          src={userData.profile.avatar_url}
                          alt={userData.profile.full_name || "User avatar"}
                          width={40}
                          height={40}
                          className="h-10 w-10 rounded-full object-cover flex-shrink-0"
                        />
                      ) : (
                        <div className="h-10 w-10 rounded-full bg-gradient-to-r from-orange-500 to-red-500 flex items-center justify-center flex-shrink-0">
                          <User className="h-5 w-5 text-white" />
                        </div>
                      )}
                      <div className="flex flex-col min-w-0 flex-1">
                        <span className="font-semibold truncate">
                          {userData?.profile?.full_name || "ユーザー"}
                        </span>
                        <span className="text-xs text-muted-foreground truncate" title={userData?.user?.email}>
                          {userData?.user?.email}
                        </span>
                      </div>
                    </div>
                  </DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem
                    className="hover:bg-gradient-to-r hover:from-orange-500/5 hover:to-red-500/5 cursor-pointer"
                    onClick={() => router.push('/dashboard/settings')}
                  >
                    <Settings className="h-4 w-4 mr-2" />
                    アカウント設定
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem 
                    className="text-red-600 hover:bg-gradient-to-r hover:from-red-500/5 hover:to-red-500/10 cursor-pointer"
                    onClick={handleLogout}
                  >
                    <LogOut className="h-4 w-4 mr-2" />
                    ログアウト
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </motion.div>
          ) : (
            <>
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.4, delay: 0.5 }}
                className="hidden md:block"
              >
                <Button
                  variant="ghost"
                  className="hover:bg-gradient-to-r hover:from-orange-500/10 hover:to-red-500/10 transition-all duration-300"
                  onClick={handleLoginClick}
                >
                  <LogIn className="h-4 w-4 mr-2" />
                  ログイン
                </Button>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.4, delay: 0.6 }}
              >
                <Button
                  className="bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 text-white transition-all duration-300"
                  onClick={handleSignupClick}
                  size="sm"
                >
                  <UserPlus className="h-4 w-4 md:mr-2" />
                  <span className="hidden md:inline">新規登録</span>
                </Button>
              </motion.div>
            </>
          )}
        </div>
      </div>

      {/* Auth Dialog */}
      <AuthDialog
        open={authDialogOpen}
        onOpenChange={handleAuthDialogChange}
        redirectTo="/dashboard"
        preventRedirect={true}
      />
    </motion.header>
  );
}
