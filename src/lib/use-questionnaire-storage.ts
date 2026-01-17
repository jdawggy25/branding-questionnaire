"use client";

import { useCallback, useMemo } from "react";
import { QuestionnaireData, defaultQuestionnaireValues } from "./questionnaire-schema";
import { ShortQuestionnaireData, defaultShortQuestionnaireValues } from "./short-questionnaire-schema";
import { PortfolioData, defaultPortfolioValues } from "./portfolio/portfolio-schema";
import { BlogData, defaultBlogValues } from "./blog/blog-schema";
import { SaasData, defaultSaasValues } from "./saas/saas-schema";
import { WebsiteData, defaultWebsiteValues } from "./website/website-schema";
import { BrandingData, defaultBrandingValues } from "./branding/branding-schema";
import { QuestionnaireType } from "./questionnaire-types";

export type { QuestionnaireType } from "./questionnaire-types";

const getStorageKey = (type: QuestionnaireType) => `comcreate-questionnaire-${type}-data`;
const getPageKey = (type: QuestionnaireType) => `comcreate-questionnaire-${type}-page`;

// Type mapping for questionnaire types
type QuestionnaireDataMap = {
  full: QuestionnaireData;
  short: ShortQuestionnaireData;
  ecommerce: QuestionnaireData;
  portfolio: PortfolioData;
  blog: BlogData;
  saas: SaasData;
  website: WebsiteData;
  branding: BrandingData;
};

// Default values mapping
const defaultValuesMap: Record<QuestionnaireType, unknown> = {
  full: defaultQuestionnaireValues,
  short: defaultShortQuestionnaireValues,
  ecommerce: defaultQuestionnaireValues,
  portfolio: defaultPortfolioValues,
  blog: defaultBlogValues,
  saas: defaultSaasValues,
  website: defaultWebsiteValues,
  branding: defaultBrandingValues,
};

export function useQuestionnaireStorage<T extends QuestionnaireType>(type: T) {
  const STORAGE_KEY = useMemo(() => getStorageKey(type), [type]);
  const CURRENT_PAGE_KEY = useMemo(() => getPageKey(type), [type]);

  const defaultValues = useMemo(() => defaultValuesMap[type], [type]);

  // Load saved data from localStorage
  const loadSavedData = useCallback((): QuestionnaireDataMap[T] => {
    if (typeof window === "undefined") {
      return defaultValues as QuestionnaireDataMap[T];
    }

    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        return deepMerge(defaultValues as Record<string, unknown>, parsed) as QuestionnaireDataMap[T];
      }
    } catch (error) {
      console.error("Error loading questionnaire data:", error);
    }

    return defaultValues as QuestionnaireDataMap[T];
  }, [STORAGE_KEY, defaultValues]);

  // Save data to localStorage
  const saveData = useCallback((data: QuestionnaireDataMap[T]) => {
    if (typeof window === "undefined") return;

    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    } catch (error) {
      console.error("Error saving questionnaire data:", error);
    }
  }, [STORAGE_KEY]);

  // Load current page
  const loadCurrentPage = useCallback((): number => {
    if (typeof window === "undefined") return 0;

    try {
      const saved = localStorage.getItem(CURRENT_PAGE_KEY);
      if (saved) {
        const page = parseInt(saved, 10);
        return isNaN(page) ? 0 : page;
      }
    } catch (error) {
      console.error("Error loading current page:", error);
    }

    return 0;
  }, [CURRENT_PAGE_KEY]);

  // Save current page
  const saveCurrentPage = useCallback((page: number) => {
    if (typeof window === "undefined") return;

    try {
      localStorage.setItem(CURRENT_PAGE_KEY, page.toString());
    } catch (error) {
      console.error("Error saving current page:", error);
    }
  }, [CURRENT_PAGE_KEY]);

  // Clear all saved data
  const clearData = useCallback(() => {
    if (typeof window === "undefined") return;

    try {
      localStorage.removeItem(STORAGE_KEY);
      localStorage.removeItem(CURRENT_PAGE_KEY);
    } catch (error) {
      console.error("Error clearing questionnaire data:", error);
    }
  }, [STORAGE_KEY, CURRENT_PAGE_KEY]);

  // Check if there's saved progress
  const hasSavedProgress = useCallback((): boolean => {
    if (typeof window === "undefined") return false;

    try {
      return localStorage.getItem(STORAGE_KEY) !== null;
    } catch {
      return false;
    }
  }, [STORAGE_KEY]);

  return {
    loadSavedData,
    saveData,
    loadCurrentPage,
    saveCurrentPage,
    clearData,
    hasSavedProgress,
  };
}

// Utility to check saved progress for a specific type (for use in landing page)
export function checkSavedProgress(type: QuestionnaireType): boolean {
  if (typeof window === "undefined") return false;

  try {
    return localStorage.getItem(getStorageKey(type)) !== null;
  } catch {
    return false;
  }
}

// Deep merge helper for combining saved data with defaults
function deepMerge<T extends Record<string, unknown>>(target: T, source: Partial<T>): T {
  const output = { ...target };

  for (const key in source) {
    if (Object.prototype.hasOwnProperty.call(source, key)) {
      const sourceValue = source[key];
      const targetValue = target[key];

      if (
        sourceValue &&
        typeof sourceValue === "object" &&
        !Array.isArray(sourceValue) &&
        targetValue &&
        typeof targetValue === "object" &&
        !Array.isArray(targetValue)
      ) {
        (output as Record<string, unknown>)[key] = deepMerge(
          targetValue as Record<string, unknown>,
          sourceValue as Record<string, unknown>
        );
      } else {
        (output as Record<string, unknown>)[key] = sourceValue;
      }
    }
  }

  return output;
}
