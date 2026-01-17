"use client";

import { UseFormReturn } from "react-hook-form";
import { PortfolioData } from "@/lib/portfolio/portfolio-schema";
import { FormField } from "@/components/ui/form-field";
import { Select } from "@/components/ui/select";
import { CheckboxGroup } from "@/components/ui/checkbox-group";

interface SectionProps {
  form: UseFormReturn<PortfolioData>;
}

export function PortfolioContactSection({ form }: SectionProps) {
  const { watch, setValue } = form;

  return (
    <div className="space-y-6">
      <FormField label="Contact form fields needed">
        <CheckboxGroup
          options={[
            { value: "name", label: "Name" },
            { value: "email", label: "Email" },
            { value: "phone", label: "Phone" },
            { value: "company", label: "Company/Organization" },
            { value: "project_type", label: "Project type" },
            { value: "budget", label: "Budget range" },
            { value: "timeline", label: "Timeline" },
            { value: "message", label: "Message/Details" },
            { value: "files", label: "File upload" },
          ]}
          value={watch("portfolioContact.contactFormFields") || []}
          onChange={(values) => setValue("portfolioContact.contactFormFields", values)}
          columns={2}
        />
      </FormField>

      <FormField label="Types of inquiries to categorize">
        <CheckboxGroup
          options={[
            { value: "general", label: "General inquiry" },
            { value: "project", label: "Project/Commission" },
            { value: "collaboration", label: "Collaboration" },
            { value: "press", label: "Press/Media" },
            { value: "speaking", label: "Speaking/Workshop" },
          ]}
          value={watch("portfolioContact.inquiryTypes") || []}
          onChange={(values) => setValue("portfolioContact.inquiryTypes", values)}
          columns={2}
        />
      </FormField>

      <FormField label="Calendar booking integration?">
        <Select
          value={watch("portfolioContact.calendarBooking") || ""}
          onChange={(e) => setValue("portfolioContact.calendarBooking", e.target.value)}
        >
          <option value="">Select...</option>
          <option value="yes">Yes, let clients book consultations</option>
          <option value="maybe">Maybe in the future</option>
          <option value="no">No, just contact form</option>
        </Select>
      </FormField>

      <FormField label="Newsletter signup?">
        <Select
          value={watch("portfolioContact.newsletterSignup") || ""}
          onChange={(e) => setValue("portfolioContact.newsletterSignup", e.target.value)}
        >
          <option value="">Select...</option>
          <option value="yes">Yes</option>
          <option value="maybe">Maybe later</option>
          <option value="no">No</option>
        </Select>
      </FormField>

      <FormField label="Social links to display">
        <CheckboxGroup
          options={[
            { value: "instagram", label: "Instagram" },
            { value: "linkedin", label: "LinkedIn" },
            { value: "behance", label: "Behance" },
            { value: "dribbble", label: "Dribbble" },
            { value: "twitter", label: "X (Twitter)" },
            { value: "youtube", label: "YouTube" },
            { value: "vimeo", label: "Vimeo" },
            { value: "pinterest", label: "Pinterest" },
            { value: "tiktok", label: "TikTok" },
          ]}
          value={watch("portfolioContact.socialLinks") || []}
          onChange={(values) => setValue("portfolioContact.socialLinks", values)}
          columns={3}
        />
      </FormField>

      <FormField label="Auto-response for inquiries?">
        <Select
          value={watch("portfolioContact.autoResponse") || ""}
          onChange={(e) => setValue("portfolioContact.autoResponse", e.target.value)}
        >
          <option value="">Select...</option>
          <option value="yes">Yes, confirm receipt</option>
          <option value="no">No auto-response</option>
        </Select>
      </FormField>
    </div>
  );
}
