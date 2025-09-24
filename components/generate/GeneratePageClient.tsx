"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Zap } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { type ContentType } from "@/lib/gemini/client";
import { type GenerateContentResult } from "@/lib/generation/helpers";
import { TemplateSelection } from "./TemplateSelection";
import { GenerationForm } from "./GenerationForm";
import { GeneratedContent } from "./GeneratedContent";
import { GenerationSidebar } from "./GenerationSidebar";

interface GeneratePageClientProps {
  initialCredits?: number;
  recentHistory?: Array<{
    id: string;
    title: string;
    time: string;
    words: number;
    type: string;
  }>;
  usageStats?: {
    generationsToday: number;
    tokensUsed: number;
  };
}

export function GeneratePageClient({
  initialCredits = 0,
  recentHistory = [],
  usageStats = {
    generationsToday: 0,
    tokensUsed: 0,
  },
}: GeneratePageClientProps) {
  const [selectedTemplate, setSelectedTemplate] = useState<ContentType>("blog");
  const [generatedContent, setGeneratedContent] = useState("");
  const [result, setResult] = useState<GenerateContentResult | null>(null);

  const handleGenerated = (
    content: string,
    generationResult: GenerateContentResult
  ) => {
    setGeneratedContent(content);
    setResult(generationResult);
  };

  const handlePromptClick = (prompt: string) => {
    // This will be passed to the GenerationForm via a ref or state update
    // For now, we'll just log it
    console.log("Prompt clicked:", prompt);
  };

  const handleRegenerate = () => {
    setGeneratedContent("");
    setResult(null);
  };

  return (
    <div className="space-y-8">
      {/* Header Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="relative"
      >
        <div className="absolute inset-0 bg-gradient-to-r from-orange-500/10 to-red-500/10 rounded-2xl blur-3xl" />
        <div className="relative">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-4xl font-bold bg-gradient-to-r from-orange-500 via-red-500 to-pink-500 bg-clip-text text-transparent">
                AIコンテンツ生成
              </h1>
              <p className="text-lg text-muted-foreground mt-2">
                AIを使って高品質なコンテンツを瞬時に作成
              </p>
            </div>
            <div className="flex items-center gap-3">
              <Badge
                variant="outline"
                className="border-orange-500/20 px-4 py-2"
              >
                <Zap className="h-4 w-4 mr-2 text-orange-500" />
                <span className="text-sm font-medium">
                  残り {result?.creditsRemaining ?? initialCredits} クレジット
                </span>
              </Badge>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Template Selection */}
      <TemplateSelection
        selectedTemplate={selectedTemplate}
        onTemplateChange={setSelectedTemplate}
      />

      {/* Main Content Area */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Input Section - 2 columns */}
        <div className="lg:col-span-2 space-y-6">
          <GenerationForm
            selectedTemplate={selectedTemplate}
            onGenerated={handleGenerated}
          />

          {/* Generated Content */}
          {generatedContent && (
            <GeneratedContent
              content={generatedContent}
              result={result}
              onRegenerate={handleRegenerate}
            />
          )}
        </div>

        {/* Sidebar - 1 column */}
        <GenerationSidebar
          selectedTemplate={selectedTemplate}
          onPromptClick={handlePromptClick}
          recentHistory={recentHistory}
          usageStats={{
            generationsToday: usageStats.generationsToday,
            generationsLimit: 50,
            tokensUsed: usageStats.tokensUsed,
            tokensLimit: 10000,
          }}
        />
      </div>
    </div>
  );
}
