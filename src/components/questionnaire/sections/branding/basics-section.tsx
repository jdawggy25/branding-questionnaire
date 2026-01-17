"use client";

import { UseFormReturn } from "react-hook-form";
import { BrandingData } from "@/lib/branding/branding-schema";
import { FormField } from "@/components/ui/form-field";
import { Input } from "@/components/ui/input";

interface BasicsSectionProps {
  form: UseFormReturn<BrandingData>;
}

export function BasicsSection({ form }: BasicsSectionProps) {
  const { register } = form;

  return (
    <div className="space-y-6">
      <FormField label="Business/Brand Name">
        <Input {...register("basics.businessName")} placeholder="Your brand name" />
      </FormField>

      <FormField label="Tagline (if you have one)">
        <Input {...register("basics.tagline")} placeholder="Your tagline or slogan" />
      </FormField>

      <FormField label="What do you do? (one sentence)">
        <Input {...register("basics.whatYouDo")} placeholder="We help people..." />
      </FormField>
    </div>
  );
}
