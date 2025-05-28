"use client";

import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Settings,
  User,
  Bell,
  Shield,
  Palette,
  Globe,
  Save,
} from "lucide-react";
import { cn } from "@/lib/utils";

const settingsSections = [
  { id: "profile", label: "プロフィール", emoji: "👤", icon: User },
  { id: "notifications", label: "通知", emoji: "🔔", icon: Bell },
  { id: "security", label: "セキュリティ", emoji: "🔒", icon: Shield },
  { id: "appearance", label: "外観", emoji: "🎨", icon: Palette },
  { id: "general", label: "一般", emoji: "⚙️", icon: Settings },
];

export default function SettingsPage() {
  return (
    <div className="space-y-8 relative">
      {/* Background Effects */}
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-orange-500/5 via-transparent to-red-500/5"></div>
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808005_1px,transparent_1px),linear-gradient(to_bottom,#80808005_1px,transparent_1px)] bg-[size:32px_32px]"></div>
      </div>

      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4"
      >
        <div className="flex items-center gap-3">
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-r from-orange-500 to-red-500 rounded-lg blur-lg opacity-30"></div>
            <div className="relative bg-gradient-to-r from-orange-500 to-red-500 p-3 rounded-lg">
              <Settings className="h-6 w-6 text-white" />
            </div>
          </div>
          <div>
            <h1 className="text-3xl font-bold bg-gradient-to-r from-orange-500 via-red-500 to-pink-500 bg-clip-text text-transparent">
              設定
            </h1>
            <p className="text-muted-foreground">
              アカウントとアプリケーションの設定を管理
            </p>
          </div>
        </div>
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.4, delay: 0.2 }}
        >
          <Button className="bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 text-white shadow-lg hover:shadow-xl hover:shadow-orange-500/25 transition-all duration-300">
            <Save className="mr-2 h-4 w-4" />
            変更を保存
          </Button>
        </motion.div>
      </motion.div>

      {/* Settings Tabs */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.3 }}
      >
        <Tabs defaultValue="profile" className="space-y-6">
          <TabsList className="grid w-full grid-cols-5 bg-background/50 backdrop-blur-sm border border-border/50">
            {settingsSections.map((section) => (
              <TabsTrigger
                key={section.id}
                value={section.id}
                className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-orange-500/20 data-[state=active]:to-red-500/20 data-[state=active]:text-orange-600 transition-all duration-300"
              >
                <span className="mr-2 text-sm">{section.emoji}</span>
                <span className="hidden sm:inline">{section.label}</span>
              </TabsTrigger>
            ))}
          </TabsList>

          {/* Profile Settings */}
          <TabsContent value="profile" className="space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="group"
            >
              <Card className="relative overflow-hidden border-border/50 bg-background/50 backdrop-blur-sm hover:shadow-xl hover:shadow-orange-500/10 transition-all duration-300">
                {/* Background Effects */}
                <div className="absolute inset-0 -z-10">
                  <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 to-cyan-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808008_1px,transparent_1px),linear-gradient(to_bottom,#80808008_1px,transparent_1px)] bg-[size:16px_16px]"></div>
                </div>

                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-4">
                  <CardTitle className="text-lg font-semibold flex items-center gap-2">
                    <span className="text-2xl group-hover:scale-110 transition-transform duration-200">
                      👤
                    </span>
                    プロフィール設定
                  </CardTitle>
                  <div className="relative">
                    <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-lg blur-lg opacity-0 group-hover:opacity-30 transition-opacity duration-300"></div>
                    <div className="relative p-2 rounded-lg group-hover:bg-gradient-to-r group-hover:from-blue-500 group-hover:to-cyan-500 group-hover:text-white transition-all duration-300">
                      <User className="h-5 w-5" />
                    </div>
                  </div>
                </CardHeader>

                <CardContent className="space-y-6">
                  <div className="grid gap-6 md:grid-cols-2">
                    <div className="space-y-2">
                      <Label htmlFor="firstName">名前</Label>
                      <Input
                        id="firstName"
                        placeholder="太郎"
                        className="bg-background/50 backdrop-blur-sm border-border/50 focus:border-orange-500/50 focus:ring-orange-500/20 transition-all duration-300"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="lastName">姓</Label>
                      <Input
                        id="lastName"
                        placeholder="田中"
                        className="bg-background/50 backdrop-blur-sm border-border/50 focus:border-orange-500/50 focus:ring-orange-500/20 transition-all duration-300"
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email">メールアドレス</Label>
                    <Input
                      id="email"
                      type="email"
                      placeholder="tanaka@example.com"
                      className="bg-background/50 backdrop-blur-sm border-border/50 focus:border-orange-500/50 focus:ring-orange-500/20 transition-all duration-300"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="bio">自己紹介</Label>
                    <Textarea
                      id="bio"
                      placeholder="あなたについて教えてください..."
                      className="bg-background/50 backdrop-blur-sm border-border/50 focus:border-orange-500/50 focus:ring-orange-500/20 transition-all duration-300"
                    />
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </TabsContent>

          {/* Notifications Settings */}
          <TabsContent value="notifications" className="space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="group"
            >
              <Card className="relative overflow-hidden border-border/50 bg-background/50 backdrop-blur-sm hover:shadow-xl hover:shadow-orange-500/10 transition-all duration-300">
                {/* Background Effects */}
                <div className="absolute inset-0 -z-10">
                  <div className="absolute inset-0 bg-gradient-to-br from-green-500/5 to-emerald-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808008_1px,transparent_1px),linear-gradient(to_bottom,#80808008_1px,transparent_1px)] bg-[size:16px_16px]"></div>
                </div>

                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-4">
                  <CardTitle className="text-lg font-semibold flex items-center gap-2">
                    <span className="text-2xl group-hover:scale-110 transition-transform duration-200">
                      🔔
                    </span>
                    通知設定
                  </CardTitle>
                  <div className="relative">
                    <div className="absolute inset-0 bg-gradient-to-r from-green-500 to-emerald-500 rounded-lg blur-lg opacity-0 group-hover:opacity-30 transition-opacity duration-300"></div>
                    <div className="relative p-2 rounded-lg group-hover:bg-gradient-to-r group-hover:from-green-500 group-hover:to-emerald-500 group-hover:text-white transition-all duration-300">
                      <Bell className="h-5 w-5" />
                    </div>
                  </div>
                </CardHeader>

                <CardContent className="space-y-6">
                  {[
                    {
                      id: "email",
                      label: "メール通知",
                      description: "重要な更新をメールで受信",
                    },
                    {
                      id: "push",
                      label: "プッシュ通知",
                      description: "ブラウザでの通知を受信",
                    },
                    {
                      id: "marketing",
                      label: "マーケティング",
                      description: "新機能やプロモーションの通知",
                    },
                    {
                      id: "security",
                      label: "セキュリティ",
                      description: "セキュリティ関連の重要な通知",
                    },
                  ].map((setting, i) => (
                    <motion.div
                      key={setting.id}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.3, delay: i * 0.1 }}
                      className="flex items-center justify-between p-4 rounded-lg border border-border/50 hover:bg-gradient-to-r hover:from-orange-500/5 hover:to-red-500/5 transition-all duration-300"
                    >
                      <div className="space-y-1">
                        <Label
                          htmlFor={setting.id}
                          className="text-sm font-medium"
                        >
                          {setting.label}
                        </Label>
                        <p className="text-sm text-muted-foreground">
                          {setting.description}
                        </p>
                      </div>
                      <Switch id={setting.id} />
                    </motion.div>
                  ))}
                </CardContent>
              </Card>
            </motion.div>
          </TabsContent>

          {/* Security Settings */}
          <TabsContent value="security" className="space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="group"
            >
              <Card className="relative overflow-hidden border-border/50 bg-background/50 backdrop-blur-sm hover:shadow-xl hover:shadow-orange-500/10 transition-all duration-300">
                {/* Background Effects */}
                <div className="absolute inset-0 -z-10">
                  <div className="absolute inset-0 bg-gradient-to-br from-red-500/5 to-pink-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808008_1px,transparent_1px),linear-gradient(to_bottom,#80808008_1px,transparent_1px)] bg-[size:16px_16px]"></div>
                </div>

                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-4">
                  <CardTitle className="text-lg font-semibold flex items-center gap-2">
                    <span className="text-2xl group-hover:scale-110 transition-transform duration-200">
                      🔒
                    </span>
                    セキュリティ設定
                  </CardTitle>
                  <div className="relative">
                    <div className="absolute inset-0 bg-gradient-to-r from-red-500 to-pink-500 rounded-lg blur-lg opacity-0 group-hover:opacity-30 transition-opacity duration-300"></div>
                    <div className="relative p-2 rounded-lg group-hover:bg-gradient-to-r group-hover:from-red-500 group-hover:to-pink-500 group-hover:text-white transition-all duration-300">
                      <Shield className="h-5 w-5" />
                    </div>
                  </div>
                </CardHeader>

                <CardContent className="space-y-6">
                  <div className="space-y-2">
                    <Label htmlFor="currentPassword">現在のパスワード</Label>
                    <Input
                      id="currentPassword"
                      type="password"
                      className="bg-background/50 backdrop-blur-sm border-border/50 focus:border-orange-500/50 focus:ring-orange-500/20 transition-all duration-300"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="newPassword">新しいパスワード</Label>
                    <Input
                      id="newPassword"
                      type="password"
                      className="bg-background/50 backdrop-blur-sm border-border/50 focus:border-orange-500/50 focus:ring-orange-500/20 transition-all duration-300"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="confirmPassword">パスワードの確認</Label>
                    <Input
                      id="confirmPassword"
                      type="password"
                      className="bg-background/50 backdrop-blur-sm border-border/50 focus:border-orange-500/50 focus:ring-orange-500/20 transition-all duration-300"
                    />
                  </div>
                  <div className="flex items-center justify-between p-4 rounded-lg border border-border/50 hover:bg-gradient-to-r hover:from-orange-500/5 hover:to-red-500/5 transition-all duration-300">
                    <div className="space-y-1">
                      <Label className="text-sm font-medium">二要素認証</Label>
                      <p className="text-sm text-muted-foreground">
                        アカウントのセキュリティを強化
                      </p>
                    </div>
                    <Switch />
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </TabsContent>

          {/* Appearance Settings */}
          <TabsContent value="appearance" className="space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="group"
            >
              <Card className="relative overflow-hidden border-border/50 bg-background/50 backdrop-blur-sm hover:shadow-xl hover:shadow-orange-500/10 transition-all duration-300">
                {/* Background Effects */}
                <div className="absolute inset-0 -z-10">
                  <div className="absolute inset-0 bg-gradient-to-br from-purple-500/5 to-violet-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808008_1px,transparent_1px),linear-gradient(to_bottom,#80808008_1px,transparent_1px)] bg-[size:16px_16px]"></div>
                </div>

                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-4">
                  <CardTitle className="text-lg font-semibold flex items-center gap-2">
                    <span className="text-2xl group-hover:scale-110 transition-transform duration-200">
                      🎨
                    </span>
                    外観設定
                  </CardTitle>
                  <div className="relative">
                    <div className="absolute inset-0 bg-gradient-to-r from-purple-500 to-violet-500 rounded-lg blur-lg opacity-0 group-hover:opacity-30 transition-opacity duration-300"></div>
                    <div className="relative p-2 rounded-lg group-hover:bg-gradient-to-r group-hover:from-purple-500 group-hover:to-violet-500 group-hover:text-white transition-all duration-300">
                      <Palette className="h-5 w-5" />
                    </div>
                  </div>
                </CardHeader>

                <CardContent className="space-y-6">
                  <div className="space-y-2">
                    <Label htmlFor="theme">テーマ</Label>
                    <Select>
                      <SelectTrigger className="bg-background/50 backdrop-blur-sm border-border/50 hover:border-orange-500/30 transition-all duration-300">
                        <SelectValue placeholder="テーマを選択" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="light">ライト</SelectItem>
                        <SelectItem value="dark">ダーク</SelectItem>
                        <SelectItem value="system">システム</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="language">言語</Label>
                    <Select>
                      <SelectTrigger className="bg-background/50 backdrop-blur-sm border-border/50 hover:border-orange-500/30 transition-all duration-300">
                        <SelectValue placeholder="言語を選択" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="ja">日本語</SelectItem>
                        <SelectItem value="en">English</SelectItem>
                        <SelectItem value="ko">한국어</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </TabsContent>

          {/* General Settings */}
          <TabsContent value="general" className="space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="group"
            >
              <Card className="relative overflow-hidden border-border/50 bg-background/50 backdrop-blur-sm hover:shadow-xl hover:shadow-orange-500/10 transition-all duration-300">
                {/* Background Effects */}
                <div className="absolute inset-0 -z-10">
                  <div className="absolute inset-0 bg-gradient-to-br from-orange-500/5 to-red-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808008_1px,transparent_1px),linear-gradient(to_bottom,#80808008_1px,transparent_1px)] bg-[size:16px_16px]"></div>
                </div>

                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-4">
                  <CardTitle className="text-lg font-semibold flex items-center gap-2">
                    <span className="text-2xl group-hover:scale-110 transition-transform duration-200">
                      ⚙️
                    </span>
                    一般設定
                  </CardTitle>
                  <div className="relative">
                    <div className="absolute inset-0 bg-gradient-to-r from-orange-500 to-red-500 rounded-lg blur-lg opacity-0 group-hover:opacity-30 transition-opacity duration-300"></div>
                    <div className="relative p-2 rounded-lg group-hover:bg-gradient-to-r group-hover:from-orange-500 group-hover:to-red-500 group-hover:text-white transition-all duration-300">
                      <Settings className="h-5 w-5" />
                    </div>
                  </div>
                </CardHeader>

                <CardContent className="space-y-6">
                  <div className="space-y-2">
                    <Label htmlFor="timezone">タイムゾーン</Label>
                    <Select>
                      <SelectTrigger className="bg-background/50 backdrop-blur-sm border-border/50 hover:border-orange-500/30 transition-all duration-300">
                        <SelectValue placeholder="タイムゾーンを選択" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="asia/tokyo">Asia/Tokyo</SelectItem>
                        <SelectItem value="utc">UTC</SelectItem>
                        <SelectItem value="america/new_york">
                          America/New_York
                        </SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  {[
                    {
                      id: "analytics",
                      label: "分析データの収集",
                      description: "サービス改善のためのデータ収集を許可",
                    },
                    {
                      id: "updates",
                      label: "自動更新",
                      description: "アプリケーションの自動更新を有効化",
                    },
                  ].map((setting, i) => (
                    <motion.div
                      key={setting.id}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.3, delay: i * 0.1 }}
                      className="flex items-center justify-between p-4 rounded-lg border border-border/50 hover:bg-gradient-to-r hover:from-orange-500/5 hover:to-red-500/5 transition-all duration-300"
                    >
                      <div className="space-y-1">
                        <Label
                          htmlFor={setting.id}
                          className="text-sm font-medium"
                        >
                          {setting.label}
                        </Label>
                        <p className="text-sm text-muted-foreground">
                          {setting.description}
                        </p>
                      </div>
                      <Switch id={setting.id} />
                    </motion.div>
                  ))}
                </CardContent>
              </Card>
            </motion.div>
          </TabsContent>
        </Tabs>
      </motion.div>
    </div>
  );
}
