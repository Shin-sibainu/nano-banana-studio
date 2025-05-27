"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/ThemeToggle";
import { cn } from "@/lib/utils";

function ScrollLink({ href, children, className, onClick }: { href: string; children: React.ReactNode; className?: string; onClick?: () => void }) {
  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
      if (onClick) onClick();
    }
  };

  return (
    <a href={href} onClick={handleClick} className={className}>
      {children}
    </a>
  );
}

const navItems = [
  { title: "機能", href: "#features" },
  { title: "メリット", href: "#benefits" },
  { title: "料金プラン", href: "#pricing" },
  { title: "よくある質問", href: "#faqs" },
];

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const router = useRouter();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed top-0 z-50 w-full transition-all duration-300",
        isScrolled
          ? "bg-background/80 backdrop-blur-lg border-b shadow-sm"
          : "bg-transparent"
      )}
    >
      <div className="container max-w-6xl mx-auto px-4 flex h-16 items-center justify-between">
        <div className="flex items-center">
          <ScrollLink 
            href="/" 
            className="flex items-center gap-2 font-bold text-xl"
          >
            <Zap className="h-6 w-6 text-primary" />
            <span>Speed Build</span>
          </ScrollLink>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center space-x-8">
          {navItems.map((item) => (
            <ScrollLink
              key={item.title}
              href={item.href}
              className="text-sm font-medium transition-colors hover:text-primary"
            >
              {item.title}
            </ScrollLink>
          ))}
        </nav>

        <div className="flex items-center gap-4">
          <ThemeToggle />
          
          <Button
            className="hidden md:inline-flex"
            onClick={() => {
              router.push('/dashboard');
            }}
          >
            はじめる
          </Button>
          
          <Button
            variant="ghost"
            size="icon"
            className="md:hidden h-9 w-9 rounded-full"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              {mobileMenuOpen ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              )}
            </svg>
            <span className="sr-only">メニューを開く</span>
          </Button>
        </div>
      </div>

      {/* Mobile Navigation */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t py-4 px-4 bg-background/95 backdrop-blur-lg animate-in fade-in slide-in-from-top">
          <nav className="flex flex-col space-y-4">
            {navItems.map((item) => (
              <ScrollLink
                key={item.title}
                href={item.href}
                className="text-sm font-medium transition-colors hover:text-primary px-4 py-2"
                onClick={() => setMobileMenuOpen(false)}
              >
                {item.title}
              </ScrollLink>
            ))}
            <Button
              className="mt-2"
              onClick={() => {
                router.push('/dashboard');
                setMobileMenuOpen(false);
              }}
            >
              はじめる
            </Button>
          </nav>
        </div>
      )}
    </header>
  );
}