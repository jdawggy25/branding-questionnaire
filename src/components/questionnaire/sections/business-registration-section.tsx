"use client";

import { UseFormReturn } from "react-hook-form";
import { QuestionnaireData } from "@/lib/questionnaire-schema";
import { FormField } from "@/components/ui/form-field";
import { Select } from "@/components/ui/select";
import { CheckboxGroup } from "@/components/ui/checkbox-group";

interface SectionProps {
  form: UseFormReturn<QuestionnaireData>;
}

export function BusinessRegistrationSection({ form }: SectionProps) {
  const { watch, setValue } = form;

  return (
    <div className="space-y-6">
      <FormField label="Is your business officially registered?">
        <Select
          value={watch("businessRegistration.businessRegistered") || ""}
          onChange={(e) =>
            setValue("businessRegistration.businessRegistered", e.target.value)
          }
        >
          <option value="">Select...</option>
          <option value="yes">Yes</option>
          <option value="in_progress">In progress</option>
          <option value="no">No, operating as individual</option>
        </Select>
      </FormField>

      <FormField label="Do you have an EIN (Employer Identification Number)?">
        <Select
          value={watch("businessRegistration.hasEin") || ""}
          onChange={(e) =>
            setValue("businessRegistration.hasEin", e.target.value)
          }
        >
          <option value="">Select...</option>
          <option value="yes">Yes</option>
          <option value="in_progress">Applied, waiting</option>
          <option value="no">No</option>
          <option value="not_applicable">Not applicable (outside US)</option>
        </Select>
      </FormField>

      <FormField label="Do you have a business bank account?">
        <Select
          value={watch("businessRegistration.hasBusinessBankAccount") || ""}
          onChange={(e) =>
            setValue(
              "businessRegistration.hasBusinessBankAccount",
              e.target.value
            )
          }
        >
          <option value="">Select...</option>
          <option value="yes">Yes</option>
          <option value="opening_soon">Opening soon</option>
          <option value="no">No, using personal account</option>
        </Select>
      </FormField>

      <FormField label="Do you have business insurance?">
        <Select
          value={watch("businessRegistration.hasBusinessInsurance") || ""}
          onChange={(e) =>
            setValue(
              "businessRegistration.hasBusinessInsurance",
              e.target.value
            )
          }
        >
          <option value="">Select...</option>
          <option value="yes">Yes</option>
          <option value="looking">Looking into it</option>
          <option value="no">No</option>
        </Select>
      </FormField>

      <div className="pt-4 border-t border-[var(--border)]">
        <h3 className="text-lg font-medium text-[var(--foreground)] mb-4">
          Industry Regulations
        </h3>

        <FormField label="Industry-Specific Regulations">
          <CheckboxGroup
            options={[
              { value: "fda", label: "FDA regulations (food, supplements, cosmetics)" },
              { value: "cpsc", label: "CPSC (consumer product safety)" },
              { value: "ftc", label: "FTC (advertising, marketing)" },
              { value: "hipaa", label: "HIPAA (health information)" },
              { value: "coppa", label: "COPPA (children's products)" },
              { value: "alcohol", label: "Alcohol regulations" },
              { value: "tobacco", label: "Tobacco/vape regulations" },
              { value: "firearms", label: "Firearms regulations" },
              { value: "none", label: "None / Not sure" },
            ]}
            value={watch("industryCompliance.industryRegulations") || []}
            onChange={(values) =>
              setValue("industryCompliance.industryRegulations", values)
            }
            columns={2}
          />
        </FormField>

        <FormField label="Do you sell regulated products?" className="mt-4">
          <CheckboxGroup
            options={[
              { value: "food", label: "Food products" },
              { value: "supplements", label: "Supplements" },
              { value: "cosmetics", label: "Cosmetics/skincare" },
              { value: "cbd", label: "CBD/hemp products" },
              { value: "childrens", label: "Children's products" },
              { value: "hazmat", label: "Hazardous materials" },
              { value: "none", label: "No regulated products" },
            ]}
            value={watch("industryCompliance.regulatedProducts") || []}
            onChange={(values) =>
              setValue("industryCompliance.regulatedProducts", values)
            }
            columns={2}
          />
        </FormField>
      </div>

      <div className="pt-4 border-t border-[var(--border)]">
        <h3 className="text-lg font-medium text-[var(--foreground)] mb-4">
          Privacy & Data Protection
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <FormField label="Sell to Europe? (GDPR)">
            <Select
              value={watch("privacyCompliance.sellsToEurope") || ""}
              onChange={(e) =>
                setValue("privacyCompliance.sellsToEurope", e.target.value)
              }
            >
              <option value="">Select...</option>
              <option value="yes">Yes</option>
              <option value="no">No</option>
              <option value="maybe">Maybe in future</option>
            </Select>
          </FormField>

          <FormField label="Sell to California? (CCPA)">
            <Select
              value={watch("privacyCompliance.sellsToCalifornia") || ""}
              onChange={(e) =>
                setValue("privacyCompliance.sellsToCalifornia", e.target.value)
              }
            >
              <option value="">Select...</option>
              <option value="yes">Yes</option>
              <option value="no">No</option>
              <option value="maybe">Maybe in future</option>
            </Select>
          </FormField>

          <FormField label="Sell to Canada? (PIPEDA)">
            <Select
              value={watch("privacyCompliance.sellsToCanada") || ""}
              onChange={(e) =>
                setValue("privacyCompliance.sellsToCanada", e.target.value)
              }
            >
              <option value="">Select...</option>
              <option value="yes">Yes</option>
              <option value="no">No</option>
              <option value="maybe">Maybe in future</option>
            </Select>
          </FormField>
        </div>

        <FormField label="Data Protection Features Needed" className="mt-4">
          <CheckboxGroup
            options={[
              { value: "cookie_consent", label: "Cookie consent banner" },
              { value: "data_request", label: "Customer data request handling" },
              { value: "data_deletion", label: "Data deletion requests" },
              { value: "privacy_policy", label: "Privacy policy page" },
              { value: "opt_out", label: "Marketing opt-out" },
              { value: "age_gate", label: "Age verification" },
            ]}
            value={watch("privacyCompliance.dataProtectionFeatures") || []}
            onChange={(values) =>
              setValue("privacyCompliance.dataProtectionFeatures", values)
            }
            columns={2}
          />
        </FormField>
      </div>
    </div>
  );
}
