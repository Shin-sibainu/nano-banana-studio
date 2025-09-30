"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { type UserProfile, type UserCredits } from "@/lib/dal/user";
import { UserSubscription, PaymentHistory } from "@/lib/types";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import {
  User,
  Mail,
  Save,
  CreditCard,
  Zap,
  Calendar,
  Crown,
  Rocket,
  Loader2,
  ExternalLink,
  Receipt,
  CheckCircle,
  Clock,
} from "lucide-react";
import { toast } from "sonner";
import { createPortalSession } from "@/app/actions/stripe";
import { updateProfile } from "@/app/actions/user";

// プランの定義
const planDetails = {
  starter: {
    name: "スターター",
    icon: Zap,
    color: "from-blue-500 to-cyan-500",
    borderColor: "border-blue-500/20",
    credits: 100,
  },
  professional: {
    name: "プロフェッショナル",
    icon: Crown,
    color: "from-purple-500 to-pink-500",
    borderColor: "border-purple-500/20",
    credits: 500,
  },
  enterprise: {
    name: "エンタープライズ",
    icon: Rocket,
    color: "from-orange-500 to-red-500",
    borderColor: "border-orange-500/20",
    credits: 2000,
  },
};

interface SettingsClientProps {
  initialProfile?: UserProfile;
  initialCredits?: UserCredits;
  initialSubscription?: UserSubscription;
  userEmail: string;
  paymentHistory?: any[];
}

