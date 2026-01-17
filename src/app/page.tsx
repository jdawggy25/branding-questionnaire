"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { Palette, ArrowRight } from "lucide-react";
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
        <Palette className="w-8 h-8 text-white/60 animate-pulse" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[var(--background)] overflow-hidden flex flex-col">
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute top-[-20%] left-1/2 -translate-x-1/2 w-[100vw] h-[60vh] bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.03)_0%,transparent_60%)] blur-[80px]" />
      </div>

      <main className="relative z-10 flex-1 flex items-center justify-center px-4 sm:px-6 py-12">
        <div className="w-full max-w-lg">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-10"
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
            <h1 className="text-3xl sm:text-4xl font-semibold text-white mb-3">
              Branding Questionnaire
            </h1>
            <p className="text-white/40">
              7 quick sections. That&apos;s it.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <Card className="bg-white/[0.02] border-white/[0.06] p-6 rounded-xl">
              <div className="space-y-3 mb-6 text-sm text-white/50">
                <div className="flex items-center gap-3">
                  <span className="text-white/30">1.</span> Business name
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-white/30">2.</span> Logo style
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-white/30">3.</span> Colors (hex codes or describe)
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-white/30">4.</span> Typography
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-white/30">5.</span> Brand personality
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-white/30">6.</span> Inspiration
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-white/30">7.</span> Deliverables
                </div>
              </div>

              <Link href="/branding">
                <Button size="lg" className="w-full">
                  {hasSavedProgress ? "Continue" : "Start"}
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </Link>
            </Card>
          </motion.div>
        </div>
      </main>
    </div>
  );
}
