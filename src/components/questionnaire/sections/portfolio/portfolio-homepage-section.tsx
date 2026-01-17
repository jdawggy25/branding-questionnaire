"use client";

import { UseFormReturn } from "react-hook-form";
import { PortfolioData } from "@/lib/portfolio/portfolio-schema";
import { FormField } from "@/components/ui/form-field";
import { Select } from "@/components/ui/select";
import { CheckboxGroup } from "@/components/ui/checkbox-group";

interface SectionProps {
  form: UseFormReturn<PortfolioData>;
}

export function PortfolioHomepageSection({ form }: SectionProps) {
  const { watch, setValue } = form;

  return (
    <div className="space-y-6">
      <FormField label="Hero Section Style">
        <Select
          value={watch("portfolioHomepage.heroStyle") || ""}
          onChange={(e) => setValue("portfolioHomepage.heroStyle", e.target.value)}
        >
          <option value="">Select...</option>
          <option value="full_image">Full-screen featured image</option>
          <option value="slideshow">Image slideshow</option>
          <option value="video">Background video</option>
          <option value="minimal">Minimal text-focused</option>
          <option value="grid">Work grid immediately visible</option>
          <option value="split">Split (image + text)</option>
        </Select>
      </FormField>

      <FormField label="What elements on your homepage?">
        <CheckboxGroup
          options={[
            { value: "featured_work", label: "Featured projects" },
            { value: "about_snippet", label: "Brief about me section" },
            { value: "services", label: "Services overview" },
            { value: "testimonials", label: "Client testimonials" },
            { value: "client_logos", label: "Client logos" },
            { value: "blog_posts", label: "Recent blog posts" },
            { value: "contact_cta", label: "Contact call-to-action" },
            { value: "newsletter", label: "Newsletter signup" },
            { value: "social_feed", label: "Social media feed" },
          ]}
          value={watch("portfolioHomepage.homepageElements") || []}
          onChange={(values) => setValue("portfolioHomepage.homepageElements", values)}
          columns={2}
        />
      </FormField>

      <FormField label="Featured work count on homepage">
        <Select
          value={watch("portfolioHomepage.featuredWorkCount") || ""}
          onChange={(e) => setValue("portfolioHomepage.featuredWorkCount", e.target.value)}
        >
          <option value="">Select...</option>
          <option value="3">3 projects</option>
          <option value="4">4 projects</option>
          <option value="6">6 projects</option>
          <option value="8">8 projects</option>
          <option value="all">Show all work</option>
        </Select>
      </FormField>

      <FormField label="Primary call-to-action">
        <Select
          value={watch("portfolioHomepage.callToAction") || ""}
          onChange={(e) => setValue("portfolioHomepage.callToAction", e.target.value)}
        >
          <option value="">Select...</option>
          <option value="contact">Contact me</option>
          <option value="view_work">View my work</option>
          <option value="hire">Hire me</option>
          <option value="book">Book a session</option>
          <option value="quote">Get a quote</option>
        </Select>
      </FormField>

      <FormField label="Show services on homepage?">
        <Select
          value={watch("portfolioHomepage.showServices") || ""}
          onChange={(e) => setValue("portfolioHomepage.showServices", e.target.value)}
        >
          <option value="">Select...</option>
          <option value="yes_detailed">Yes, with descriptions</option>
          <option value="yes_simple">Yes, simple list</option>
          <option value="no">No, just on services page</option>
        </Select>
      </FormField>

      <FormField label="Mobile experience priorities">
        <CheckboxGroup
          options={[
            { value: "work_visible", label: "Work visible immediately" },
            { value: "fast_contact", label: "Easy contact access" },
            { value: "thumb_friendly", label: "Thumb-friendly navigation" },
            { value: "fast_loading", label: "Fast image loading" },
            { value: "swipe_gallery", label: "Swipeable galleries" },
          ]}
          value={watch("portfolioHomepage.mobileEmphasis") || []}
          onChange={(values) => setValue("portfolioHomepage.mobileEmphasis", values)}
          columns={2}
        />
      </FormField>
    </div>
  );
}
