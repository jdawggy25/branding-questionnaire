"use client";

import { UseFormReturn } from "react-hook-form";
import { BlogData } from "@/lib/blog/blog-schema";
import { FormField } from "@/components/ui/form-field";
import { Select } from "@/components/ui/select";
import { CheckboxGroup } from "@/components/ui/checkbox-group";

interface SectionProps {
  form: UseFormReturn<BlogData>;
}

export function BlogPagesSection({ form }: SectionProps) {
  const { register, watch, setValue } = form;

  return (
    <div className="space-y-6">
      <FormField label="Essential pages for your blog">
        <CheckboxGroup
          options={[
            { value: "about", label: "About page" },
            { value: "contact", label: "Contact page" },
            { value: "archive", label: "Full archive/All posts" },
            { value: "categories", label: "Categories page" },
            { value: "newsletter", label: "Newsletter signup page" },
            { value: "resources", label: "Resources/Tools page" },
            { value: "start_here", label: "Start Here (for new readers)" },
            { value: "work_with_me", label: "Work With Me/Hire Me" },
          ]}
          value={watch("blogPages.essentialPages") || []}
          onChange={(values) => setValue("blogPages.essentialPages", values)}
          columns={2}
        />
      </FormField>

      <FormField label="About page style">
        <Select {...register("blogPages.aboutPageStyle")}>
          <option value="">Select...</option>
          <option value="personal">Personal story/narrative</option>
          <option value="professional">Professional bio/credentials</option>
          <option value="team">Team/multiple contributors</option>
          <option value="mission">Mission/Purpose focused</option>
        </Select>
      </FormField>

      <FormField label="Need a resources/recommendations page?">
        <Select {...register("blogPages.resourcePage")}>
          <option value="">Select...</option>
          <option value="yes">Yes, for tools/products I recommend</option>
          <option value="maybe">Maybe later</option>
          <option value="no">No</option>
        </Select>
      </FormField>

      <FormField label="Need a 'Start Here' page for new readers?">
        <Select {...register("blogPages.startHerePage")}>
          <option value="">Select...</option>
          <option value="yes">Yes, to guide new visitors</option>
          <option value="no">No, navigation is enough</option>
        </Select>
      </FormField>

      <FormField label="Need a full archive page?">
        <Select {...register("blogPages.archivePage")}>
          <option value="">Select...</option>
          <option value="yes">Yes, organized by date/category</option>
          <option value="no">No, search and categories are enough</option>
        </Select>
      </FormField>

      <FormField label="Need a privacy policy page?">
        <Select {...register("blogPages.privacyPolicy")}>
          <option value="">Select...</option>
          <option value="yes">Yes, I need one created</option>
          <option value="have">I already have one</option>
          <option value="help">I need help understanding requirements</option>
        </Select>
      </FormField>

      <FormField label="Need a media kit/press page?">
        <Select {...register("blogPages.mediaKit")}>
          <option value="">Select...</option>
          <option value="yes">Yes, for sponsors/press</option>
          <option value="maybe">Maybe later</option>
          <option value="no">No</option>
        </Select>
      </FormField>

      <FormField label="Content readiness for these pages">
        <Select {...register("blogPages.contentReadiness")}>
          <option value="">Select...</option>
          <option value="ready">Content is ready</option>
          <option value="draft">Have drafts</option>
          <option value="help">Need help writing</option>
        </Select>
      </FormField>
    </div>
  );
}
