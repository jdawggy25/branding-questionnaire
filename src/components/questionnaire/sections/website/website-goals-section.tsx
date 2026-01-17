"use client";

import { UseFormReturn } from "react-hook-form";
import { WebsiteData } from "@/lib/website/website-schema";
import { FormField } from "@/components/ui/form-field";
import { Textarea } from "@/components/ui/textarea";
import { Select } from "@/components/ui/select";
import { CheckboxGroup } from "@/components/ui/checkbox-group";

interface WebsiteGoalsSectionProps {
  form: UseFormReturn<WebsiteData>;
}

export function WebsiteGoalsSection({ form }: WebsiteGoalsSectionProps) {
  const { register, watch, setValue } = form;

  return (
    <div className="space-y-6">
      <FormField label="What is the primary goal of your website?">
        <Select {...register("websiteGoals.primaryGoal")}>
          <option value="">Select...</option>
          <option value="inform">Inform visitors about my business</option>
          <option value="leads">Generate leads/inquiries</option>
          <option value="credibility">Establish credibility and trust</option>
          <option value="showcase">Showcase work or services</option>
          <option value="contact">Make it easy for people to contact me</option>
          <option value="bookings">Allow online bookings/appointments</option>
          <option value="community">Build a community</option>
          <option value="other">Other</option>
        </Select>
      </FormField>

      <FormField label="Any secondary goals?">
        <CheckboxGroup
          options={[
            { value: "brand-awareness", label: "Increase brand awareness" },
            { value: "seo", label: "Rank well in search engines" },
            { value: "social-proof", label: "Show testimonials/reviews" },
            { value: "educate", label: "Educate visitors about my industry" },
            { value: "news", label: "Share news and updates" },
            { value: "recruit", label: "Attract employees/talent" },
            { value: "partnerships", label: "Attract partners or investors" },
          ]}
          value={watch("websiteGoals.secondaryGoals") || []}
          onChange={(values) => setValue("websiteGoals.secondaryGoals", values)}
        />
      </FormField>

      <FormField label="How will you measure if the website is successful?">
        <Textarea
          {...register("websiteGoals.successMeasures")}
          placeholder="e.g., More phone calls, contact form submissions, foot traffic..."
          rows={3}
        />
      </FormField>

      <FormField label="What action do you want visitors to take?">
        <Select {...register("websiteGoals.callToAction")}>
          <option value="">Select the primary action...</option>
          <option value="call">Call you</option>
          <option value="contact-form">Fill out a contact form</option>
          <option value="email">Send an email</option>
          <option value="book">Book an appointment</option>
          <option value="quote">Request a quote</option>
          <option value="visit">Visit your location</option>
          <option value="learn">Learn more about services</option>
          <option value="other">Other</option>
        </Select>
      </FormField>
    </div>
  );
}
