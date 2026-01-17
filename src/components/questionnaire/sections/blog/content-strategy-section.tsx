"use client";

import { UseFormReturn } from "react-hook-form";
import { BlogData } from "@/lib/blog/blog-schema";
import { FormField } from "@/components/ui/form-field";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select } from "@/components/ui/select";
import { CheckboxGroup } from "@/components/ui/checkbox-group";

interface SectionProps {
  form: UseFormReturn<BlogData>;
}

export function ContentStrategySection({ form }: SectionProps) {
  const { register, watch, setValue } = form;

  return (
    <div className="space-y-6">
      <FormField label="How will you organize your content?">
        <Textarea
          {...register("contentStrategy.contentCategories")}
          placeholder="List your main categories or topics (e.g., Recipes, Travel Tips, Tech Reviews)"
        />
      </FormField>

      <FormField label="What types of featured content will you have?">
        <CheckboxGroup
          options={[
            { value: "series", label: "Content series" },
            { value: "guides", label: "Ultimate guides" },
            { value: "tutorials", label: "Step-by-step tutorials" },
            { value: "roundups", label: "Weekly/monthly roundups" },
            { value: "pillar", label: "Pillar/cornerstone content" },
            { value: "reviews", label: "Product reviews" },
          ]}
          value={watch("contentStrategy.featuredContentTypes") || []}
          onChange={(values) => setValue("contentStrategy.featuredContentTypes", values)}
          columns={2}
        />
      </FormField>

      <FormField label="Do you want author profiles?">
        <Select {...register("contentStrategy.authorProfiles")}>
          <option value="">Select...</option>
          <option value="yes">Yes, full author bios</option>
          <option value="simple">Simple author bylines</option>
          <option value="no">No, content only</option>
        </Select>
      </FormField>

      <FormField label="Will you accept guest posts?">
        <Select {...register("contentStrategy.guestPosts")}>
          <option value="">Select...</option>
          <option value="yes">Yes, actively seeking contributors</option>
          <option value="maybe">Maybe in the future</option>
          <option value="no">No, only in-house content</option>
        </Select>
      </FormField>

      <FormField label="Do you need an editorial calendar/scheduling system?">
        <Select {...register("contentStrategy.contentSchedule")}>
          <option value="">Select...</option>
          <option value="yes">Yes, for planning content</option>
          <option value="simple">Just basic scheduling</option>
          <option value="no">No, I publish as I write</option>
        </Select>
      </FormField>

      <FormField label="Do you have existing content to migrate?">
        <Select {...register("contentStrategy.existingContentMigration")}>
          <option value="">Select...</option>
          <option value="yes">Yes, need to migrate posts</option>
          <option value="some">Just the best ones</option>
          <option value="no">No, starting fresh</option>
        </Select>
      </FormField>

      {watch("contentStrategy.existingContentMigration") === "yes" && (
        <FormField label="Approximately how many posts?">
          <Input
            {...register("contentStrategy.postCount")}
            placeholder="e.g., 50, 100, 500+"
          />
        </FormField>
      )}
    </div>
  );
}
