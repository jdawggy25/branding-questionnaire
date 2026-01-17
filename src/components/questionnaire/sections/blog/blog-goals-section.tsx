"use client";

import { UseFormReturn } from "react-hook-form";
import { BlogData } from "@/lib/blog/blog-schema";
import { FormField } from "@/components/ui/form-field";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { CheckboxGroup } from "@/components/ui/checkbox-group";

interface SectionProps {
  form: UseFormReturn<BlogData>;
}

export function BlogGoalsSection({ form }: SectionProps) {
  const { register, watch, setValue } = form;

  return (
    <div className="space-y-6">
      <FormField label="Why do you want a blog?">
        <CheckboxGroup
          options={[
            { value: "audience", label: "Build an audience" },
            { value: "expertise", label: "Establish expertise/authority" },
            { value: "leads", label: "Generate leads" },
            { value: "monetize", label: "Make money from content" },
            { value: "community", label: "Build a community" },
            { value: "seo", label: "Drive SEO traffic" },
            { value: "personal", label: "Personal expression" },
            { value: "portfolio", label: "Showcase my work" },
          ]}
          value={watch("blogGoals.blogPurpose") || []}
          onChange={(values) => setValue("blogGoals.blogPurpose", values)}
          columns={2}
        />
      </FormField>

      <FormField label="What's your primary goal?">
        <Input
          {...register("blogGoals.primaryGoal")}
          placeholder="The ONE thing that would make this blog a success"
        />
      </FormField>

      <FormField label="How will you measure success?">
        <CheckboxGroup
          options={[
            { value: "traffic", label: "Page views / Traffic" },
            { value: "subscribers", label: "Email subscribers" },
            { value: "engagement", label: "Comments & engagement" },
            { value: "shares", label: "Social shares" },
            { value: "revenue", label: "Revenue generated" },
            { value: "leads", label: "Leads / Inquiries" },
            { value: "rankings", label: "Search rankings" },
            { value: "recognition", label: "Industry recognition" },
          ]}
          value={watch("blogGoals.successMeasures") || []}
          onChange={(values) => setValue("blogGoals.successMeasures", values)}
          columns={2}
        />
      </FormField>

      <FormField label="Who is your target audience?">
        <Textarea
          {...register("blogGoals.targetAudience")}
          placeholder="Describe your ideal readers - who are they and what are they looking for?"
        />
      </FormField>

      <FormField label="Blogs you admire (for inspiration)">
        <Textarea
          {...register("blogGoals.competitorBlogs")}
          placeholder="List any blogs whose style or approach you like"
        />
      </FormField>
    </div>
  );
}
