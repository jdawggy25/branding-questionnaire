"use client";

import { UseFormReturn } from "react-hook-form";
import { SaasData } from "@/lib/saas/saas-schema";
import { FormField } from "@/components/ui/form-field";
import { Select } from "@/components/ui/select";
import { CheckboxGroup } from "@/components/ui/checkbox-group";

interface SectionProps {
  form: UseFormReturn<SaasData>;
}

export function SaasPagesSection({ form }: SectionProps) {
  const { register, watch, setValue } = form;

  return (
    <div className="space-y-6">
      <FormField label="Essential pages">
        <CheckboxGroup
          options={[
            { value: "features", label: "Features overview" },
            { value: "pricing", label: "Pricing" },
            { value: "about", label: "About us" },
            { value: "contact", label: "Contact" },
            { value: "demo", label: "Request demo" },
            { value: "trial", label: "Start trial" },
            { value: "customers", label: "Customers/Case studies" },
            { value: "careers", label: "Careers" },
          ]}
          value={watch("saasPages.essentialPages") || []}
          onChange={(values) => setValue("saasPages.essentialPages", values)}
          columns={2}
        />
      </FormField>

      <FormField label="Individual feature pages?">
        <Select {...register("saasPages.featurePages")}>
          <option value="">Select...</option>
          <option value="yes">Yes, detailed page per feature</option>
          <option value="some">For main features only</option>
          <option value="no">No, just overview page</option>
        </Select>
      </FormField>

      <FormField label="Use case pages?">
        <Select {...register("saasPages.useCasesPages")}>
          <option value="">Select...</option>
          <option value="yes">Yes, pages for different use cases</option>
          <option value="maybe">Maybe later</option>
          <option value="no">No</option>
        </Select>
      </FormField>

      <FormField label="Industry-specific pages?">
        <Select {...register("saasPages.industryPages")}>
          <option value="">Select...</option>
          <option value="yes">Yes, pages per industry vertical</option>
          <option value="maybe">Maybe later</option>
          <option value="no">No</option>
        </Select>
      </FormField>

      <FormField label="Competitor comparison pages?">
        <Select {...register("saasPages.comparisonPages")}>
          <option value="">Select...</option>
          <option value="yes">Yes, vs competitor pages</option>
          <option value="maybe">Maybe later</option>
          <option value="no">No</option>
        </Select>
      </FormField>

      <FormField label="Resources/content section">
        <CheckboxGroup
          options={[
            { value: "blog", label: "Blog" },
            { value: "docs", label: "Documentation/Help center" },
            { value: "guides", label: "Guides/Ebooks" },
            { value: "webinars", label: "Webinars" },
            { value: "templates", label: "Templates/Resources" },
            { value: "podcast", label: "Podcast" },
          ]}
          value={watch("saasPages.resourcesSection") || []}
          onChange={(values) => setValue("saasPages.resourcesSection", values)}
          columns={2}
        />
      </FormField>

      <FormField label="Legal pages needed">
        <CheckboxGroup
          options={[
            { value: "privacy", label: "Privacy policy" },
            { value: "terms", label: "Terms of service" },
            { value: "security", label: "Security page" },
            { value: "dpa", label: "DPA" },
            { value: "cookies", label: "Cookie policy" },
            { value: "gdpr", label: "GDPR compliance" },
          ]}
          value={watch("saasPages.legalPages") || []}
          onChange={(values) => setValue("saasPages.legalPages", values)}
          columns={2}
        />
      </FormField>

      <FormField label="Content readiness">
        <Select {...register("saasPages.contentReadiness")}>
          <option value="">Select...</option>
          <option value="ready">Content is ready</option>
          <option value="draft">Have drafts</option>
          <option value="help">Need copywriting help</option>
        </Select>
      </FormField>
    </div>
  );
}
