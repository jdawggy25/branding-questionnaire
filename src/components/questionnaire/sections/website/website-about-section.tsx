"use client";

import { UseFormReturn } from "react-hook-form";
import { WebsiteData } from "@/lib/website/website-schema";
import { FormField } from "@/components/ui/form-field";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select } from "@/components/ui/select";

interface WebsiteAboutSectionProps {
  form: UseFormReturn<WebsiteData>;
}

export function WebsiteAboutSection({ form }: WebsiteAboutSectionProps) {
  const { register, watch } = form;

  return (
    <div className="space-y-6">
      <FormField label="What type of website do you need?">
        <Select {...register("websiteAbout.websiteType")}>
          <option value="">Select...</option>
          <option value="business">Business/Company website</option>
          <option value="organization">Organization/Non-profit</option>
          <option value="personal">Personal website</option>
          <option value="event">Event or conference</option>
          <option value="restaurant">Restaurant/Cafe</option>
          <option value="service">Service-based business</option>
          <option value="real-estate">Real estate</option>
          <option value="medical">Medical/Healthcare</option>
          <option value="education">Education/School</option>
          <option value="other">Other</option>
        </Select>
      </FormField>

      <FormField label="Tell us about your business or organization">
        <Textarea
          {...register("websiteAbout.businessDescription")}
          placeholder="What do you do? What products or services do you offer?"
          rows={4}
        />
      </FormField>

      <FormField label="Who is your target audience?">
        <Textarea
          {...register("websiteAbout.targetAudience")}
          placeholder="Describe your ideal visitors or customers"
          rows={3}
        />
      </FormField>

      <FormField label="What makes you unique or different from competitors?">
        <Textarea
          {...register("websiteAbout.uniqueValue")}
          placeholder="Your unique selling points or value proposition"
          rows={3}
        />
      </FormField>

      <FormField label="Do you have an existing website?">
        <Select {...register("websiteAbout.existingWebsite")}>
          <option value="">Select...</option>
          <option value="yes">Yes</option>
          <option value="no">No, this is new</option>
          <option value="outdated">Yes, but it needs a complete redesign</option>
        </Select>
      </FormField>

      {(watch("websiteAbout.existingWebsite") === "yes" ||
        watch("websiteAbout.existingWebsite") === "outdated") && (
        <>
          <FormField label="Current website URL">
            <Input
              {...register("websiteAbout.existingWebsiteUrl")}
              placeholder="https://..."
            />
          </FormField>

          <FormField label="What do you like about your current website?">
            <Textarea
              {...register("websiteAbout.existingWebsiteLikes")}
              placeholder="Features or elements you want to keep"
              rows={2}
            />
          </FormField>

          <FormField label="What do you want to change or improve?">
            <Textarea
              {...register("websiteAbout.existingWebsiteDislikes")}
              placeholder="Issues or things you want different"
              rows={2}
            />
          </FormField>
        </>
      )}
    </div>
  );
}
