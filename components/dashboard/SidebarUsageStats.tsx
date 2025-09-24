"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Zap } from "lucide-react";

interface UsageStatsProps {
  currentCredits: number;
  maxCredits: number;
}

export function SidebarUsageStats({ currentCredits, maxCredits }: UsageStatsProps) {
  const usagePercentage = Math.min((currentCredits / maxCredits) * 100, 100);
  const usedPercentage = Math.round(((maxCredits - currentCredits) / maxCredits) * 100);

  return (
    <motion.div
      initial={{ y: 20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, delay: 0.3, ease: "easeOut" }}
      className="p-4 mx-4 mb-4 border-t border-border/50"
    >
      <div className="relative overflow-hidden rounded-xl bg-gradient-to-br from-orange-500/10 via-red-500/10 to-pink-500/10 p-4 border border-orange-500/30 shadow-lg">
        <div className="absolute inset-0 bg-gradient-to-t from-orange-500/5 to-transparent" />
        <div className="relative z-10">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              クレジット使用状況
            </span>
            <div className="p-1.5 rounded-lg bg-gradient-to-br from-orange-500 to-red-500 shadow-lg shadow-orange-500/25">
              <Zap className="h-3 w-3 text-white" />
            </div>
          </div>
          <div className="space-y-1">
            <div className="flex items-baseline gap-1">
              <span className="text-3xl font-bold bg-gradient-to-r from-orange-500 to-red-500 bg-clip-text text-transparent">
                {currentCredits.toLocaleString()}
              </span>
              <span className="text-sm text-muted-foreground">/ {maxCredits.toLocaleString()}</span>
            </div>
            <p className="text-xs text-muted-foreground">残りクレジット</p>
          </div>
          <div className="mt-3 space-y-2">
            <div className="h-2 bg-black/20 rounded-full overflow-hidden backdrop-blur-sm">
              <motion.div
                className="h-full bg-gradient-to-r from-orange-500 via-red-500 to-pink-500 shadow-lg"
                initial={{ width: 0 }}
                animate={{ width: `${usagePercentage}%` }}
                transition={{ duration: 1.5, delay: 0.5, ease: "easeOut" }}
              />
            </div>
            <div className="flex justify-between text-xs">
              <span className="text-muted-foreground">使用済み: {usedPercentage}%</span>
              <Link href="/dashboard/pricing">
                <motion.span
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="text-orange-500 hover:text-orange-400 font-medium transition-colors cursor-pointer"
                >
                  アップグレード →
                </motion.span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}