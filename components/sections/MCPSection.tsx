"use client";

import { motion } from "framer-motion";
import {
  Server,
  Cpu,
  Code2,
  Workflow,
  Sparkles,
  CreditCard,
  Terminal,
  Box,
  GitBranch,
  FileCode,
  Layers,
  Globe,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export function MCPSection() {
  const features = [
    {
      icon: Terminal,
      title: "Claude Code統合",
      description:
        "Claude CodeとMCPを完全統合。AIアシスタントから直接MCP呼び出し可能",
      gradient: "from-blue-500 to-cyan-500",
    },
    {
      icon: Code2,
      title: "カスタムスラッシュコマンド",
      description:
        "MCPをいつでも呼び出せるClaude Code専用カスタムスラッシュコマンドを完備",
      gradient: "from-purple-500 to-pink-500",
    },
    {
      icon: Workflow,
      title: "サブエージェント",
      description:
        "独自コンテキストで動作するClaude Code専用サブエージェントを完備",
      gradient: "from-orange-500 to-red-500",
    },
    {
      icon: Globe,
      title: "人気MCP 8種類搭載",
      description:
        "Supabase、Stripe、Serena、Context7、Notion、Playwright、Chrome DevTools、Figmaの8つのMCPを搭載。開発効率を5~10倍に向上",
      gradient: "from-green-500 to-emerald-500",
    },
  ];

  const capabilities = [
    {
      icon: Server,
      label: "Supabase",
      description: "DB・認証・ストレージ統合",
    },
    {
      icon: CreditCard,
      label: "Stripe",
      description: "決済・サブスク管理",
    },
    {
      icon: FileCode,
      label: "Serena",
      description: "IDE支援・コード分析",
    },
    {
      icon: Layers,
      label: "Context7",
      description: "ドキュメント検索",
    },
    {
      icon: Box,
      label: "Notion",
      description: "ナレッジベース連携",
    },
    {
      icon: Globe,
      label: "Playwright",
      description: "ブラウザ自動化",
    },
    {
      icon: Cpu,
      label: "Chrome DevTools",
      description: "デバッグ・パフォーマンス分析",
    },
    {
      icon: Sparkles,
      label: "Figma",
      description: "デザイン連携・UI/UX設計",
    },
  ];

  return (
    <section className="py-24 relative overflow-hidden">
      {/* 背景装飾 */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-muted/10 to-background" />

      {/* グリッドパターン */}
      <div className="absolute inset-0 bg-grid-white/[0.02] bg-[size:50px_50px]" />

      {/* アニメーション背景 */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px]">
        <div className="absolute inset-0 bg-gradient-to-r from-orange-500/20 via-purple-500/20 to-pink-500/20 blur-3xl animate-pulse" />
      </div>

      <div className="container relative z-10 max-w-7xl mx-auto px-4">
        {/* ヘッダー */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <Badge className="mb-4 bg-gradient-to-r from-orange-500/10 to-pink-500/10 text-orange-600 border-orange-500/20">
            Developer Tools
          </Badge>

          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 font-heading">
            <span className="bg-gradient-to-r from-orange-600 via-pink-600 to-purple-600 bg-clip-text text-transparent">
              MCPサーバーも提供
            </span>
          </h2>

          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Model Context Protocol (MCP) サーバーとして、Claude
            Codeとシームレスに連携。開発ワークフローを次のレベルへ
          </p>
        </motion.div>

        {/* メイン機能カード */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12"
        >
          {features.map((feature, index) => (
            <Card
              key={index}
              className="bg-card/50 backdrop-blur-sm border-border/50 hover:border-orange-500/20 transition-all duration-300 hover:shadow-2xl hover:shadow-orange-500/10 group overflow-hidden"
            >
              <CardContent className="p-6">
                <div className="flex items-start gap-4">
                  <div
                    className={`p-3 rounded-xl bg-gradient-to-br ${feature.gradient} bg-opacity-10 group-hover:scale-110 transition-transform`}
                  >
                    <feature.icon className="w-6 h-6 text-foreground" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-semibold mb-2">
                      {feature.title}
                    </h3>
                    <p className="text-muted-foreground">
                      {feature.description}
                    </p>
                  </div>
                </div>

                {/* ホバー時のグラデーション */}
                <div
                  className={`absolute inset-0 bg-gradient-to-r ${feature.gradient} opacity-0 group-hover:opacity-5 transition-opacity pointer-events-none`}
                />
              </CardContent>
            </Card>
          ))}
        </motion.div>

        {/* 機能一覧 */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          viewport={{ once: true }}
          className="mb-12"
        >
          <div className="bg-gradient-to-r from-orange-500/5 via-purple-500/5 to-pink-500/5 rounded-3xl border border-border/50 p-8">
            <div className="flex items-center gap-3 mb-8">
              <Cpu className="w-6 h-6 text-orange-500" />
              <h3 className="text-2xl font-bold font-heading">
                強力な機能セット
              </h3>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-4">
              {capabilities.map((capability, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.3, delay: index * 0.05 }}
                  viewport={{ once: true }}
                  className="group"
                >
                  <div className="bg-background/50 backdrop-blur-sm rounded-xl p-4 border border-border/50 hover:border-orange-500/30 transition-all hover:shadow-lg hover:scale-105 text-center">
                    <capability.icon className="w-8 h-8 mx-auto mb-2 text-orange-500 group-hover:text-orange-400 transition-colors" />
                    <h4 className="font-medium text-sm mb-1">
                      {capability.label}
                    </h4>
                    <p className="text-xs text-muted-foreground">
                      {capability.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* コードサンプル */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          viewport={{ once: true }}
          className="mb-12"
        >
          <Card className="bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900/50 dark:to-gray-800/50 backdrop-blur-sm border-border/50 overflow-hidden shadow-xl">
            <CardContent className="p-0">
              <div className="bg-gradient-to-r from-orange-500/20 to-pink-500/20 px-6 py-3 border-b border-border/50 backdrop-blur-sm">
                <div className="flex items-center gap-2">
                  <div className="flex gap-1.5">
                    <div className="w-3 h-3 rounded-full bg-red-500" />
                    <div className="w-3 h-3 rounded-full bg-yellow-500" />
                    <div className="w-3 h-3 rounded-full bg-green-500" />
                  </div>
                  <span className="text-sm font-medium text-gray-700 dark:text-gray-300 ml-2">
                    mcp-config.json
                  </span>
                </div>
              </div>

              <pre className="p-6 overflow-x-auto bg-white/50 dark:bg-gray-900/30 backdrop-blur-sm">
                <code className="text-sm font-mono text-gray-700 dark:text-gray-300">
                  {`{
  "mcpServers": {
    "supabase": {
      "command": "cmd",
      "args": ["/c", "npx", "-y", "@supabase/mcp-server-supabase@latest",
               "--access-token", "YOUR_SUPABASE_ACCESS_TOKEN"]
    },
    "stripe": {
      "command": "npx",
      "args": ["-y", "@stripe/mcp", "--tools=all"],
      "env": {
        "STRIPE_SECRET_KEY": "YOUR_STRIPE_SECRET_KEY"
      }
    },
    and more...
  }
}`}
                </code>
              </pre>
            </CardContent>
          </Card>
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <p className="text-sm text-muted-foreground mt-4">
            MCPの導入と使い方は「使い方ガイド付き」プランで動画講座として閲覧できます。
          </p>
        </motion.div>
      </div>
    </section>
  );
}
