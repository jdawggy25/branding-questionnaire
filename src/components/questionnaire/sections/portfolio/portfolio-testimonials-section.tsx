"use client";

import { UseFormReturn } from "react-hook-form";
import { PortfolioData } from "@/lib/portfolio/portfolio-schema";
import { FormField } from "@/components/ui/form-field";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { CheckboxGroup } from "@/components/ui/checkbox-group";

interface SectionProps {
  form: UseFormReturn<PortfolioData>;
}

export function PortfolioTestimonialsSection({ form }: SectionProps) {
  const { register, watch, setValue } = form;

  return (
    <div className="space-y-6">
      <FormField label="Do you have client testimonials?">
        <Select
          value={watch("portfolioTestimonials.hasTestimonials") || ""}
          onChange={(e) => setValue("portfolioTestimonials.hasTestimonials", e.target.value)}
        >
          <option value="">Select...</option>
          <option value="yes">Yes, ready to use</option>
          <option value="collecting">Collecting them now</option>
          <option value="no">Not yet</option>
        </Select>
      </FormField>

      {watch("portfolioTestimonials.hasTestimonials") === "yes" && (
        <>
          <FormField label="How many testimonials do you have?">
            <Input
              placeholder="e.g., 5"
              {...register("portfolioTestimonials.testimonialCount")}
            />
          </FormField>

          <FormField label="Testimonial formats you have">
            <CheckboxGroup
              options={[
                { value: "text", label: "Written quotes" },
                { value: "video", label: "Video testimonials" },
                { value: "rating", label: "Star ratings" },
                { value: "photo", label: "Client photos" },
              ]}
              value={watch("portfolioTestimonials.testimonialFormat") || []}
              onChange={(values) => setValue("portfolioTestimonials.testimonialFormat", values)}
              columns={2}
            />
          </FormField>

          <FormField label="How should testimonials be displayed?">
            <Select
              value={watch("portfolioTestimonials.displayStyle") || ""}
              onChange={(e) => setValue("portfolioTestimonials.displayStyle", e.target.value)}
            >
              <option value="">Select...</option>
              <option value="slider">Rotating slider</option>
              <option value="grid">Grid layout</option>
              <option value="featured">Featured on homepage</option>
              <option value="dedicated">Dedicated testimonials page</option>
              <option value="inline">Inline with projects</option>
            </Select>
          </FormField>
        </>
      )}

      <FormField label="Display client logos?">
        <Select
          value={watch("portfolioTestimonials.clientLogos") || ""}
          onChange={(e) => setValue("portfolioTestimonials.clientLogos", e.target.value)}
        >
          <option value="">Select...</option>
          <option value="yes">Yes, I have logos to display</option>
          <option value="some">Some clients only</option>
          <option value="no">No client logos</option>
        </Select>
      </FormField>
    </div>
  );
}
