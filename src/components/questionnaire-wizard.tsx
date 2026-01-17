"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  ShoppingCart,
  Image as ImageIcon,
  FileText,
  Cloud,
  Globe,
  Palette,
  ArrowRight,
  ArrowLeft,
  Sparkles,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { WebsiteType } from "@/lib/questionnaire-types";

type WizardStep = "purpose" | "focus" | "result";

interface WizardOption {
  id: string;
  label: string;
  description: string;
  icon: React.ComponentType<{ className?: string }>;
  result?: WebsiteType;
  nextStep?: WizardStep;
}

const purposeOptions: WizardOption[] = [
  {
    id: "sell",
    label: "Sell Products Online",
    description: "I want to sell physical or digital products through my website",
    icon: ShoppingCart,
    result: "ecommerce",
  },
  {
    id: "showcase",
    label: "Showcase My Work",
    description: "I want to display my portfolio, projects, or creative work",
    icon: ImageIcon,
    result: "portfolio",
  },
  {
    id: "publish",
    label: "Publish Content",
    description: "I want to write articles, blog posts, or share news",
    icon: FileText,
    result: "blog",
  },
  {
    id: "software",
    label: "Promote Software",
    description: "I have a software product, app, or SaaS to market",
    icon: Cloud,
    result: "saas",
  },
  {
    id: "general",
    label: "General Business Website",
    description: "General business website, services, or personal site",
    icon: Globe,
    result: "website",
  },
];

const resultInfo: Record<WebsiteType, { title: string; description: string; time: string }> = {
  ecommerce: {
    title: "E-Commerce Questionnaire",
    description: "Perfect for online stores. We'll ask about products, payments, shipping, and everything needed to sell online.",
    time: "25-30 minutes",
  },
  portfolio: {
    title: "Portfolio Questionnaire",
    description: "Designed for creatives. We'll focus on showcasing your work, project galleries, and making a great impression.",
    time: "10-15 minutes",
  },
  blog: {
    title: "Blog Questionnaire",
    description: "Built for content creators. We'll cover categories, content strategy, and reader engagement features.",
    time: "8-12 minutes",
  },
  saas: {
    title: "SaaS Questionnaire",
    description: "Tailored for software products. We'll discuss features, pricing, demos, and converting visitors to users.",
    time: "12-18 minutes",
  },
  website: {
    title: "Website Questionnaire",
    description: "A streamlined questionnaire for general websites. Covers all the essentials without the specialized sections.",
    time: "10-12 minutes",
  },
  branding: {
    title: "Branding Questionnaire",
    description: "Perfect for brand identity projects. We'll explore your vision, values, and visual preferences.",
    time: "15-20 minutes",
  },
};

export function QuestionnaireWizard() {
  const router = useRouter();
  const [step, setStep] = useState<WizardStep>("purpose");
  const [selectedResult, setSelectedResult] = useState<WebsiteType | null>(null);
  const [isNavigating, setIsNavigating] = useState(false);

  const handleOptionSelect = (option: WizardOption) => {
    if (option.result) {
      setSelectedResult(option.result);
      setStep("result");
    }
  };

  const handleStart = () => {
    if (selectedResult) {
      setIsNavigating(true);
      router.push(`/${selectedResult}`);
    }
  };

  const handleBack = () => {
    setStep("purpose");
    setSelectedResult(null);
  };

  const iconMap: Record<WebsiteType, React.ComponentType<{ className?: string }>> = {
    ecommerce: ShoppingCart,
    portfolio: ImageIcon,
    blog: FileText,
    saas: Cloud,
    website: Globe,
    branding: Palette,
  };

  return (
    <div className="w-full max-w-2xl mx-auto">
      <AnimatePresence mode="wait">
        {step === "purpose" && (
          <motion.div
            key="purpose"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
          >
            <div className="text-center mb-8">
              <h2 className="text-xl sm:text-2xl font-semibold text-white mb-2">
                What&apos;s the main purpose of your website?
              </h2>
              <p className="text-white/40 text-sm">
                This helps us ask the right questions
              </p>
            </div>

            <div className="space-y-3">
              {purposeOptions.map((option, index) => {
                const Icon = option.icon;
                return (
                  <motion.button
                    key={option.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.05 }}
                    onClick={() => handleOptionSelect(option)}
                    className="w-full p-4 rounded-xl bg-white/[0.02] border border-white/[0.08] hover:bg-white/[0.05] hover:border-white/[0.15] transition-all text-left flex items-center gap-4 group"
                  >
                    <div className="w-12 h-12 rounded-lg bg-white/[0.05] border border-white/10 flex items-center justify-center flex-shrink-0 group-hover:bg-white/[0.08] transition-colors">
                      <Icon className="w-6 h-6 text-white/60" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="text-white font-medium">{option.label}</h3>
                      <p className="text-white/40 text-sm truncate">{option.description}</p>
                    </div>
                    <ArrowRight className="w-5 h-5 text-white/20 group-hover:text-white/40 transition-colors flex-shrink-0" />
                  </motion.button>
                );
              })}
            </div>
          </motion.div>
        )}

        {step === "result" && selectedResult && (
          <motion.div
            key="result"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
          >
            <div className="text-center mb-8">
              <div className="w-16 h-16 rounded-2xl bg-white/[0.05] border border-white/10 flex items-center justify-center mx-auto mb-4">
                {(() => {
                  const Icon = iconMap[selectedResult];
                  return <Icon className="w-8 h-8 text-white/60" />;
                })()}
              </div>
              <h2 className="text-xl sm:text-2xl font-semibold text-white mb-2">
                {resultInfo[selectedResult].title}
              </h2>
              <p className="text-white/40 text-sm max-w-md mx-auto">
                {resultInfo[selectedResult].description}
              </p>
            </div>

            <div className="bg-white/[0.02] border border-white/[0.08] rounded-xl p-6 mb-6">
              <div className="flex items-center justify-between mb-4">
                <span className="text-white/40 text-sm">Estimated time</span>
                <span className="text-white font-medium">{resultInfo[selectedResult].time}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-white/40 text-sm">Progress saved</span>
                <span className="text-white/60 text-sm flex items-center gap-1">
                  <Sparkles className="w-4 h-4" />
                  Automatically
                </span>
              </div>
            </div>

            <div className="flex gap-3">
              <Button
                variant="secondary"
                onClick={handleBack}
                className="flex-1"
                disabled={isNavigating}
              >
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back
              </Button>
              <Button
                variant="primary"
                onClick={handleStart}
                className="flex-1"
                disabled={isNavigating}
              >
                {isNavigating ? "Loading..." : "Start Questionnaire"}
                {!isNavigating && <ArrowRight className="w-4 h-4 ml-2" />}
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
