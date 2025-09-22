"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { LucideIcon } from "lucide-react";

interface NavItemProps {
  item: {
    name: string;
    href: string;
    icon?: LucideIcon;
    description: string;
    highlight?: boolean;
  };
  isActive: boolean;
  index: number;
  onClick?: () => void;
}

export function SidebarNavItem({ item, isActive, index, onClick }: NavItemProps) {
  return (
    <motion.div
      initial={{ x: -20, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      transition={{
        duration: 0.3,
        delay: index * 0.05,
        ease: "easeOut",
      }}
    >
      <Link
        href={item.href}
        onClick={onClick}
        className={cn(
          "group flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition-all duration-200 relative overflow-hidden",
          isActive
            ? "bg-gradient-to-r from-orange-500/20 via-red-500/10 to-pink-500/10 text-foreground shadow-lg shadow-orange-500/10 border border-orange-500/30"
            : "text-muted-foreground hover:text-foreground hover:bg-accent/50"
        )}
      >
        {isActive && (
          <motion.div
            layoutId="activeTab"
            className="absolute inset-0 bg-gradient-to-r from-orange-500/10 to-red-500/10"
            initial={false}
            transition={{ type: "spring", stiffness: 500, damping: 30 }}
          />
        )}
        <div
          className={cn(
            "relative z-10 p-2 rounded-lg transition-all duration-300",
            isActive
              ? "bg-gradient-to-br from-orange-500 to-red-500 shadow-lg shadow-orange-500/25"
              : "bg-gradient-to-br from-muted to-muted/50 group-hover:from-orange-500/20 group-hover:to-red-500/20"
          )}
        >
          {item.icon &&
            React.createElement(item.icon, {
              className: cn(
                "h-5 w-5 flex-shrink-0 transition-colors",
                isActive ? "text-white" : "text-muted-foreground group-hover:text-orange-500"
              ),
            })}
        </div>
        <div className="flex-1 relative z-10">
          <div className="flex items-center gap-2">
            <span
              className={cn(
                "font-medium transition-colors",
                isActive ? "text-foreground" : "text-muted-foreground group-hover:text-foreground"
              )}
            >
              {item.name}
            </span>
            {item.highlight && (
              <motion.span
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: index * 0.1 + 0.3, type: "spring" }}
                className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-gradient-to-r from-orange-500 to-red-500 text-white shadow-lg shadow-orange-500/25"
              >
                HOT
              </motion.span>
            )}
          </div>
          <div className="text-xs text-muted-foreground/70 mt-0.5">{item.description}</div>
        </div>
      </Link>
    </motion.div>
  );
}