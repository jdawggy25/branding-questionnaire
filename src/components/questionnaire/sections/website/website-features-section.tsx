"use client";

import { UseFormReturn } from "react-hook-form";
import { WebsiteData } from "@/lib/website/website-schema";
import { FormField } from "@/components/ui/form-field";
import { Textarea } from "@/components/ui/textarea";
import { Select } from "@/components/ui/select";
import { CheckboxGroup } from "@/components/ui/checkbox-group";

interface WebsiteFeaturesSectionProps {
  form: UseFormReturn<WebsiteData>;
}

export function WebsiteFeaturesSection({ form }: WebsiteFeaturesSectionProps) {
  const { register, watch, setValue } = form;

  return (
    <div className="space-y-6">
      <FormField label="Do you need a contact form?">
        <Select {...register("websiteFeatures.contactForm")}>
          <option value="">Select...</option>
          <option value="simple">Yes, a simple contact form</option>
          <option value="detailed">Yes, with multiple fields</option>
          <option value="multiple">Yes, different forms for different purposes</option>
          <option value="no">No, just display contact info</option>
        </Select>
      </FormField>

      {watch("websiteFeatures.contactForm") &&
        watch("websiteFeatures.contactForm") !== "no" && (
          <FormField label="What fields should the contact form have?">
            <CheckboxGroup
              options={[
                { value: "name", label: "Name" },
                { value: "email", label: "Email" },
                { value: "phone", label: "Phone" },
                { value: "subject", label: "Subject" },
                { value: "message", label: "Message" },
                { value: "company", label: "Company name" },
                { value: "service", label: "Service interested in" },
                { value: "budget", label: "Budget range" },
                { value: "file", label: "File upload" },
              ]}
              value={watch("websiteFeatures.contactFormFields") || []}
              onChange={(values) =>
                setValue("websiteFeatures.contactFormFields", values)
              }
            />
          </FormField>
        )}

      <FormField label="Do you need a map showing your location?">
        <Select {...register("websiteFeatures.mapLocation")}>
          <option value="">Select...</option>
          <option value="yes">Yes, show on contact page</option>
          <option value="multiple">Yes, I have multiple locations</option>
          <option value="no">No map needed</option>
          <option value="online-only">I am online-only, no physical location</option>
        </Select>
      </FormField>

      <FormField label="Do you want a newsletter signup?">
        <Select {...register("websiteFeatures.newsletter")}>
          <option value="">Select...</option>
          <option value="yes">Yes</option>
          <option value="maybe">Maybe in the future</option>
          <option value="no">No</option>
        </Select>
      </FormField>

      <FormField label="Do you need a photo gallery?">
        <Select {...register("websiteFeatures.photoGallery")}>
          <option value="">Select...</option>
          <option value="yes">Yes, showcase photos</option>
          <option value="portfolio">Yes, for portfolio/work samples</option>
          <option value="no">No</option>
        </Select>
      </FormField>

      <FormField label="Will you have video content?">
        <Select {...register("websiteFeatures.videoContent")}>
          <option value="">Select...</option>
          <option value="youtube">Yes, embedded from YouTube/Vimeo</option>
          <option value="hosted">Yes, self-hosted videos</option>
          <option value="maybe">Maybe in the future</option>
          <option value="no">No</option>
        </Select>
      </FormField>

      <FormField label="Do you want to display testimonials?">
        <Select {...register("websiteFeatures.testimonials")}>
          <option value="">Select...</option>
          <option value="yes">Yes, I have testimonials ready</option>
          <option value="collect">Yes, but I need to collect them</option>
          <option value="reviews">Link to Google/Yelp reviews instead</option>
          <option value="no">No</option>
        </Select>
      </FormField>

      <FormField label="Do you need an FAQ section?">
        <Select {...register("websiteFeatures.faq")}>
          <option value="">Select...</option>
          <option value="yes">Yes</option>
          <option value="maybe">Maybe later</option>
          <option value="no">No</option>
        </Select>
      </FormField>

      <FormField label="Any other features you need?">
        <Textarea
          {...register("websiteFeatures.otherFeatures")}
          placeholder="e.g., online booking, live chat, member login..."
          rows={3}
        />
      </FormField>
    </div>
  );
}
