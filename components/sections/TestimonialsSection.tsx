"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const testimonials = [
  {
    name: "サラ・ジョンソン",
    role: "フロントエンド開発者",
    company: "TechFlow",
    avatar: "https://randomuser.me/api/portraits/women/64.jpg",
    content:
      "Speed Buildのおかげで初期セットアップの時間を数週間節約できました。認証と決済機能を備えた完全なアプリケーションを数日で構築できました。コードはクリーンで構造化されており、カスタマイズが容易です。",
    rating: 5,
  },
  {
    name: "マイケル・チェン",
    role: "フルスタック開発者",
    company: "DevWorks",
    avatar: "https://randomuser.me/api/portraits/men/32.jpg",
    content:
      "多くのSaaSアプリケーションを一から構築してきた経験から、Speed Buildの包括性には驚かされました。SupabaseとStripeの連携は完璧に機能し、shadcn/uiコンポーネントは美しいです。強くお勧めします！",
    rating: 5,
  },
  {
    name: "エマ・ロドリゲス",
    role: "インディー開発者",
    company: "フリーランス",
    avatar: "https://randomuser.me/api/portraits/women/45.jpg",
    content:
      "完全パッケージに含まれる動画講座は非常に価値があります。プロジェクトの堅実な基盤を得られただけでなく、今後の全ての開発に活かせるモダンなWeb開発のベストプラクティスも学べました。",
    rating: 5,
  },
  {
    name: "アレックス・トンプソン",
    role: "CTO",
    company: "スタートアップファウンドリー",
    avatar: "https://randomuser.me/api/portraits/men/67.jpg",
    content:
      "スタートアップとして、堅実な技術基盤で迅速にローンチする必要がありました。Speed Buildはまさに私たちが必要としていたものでした。製品全体をこの上に構築し、優れたアーキテクチャに感銘を受け続けています。",
    rating: 5,
  },
  {
    name: "ナタリー・キム",
    role: "ソフトウェアエンジニア",
    company: "InnoTech",
    avatar: "https://randomuser.me/api/portraits/women/22.jpg",
    content:
      "他のスターターキットも試しましたが、Speed Buildはクリーンなアーキテクチャと最新ツールの綿密な統合が際立っています。ダークモードの実装とレスポンシブデザインのおかげで何時間もの作業時間を節約できました。",
    rating: 5,
  },
];

export function TestimonialsSection() {
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(0);

  const next = () => {
    setDirection(1);
    setCurrent((current + 1) % testimonials.length);
  };

  const prev = () => {
    setDirection(-1);
    setCurrent((current - 1 + testimonials.length) % testimonials.length);
  };

  // Create a window of visible testimonials
  const numVisible = 3;
  const visibleTestimonials = [];
  
  for (let i = 0; i < numVisible; i++) {
    const idx = (current + i) % testimonials.length;
    visibleTestimonials.push(testimonials[idx]);
  }

  const variants = {
    enter: (direction: number) => {
      return {
        x: direction > 0 ? 1000 : -1000,
        opacity: 0,
      };
    },
    center: {
      x: 0,
      opacity: 1,
    },
    exit: (direction: number) => {
      return {
        x: direction < 0 ? 1000 : -1000,
        opacity: 0,
      };
    },
  };

  return (
    <section className="py-20 md:py-28 bg-muted/30">
      <div className="container max-w-6xl px-4 mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 font-heading">
            開発者の声
          </h2>
          <p className="text-muted-foreground text-lg">
            Speed Buildで開発を加速した数百人の開発者の仲間入りをしませんか。
          </p>
        </div>

        <div className="relative">
          <div className="hidden md:grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {visibleTestimonials.map((testimonial, i) => (
              <motion.div
                key={`${testimonial.name}-${i}`}
                initial="enter"
                animate="center"
                exit="exit"
                variants={variants}
                transition={{
                  x: { type: "spring", stiffness: 300, damping: 30 },
                  opacity: { duration: 0.2 },
                }}
                custom={direction}
               whileHover={{
                 scale: 1.02,
                 y: -5,
                 transition: { duration: 0.2 }
               }}
              >
                <Card className="h-full border bg-background shadow-sm">
                  <CardContent className="p-6">
                    <div className="flex items-center gap-1 mb-4">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={`h-4 w-4 ${
                            i < testimonial.rating
                              ? "text-yellow-500 fill-yellow-500"
                              : "text-muted"
                          }`}
                        />
                      ))}
                    </div>
                    <p className="text-sm mb-6 italic">"{testimonial.content}"</p>
                    <div className="flex items-center">
                      <div className="mr-3 rounded-full overflow-hidden h-12 w-12 border">
                        <Image
                          src={testimonial.avatar}
                          alt={testimonial.name}
                          width={48}
                          height={48}
                          className="object-cover"
                        />
                      </div>
                      <div>
                        <p className="font-medium text-sm">{testimonial.name}</p>
                        <p className="text-xs text-muted-foreground">
                          {testimonial.role}, {testimonial.company}
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>

          {/* Mobile version - single testimonial */}
          <div className="md:hidden">
            <motion.div
              key={`mobile-${current}`}
              initial={{ opacity: 0, x: direction > 0 ? 100 : -100 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: direction > 0 ? -100 : 100 }}
              transition={{ duration: 0.3 }}
              className="w-full"
            >
              <Card className="border bg-background shadow-sm">
                <CardContent className="p-6">
                  <div className="flex items-center gap-1 mb-4">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`h-4 w-4 ${
                          i < testimonials[current].rating
                            ? "text-yellow-500 fill-yellow-500"
                            : "text-muted"
                        }`}
                      />
                    ))}
                  </div>
                  <p className="text-sm mb-6 italic">"{testimonials[current].content}"</p>
                  <div className="flex items-center">
                    <div className="mr-3 rounded-full overflow-hidden h-12 w-12 border">
                      <Image
                        src={testimonials[current].avatar}
                        alt={testimonials[current].name}
                        width={48}
                        height={48}
                        className="object-cover"
                      />
                    </div>
                    <div>
                      <p className="font-medium text-sm">{testimonials[current].name}</p>
                      <p className="text-xs text-muted-foreground">
                        {testimonials[current].role}, {testimonials[current].company}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </div>

          <div className="flex justify-center mt-8 gap-2">
            <Button
              onClick={prev}
              variant="outline"
              size="icon"
              className="rounded-full h-10 w-10"
            >
              <ChevronLeft className="h-5 w-5" />
            </Button>
            <Button
              onClick={next}
              variant="outline"
              size="icon"
              className="rounded-full h-10 w-10"
            >
              <ChevronRight className="h-5 w-5" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}