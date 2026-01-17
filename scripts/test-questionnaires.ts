/**
 * Test script to validate all questionnaire types
 * Run with: npx tsx scripts/test-questionnaires.ts
 */

import { z } from "zod";

// Import all schemas
import { questionnaireSchema, defaultQuestionnaireValues } from "../src/lib/questionnaire-schema";
import { shortQuestionnaireSchema, defaultShortQuestionnaireValues } from "../src/lib/short-questionnaire-schema";
import { portfolioSchema, defaultPortfolioValues } from "../src/lib/portfolio/portfolio-schema";
import { blogSchema, defaultBlogValues } from "../src/lib/blog/blog-schema";
import { saasSchema, defaultSaasValues } from "../src/lib/saas/saas-schema";
import { websiteSchema, defaultWebsiteValues } from "../src/lib/website/website-schema";

// Import all page configs
import { questionnairePages } from "../src/lib/questionnaire-pages";
import { shortQuestionnairePages } from "../src/lib/short-questionnaire-pages";
import { portfolioPages } from "../src/lib/portfolio/portfolio-pages";
import { blogPages } from "../src/lib/blog/blog-pages";
import { saasPages } from "../src/lib/saas/saas-pages";
import { websitePages } from "../src/lib/website/website-pages";

// Import types
import { websiteTypes, questionnaireConfigs } from "../src/lib/questionnaire-types";

// Colors for console output
const colors = {
  reset: "\x1b[0m",
  green: "\x1b[32m",
  red: "\x1b[31m",
  yellow: "\x1b[33m",
  blue: "\x1b[34m",
  dim: "\x1b[2m",
};

function log(message: string, color: string = colors.reset) {
  console.log(`${color}${message}${colors.reset}`);
}

function success(message: string) {
  log(`  ✓ ${message}`, colors.green);
}

function error(message: string) {
  log(`  ✗ ${message}`, colors.red);
}

function warn(message: string) {
  log(`  ⚠ ${message}`, colors.yellow);
}

function header(message: string) {
  console.log();
  log(`━━━ ${message} ━━━`, colors.blue);
}

// Test configuration
const testConfigs = [
  {
    name: "E-commerce (Full)",
    type: "ecommerce",
    schema: questionnaireSchema,
    defaults: defaultQuestionnaireValues,
    pages: questionnairePages,
  },
  {
    name: "Short",
    type: "short",
    schema: shortQuestionnaireSchema,
    defaults: defaultShortQuestionnaireValues,
    pages: shortQuestionnairePages,
  },
  {
    name: "Portfolio",
    type: "portfolio",
    schema: portfolioSchema,
    defaults: defaultPortfolioValues,
    pages: portfolioPages,
  },
  {
    name: "Blog",
    type: "blog",
    schema: blogSchema,
    defaults: defaultBlogValues,
    pages: blogPages,
  },
  {
    name: "SaaS",
    type: "saas",
    schema: saasSchema,
    defaults: defaultSaasValues,
    pages: saasPages,
  },
  {
    name: "Website",
    type: "website",
    schema: websiteSchema,
    defaults: defaultWebsiteValues,
    pages: websitePages,
  },
];

let totalTests = 0;
let passedTests = 0;
let failedTests = 0;

function test(name: string, fn: () => boolean): boolean {
  totalTests++;
  try {
    const result = fn();
    if (result) {
      passedTests++;
      success(name);
      return true;
    } else {
      failedTests++;
      error(name);
      return false;
    }
  } catch (e) {
    failedTests++;
    error(`${name}: ${e instanceof Error ? e.message : String(e)}`);
    return false;
  }
}

