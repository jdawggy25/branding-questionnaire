"use client";

import { UseFormReturn } from "react-hook-form";
import { BlogData } from "@/lib/blog/blog-schema";
import { FormField } from "@/components/ui/form-field";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { CheckboxGroup } from "@/components/ui/checkbox-group";

interface SectionProps {
  form: UseFormReturn<BlogData>;
}

export function BlogFeaturesSection({ form }: SectionProps) {
  const { register, watch, setValue } = form;

  return (
    <div className="space-y-6">
      <FormField label="Enable comments on posts?">
        <Select {...register("blogFeatures.commentsEnabled")}>
          <option value="">Select...</option>
          <option value="yes">Yes, on all posts</option>
          <option value="some">On selected posts only</option>
          <option value="no">No comments</option>
        </Select>
      </FormField>

      {watch("blogFeatures.commentsEnabled") === "yes" && (
        <FormField label="Comment moderation preference">
          <Select {...register("blogFeatures.commentModeration")}>
            <option value="">Select...</option>
            <option value="approve_first">Approve before publishing</option>
            <option value="auto">Auto-approve, moderate after</option>
            <option value="logged_in">Only logged-in users</option>
          </Select>
        </FormField>
      )}

      <FormField label="Social sharing buttons for posts">
        <CheckboxGroup
          options={[
            { value: "twitter", label: "X (Twitter)" },
            { value: "facebook", label: "Facebook" },
            { value: "linkedin", label: "LinkedIn" },
            { value: "pinterest", label: "Pinterest" },
            { value: "email", label: "Email" },
            { value: "copy_link", label: "Copy link" },
          ]}
          value={watch("blogFeatures.socialSharing") || []}
          onChange={(values) => setValue("blogFeatures.socialSharing", values)}
          columns={3}
        />
      </FormField>

      <FormField label="Newsletter integration?">
        <Select {...register("blogFeatures.newsletterIntegration")}>
          <option value="">Select...</option>
          <option value="yes">Yes, important for growth</option>
          <option value="maybe">Maybe later</option>
          <option value="no">No newsletter planned</option>
        </Select>
      </FormField>

      {watch("blogFeatures.newsletterIntegration") === "yes" && (
        <FormField label="Which email platform?">
          <Input
            {...register("blogFeatures.newsletterPlatform")}
            placeholder="e.g., Mailchimp, ConvertKit, Substack, Beehiiv"
          />
        </FormField>
      )}

      <FormField label="Search functionality?">
        <Select {...register("blogFeatures.searchFunctionality")}>
          <option value="">Select...</option>
          <option value="yes">Yes, readers need to find content</option>
          <option value="no">No, navigation is enough</option>
        </Select>
      </FormField>

      <FormField label="Show related posts?">
        <Select {...register("blogFeatures.relatedPosts")}>
          <option value="">Select...</option>
          <option value="yes">Yes, to keep readers engaged</option>
          <option value="no">No</option>
        </Select>
      </FormField>

      <FormField label="Auto-generate table of contents for long posts?">
        <Select {...register("blogFeatures.tableOfContents")}>
          <option value="">Select...</option>
          <option value="yes">Yes, helpful for long articles</option>
          <option value="optional">Optional per post</option>
          <option value="no">No</option>
        </Select>
      </FormField>

      <FormField label="Show estimated reading time?">
        <Select {...register("blogFeatures.readingTime")}>
          <option value="">Select...</option>
          <option value="yes">Yes</option>
          <option value="no">No</option>
        </Select>
      </FormField>

      <FormField label="Show view/read counts?">
        <Select {...register("blogFeatures.viewCount")}>
          <option value="">Select...</option>
          <option value="yes">Yes, publicly</option>
          <option value="admin">Only for admins</option>
          <option value="no">No</option>
        </Select>
      </FormField>
    </div>
  );
}
