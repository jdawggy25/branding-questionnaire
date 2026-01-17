"use client";

import { UseFormReturn } from "react-hook-form";
import { QuestionnaireData } from "@/lib/questionnaire-schema";
import { FormField } from "@/components/ui/form-field";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { CheckboxGroup } from "@/components/ui/checkbox-group";

interface SectionProps {
  form: UseFormReturn<QuestionnaireData>;
}

export function DesignStyleSection({ form }: SectionProps) {
  const { register, watch, setValue } = form;

  return (
    <div className="space-y-6">
      <FormField label="What design styles appeal to you?">
        <CheckboxGroup
          options={[
            { value: "minimalist", label: "Minimalist / Clean" },
            { value: "modern", label: "Modern / Contemporary" },
            { value: "classic", label: "Classic / Traditional" },
            { value: "bold", label: "Bold / Statement-making" },
            { value: "playful", label: "Playful / Fun" },
            { value: "luxury", label: "Luxury / Elegant" },
            { value: "rustic", label: "Rustic / Natural" },
            { value: "industrial", label: "Industrial / Urban" },
            { value: "feminine", label: "Feminine / Soft" },
            { value: "masculine", label: "Masculine / Strong" },
          ]}
          value={watch("designStyle.preferredStyles") || []}
          onChange={(values) => setValue("designStyle.preferredStyles", values)}
          columns={2}
        />
      </FormField>

      <div className="pt-4 border-t border-[var(--border)]">
        <h3 className="text-lg font-medium text-[var(--foreground)] mb-2">
          Website Inspiration
        </h3>
        <p className="text-sm text-[var(--foreground-muted)] mb-4">
          Share 2-3 websites you like (doesn't have to be in your industry)
        </p>

        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <FormField label="Inspiration Site 1 URL">
              <Input
                placeholder="https://..."
                {...register("designStyle.inspirationSite1Url")}
              />
            </FormField>
            <FormField label="What do you like about it?">
              <Input
                placeholder="Clean layout, colors, etc."
                {...register("designStyle.inspirationSite1Likes")}
              />
            </FormField>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <FormField label="Inspiration Site 2 URL">
              <Input
                placeholder="https://..."
                {...register("designStyle.inspirationSite2Url")}
              />
            </FormField>
            <FormField label="What do you like about it?">
              <Input
                placeholder="Navigation, photography, etc."
                {...register("designStyle.inspirationSite2Likes")}
              />
            </FormField>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <FormField label="Inspiration Site 3 URL">
              <Input
                placeholder="https://..."
                {...register("designStyle.inspirationSite3Url")}
              />
            </FormField>
            <FormField label="What do you like about it?">
              <Input
                placeholder="Product pages, checkout, etc."
                {...register("designStyle.inspirationSite3Likes")}
              />
            </FormField>
          </div>
        </div>
      </div>

      <div className="pt-4 border-t border-[var(--border)]">
        <h3 className="text-lg font-medium text-[var(--foreground)] mb-2">
          What to Avoid
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <FormField label="Site you DON'T like">
            <Input
              placeholder="https://..."
              {...register("designStyle.dislikedSite1Url")}
            />
          </FormField>
          <FormField label="What don't you like about it?">
            <Input
              placeholder="Too cluttered, hard to navigate, etc."
              {...register("designStyle.dislikedSite1Reason")}
            />
          </FormField>
        </div>
      </div>

      <FormField label="Design Elements You Want">
        <CheckboxGroup
          options={[
            { value: "hero_slider", label: "Hero slider/carousel" },
            { value: "video_background", label: "Video backgrounds" },
            { value: "animations", label: "Subtle animations" },
            { value: "parallax", label: "Parallax scrolling" },
            { value: "mega_menu", label: "Mega menu navigation" },
            { value: "sticky_header", label: "Sticky header" },
            { value: "quick_view", label: "Quick view modals" },
            { value: "instagram_feed", label: "Instagram feed" },
            { value: "testimonials", label: "Testimonial slider" },
            { value: "countdown", label: "Countdown timers" },
          ]}
          value={watch("designStyle.designElements") || []}
          onChange={(values) => setValue("designStyle.designElements", values)}
          columns={2}
        />
      </FormField>
    </div>
  );
}
