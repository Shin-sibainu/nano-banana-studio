"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  Zap,
  Github,
  Twitter,
  Linkedin,
  Mail,
  ArrowRight,
  Sparkles,
  Heart,
  ExternalLink,
  MessageCircle,
} from "lucide-react";
import { Button } from "@/components/ui/button";

const productLinks = [
  { title: "⚡ 機能", href: "#features" },
  { title: "🚀 メリット", href: "#benefits" },
  { title: "💎 料金プラン", href: "#pricing" },
  { title: "❓ よくある質問", href: "#faqs" },
];

const resourceLinks = [
  { title: "📚 ドキュメント", href: "/docs", external: true },
  {
    title: "🔧 GitHubリポジトリ",
    href: "https://github.com/speedbuild",
    external: true,
  },
  { title: "🎯 スターターテンプレート", href: "/templates", external: true },
  { title: "🎥 チュートリアル", href: "/tutorials", external: true },
];

const socialLinks = [
  { icon: Github, href: "https://github.com/speedbuild", label: "GitHub" },
  { icon: Twitter, href: "https://twitter.com/speedbuild", label: "Twitter" },
  {
    icon: Linkedin,
    href: "https://linkedin.com/company/speedbuild",
    label: "LinkedIn",
  },
  {
    icon: MessageCircle,
    href: "https://discord.gg/speedbuild",
    label: "Discord",
  },
];

