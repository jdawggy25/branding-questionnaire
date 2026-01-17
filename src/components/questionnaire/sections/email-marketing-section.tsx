"use client";

import { UseFormReturn } from "react-hook-form";
import { QuestionnaireData } from "@/lib/questionnaire-schema";
import { FormField } from "@/components/ui/form-field";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { CheckboxGroup } from "@/components/ui/checkbox-group";

interface SectionProps {
  form: UseFormReturn<QuestionnaireData>;
}

export function EmailMarketingSection({ form }: SectionProps) {
  const { register, watch, setValue } = form;

  return (
    <div className="space-y-6">
      <FormField label="Do you want to collect email addresses?">
        <Select
          value={watch("emailMarketing.wantsEmailCollection") || ""}
          onChange={(e) =>
            setValue("emailMarketing.wantsEmailCollection", e.target.value)
          }
        >
          <option value="">Select...</option>
          <option value="yes">Yes, very important</option>
          <option value="basic">Yes, basic collection</option>
          <option value="no">No</option>
        </Select>
      </FormField>

      {watch("emailMarketing.wantsEmailCollection") !== "no" && (
        <>
          <FormField label="Email Collection Methods">
            <CheckboxGroup
              options={[
                { value: "footer_form", label: "Footer signup form" },
                { value: "popup", label: "Popup/Modal" },
                { value: "exit_intent", label: "Exit intent popup" },
                { value: "slide_in", label: "Slide-in form" },
                { value: "checkout", label: "At checkout" },
                { value: "account_creation", label: "Account creation" },
                { value: "landing_pages", label: "Landing pages" },
              ]}
              value={watch("emailMarketing.emailCollectionMethods") || []}
              onChange={(values) =>
                setValue("emailMarketing.emailCollectionMethods", values)
              }
              columns={2}
            />
          </FormField>

          <FormField label="Signup Incentive">
            <Select
              value={watch("emailMarketing.emailIncentive") || ""}
              onChange={(e) =>
                setValue("emailMarketing.emailIncentive", e.target.value)
              }
            >
              <option value="">Select...</option>
              <option value="none">No incentive</option>
              <option value="percent_off">Percentage off first order</option>
              <option value="dollar_off">Dollar amount off</option>
              <option value="free_shipping">Free shipping</option>
              <option value="free_gift">Free gift</option>
              <option value="early_access">Early access to sales</option>
            </Select>
          </FormField>

          {watch("emailMarketing.emailIncentive") &&
            watch("emailMarketing.emailIncentive") !== "none" && (
              <FormField label="Incentive Amount/Details">
                <Input
                  placeholder="10%, $5, etc."
                  {...register("emailMarketing.emailIncentiveAmount")}
                />
              </FormField>
            )}
        </>
      )}

      <FormField label="Email Marketing Platform">
        <Select
          value={watch("emailMarketing.emailPlatform") || ""}
          onChange={(e) =>
            setValue("emailMarketing.emailPlatform", e.target.value)
          }
        >
          <option value="">Select...</option>
          <option value="klaviyo">Klaviyo</option>
          <option value="mailchimp">Mailchimp</option>
          <option value="omnisend">Omnisend</option>
          <option value="convertkit">ConvertKit</option>
          <option value="constant_contact">Constant Contact</option>
          <option value="none">Don't have one yet</option>
          <option value="other">Other</option>
        </Select>
      </FormField>

      <FormField label="Do you need help setting up email marketing?">
        <Select
          value={watch("emailMarketing.needsEmailSetupHelp") || ""}
          onChange={(e) =>
            setValue("emailMarketing.needsEmailSetupHelp", e.target.value)
          }
        >
          <option value="">Select...</option>
          <option value="full_setup">Yes, full setup and integration</option>
          <option value="integration_only">Integration only</option>
          <option value="no">No, I'll handle it</option>
        </Select>
      </FormField>

      <FormField label="Email Automations You Want">
        <CheckboxGroup
          options={[
            { value: "welcome", label: "Welcome series" },
            { value: "abandoned_cart", label: "Abandoned cart" },
            { value: "browse_abandon", label: "Browse abandonment" },
            { value: "post_purchase", label: "Post-purchase follow-up" },
            { value: "review_request", label: "Review request" },
            { value: "win_back", label: "Win-back campaign" },
            { value: "birthday", label: "Birthday emails" },
            { value: "back_in_stock", label: "Back in stock alerts" },
            { value: "price_drop", label: "Price drop alerts" },
          ]}
          value={watch("emailMarketing.emailAutomations") || []}
          onChange={(values) =>
            setValue("emailMarketing.emailAutomations", values)
          }
          columns={2}
        />
      </FormField>
    </div>
  );
}
