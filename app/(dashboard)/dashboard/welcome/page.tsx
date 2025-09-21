'use client';

import { useEffect, useState, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { CheckCircle2, Mail, Lock, Rocket, ArrowRight, Copy, Download } from 'lucide-react';
import Link from 'next/link';

function WelcomeContent() {
  const searchParams = useSearchParams();
  const sessionId = searchParams.get('session_id');
  const [copied, setCopied] = useState(false);

  const steps = [
    {
      icon: Mail,
      title: 'メールを確認',
      description: 'アカウント情報が記載されたメールをお送りしました',
    },
    {
      icon: Lock,
      title: 'パスワードを設定',
      description: 'メールに記載された一時パスワードでログイン後、新しいパスワードを設定してください',
    },
    {
      icon: Download,
      title: 'テンプレートをダウンロード',
      description: 'ダッシュボードからテンプレートとガイドをダウンロードできます',
    },
    {
      icon: Rocket,
      title: '開発スタート！',
      description: '5分でセットアップ完了、すぐにMVP開発を始められます',
    },
  ];

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-white to-red-50 dark:from-gray-900 dark:via-gray-900 dark:to-gray-800">
      <div className="container max-w-4xl mx-auto py-20 px-4">
        {/* Success Message */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-emerald-500 to-green-600 text-white rounded-full mb-6">
            <CheckCircle2 className="h-10 w-10" />
          </div>
          
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            🎉 購入ありがとうございます！
          </h1>
          
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Speed Build AIテンプレートの購入が完了しました。
            <br />
            まもなくメールでアカウント情報をお送りします。
          </p>
        </motion.div>

        {/* Steps */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mb-12"
        >
          <Card>
            <CardHeader>
              <CardTitle>次のステップ</CardTitle>
              <CardDescription>
                以下の手順でSpeed Build AIを始めましょう
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                {steps.map((step, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.3, delay: 0.3 + index * 0.1 }}
                    className="flex gap-4"
                  >
                    <div className={`
                      flex items-center justify-center w-10 h-10 rounded-full flex-shrink-0
                      ${index === 0 ? 'bg-orange-500 text-white' : 'bg-muted'}
                    `}>
                      <step.icon className="h-5 w-5" />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-semibold mb-1">{step.title}</h3>
                      <p className="text-sm text-muted-foreground">
                        {step.description}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Quick Start Guide */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="mb-12"
        >
          <Card className="border-2 border-orange-500/20 bg-gradient-to-br from-orange-500/5 to-red-500/5">
            <CardHeader>
              <CardTitle>⚡ クイックスタート</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="bg-background/80 backdrop-blur-sm rounded-lg p-4 font-mono text-sm">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-muted-foreground"># テンプレートのクローン</span>
                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={() => copyToClipboard('git clone https://github.com/yourusername/speed-build-ai.git')}
                  >
                    <Copy className="h-4 w-4" />
                  </Button>
                </div>
                <code className="text-foreground">
                  git clone https://github.com/yourusername/speed-build-ai.git
                </code>
              </div>

              <div className="bg-background/80 backdrop-blur-sm rounded-lg p-4 font-mono text-sm">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-muted-foreground"># 依存関係のインストール</span>
                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={() => copyToClipboard('cd speed-build-ai && npm install')}
                  >
                    <Copy className="h-4 w-4" />
                  </Button>
                </div>
                <code className="text-foreground">
                  cd speed-build-ai && npm install
                </code>
              </div>

              <div className="bg-background/80 backdrop-blur-sm rounded-lg p-4 font-mono text-sm">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-muted-foreground"># 開発サーバー起動</span>
                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={() => copyToClipboard('npm run dev')}
                  >
                    <Copy className="h-4 w-4" />
                  </Button>
                </div>
                <code className="text-foreground">
                  npm run dev
                </code>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.6 }}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <Button asChild size="lg" className="bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600">
            <Link href="/dashboard">
              ダッシュボードへ進む
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
          
          <Button asChild variant="outline" size="lg">
            <Link href="/docs/getting-started">
              セットアップガイドを見る
            </Link>
          </Button>
        </motion.div>

        {/* Support Info */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.8 }}
          className="text-center mt-12 text-sm text-muted-foreground"
        >
          <p>
            ご不明な点がございましたら、
            <a href="mailto:support@speedbuild.dev" className="text-orange-500 hover:underline">
              support@speedbuild.dev
            </a>
            までお問い合わせください。
          </p>
        </motion.div>
      </div>
    </div>
  );
}

export default function WelcomePage() {
  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center">Loading...</div>}>
      <WelcomeContent />
    </Suspense>
  );
}