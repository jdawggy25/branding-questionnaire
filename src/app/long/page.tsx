"use client";

import { useState, useEffect, useCallback } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Save, Send, Check, Sparkles, Menu, X } from "lucide-react";
import Image from "next/image";

import { questionnaireSchema, QuestionnaireData, defaultQuestionnaireValues } from "@/lib/questionnaire-schema";
import { questionnairePages, totalPages } from "@/lib/questionnaire-pages";
import { useQuestionnaireStorage } from "@/lib/use-questionnaire-storage";
import { SectionRenderer } from "@/components/questionnaire/section-renderer";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Card } from "@/components/ui/card";

export default function Home() {
  const [currentPage, setCurrentPage] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [saveMessage, setSaveMessage] = useState<string | null>(null);
  const [isNavOpen, setIsNavOpen] = useState(false);

  const {
    loadSavedData,
    saveData,
    loadCurrentPage,
    saveCurrentPage,
    clearData,
  } = useQuestionnaireStorage("full");

  const form = useForm<QuestionnaireData>({
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    resolver: zodResolver(questionnaireSchema) as any,
    defaultValues: defaultQuestionnaireValues,
  });

  // Load saved data on mount
  useEffect(() => {
    const savedData = loadSavedData();
    const savedPage = loadCurrentPage();

    form.reset(savedData);
    setCurrentPage(savedPage);
    setIsLoading(false);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Auto-save on form changes (debounced)
  useEffect(() => {
    if (isLoading) return;

    const subscription = form.watch((data) => {
      saveData(data as QuestionnaireData);
    });

    return () => subscription.unsubscribe();
  }, [form, saveData, isLoading]);

  // Save current page when it changes
  useEffect(() => {
    if (!isLoading) {
      saveCurrentPage(currentPage);
    }
  }, [currentPage, saveCurrentPage, isLoading]);

  const currentPageData = questionnairePages[currentPage];
  const progress = ((currentPage + 1) / totalPages) * 100;

  const goToNextPage = useCallback(() => {
    if (currentPage < totalPages - 1) {
      setCurrentPage((prev) => prev + 1);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }, [currentPage]);

  const goToPrevPage = useCallback(() => {
    if (currentPage > 0) {
      setCurrentPage((prev) => prev - 1);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }, [currentPage]);

  const goToPage = useCallback((pageIndex: number) => {
    setCurrentPage(pageIndex);
    setIsNavOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  // Group pages by part for navigation
  const pagesByPart = questionnairePages.reduce((acc, page, index) => {
    const partKey = `Part ${page.part}: ${page.partTitle}`;
    if (!acc[partKey]) {
      acc[partKey] = [];
    }
    acc[partKey].push({ ...page, index });
    return acc;
  }, {} as Record<string, (typeof questionnairePages[0] & { index: number })[]>);

  const handleManualSave = useCallback(() => {
    saveData(form.getValues());
    setSaveMessage("Progress saved!");
    setTimeout(() => setSaveMessage(null), 2000);
  }, [form, saveData]);

  const handleSubmit = async () => {
    setIsSubmitting(true);

    try {
      const data = form.getValues();

      const response = await fetch("/api/submit-questionnaire", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ ...data, questionnaireType: "full" }),
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        console.error("Validation errors:", errorData);

        if (errorData.details) {
          // Show specific validation errors
          const errorMessages = errorData.details
            .map((issue: { path: string[]; message: string }) =>
              `${issue.path.join(".")}: ${issue.message}`
            )
            .join("\n");
          alert(`Please fix the following errors:\n\n${errorMessages}`);
        } else {
          alert(errorData.error || "Failed to submit questionnaire. Please try again.");
        }
        return;
      }

      setSubmitSuccess(true);
      clearData();
    } catch (error) {
      console.error("Submission error:", error);
      alert("There was an error submitting your questionnaire. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleStartNew = () => {
    setSubmitSuccess(false);
    setCurrentPage(0);
    form.reset(defaultQuestionnaireValues);
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[var(--background)]">
        {/* Background Effects */}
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

  if (submitSuccess) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4 bg-[var(--background)] relative overflow-hidden safe-area-inset">
        {/* Background Effects */}
        <div className="fixed inset-0 pointer-events-none">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.03)_0%,transparent_70%)]" />
          <div className="absolute inset-0 noise-overlay opacity-[0.02]" />
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="relative z-10 w-full max-w-lg"
        >
          <Card className="bg-white/[0.02] backdrop-blur-xl border-white/[0.08] p-6 sm:p-12 text-center">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
              className="w-16 h-16 sm:w-24 sm:h-24 bg-white/[0.05] border border-white/10 rounded-full flex items-center justify-center mx-auto mb-6 sm:mb-8"
            >
              <Check className="w-7 h-7 sm:w-10 sm:h-10 text-white" />
            </motion.div>

            <h1 className="text-2xl sm:text-4xl font-semibold text-white mb-3 sm:mb-4 tracking-tight">
              Submission Received
            </h1>
            <p className="text-white/40 mb-8 sm:mb-10 text-base sm:text-lg leading-relaxed">
              Thank you for completing the questionnaire. We&apos;ll review your responses and get back to you soon.
            </p>

            <Button
              size="lg"
              className="w-full sm:text-lg"
              onClick={handleStartNew}
            >
              Start New Questionnaire
            </Button>
          </Card>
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

      {/* Progress Header */}
      <header className="sticky top-0 z-50 border-b border-white/[0.06] bg-black/60 backdrop-blur-xl safe-area-inset">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-3 sm:py-4">
          <div className="flex items-center justify-between mb-2 gap-3">
            <button
              onClick={() => setIsNavOpen(true)}
              className="flex-shrink-0 p-2 -ml-2 rounded-lg hover:bg-white/[0.05] transition-colors"
              aria-label="Open navigation"
            >
              <Menu className="w-5 h-5 text-white/60" />
            </button>
            <div className="min-w-0 flex-1 text-center">
              <Image
                src="/wide-logo.png"
                alt="ComCreate"
                width={120}
                height={15}
                className="mx-auto mb-1"
              />
              <h2 className="text-xs sm:text-sm text-white/60 font-medium truncate">
                {currentPageData.title}
              </h2>
            </div>
            <div className="text-right flex-shrink-0">
              <span className="text-xl sm:text-2xl font-semibold text-white font-mono">{Math.round(progress)}%</span>
            </div>
          </div>
          <Progress value={progress} className="h-1 bg-white/[0.06]" />
        </div>
      </header>

      {/* Navigation Sidebar */}
      <AnimatePresence>
        {isNavOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[60]"
              onClick={() => setIsNavOpen(false)}
            />
            {/* Sidebar */}
            <motion.div
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              className="fixed left-0 top-0 bottom-0 w-full max-w-sm bg-[#0a0a0a] border-r border-white/[0.08] z-[70] overflow-hidden flex flex-col"
            >
              {/* Sidebar Header */}
              <div className="flex items-center justify-between p-4 border-b border-white/[0.08]">
                <h3 className="text-lg font-semibold text-white">Sections</h3>
                <button
                  onClick={() => setIsNavOpen(false)}
                  className="p-2 rounded-lg hover:bg-white/[0.05] transition-colors"
                  aria-label="Close navigation"
                >
                  <X className="w-5 h-5 text-white/60" />
                </button>
              </div>
              {/* Sidebar Content */}
              <div className="flex-1 overflow-y-auto p-4 space-y-4">
                {Object.entries(pagesByPart).map(([partTitle, pages]) => (
                  <div key={partTitle}>
                    <h4 className="text-xs font-mono uppercase tracking-widest text-white/40 mb-2 px-2">
                      {partTitle}
                    </h4>
                    <div className="space-y-1">
                      {pages.map((page) => (
                        <button
                          key={page.id}
                          onClick={() => goToPage(page.index)}
                          className={`w-full text-left px-3 py-2.5 rounded-lg transition-all text-sm ${
                            page.index === currentPage
                              ? "bg-white/[0.1] text-white font-medium"
                              : "text-white/60 hover:bg-white/[0.05] hover:text-white/80"
                          }`}
                        >
                          <span className="flex items-center gap-3">
                            <span className="w-6 h-6 flex items-center justify-center rounded-md bg-white/[0.05] text-xs font-mono text-white/40">
                              {page.index + 1}
                            </span>
                            {page.title}
                          </span>
                        </button>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
              {/* Sidebar Footer */}
              <div className="p-4 border-t border-white/[0.08]">
                <div className="text-xs text-white/40 text-center">
                  Page {currentPage + 1} of {totalPages}
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      <main className="relative z-10 flex-1 w-full max-w-4xl mx-auto px-4 sm:px-6 py-6 sm:py-12">
        <motion.div
          key={currentPage}
          initial={{ opacity: 0, y: 20, filter: "blur(10px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          {/* Form Header */}
          <div className="mb-6 sm:mb-8 text-center">
            <h1 className="text-2xl sm:text-4xl md:text-5xl font-semibold text-white mb-3 sm:mb-4 tracking-tight leading-tight">
              {currentPageData.title}
            </h1>
            <p className="text-base sm:text-lg text-white/40 max-w-2xl mx-auto leading-relaxed">
              {currentPageData.description}
            </p>
          </div>

          {/* Form Card */}
          <Card className="bg-white/[0.02] border-white/[0.06] backdrop-blur-sm p-4 sm:p-8 md:p-10 rounded-xl sm:rounded-2xl">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentPage}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
              >
                <SectionRenderer
                  section={currentPageData.section}
                  form={form}
                />
              </motion.div>
            </AnimatePresence>
          </Card>

          {/* Controls */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 mt-6 sm:mt-8 pt-4 sm:pt-6 border-t border-white/[0.06]">
            {/* Mobile: Back button on left, Save in middle on its own row */}
            <div className="flex items-center justify-between sm:justify-start gap-2 sm:gap-0 order-2 sm:order-1">
              <Button
                variant="ghost"
                size="md"
                onClick={goToPrevPage}
                disabled={currentPage === 0}
                className="flex-1 sm:flex-none"
              >
                <ChevronLeft className="w-5 h-5 mr-1 sm:mr-2" />
                <span className="sm:inline">Back</span>
              </Button>

              {/* Save button - visible on mobile in first row */}
              <Button
                variant="ghost"
                size="sm"
                onClick={handleManualSave}
                className="text-xs uppercase tracking-wider sm:hidden"
              >
                <Save className="w-3.5 h-3.5 mr-1.5" />
                {saveMessage || "Save"}
              </Button>
            </div>

            <div className="flex items-center justify-center sm:justify-end gap-3 sm:gap-4 order-1 sm:order-2">
              {/* Save button - hidden on mobile, shown on larger screens */}
              <Button
                variant="ghost"
                size="sm"
                onClick={handleManualSave}
                className="text-xs uppercase tracking-wider hidden sm:flex"
              >
                <Save className="w-3 h-3 mr-2" />
                {saveMessage || "Save"}
              </Button>

              {currentPage === totalPages - 1 ? (
                <Button
                  size="lg"
                  onClick={handleSubmit}
                  disabled={isSubmitting}
                  isLoading={isSubmitting}
                  className="flex-1 sm:flex-none"
                >
                  {!isSubmitting && "Submit"}
                  {!isSubmitting && <Send className="w-4 h-4 ml-2" />}
                </Button>
              ) : (
                <Button
                  size="lg"
                  onClick={goToNextPage}
                  className="flex-1 sm:flex-none"
                >
                  Continue
                  <ChevronRight className="w-4 h-4 ml-1" />
                </Button>
              )}
            </div>
          </div>
        </motion.div>
      </main>
    </div>
  );
}
