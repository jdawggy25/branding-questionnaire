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

export function ReviewsSection({ form }: SectionProps) {
  const { register, watch, setValue } = form;

  return (
    <div className="space-y-6">
      <FormField label="Do you want product reviews on your site?">
        <Select
          value={watch("reviews.wantsReviews") || ""}
          onChange={(e) => setValue("reviews.wantsReviews", e.target.value)}
        >
          <option value="">Select...</option>
          <option value="yes">Yes, reviews are important</option>
          <option value="maybe">Maybe, not sure yet</option>
          <option value="no">No, don't need reviews</option>
        </Select>
      </FormField>

      {watch("reviews.wantsReviews") === "yes" && (
        <>
          <FormField label="Review Features">
            <CheckboxGroup
              options={[
                { value: "star_rating", label: "Star ratings" },
                { value: "written_reviews", label: "Written reviews" },
                { value: "photos", label: "Customer photos" },
                { value: "videos", label: "Customer videos" },
                { value: "verified", label: "Verified purchase badge" },
                { value: "helpful_votes", label: "Helpful votes" },
                { value: "questions", label: "Q&A section" },
                { value: "seller_response", label: "Seller responses" },
                { value: "moderation", label: "Review moderation" },
              ]}
              value={watch("reviews.reviewFeatures") || []}
              onChange={(values) => setValue("reviews.reviewFeatures", values)}
              columns={2}
            />
          </FormField>

          <FormField label="Import Existing Reviews">
            <CheckboxGroup
              options={[
                { value: "no_import", label: "No existing reviews to import" },
                { value: "current_platform", label: "From current platform" },
                { value: "third_party", label: "From third-party service" },
                { value: "amazon", label: "From Amazon" },
                { value: "google", label: "From Google Reviews" },
              ]}
              value={watch("reviews.importReviews") || []}
              onChange={(values) => setValue("reviews.importReviews", values)}
              columns={2}
            />
          </FormField>

          {!watch("reviews.importReviews")?.includes("no_import") && (
            <FormField label="Import Source Details">
              <Input
                placeholder="Name of platform or service"
                {...register("reviews.importReviewsSource")}
              />
            </FormField>
          )}
        </>
      )}
    </div>
  );
}