const stats = [
  { value: "1000+", label: "満足した開発者" },
  { value: "90%", label: "開発時間短縮" },
  { value: "5分", label: "セットアップ時間" },
  { value: "100%", label: "本番対応" },
];

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-gradient-to-br from-muted/40 via-muted/20 to-background border-t border-border/50">
      <div className="container max-w-7xl mx-auto px-4 py-16">
        {/* Stats Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16 p-8 bg-gradient-to-r from-orange-500/10 to-red-500/10 border border-orange-500/20 rounded-2xl"
        >
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="text-center"
            >
              <div className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-orange-500 to-red-500 bg-clip-text text-transparent mb-1">
                {stat.value}
              </div>
              <div className="text-sm text-muted-foreground">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>

        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {/* Brand Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            viewport={{ once: true }}
            className="lg:col-span-2 space-y-6"
          >
            <Link
              href="/"
              className="flex items-center gap-3 font-bold text-xl group w-fit"
            >
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-r from-orange-500 to-red-500 rounded-lg blur-lg opacity-30 group-hover:opacity-50 transition-opacity duration-300"></div>
                <div className="relative bg-gradient-to-r from-orange-500 to-red-500 p-2 rounded-lg">
                  <Zap className="h-5 w-5 text-white" />
                </div>
              </div>
              <span className="bg-gradient-to-r from-orange-500 via-red-500 to-pink-500 bg-clip-text text-transparent">
                SpeedBuild
              </span>
              <div className="flex items-center gap-1 px-2 py-1 bg-gradient-to-r from-orange-500/10 to-red-500/10 border border-orange-500/20 rounded-full">
                <Sparkles className="h-3 w-3 text-orange-500" />
                <span className="text-xs font-semibold text-orange-600">
                  爆速
                </span>
              </div>
            </Link>

            <p className="text-muted-foreground max-w-md leading-relaxed">
              プロダクション対応のテンプレートとコンポーネントで、
              <span className="font-semibold text-foreground">
                数週間かかる開発を数時間に短縮
              </span>
              。 1000人以上の開発者が選んだ爆速開発プラットフォーム。
            </p>

            {/* CTA */}
            <div className="flex flex-col sm:flex-row gap-3">
              <Button
                asChild
                className="gap-2 bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 text-white border-0 shadow-lg hover:shadow-xl transition-all duration-300"
              >
                <Link
                  href="https://skinny-talos-8be.notion.site/1af1dcf229c2808a9e10e81a0bd69d1d?pvs=105"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  無料で早期予約する <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
              <Button asChild variant="outline" className="border-2">
                <Link href="mailto:contact@speedbuild.dev">
                  <Mail className="h-4 w-4 mr-2" />
                  お問い合わせ
                </Link>
              </Button>
            </div>
          </motion.div>

          {/* Product Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <h3 className="font-semibold text-sm mb-6 flex items-center gap-2">
              <span className="text-orange-500">🚀</span>
              製品情報
            </h3>
            <ul className="space-y-4">
              {productLinks.map((link, index) => (
                <motion.li
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.3, delay: 0.3 + index * 0.1 }}
                  viewport={{ once: true }}
                >
                  <Link
                    href={link.href}
                    className="text-sm text-muted-foreground hover:text-orange-500 transition-colors duration-300 flex items-center gap-2 group"
                  >
                    {link.title}
                    <ArrowRight className="h-3 w-3 opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all duration-300" />
                  </Link>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          {/* Resource Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            viewport={{ once: true }}
          >
            <h3 className="font-semibold text-sm mb-6 flex items-center gap-2">
              <span className="text-blue-500">📚</span>
              リソース
            </h3>
            <ul className="space-y-4">
              {resourceLinks.map((link, index) => (
                <motion.li
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.3, delay: 0.4 + index * 0.1 }}
                  viewport={{ once: true }}
                >
                  <Link
                    href={link.href}
                    className="text-sm text-muted-foreground hover:text-blue-500 transition-colors duration-300 flex items-center gap-2 group"
                    {...(link.external && {
                      target: "_blank",
                      rel: "noopener noreferrer",
                    })}
                  >
                    {link.title}
                    {link.external ? (
                      <ExternalLink className="h-3 w-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    ) : (
                      <ArrowRight className="h-3 w-3 opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all duration-300" />
                    )}
                  </Link>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        </div>

        {/* Social Links */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
          className="flex flex-col sm:flex-row items-center justify-between gap-6 pt-8 border-t border-border/50"
        >
          <div className="flex items-center gap-4">
            <span className="text-sm text-muted-foreground">フォローする:</span>
            <div className="flex space-x-3">
              {socialLinks.map((social, index) => (
                <motion.div
                  key={index}
                  whileHover={{ scale: 1.1, y: -2 }}
                  transition={{ duration: 0.2 }}
                >
                  <Link
                    href={social.href}
                    className="flex items-center justify-center w-10 h-10 rounded-full bg-muted/50 text-muted-foreground hover:bg-gradient-to-r hover:from-orange-500 hover:to-red-500 hover:text-white transition-all duration-300"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <social.icon className="h-4 w-4" />
                    <span className="sr-only">{social.label}</span>
                  </Link>
                </motion.div>
              ))}
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-4 text-sm text-muted-foreground">
            <div className="flex items-center gap-1">
              Made with <Heart className="h-4 w-4 text-red-500 fill-red-500" />{" "}
              in Japan
            </div>
            <div className="flex space-x-4">
              <Link
                href="/privacy"
                className="hover:text-foreground transition-colors"
              >
                プライバシーポリシー
              </Link>
              <Link
                href="/terms"
                className="hover:text-foreground transition-colors"
              >
                利用規約
              </Link>
            </div>
          </div>
        </motion.div>

        {/* Copyright */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          viewport={{ once: true }}
          className="text-center pt-8 border-t border-border/50 mt-8"
        >
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} SpeedBuild. All rights reserved.
            <span className="ml-2 text-orange-500">
              ⚡ 爆速開発で未来を創る
            </span>
          </p>
        </motion.div>
      </div>

      {/* Background Effects */}
      <div className="absolute inset-0 -z-10 overflow-hidden w-full h-full">
        <motion.div
          animate={{
            scale: [1, 1.1, 1],
            opacity: [0.05, 0.1, 0.05],
          }}
          transition={{
            duration: 15,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute bottom-0 right-0 h-[400px] w-[400px] rounded-full bg-gradient-to-br from-orange-500/20 to-red-500/20 blur-[100px]"
        />
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.05, 0.08, 0.05],
          }}
          transition={{
            duration: 18,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 3,
          }}
          className="absolute top-0 left-0 h-[300px] w-[300px] rounded-full bg-gradient-to-br from-purple-500/20 to-pink-500/20 blur-[100px]"
        />

        {/* Grid Pattern */}
        <div className="absolute inset-0 w-full h-full bg-[linear-gradient(to_right,#80808005_1px,transparent_1px),linear-gradient(to_bottom,#80808005_1px,transparent_1px)] bg-[size:32px_32px]"></div>
      </div>
    </footer>
  );
}
