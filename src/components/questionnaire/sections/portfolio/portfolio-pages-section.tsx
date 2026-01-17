"use client";

import { UseFormReturn } from "react-hook-form";
import { PortfolioData } from "@/lib/portfolio/portfolio-schema";
import { FormField } from "@/components/ui/form-field";
import { Select } from "@/components/ui/select";
import { CheckboxGroup } from "@/components/ui/checkbox-group";

interface SectionProps {
  form: UseFormReturn<PortfolioData>;
}

export function PortfolioPagesSection({ form }: SectionProps) {
  const { watch, setValue } = form;

  return (
    <div className="space-y-6">
      <FormField label="Which pages do you need?">
        <CheckboxGroup
          options={[
            { value: "work", label: "Work / Portfolio" },
            { value: "about", label: "About Me" },
            { value: "contact", label: "Contact" },
            { value: "services", label: "Services" },
            { value: "pricing", label: "Pricing" },
            { value: "process", label: "My Process" },
            { value: "blog", label: "Blog / Journal" },
            { value: "testimonials", label: "Testimonials" },
            { value: "faq", label: "FAQ" },
            { value: "press", label: "Press / Media" },
          ]}
          value={watch("portfolioPages.essentialPages") || []}
          onChange={(values) => setValue("portfolioPages.essentialPages", values)}
          columns={2}
        />
      </FormField>

      <FormField label="Need a detailed services page?">
        <Select
          value={watch("portfolioPages.servicesPage") || ""}
          onChange={(e) => setValue("portfolioPages.servicesPage", e.target.value)}
        >
          <option value="">Select...</option>
          <option value="yes_detailed">Yes, with detailed descriptions</option>
          <option value="yes_simple">Yes, but keep it simple</option>
          <option value="no">No, not needed</option>
        </Select>
      </FormField>

      <FormField label="Display pricing on your site?">
        <Select
          value={watch("portfolioPages.pricingPage") || ""}
          onChange={(e) => setValue("portfolioPages.pricingPage", e.target.value)}
        >
          <option value="">Select...</option>
          <option value="yes_packages">Yes, with packages</option>
          <option value="yes_starting">Yes, starting prices only</option>
          <option value="contact_quote">No, contact for quote</option>
          <option value="no">No pricing shown</option>
        </Select>
      </FormField>

      <FormField label="Show your creative process?">
        <Select
          value={watch("portfolioPages.processPage") || ""}
          onChange={(e) => setValue("portfolioPages.processPage", e.target.value)}
        >
          <option value="">Select...</option>
          <option value="yes_page">Yes, dedicated page</option>
          <option value="yes_section">Yes, as a section</option>
          <option value="no">No</option>
        </Select>
      </FormField>

      <FormField label="Need an FAQ page?">
        <Select
          value={watch("portfolioPages.faqPage") || ""}
          onChange={(e) => setValue("portfolioPages.faqPage", e.target.value)}
        >
          <option value="">Select...</option>
          <option value="yes">Yes</option>
          <option value="maybe">Maybe later</option>
          <option value="no">No</option>
        </Select>
      </FormField>

      <FormField label="Need a blog or journal?">
        <Select
          value={watch("portfolioPages.blogNeeded") || ""}
          onChange={(e) => setValue("portfolioPages.blogNeeded", e.target.value)}
        >
          <option value="">Select...</option>
          <option value="yes">Yes, I will post regularly</option>
          <option value="occasionally">Maybe occasionally</option>
          <option value="future">Not now, but maybe later</option>
          <option value="no">No</option>
        </Select>
      </FormField>

      <FormField label="Content readiness">
        <Select
          value={watch("portfolioPages.contentReadiness") || ""}
          onChange={(e) => setValue("portfolioPages.contentReadiness", e.target.value)}
        >
          <option value="">Select...</option>
          <option value="ready">All content ready to go</option>
          <option value="mostly">Most content ready</option>
          <option value="need_help">Need help with copywriting</option>
          <option value="from_scratch">Starting from scratch</option>
        </Select>
      </FormField>
    </div>
  );
}
