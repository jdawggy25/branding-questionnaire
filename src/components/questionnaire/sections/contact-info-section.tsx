"use client";

import { UseFormReturn } from "react-hook-form";
import { QuestionnaireData } from "@/lib/questionnaire-schema";
import { FormField } from "@/components/ui/form-field";
import { Input } from "@/components/ui/input";
import { CheckboxGroup } from "@/components/ui/checkbox-group";

interface SectionProps {
  form: UseFormReturn<QuestionnaireData>;
}

export function ContactInfoSection({ form }: SectionProps) {
  const { register, watch, setValue } = form;

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <FormField label="Full Name" required>
          <Input
            placeholder="John Smith"
            {...register("contactInfo.fullName")}
          />
        </FormField>

        <FormField label="Your Role/Title">
          <Input
            placeholder="Owner, CEO, Marketing Manager, etc."
            {...register("contactInfo.role")}
          />
        </FormField>
      </div>

      <FormField label="Business Name" required>
        <Input
          placeholder="Your Company Name"
          {...register("contactInfo.businessName")}
        />
      </FormField>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <FormField label="Business Email" required>
          <Input
            type="email"
            placeholder="you@company.com"
            {...register("contactInfo.businessEmail")}
          />
        </FormField>

        <FormField label="Phone Number">
          <Input
            type="tel"
            placeholder="(555) 123-4567"
            {...register("contactInfo.phone")}
          />
        </FormField>
      </div>

      <FormField label="Street Address">
        <Input
          placeholder="123 Main Street"
          {...register("contactInfo.streetAddress")}
        />
      </FormField>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <FormField label="City">
          <Input placeholder="New York" {...register("contactInfo.city")} />
        </FormField>

        <FormField label="State/Province">
          <Input placeholder="NY" {...register("contactInfo.stateProvince")} />
        </FormField>

        <FormField label="ZIP/Postal Code">
          <Input placeholder="10001" {...register("contactInfo.zipPostalCode")} />
        </FormField>
      </div>

      <FormField label="Country">
        <Input
          placeholder="United States"
          {...register("contactInfo.country")}
        />
      </FormField>

      <FormField label="Current Website (if any)">
        <Input
          placeholder="https://yoursite.com"
          {...register("contactInfo.currentWebsite")}
        />
      </FormField>

      <FormField label="Preferred Contact Methods">
        <CheckboxGroup
          options={[
            { value: "email", label: "Email" },
            { value: "phone", label: "Phone Call" },
            { value: "text", label: "Text Message" },
            { value: "video", label: "Video Call (Zoom, etc.)" },
          ]}
          value={watch("contactInfo.preferredContact") || []}
          onChange={(values) => setValue("contactInfo.preferredContact", values)}
          columns={2}
        />
      </FormField>

      <FormField label="Best Time to Reach You">
        <Input
          placeholder="e.g., Weekday mornings, After 5pm EST"
          {...register("contactInfo.bestTimeToReach")}
        />
      </FormField>
    </div>
  );
}
