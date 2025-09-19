"use client";

import { motion } from "framer-motion";
import { Check, Target } from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { type ContentType } from "@/lib/gemini/client";
import { templates } from "./templates";

interface TemplateSelectionProps {
  selectedTemplate: ContentType;
  onTemplateChange: (template: ContentType) => void;
}

export function TemplateSelection({
  selectedTemplate,
  onTemplateChange,
}: TemplateSelectionProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.1 }}
    >
      <Card className="border-border/50 shadow-lg">
        <CardHeader>
          <CardTitle className="text-xl flex items-center gap-2">
            <Target className="h-5 w-5 text-orange-500" />
            テンプレートを選択
          </CardTitle>
          <CardDescription>
            作成したいコンテンツのタイプを選んでください
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {templates.map((template, index) => (
              <motion.button
                key={template.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => onTemplateChange(template.id as ContentType)}
                className={`relative p-4 rounded-xl border-2 transition-all duration-300 ${
                  selectedTemplate === template.id
                    ? "border-orange-500 bg-gradient-to-br from-orange-500/10 to-red-500/10 shadow-lg"
                    : "border-border hover:border-orange-500/50 hover:shadow-md"
                }`}
              >
                <div
                  className={`p-3 rounded-lg bg-gradient-to-br ${template.color} mx-auto mb-2 w-fit`}
                >
                  <template.icon className="h-5 w-5 text-white" />
                </div>
                <p className="text-sm font-medium">{template.title}</p>
                <p className="text-xs text-muted-foreground mt-1">
                  {template.description}
                </p>
                {selectedTemplate === template.id && (
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="absolute -top-2 -right-2 bg-gradient-to-r from-orange-500 to-red-500 rounded-full p-1 shadow-lg"
                  >
                    <Check className="h-3 w-3 text-white" />
                  </motion.div>
                )}
              </motion.button>
            ))}
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}