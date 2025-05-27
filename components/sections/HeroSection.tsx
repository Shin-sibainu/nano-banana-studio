"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight, CheckCircle2 } from "lucide-react";

const techStacks = [
  {
    name: "Next.js",
    logo: "https://assets.vercel.com/image/upload/v1662130559/nextjs/Icon_light_background.png",
    darkLogo: "https://assets.vercel.com/image/upload/v1662130559/nextjs/Icon_dark_background.png"
  },
  {
    name: "Supabase",
    logo: "https://seeklogo.com/images/S/supabase-logo-DCC676FFE2-seeklogo.com.png",
    darkLogo: "https://seeklogo.com/images/S/supabase-logo-DCC676FFE2-seeklogo.com.png"
  },
  {
    name: "Stripe",
    logo: "https://www.vectorlogo.zone/logos/stripe/stripe-icon.svg",
    darkLogo: "https://www.vectorlogo.zone/logos/stripe/stripe-icon.svg"
  },
  {
    name: "Framer Motion",
    logo: "https://seeklogo.com/images/F/framer-motion-logo-DA1E33CAA1-seeklogo.com.png",
    darkLogo: "https://seeklogo.com/images/F/framer-motion-logo-DA1E33CAA1-seeklogo.com.png"
  },
  {
    name: "shadcn/ui",
    logo: "https://avatars.githubusercontent.com/u/124599?v=4",
    darkLogo: "https://avatars.githubusercontent.com/u/124599?v=4"
  },
];

export function HeroSection() {
  return (
    <section className="relative pt-24 md:pt-32 pb-16 md:pb-24 overflow-hidden">
      <div className="container max-w-6xl px-4 mx-auto relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-8 items-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="flex flex-col"
          >
            <div className="inline-flex items-center px-3 py-1.5 mb-6 bg-muted border rounded-full w-fit">
              <span className="flex h-2 w-2 rounded-full bg-emerald-500 mr-2"></span>
              <span className="text-xs font-medium">より速く構築。より早くリリース。</span>
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-6 font-heading">
              本番環境対応のスタックで<br />Webアプリを高速開発
            </h1>
            <p className="text-lg text-muted-foreground mb-8 max-w-xl">
              Next.js、Supabase、Stripeなどを搭載した包括的なスターターキットで、
              SaaS、マーケットプレイス、Webアプリケーションを驚くほど短時間で立ち上げられます。
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 mb-10">
              <Button asChild size="lg" className="gap-2">
                <Link href="/dashboard">
                  はじめる <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg">
                <Link href="#features">
                  機能を見る
                </Link>
              </Button>
            </div>
            
            <div className="space-y-3">
              {[
                "設定不要ですぐに開発開始",
                "本番環境対応の認証・決済機能",
                "実務を想定した設計",
                "時間を節約できるテンプレートとコンポーネント"
              ].map((feature, i) => (
                <div key={i} className="flex items-center gap-2">
                  <CheckCircle2 className="h-5 w-5 text-emerald-500 flex-shrink-0" />
                  <span className="text-sm">{feature}</span>
                </div>
              ))}
            </div>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="relative lg:pl-10"
          >
            <motion.div 
              className="bg-gradient-to-br from-primary/5 via-primary/10 to-secondary/5 p-1 rounded-xl border shadow-xl"
              whileHover={{
                scale: 1.02,
                rotate: -3,
                transition: { duration: 0.3, ease: "easeOut" }
              }}
            >
              <motion.div
                className="aspect-[4/3] rounded-lg bg-background overflow-hidden relative"
                style={{
                  rotate: 3,
                  transition: { duration: 0.3 }
                }}
              >
                <motion.div
                  whileHover={{
                    filter: "brightness(1.1) contrast(1.1)",
                    transition: { duration: 0.3 }
                  }}
                  className="w-full h-full"
                >
                  <Image
                    src="https://images.pexels.com/photos/2115217/pexels-photo-2115217.jpeg"
                    alt="Speed Build ダッシュボード"
                    fill
                    className="object-cover transition-transform duration-300"
                  />
                </motion.div>
              </motion.div>
            </motion.div>
            
            <div className="flex items-center justify-center gap-6 mt-8">
              {techStacks.map((tech, index) => (
                <motion.div
                  key={tech.name}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: 0.3 + index * 0.1 }}
                  className="flex flex-col items-center gap-2"
                >
                  <div className="relative h-10 w-10">
                    <Image
                      src={tech.logo}
                      alt={tech.name}
                      width={40}
                      height={40}
                      className="object-contain dark:hidden"
                    />
                    <Image
                      src={tech.darkLogo}
                      alt={tech.name}
                      width={40}
                      height={40}
                      className="object-contain hidden dark:block"
                    />
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
      
      {/* Background decoration */}
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-foreground/10 to-transparent" />
        <div className="absolute right-0 -top-[400px] -z-10 h-[600px] w-[600px] rounded-full bg-primary/5 blur-[100px]" />
        <div className="absolute left-0 top-[300px] -z-10 h-[400px] w-[400px] rounded-full bg-secondary/5 blur-[100px]" />
      </div>
    </section>
  );
}