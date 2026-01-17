"use client";

import { UseFormReturn } from "react-hook-form";
import { QuestionnaireData } from "@/lib/questionnaire-schema";
import { FormField } from "@/components/ui/form-field";
import { Select } from "@/components/ui/select";
import { CheckboxGroup } from "@/components/ui/checkbox-group";

interface SectionProps {
  form: UseFormReturn<QuestionnaireData>;
}

export function HomepageSection({ form }: SectionProps) {
  const { watch, setValue } = form;

  return (
    <div className="space-y-6">
      <FormField label="Must-Have Homepage Elements">
        <CheckboxGroup
          options={[
            { value: "hero_banner", label: "Hero banner/image" },
            { value: "featured_products", label: "Featured products" },
            { value: "new_arrivals", label: "New arrivals" },
            { value: "bestsellers", label: "Bestsellers" },
            { value: "category_links", label: "Category links/tiles" },
            { value: "about_section", label: "About us section" },
            { value: "testimonials", label: "Customer testimonials" },
            { value: "newsletter", label: "Newsletter signup" },
            { value: "promotions", label: "Current promotions" },
            { value: "trust_badges", label: "Trust badges" },
          ]}
          value={watch("homepage.homepageMustHave") || []}
          onChange={(values) => setValue("homepage.homepageMustHave", values)}
          columns={2}
        />
      </FormField>

      <FormField label="Nice-to-Have Homepage Elements">
        <CheckboxGroup
          options={[
            { value: "instagram_feed", label: "Instagram feed" },
            { value: "blog_preview", label: "Blog post preview" },
            { value: "video_section", label: "Video section" },
            { value: "press_logos", label: "Press/Featured in logos" },
            { value: "story_section", label: "Brand story section" },
            { value: "countdown", label: "Sale countdown timer" },
            { value: "popup", label: "Welcome popup" },
            { value: "chat_widget", label: "Live chat widget" },
            { value: "size_guide", label: "Quick size guide" },
            { value: "announcement_bar", label: "Announcement bar" },
          ]}
          value={watch("homepage.homepageNiceToHave") || []}
          onChange={(values) => setValue("homepage.homepageNiceToHave", values)}
          columns={2}
        />
      </FormField>

      <div className="pt-4 border-t border-[var(--border)]">
        <h3 className="text-lg font-medium text-[var(--foreground)] mb-4">
          Mobile Experience
        </h3>

        <FormField label="How important is mobile experience?">
          <Select
            value={watch("mobile.mobileImportance") || ""}
            onChange={(e) =>
              setValue("mobile.mobileImportance", e.target.value)
            }
          >
            <option value="">Select...</option>
            <option value="critical">Critical - most customers are on mobile</option>
            <option value="very_important">Very important</option>
            <option value="important">Important</option>
            <option value="moderate">Moderate - mix of devices</option>
          </Select>
        </FormField>

        <FormField label="Expected Mobile Traffic Percentage" className="mt-4">
          <Select
            value={watch("mobile.expectedMobilePercentage") || ""}
            onChange={(e) =>
              setValue("mobile.expectedMobilePercentage", e.target.value)
            }
          >
            <option value="">Select...</option>
            <option value="under_25">Under 25%</option>
            <option value="25_50">25-50%</option>
            <option value="50_75">50-75%</option>
            <option value="over_75">Over 75%</option>
            <option value="unknown">Don't know</option>
          </Select>
        </FormField>
      </div>
    </div>
  );
}
