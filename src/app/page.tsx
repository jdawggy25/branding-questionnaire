"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { Sparkles, Palette, ArrowRight, RotateCcw, Clock, CheckCircle2 } from "lucide-react";
import { checkSavedProgress } from "@/lib/use-questionnaire-storage";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

export default function BrandingQuestionnaireLanding() {
  const [hasSavedProgress, setHasSavedProgress] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const progress = checkSavedProgress("branding");
    setHasSavedProgress(progress);
    setIsLoading(false);
  }, []);

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[var(--background)]">
        <div className="fixed inset-0 pointer-events-none">
          <div className="absolute top-[-20%] left-1/2 -translate-x-1/2 w-[80vw] h-[80vh] bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.05)_0%,transparent_70%)] blur-3xl" />
          <div className="absolute inset-0 noise-overlay opacity-[0.03]" />
        </div>
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="flex flex-col items-center gap-6 relative z-10"
        >
          <div className="w-16 h-16 rounded-full bg-white/5 border border-white/10 backdrop-blur-md flex items-center justify-center">
            <Sparkles className="w-8 h-8 text-white/60 animate-pulse" />
          </div>
          <p className="text-white/40 tracking-widest uppercase text-xs font-medium">Loading...</p>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[var(--background)] overflow-hidden flex flex-col">
      {/* Background */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute top-[-20%] left-1/2 -translate-x-1/2 w-[100vw] h-[60vh] bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.03)_0%,transparent_60%)] blur-[80px]" />
        <div className="absolute inset-0 grid-pattern opacity-[0.06] [mask-image:radial-gradient(ellipse_at_center,black_20%,transparent_70%)]" />
        <div className="absolute inset-0 noise-overlay opacity-[0.02]" />
      </div>

      <main className="relative z-10 flex-1 flex items-center justify-center px-4 sm:px-6 py-12">
        <div className="w-full max-w-2xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="text-center mb-10 sm:mb-12"
          >
            <div className="mb-6">
              <Image
                src="/wide-logo.png"
                alt="ComCreate"
                width={200}
                height={24}
                className="mx-auto"
                priority
              />
            </div>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-semibold text-white mb-4 tracking-tight">
              Branding Questionnaire
            </h1>
            <p className="text-base sm:text-lg text-white/40 max-w-xl mx-auto leading-relaxed">
              Help us understand your brand vision. Complete this questionnaire so we can create a brand identity that truly represents you.
            </p>
          </motion.div>

          {/* Saved Progress Section */}
          {hasSavedProgress && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.2 }}
              className="mb-8"
            >
              <div className="bg-white/[0.02] border border-white/[0.08] rounded-xl p-4">
                <div className="flex items-center gap-2 mb-3">
                  <RotateCcw className="w-4 h-4 text-white/40" />
                  <span className="text-sm text-white/60 font-medium">Continue where you left off</span>
                </div>
                <Link href="/branding">
                  <Button variant="secondary" size="sm" className="gap-2">
                    <Palette className="w-4 h-4" />
                    Resume Questionnaire
                    <ArrowRight className="w-3 h-3" />
                  </Button>
                </Link>
              </div>
            </motion.div>
          )}

          {/* Main CTA Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <Card className="bg-white/[0.02] border-white/[0.06] backdrop-blur-sm p-6 sm:p-8 rounded-xl sm:rounded-2xl">
              <div className="flex items-center justify-center mb-6">
                <div className="w-16 h-16 rounded-2xl bg-white/[0.05] border border-white/10 flex items-center justify-center">
                  <Palette className="w-8 h-8 text-white/60" />
                </div>
              </div>

              <div className="text-center mb-8">
                <h2 className="text-xl sm:text-2xl font-semibold text-white mb-3">
                  Create Your Brand Identity
                </h2>
                <p className="text-white/40 text-sm sm:text-base max-w-md mx-auto">
                  Answer questions about your business, target audience, brand personality, and visual preferences. Your responses will guide our design process.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-4 mb-8">
                <div className="bg-white/[0.02] border border-white/[0.06] rounded-lg p-4">
                  <div className="flex items-center gap-2 mb-1">
                    <Clock className="w-4 h-4 text-white/40" />
                    <span className="text-white/40 text-xs uppercase tracking-wider">Duration</span>
                  </div>
                  <span className="text-white font-medium">15-20 minutes</span>
                </div>
                <div className="bg-white/[0.02] border border-white/[0.06] rounded-lg p-4">
                  <div className="flex items-center gap-2 mb-1">
                    <CheckCircle2 className="w-4 h-4 text-white/40" />
                    <span className="text-white/40 text-xs uppercase tracking-wider">Sections</span>
                  </div>
                  <span className="text-white font-medium">13 sections</span>
                </div>
              </div>

              <div className="space-y-3 mb-8">
                <h3 className="text-sm font-medium text-white/60 uppercase tracking-wider">What we&apos;ll cover:</h3>
                <ul className="grid grid-cols-2 gap-2 text-sm text-white/40">
                  <li className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-white/20" />
                    Your business & goals
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-white/20" />
                    Target audience
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-white/20" />
                    Brand personality
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-white/20" />
                    Visual preferences
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-white/20" />
                    Colors & typography
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-white/20" />
                    Brand deliverables
                  </li>
                </ul>
              </div>

              <Link href="/branding">
                <Button size="lg" className="w-full">
                  {hasSavedProgress ? "Continue Questionnaire" : "Start Questionnaire"}
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </Link>
            </Card>
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="text-center text-white/30 text-sm mt-8"
          >
            Your progress is automatically saved as you go.
          </motion.p>
        </div>
      </main>
    </div>
  );
}
