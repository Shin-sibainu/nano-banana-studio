"use client";

import { motion } from "framer-motion";
import { Zap } from "lucide-react";

export function SidebarLogo() {
  return (
    <div className="px-6 py-4 border-b border-border/50">
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="flex items-center justify-center"
      >
        <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-orange-500 to-red-500 flex items-center justify-center shadow-lg shadow-orange-500/25">
          <Zap className="w-7 h-7 text-white" />
        </div>
      </motion.div>
    </div>
  );
}
　