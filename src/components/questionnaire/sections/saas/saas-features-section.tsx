"use client";

import { UseFormReturn } from "react-hook-form";
import { SaasData } from "@/lib/saas/saas-schema";
import { FormField } from "@/components/ui/form-field";
import { Select } from "@/components/ui/select";
import { CheckboxGroup } from "@/components/ui/checkbox-group";

interface SectionProps {
  form: UseFormReturn<SaasData>;
}

export function SaasFeaturesSection({ form }: SectionProps) {
  const { register, watch, setValue } = form;

  return (
    <div className="space-y-6">
      <FormField label="Does your product have an API?">
        <Select {...register("saasFeatures.hasApi")}>
          <option value="">Select...</option>
          <option value="yes">Yes, public API</option>
          <option value="internal">Internal API only</option>
          <option value="planned">Planning to add</option>
          <option value="no">No</option>
        </Select>
      </FormField>

      {watch("saasFeatures.hasApi") === "yes" && (
        <FormField label="Need API documentation section?">
          <Select {...register("saasFeatures.apiDocumentation")}>
            <option value="">Select...</option>
            <option value="yes">Yes, full docs section</option>
            <option value="external">Link to external docs</option>
            <option value="no">No</option>
          </Select>
        </FormField>
      )}

      <FormField label="Integrations to highlight">
        <CheckboxGroup
          options={[
            { value: "slack", label: "Slack" },
            { value: "zapier", label: "Zapier" },
            { value: "salesforce", label: "Salesforce" },
            { value: "hubspot", label: "HubSpot" },
            { value: "google", label: "Google Workspace" },
            { value: "microsoft", label: "Microsoft 365" },
            { value: "jira", label: "Jira" },
            { value: "stripe", label: "Stripe" },
            { value: "other", label: "Other integrations" },
          ]}
          value={watch("saasFeatures.integrations") || []}
          onChange={(values) => setValue("saasFeatures.integrations", values)}
          columns={3}
        />
      </FormField>

      <FormField label="Security features to highlight">
        <CheckboxGroup
          options={[
            { value: "sso", label: "SSO / SAML" },
            { value: "soc2", label: "SOC 2 compliant" },
            { value: "gdpr", label: "GDPR compliant" },
            { value: "hipaa", label: "HIPAA compliant" },
            { value: "encryption", label: "End-to-end encryption" },
            { value: "2fa", label: "Two-factor auth" },
            { value: "audit", label: "Audit logs" },
            { value: "role-based", label: "Role-based access" },
          ]}
          value={watch("saasFeatures.securityFeatures") || []}
          onChange={(values) => setValue("saasFeatures.securityFeatures", values)}
          columns={2}
        />
      </FormField>

      <FormField label="Customer support options">
        <CheckboxGroup
          options={[
            { value: "email", label: "Email support" },
            { value: "chat", label: "Live chat" },
            { value: "phone", label: "Phone support" },
            { value: "knowledge-base", label: "Knowledge base / Docs" },
            { value: "community", label: "Community forum" },
            { value: "dedicated", label: "Dedicated CSM" },
          ]}
          value={watch("saasFeatures.supportOptions") || []}
          onChange={(values) => setValue("saasFeatures.supportOptions", values)}
          columns={2}
        />
      </FormField>

      <FormField label="Need a status page?">
        <Select {...register("saasFeatures.statusPage")}>
          <option value="">Select...</option>
          <option value="yes">Yes</option>
          <option value="external">Link to external (e.g., StatusPage)</option>
          <option value="no">No</option>
        </Select>
      </FormField>

      <FormField label="Need a changelog/release notes page?">
        <Select {...register("saasFeatures.changelog")}>
          <option value="">Select...</option>
          <option value="yes">Yes, on the website</option>
          <option value="external">Link to external</option>
          <option value="no">No</option>
        </Select>
      </FormField>
    </div>
  );
}
