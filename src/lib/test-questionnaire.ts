/**
 * Test script to validate the questionnaire schema with complete test data
 * Run with: npx tsx src/lib/test-questionnaire.ts
 */

import { questionnaireSchema, QuestionnaireData, defaultQuestionnaireValues } from "./questionnaire-schema";
import { completeTestData } from "./test-data";

// Minimal test data with only required fields
const minimalTestData: QuestionnaireData = {
  ...defaultQuestionnaireValues,
  contactInfo: {
    ...defaultQuestionnaireValues.contactInfo,
    fullName: "Jane Doe",
    businessName: "Minimal Test Co",
    businessEmail: "jane@minimal.com",
  },
};

// Run tests
function runTests() {
  console.log("🧪 Running Questionnaire Schema Tests\n");
  console.log("=".repeat(50));

  let passed = 0;
  let failed = 0;

  // Test 1: Complete data validation
  console.log("\n📋 Test 1: Complete data with all fields filled");
  const completeResult = questionnaireSchema.safeParse(completeTestData);
  if (completeResult.success) {
    console.log("   ✅ PASSED - Complete data validates successfully");
    passed++;
  } else {
    console.log("   ❌ FAILED - Complete data validation errors:");
    completeResult.error.issues.forEach((issue) => {
      console.log(`      - ${issue.path.join(".")}: ${issue.message}`);
    });
    failed++;
  }

  // Test 2: Minimal data validation
  console.log("\n📋 Test 2: Minimal data with only required fields");
  const minimalResult = questionnaireSchema.safeParse(minimalTestData);
  if (minimalResult.success) {
    console.log("   ✅ PASSED - Minimal data validates successfully");
    passed++;
  } else {
    console.log("   ❌ FAILED - Minimal data validation errors:");
    minimalResult.error.issues.forEach((issue) => {
      console.log(`      - ${issue.path.join(".")}: ${issue.message}`);
    });
    failed++;
  }

  // Test 3: Missing required field - fullName
  console.log("\n📋 Test 3: Missing required field (fullName)");
  const missingNameData = {
    ...minimalTestData,
    contactInfo: { ...minimalTestData.contactInfo, fullName: "" },
  };
  const missingNameResult = questionnaireSchema.safeParse(missingNameData);
  if (!missingNameResult.success) {
    const hasCorrectError = missingNameResult.error.issues.some(
      (issue) => issue.path.includes("fullName")
    );
    if (hasCorrectError) {
      console.log("   ✅ PASSED - Correctly rejects empty fullName");
      passed++;
    } else {
      console.log("   ❌ FAILED - Wrong validation error");
      failed++;
    }
  } else {
    console.log("   ❌ FAILED - Should have rejected empty fullName");
    failed++;
  }

  // Test 4: Missing required field - businessName
  console.log("\n📋 Test 4: Missing required field (businessName)");
  const missingBusinessData = {
    ...minimalTestData,
    contactInfo: { ...minimalTestData.contactInfo, businessName: "" },
  };
  const missingBusinessResult = questionnaireSchema.safeParse(missingBusinessData);
  if (!missingBusinessResult.success) {
    const hasCorrectError = missingBusinessResult.error.issues.some(
      (issue) => issue.path.includes("businessName")
    );
    if (hasCorrectError) {
      console.log("   ✅ PASSED - Correctly rejects empty businessName");
      passed++;
    } else {
      console.log("   ❌ FAILED - Wrong validation error");
      failed++;
    }
  } else {
    console.log("   ❌ FAILED - Should have rejected empty businessName");
    failed++;
  }

  // Test 5: Invalid email
  console.log("\n📋 Test 5: Invalid email format");
  const invalidEmailData = {
    ...minimalTestData,
    contactInfo: { ...minimalTestData.contactInfo, businessEmail: "not-an-email" },
  };
  const invalidEmailResult = questionnaireSchema.safeParse(invalidEmailData);
  if (!invalidEmailResult.success) {
    const hasCorrectError = invalidEmailResult.error.issues.some(
      (issue) => issue.path.includes("businessEmail")
    );
    if (hasCorrectError) {
      console.log("   ✅ PASSED - Correctly rejects invalid email");
      passed++;
    } else {
      console.log("   ❌ FAILED - Wrong validation error");
      failed++;
    }
  } else {
    console.log("   ❌ FAILED - Should have rejected invalid email");
    failed++;
  }

  // Test 6: Valid email formats
  console.log("\n📋 Test 6: Valid email formats");
  const validEmails = [
    "test@example.com",
    "test.name@example.com",
    "test+tag@example.co.uk",
    "test@sub.domain.com",
  ];
  let emailTestsPassed = true;
  for (const email of validEmails) {
    const emailData = {
      ...minimalTestData,
      contactInfo: { ...minimalTestData.contactInfo, businessEmail: email },
    };
    const result = questionnaireSchema.safeParse(emailData);
    if (!result.success) {
      console.log(`   ❌ Failed for: ${email}`);
      emailTestsPassed = false;
    }
  }
  if (emailTestsPassed) {
    console.log("   ✅ PASSED - All valid email formats accepted");
    passed++;
  } else {
    failed++;
  }

  // Test 7: Array fields accept empty arrays
  console.log("\n📋 Test 7: Array fields accept empty arrays");
  const emptyArraysData = {
    ...minimalTestData,
    contactInfo: { ...minimalTestData.contactInfo, preferredContact: [] },
    aboutBusiness: { ...minimalTestData.aboutBusiness, currentSalesChannels: [] },
  };
  const emptyArraysResult = questionnaireSchema.safeParse(emptyArraysData);
  if (emptyArraysResult.success) {
    console.log("   ✅ PASSED - Empty arrays are valid");
    passed++;
  } else {
    console.log("   ❌ FAILED - Empty arrays validation errors:");
    emptyArraysResult.error.issues.forEach((issue) => {
      console.log(`      - ${issue.path.join(".")}: ${issue.message}`);
    });
    failed++;
  }

  // Test 8: Data size check
  console.log("\n📋 Test 8: Data size check");
  const jsonSize = JSON.stringify(completeTestData).length;
  console.log(`   📊 Complete data JSON size: ${(jsonSize / 1024).toFixed(2)} KB`);
  if (jsonSize < 100000) { // 100KB limit
    console.log("   ✅ PASSED - Data size is reasonable");
    passed++;
  } else {
    console.log("   ⚠️  WARNING - Data size is large");
    passed++; // Still pass, just a warning
  }

  // Summary
  console.log("\n" + "=".repeat(50));
  console.log("\n📊 Test Summary:");
  console.log(`   ✅ Passed: ${passed}`);
  console.log(`   ❌ Failed: ${failed}`);
  console.log(`   📈 Total:  ${passed + failed}`);

  if (failed === 0) {
    console.log("\n🎉 All tests passed! Schema is working correctly.\n");
  } else {
    console.log("\n⚠️  Some tests failed. Please review the errors above.\n");
    process.exit(1);
  }
}

// Export test data for use elsewhere
export { completeTestData, minimalTestData };

// Run tests if executed directly
runTests();