export default function SettingsClient({
  initialProfile,
  initialCredits,
  initialSubscription,
  userEmail,
  paymentHistory = [],
}: SettingsClientProps) {
  const [isSaving, setIsSaving] = useState(false);
  const [redirectingToPortal, setRedirectingToPortal] = useState(false);

  const [profile, setProfile] = useState({
    name: initialProfile?.full_name || "",
    email: userEmail,
    avatar: initialProfile?.avatar_url || "",
  });

  const handleSaveProfile = async () => {
    setIsSaving(true);

    try {
      const result = await updateProfile({
        full_name: profile.name,
        avatar_url: profile.avatar,
      });

      if (result.success) {
        toast.success("プロフィールを更新しました");
      } else {
        toast.error("更新に失敗しました");
      }
    } catch (error) {
      toast.error("エラーが発生しました");
    } finally {
      setIsSaving(false);
    }
  };

  const handleManageSubscription = async () => {
    setRedirectingToPortal(true);

    try {
      const result = await createPortalSession();

      if (result.error) {
        toast.error(result.error);
        setRedirectingToPortal(false);
        return;
      }

      if (result.url) {
        window.location.href = result.url;
      }
    } catch (error) {
      toast.error("エラーが発生しました");
      setRedirectingToPortal(false);
    }
  };

  // Get plan details
  const planName = typeof initialSubscription?.subscription_plans === 'string'
    ? initialSubscription.subscription_plans
    : (initialSubscription?.subscription_plans as any)?.name || "starter";
  const currentPlan =
    planDetails[planName as keyof typeof planDetails] || planDetails.starter;
  const PlanIcon = currentPlan.icon;

  // Calculate credits
  const currentCredits = initialCredits?.current_credits || 0;
  const bonusCredits = initialCredits?.bonus_credits || 0;
  const totalCredits = currentCredits + bonusCredits;
  const planCredits =
    (initialSubscription?.subscription_plans as any)?.monthly_credits ||
    currentPlan.credits;
  const usedCredits = planCredits - totalCredits;

  // Get subscription end date
  const subscriptionEndDate =
    initialSubscription?.current_period_end ||
    new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString();

  return (
    <div className="space-y-8">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="relative"
      >
        <div className="absolute inset-0 bg-gradient-to-r from-orange-500/10 to-red-500/10 rounded-2xl blur-3xl" />
        <div className="relative">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-orange-500 via-red-500 to-pink-500 bg-clip-text text-transparent">
            設定
          </h1>
          <p className="text-lg text-muted-foreground mt-2">
            プロフィールとサブスクリプションの管理
          </p>
        </div>
      </motion.div>

      <div className="grid gap-6">
        {/* プロフィール設定 */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          <Card className="border-border/50 shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <User className="h-5 w-5 text-orange-500" />
                プロフィール
              </CardTitle>
              <CardDescription>
                あなたのプロフィール情報を管理します
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* アバター */}
              <div className="flex items-center gap-6">
                <Avatar className="h-24 w-24 border-2 border-orange-500/20">
                  <AvatarImage src={profile.avatar} alt={profile.name} />
                  <AvatarFallback className="text-2xl">
                    {profile.name ? profile.name.charAt(0) : "U"}
                  </AvatarFallback>
                </Avatar>
                <div className="space-y-2">
                  <Button variant="outline" size="sm" disabled>
                    画像を変更
                  </Button>
                  <p className="text-xs text-muted-foreground">
                    Google認証の画像を使用しています
                  </p>
                </div>
              </div>

              <Separator />

              {/* 基本情報 */}
              <div className="grid gap-4">
                <div className="grid gap-2">
                  <Label htmlFor="name">名前</Label>
                  <Input
                    id="name"
                    value={profile.name}
                    onChange={(e) =>
                      setProfile({ ...profile, name: e.target.value })
                    }
                    placeholder="お名前を入力"
                  />
                </div>

                <div className="grid gap-2">
                  <Label htmlFor="email">
                    メールアドレス
                    <span className="ml-2 text-xs text-muted-foreground">
                      （変更不可）
                    </span>
                  </Label>
                  <div className="flex items-center gap-2">
                    <Mail className="h-4 w-4 text-muted-foreground" />
                    <Input
                      id="email"
                      value={profile.email}
                      disabled
                      className="bg-muted"
                    />
                  </div>
                </div>
              </div>

              {/* 保存ボタン */}
              <div className="flex justify-end">
                <Button
                  onClick={handleSaveProfile}
                  disabled={isSaving}
                  className="bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600"
                >
                  {isSaving ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      保存中...
                    </>
                  ) : (
                    <>
                      <Save className="mr-2 h-4 w-4" />
                      変更を保存
                    </>
                  )}
                </Button>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* サブスクリプション管理 */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <Card className="border-border/50 shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <CreditCard className="h-5 w-5 text-purple-500" />
                サブスクリプション
              </CardTitle>
              <CardDescription>現在のプランと利用状況</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {initialSubscription ? (
                <>
                  {/* 現在のプラン */}
                  <div className="rounded-lg border border-purple-500/20 bg-gradient-to-br from-purple-500/5 to-pink-500/5 p-6">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-center gap-3">
                        <div
                          className={`p-3 rounded-lg bg-gradient-to-br ${currentPlan.color}`}
                        >
                          <PlanIcon className="h-6 w-6 text-white" />
                        </div>
                        <div>
                          <h3 className="text-lg font-semibold">
                            {(initialSubscription.subscription_plans as any)
                              ?.display_name || currentPlan.name}
                            プラン
                          </h3>
                          <p className="text-sm text-muted-foreground">
                            月間 {planCredits.toLocaleString()} クレジット
                          </p>
                        </div>
                      </div>
                      <Badge
                        variant="outline"
                        className={
                          initialSubscription.canceled_at
                            ? "border-yellow-500/50 text-yellow-500"
                            : "border-green-500/50 text-green-500"
                        }
                      >
                        {initialSubscription.canceled_at
                          ? "キャンセル予定"
                          : initialSubscription.status === "active"
                          ? "有効"
                          : "無効"}
                      </Badge>
                    </div>

                    <div className="space-y-3">
                      {/* クレジット使用状況 */}
                      <div>
                        <div className="flex items-center justify-between text-sm mb-1">
                          <span className="text-muted-foreground">
                            クレジット残高
                          </span>
                          <span className="font-medium">
                            {totalCredits.toLocaleString()} /{" "}
                            {planCredits.toLocaleString()}
                            {bonusCredits > 0 && (
                              <span className="text-xs text-muted-foreground ml-1">
                                (ボーナス: {bonusCredits.toLocaleString()})
                              </span>
                            )}
                          </span>
                        </div>
                        <div className="w-full bg-secondary rounded-full h-2">
                          <div
                            className="bg-gradient-to-r from-purple-500 to-pink-500 h-2 rounded-full transition-all"
                            style={{
                              width: `${Math.min(
                                (totalCredits / planCredits) * 100,
                                100
                              )}%`,
                            }}
                          />
                        </div>
                      </div>

                      {/* 次回請求日 / キャンセル日 */}
                      <div className="flex items-center justify-between pt-2">
                        <span className="text-sm text-muted-foreground flex items-center gap-1">
                          <Calendar className="h-3 w-3" />
                          {initialSubscription.canceled_at
                            ? "サービス終了予定日"
                            : "次回更新日"}
                        </span>
                        <span className="text-sm font-medium">
                          {new Date(subscriptionEndDate).toLocaleDateString(
                            "ja-JP"
                          )}
                        </span>
                      </div>

                      {/* キャンセル予定の警告メッセージ */}
                      {initialSubscription.canceled_at && (
                        <div className="bg-yellow-500/10 border border-yellow-500/20 rounded-lg p-3 mt-3">
                          <p className="text-sm text-yellow-600 dark:text-yellow-400">
                            ⚠️ このサブスクリプションは期間終了時にキャンセルされます
                          </p>
                          <p className="text-xs text-muted-foreground mt-1">
                            カスタマーポータルから再開できます
                          </p>
                        </div>
                      )}
                    </div>
                  </div>

                  <Separator />

                  {/* プラン管理ボタン */}
                  <div className="space-y-3">
                    {initialProfile?.stripe_customer_id ? (
                      <>
                        <Button
                          onClick={handleManageSubscription}
                          disabled={redirectingToPortal}
                          variant={initialSubscription.canceled_at ? "default" : "outline"}
                          className={`w-full justify-between ${
                            initialSubscription.canceled_at
                              ? "bg-gradient-to-r from-yellow-500 to-orange-500 hover:from-yellow-600 hover:to-orange-600"
                              : ""
                          }`}
                        >
                          <span className="flex items-center gap-2">
                            <Zap className="h-4 w-4" />
                            {initialSubscription.canceled_at
                              ? "サブスクリプションを再開"
                              : "プランを変更・管理"}
                          </span>
                          {redirectingToPortal ? (
                            <Loader2 className="h-4 w-4 animate-spin" />
                          ) : (
                            <ExternalLink className="h-4 w-4" />
                          )}
                        </Button>

                        <p className="text-xs text-muted-foreground text-center">
                          Stripeカスタマーポータルで、プランの変更、支払い方法の更新、請求書の確認ができます
                        </p>
                      </>
                    ) : (
                      <div className="text-center space-y-2">
                        <p className="text-sm text-muted-foreground">
                          サブスクリプション管理はまだ利用できません
                        </p>
                        <Button variant="outline" size="sm" asChild>
                          <a href="/dashboard/pricing">プランを見る</a>
                        </Button>
                      </div>
                    )}
                  </div>
                </>
              ) : (
                <div className="text-center py-8">
                  <p className="text-muted-foreground mb-4">
                    現在、無料プランをご利用中です
                  </p>
                  <Button asChild>
                    <a href="/dashboard/pricing">
                      <Zap className="mr-2 h-4 w-4" />
                      プランをアップグレード
                    </a>
                  </Button>
                </div>
              )}
            </CardContent>
          </Card>
        </motion.div>

        {/* 支払い履歴 */}
        {paymentHistory.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <Card className="border-border/50 shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Receipt className="h-5 w-5 text-green-500" />
                  支払い履歴
                </CardTitle>
                <CardDescription>
                  最近の取引と請求書
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {paymentHistory.slice(0, 5).map((payment, index) => (
                    <div
                      key={payment.id || index}
                      className="flex items-center justify-between p-3 rounded-lg border border-border/50 hover:bg-secondary/50 transition-colors"
                    >
                      <div className="flex items-center gap-3">
                        {payment.status === "succeeded" ? (
                          <CheckCircle className="h-5 w-5 text-green-500" />
                        ) : (
                          <Clock className="h-5 w-5 text-yellow-500" />
                        )}
                        <div>
                          <p className="text-sm font-medium">
                            ¥{payment.amount?.toLocaleString() || 0}
                          </p>
                          <p className="text-xs text-muted-foreground">
                            {payment.created
                              ? new Date(payment.created * 1000).toLocaleDateString("ja-JP")
                              : "日付不明"}
                          </p>
                        </div>
                      </div>
                      <Badge
                        variant={payment.status === "succeeded" ? "default" : "secondary"}
                        className={
                          payment.status === "succeeded"
                            ? "bg-green-500/10 text-green-500 border-green-500/20"
                            : ""
                        }
                      >
                        {payment.status === "succeeded" ? "支払済み" : "処理中"}
                      </Badge>
                    </div>
                  ))}

                  {/* カスタマーポータルへのリンク */}
                  {initialProfile?.stripe_customer_id && (
                    <div className="pt-3 border-t">
                      <p className="text-xs text-muted-foreground text-center">
                        詳細な請求書や領収書はカスタマーポータルからダウンロードできます
                      </p>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          </motion.div>
        )}
      </div>
    </div>
  );
}