function runTests() {
  console.log();
  log("╔════════════════════════════════════════════════════════════╗", colors.blue);
  log("║           QUESTIONNAIRE SYSTEM TEST SUITE                  ║", colors.blue);
  log("╚════════════════════════════════════════════════════════════╝", colors.blue);

  // Test 1: Verify all website types are configured
  header("Website Types Configuration");

  test("All website types have configs", () => {
    return websiteTypes.every((type) => {
      const config = questionnaireConfigs[type];
      return config && config.label && config.description && config.estimatedTime && config.icon;
    });
  });

  test("Website types array has 5 types", () => {
    return websiteTypes.length === 5;
  });

  // Test each questionnaire type
  for (const config of testConfigs) {
    header(`${config.name} Questionnaire`);

    // Test that defaults have correct structure (required fields are empty - users fill them)
    test("Default values have valid structure (empty required fields expected)", () => {
      const result = config.schema.safeParse(config.defaults);
      if (!result.success) {
        // Check if only contactInfo required fields are failing (expected)
        const expectedErrors = result.error.issues.filter(
          (issue) =>
            issue.path[0] === "contactInfo" &&
            ["fullName", "businessName", "businessEmail"].includes(String(issue.path[1]))
        );
        // If all errors are expected contactInfo errors, that's fine
        if (expectedErrors.length === result.error.issues.length) {
          return true;
        }
        // Unexpected errors
        const unexpectedErrors = result.error.issues.filter(
          (issue) =>
            !(issue.path[0] === "contactInfo" &&
              ["fullName", "businessName", "businessEmail"].includes(String(issue.path[1])))
        );
        console.log(colors.dim, "    Unexpected errors:", JSON.stringify(unexpectedErrors, null, 2), colors.reset);
        return false;
      }
      return true;
    });

    // Test that all page sections exist in schema
    test("All page sections exist in schema/defaults", () => {
      const defaultKeys = Object.keys(config.defaults);
      const missingSections: string[] = [];

      for (const page of config.pages) {
        if (!defaultKeys.includes(page.section)) {
          missingSections.push(page.section);
        }
      }

      if (missingSections.length > 0) {
        console.log(colors.dim, "    Missing sections:", missingSections.join(", "), colors.reset);
        return false;
      }
      return true;
    });

    // Test page structure
    test("All pages have required fields", () => {
      return config.pages.every((page) => {
        return page.id && page.title && page.section && page.part && page.partTitle && page.description;
      });
    });

    // Test page parts are sequential
    test("Page parts are numbered correctly", () => {
      const parts = [...new Set(config.pages.map((p) => p.part))].sort((a, b) => a - b);
      for (let i = 0; i < parts.length; i++) {
        if (parts[i] !== i + 1) {
          console.log(colors.dim, `    Expected part ${i + 1}, got ${parts[i]}`, colors.reset);
          return false;
        }
      }
      return true;
    });

    // Test with filled contact info (required fields)
    test("Schema validates with required fields filled", () => {
      const testData = {
        ...config.defaults,
        contactInfo: {
          ...config.defaults.contactInfo,
          fullName: "Test User",
          businessName: "Test Business",
          businessEmail: "test@example.com",
        },
      };
      const result = config.schema.safeParse(testData);
      if (!result.success) {
        console.log(colors.dim, "    Errors:", JSON.stringify(result.error.issues, null, 2), colors.reset);
      }
      return result.success;
    });

    // Count pages and sections
    const uniqueSections = [...new Set(config.pages.map((p) => p.section))];
    const maxPart = Math.max(...config.pages.map((p) => p.part));
    log(`  ${colors.dim}Pages: ${config.pages.length} | Sections: ${uniqueSections.length} | Parts: ${maxPart}${colors.reset}`);
  }

  // Test API submission simulation
  header("API Submission Simulation");

  for (const config of testConfigs) {
    test(`${config.name} submission payload is valid`, () => {
      const payload = {
        ...config.defaults,
        contactInfo: {
          ...config.defaults.contactInfo,
          fullName: "Test User",
          businessName: "Test Business",
          businessEmail: "test@example.com",
        },
        questionnaireType: config.type,
      };

      // Validate the payload matches expected structure
      const result = config.schema.safeParse(payload);
      return result.success;
    });
  }

  // Test cross-type consistency
  header("Cross-Type Consistency");

  test("All types share contactInfo section", () => {
    return testConfigs.every((config) => {
      return "contactInfo" in config.defaults;
    });
  });

  test("All contactInfo sections have required fields", () => {
    const requiredFields = ["fullName", "businessName", "businessEmail"];
    return testConfigs.every((config) => {
      const contactInfo = config.defaults.contactInfo as Record<string, unknown>;
      return requiredFields.every((field) => field in contactInfo);
    });
  });

  // Summary
  console.log();
  log("════════════════════════════════════════════════════════════", colors.blue);
  console.log();

  if (failedTests === 0) {
    log(`  All ${totalTests} tests passed!`, colors.green);
  } else {
    log(`  ${passedTests}/${totalTests} tests passed`, passedTests === totalTests ? colors.green : colors.yellow);
    log(`  ${failedTests} tests failed`, colors.red);
  }

  console.log();

  // Exit with error code if any tests failed
  process.exit(failedTests > 0 ? 1 : 0);
}

runTests();
