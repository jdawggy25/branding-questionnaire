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

export function BlogAboutSection({ form }: SectionProps) {
  const { register, watch, setValue } = form;

  return (
    <div className="space-y-6">
      <FormField label="What is your blog's primary niche or topic?">
        <Input
          {...register("blogAbout.blogNiche")}
          placeholder="e.g., Travel, Technology, Cooking, Personal Finance"
        />
      </FormField>

      <FormField label="What types of content do you create?">
        <CheckboxGroup
          options={[
            { value: "articles", label: "Long-form articles" },
            { value: "tutorials", label: "Tutorials/How-tos" },
            { value: "news", label: "News & updates" },
            { value: "reviews", label: "Reviews" },
            { value: "listicles", label: "Listicles" },
            { value: "opinion", label: "Opinion/Commentary" },
            { value: "interviews", label: "Interviews" },
            { value: "case_studies", label: "Case studies" },
          ]}
          value={watch("blogAbout.contentTypes") || []}
          onChange={(values) => setValue("blogAbout.contentTypes", values)}
          columns={2}
        />
      </FormField>

      <FormField label="Who is your target reader?">
        <Textarea
          {...register("blogAbout.targetReaders")}
          placeholder="Describe your ideal reader - their interests, problems, and what they're looking for"
        />
      </FormField>

      <FormField label="Who runs the blog?">
        <Select {...register("blogAbout.blogPersona")}>
          <option value="">Select...</option>
          <option value="individual">Individual blogger</option>
          <option value="team">Small team</option>
          <option value="company">Company/Business blog</option>
          <option value="publication">Online publication/Magazine</option>
        </Select>
      </FormField>

      <FormField label="How many authors will contribute?">
        <Select {...register("blogAbout.authorCount")}>
          <option value="">Select...</option>
          <option value="one">Just me</option>
          <option value="few">2-3 authors</option>
          <option value="team">4-10 authors</option>
          <option value="many">10+ authors</option>
        </Select>
      </FormField>

      <FormField label="Do you have existing content?">
        <Select {...register("blogAbout.existingContent")}>
          <option value="">Select...</option>
          <option value="none">Starting fresh</option>
          <option value="some">Less than 50 posts</option>
          <option value="medium">50-200 posts</option>
          <option value="lots">200+ posts</option>
        </Select>
      </FormField>

      <FormField label="How often do you publish?">
        <Select {...register("blogAbout.postingFrequency")}>
          <option value="">Select...</option>
          <option value="daily">Daily</option>
          <option value="several_week">Several times a week</option>
          <option value="weekly">Weekly</option>
          <option value="biweekly">Every two weeks</option>
          <option value="monthly">Monthly</option>
          <option value="irregular">When inspiration strikes</option>
        </Select>
      </FormField>

      <FormField label="What platform are you currently using?">
        <Select {...register("blogAbout.currentPlatform")}>
          <option value="">Select...</option>
          <option value="none">No current blog</option>
          <option value="wordpress">WordPress</option>
          <option value="medium">Medium</option>
          <option value="substack">Substack</option>
          <option value="squarespace">Squarespace</option>
          <option value="wix">Wix</option>
          <option value="ghost">Ghost</option>
          <option value="blogger">Blogger</option>
          <option value="other">Other</option>
        </Select>
      </FormField>

      <FormField label="What do you like about your current setup?">
        <Textarea
          {...register("blogAbout.currentPlatformLikes")}
          placeholder="What works well that you'd want to keep?"
        />
      </FormField>

      <FormField label="What problems are you having?">
        <Textarea
          {...register("blogAbout.currentPlatformProblems")}
          placeholder="What's frustrating or limiting about your current setup?"
        />
      </FormField>
    </div>
  );
}
