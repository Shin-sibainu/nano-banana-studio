"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import Image from "next/image";
import { 
  ClockIcon, 
  FileCode2, 
  GraduationCap, 
  BarChart4, 
  Code2, 
  ChevronsRight 
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const benefits = [
  {
    title: "数ヶ月を数日に短縮",
    description: "通常数週間かかる設定も、Speed Buildなら数時間で完了できます。",
    icon: <ClockIcon className="h-10 w-10 text-primary" />,
  },
  {
    title: "本番環境対応のコード",
    description: "ベストプラクティスが既に実装されており、一から作り直す必要はありません。",
    icon: <FileCode2 className="h-10 w-10 text-primary" />,
  },
  {
    title: "実例から学ぶ",
    description: "実践的で整理された実装例から、高度なパターンを理解できます。",
    icon: <GraduationCap className="h-10 w-10 text-primary" />,
  },
  {
    title: "実績のあるアーキテクチャ",
    description: "本番環境で実証済みの技術スタックを活用できます。",
    icon: <BarChart4 className="h-10 w-10 text-primary" />,
  },
];

export function BenefitsSection() {
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  
  const y = useTransform(scrollYProgress, [0, 1], [100, -100]);

  return (
    <section id="benefits" className="py-20 md:py-28 relative overflow-hidden" ref={sectionRef}>
      <div className="container max-w-6xl px-4 mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <div className="inline-flex items-center px-3 py-1.5 mb-6 bg-muted border rounded-full">
              <span className="text-xs font-medium">なぜSpeed Buildなのか？</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold mb-8 font-heading">
              競合他社より先を行く開発スピード
            </h2>
            
            <div className="space-y-6">
              {benefits.map((benefit, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                 whileHover={{
                   scale: 1.02,
                   x: 10,
                   transition: { duration: 0.2 }
                 }}
                  transition={{ duration: 0.4, delay: i * 0.1 }}
                  viewport={{ once: true }}
                >
                  <Card className="border border-muted bg-background/30">
                    <CardContent className="flex p-6">
                      <div className="mr-6 flex-shrink-0">
                        {benefit.icon}
                      </div>
                      <div>
                        <h3 className="font-bold text-lg mb-2">{benefit.title}</h3>
                        <p className="text-muted-foreground">{benefit.description}</p>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
          
          <motion.div
            style={{ y }}
            whileHover={{
              scale: 1.02,
              rotate: -2,
              transition: { duration: 0.3 }
            }}
            className="relative rounded-xl border border-muted shadow-xl overflow-hidden"
          >
            <div className="absolute top-0 left-0 right-0 h-12 bg-muted flex items-center px-4 gap-2 z-10">
              <div className="flex gap-2">
                <div className="h-3 w-3 rounded-full bg-red-500"></div>
                <div className="h-3 w-3 rounded-full bg-yellow-500"></div>
                <div className="h-3 w-3 rounded-full bg-green-500"></div>
              </div>
              <div className="text-xs font-mono bg-background/50 rounded px-2 py-1 flex-1 text-center">
                speed-build-project
              </div>
            </div>
            
            <div className="pt-12 bg-muted/20 backdrop-blur-sm">
              <div className="grid grid-cols-10 h-[500px]">
                <div className="col-span-3 border-r border-muted p-2 overflow-hidden">
                  <div className="h-full text-xs font-mono overflow-y-auto">
                    <div className="px-2 py-1 text-muted-foreground">PROJECT FILES</div>
                    
                    <div className="space-y-1 mt-2">
                      {["app", "components", "lib", "public", "styles"].map((folder, i) => (
                        <div key={i} className="flex items-center gap-1 text-foreground/80">
                          <Code2 className="h-3.5 w-3.5" />
                          <span>{folder}</span>
                        </div>
                      ))}
                      
                      {["package.json", "next.config.js", "tsconfig.json"].map((file, i) => (
                        <div key={i} className="flex items-center gap-1 ml-3 text-foreground/70">
                          <FileCode2 className="h-3 w-3" />
                          <span>{file}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
                
                <div className="col-span-7 p-2 overflow-hidden">
                  <Image
                    src="https://images.pexels.com/photos/3861969/pexels-photo-3861969.jpeg"
                    alt="Code Editor"
                    width={600}
                    height={400}
                    className="rounded-md border border-muted w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>
          </motion.div>
        </div>
        
        <div className="mt-20 md:mt-28 bg-muted rounded-xl border p-6 md:p-10">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            <div>
              <h3 className="text-2xl font-bold mb-4 font-heading">ゼロから本番環境まで</h3>
              <p className="text-muted-foreground">一から構築すると数週間かかる本番環境対応の基盤からスタート。</p>
            </div>
            
            <div className="md:col-span-2">
              <div className="relative">
                <div className="absolute left-4 top-0 bottom-0 w-px bg-border" />
                
                {[
                  { label: "Speed Build未使用", time: "3-4週間", color: "text-foreground" },
                  { label: "Speed Build使用", time: "1-2日間", color: "text-emerald-500" },
                ].map((item, i) => (
                  <div key={i} className="relative pl-10 pb-8">
                    <div className="absolute left-0 top-2 flex items-center justify-center w-8 h-8 rounded-full bg-background border">
                      <span className={`text-sm font-medium ${item.color}`}>{i+1}</span>
                    </div>
                    <div className="bg-background border rounded-lg p-4">
                      <div className="flex flex-col md:flex-row md:items-center md:justify-between">
                        <div>
                          <h4 className="font-bold">{item.label}</h4>
                          <p className="text-sm text-muted-foreground">複雑なWebアプリケーションの基本セットアップ時間</p>
                        </div>
                        <div className={`inline-flex items-center mt-2 md:mt-0 ${item.color}`}>
                          <span className="font-bold text-xl">{item.time}</span>
                          {i === 1 && <ChevronsRight className="ml-2 h-5 w-5" />}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}