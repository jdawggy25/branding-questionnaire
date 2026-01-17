"use client";

import { UseFormReturn } from "react-hook-form";
import { PortfolioData } from "@/lib/portfolio/portfolio-schema";
import { FormField } from "@/components/ui/form-field";
import { Textarea } from "@/components/ui/textarea";
import { Select } from "@/components/ui/select";
import { CheckboxGroup } from "@/components/ui/checkbox-group";

interface SectionProps {
  form: UseFormReturn<PortfolioData>;
}

export function PortfolioGoalsSection({ form }: SectionProps) {
  const { register, watch, setValue } = form;

  return (
    <div className="space-y-6">
      <FormField label="What's the main purpose of your portfolio website?">
        <CheckboxGroup
          options={[
            { value: "attract_clients", label: "Attract new clients" },
            { value: "showcase_work", label: "Showcase my best work" },
            { value: "establish_authority", label: "Establish authority in my field" },
            { value: "sell_services", label: "Sell my services directly" },
            { value: "get_hired", label: "Get hired for a full-time position" },
            { value: "personal_brand", label: "Build my personal brand" },
            { value: "network", label: "Network with other creatives" },
          ]}
          value={watch("portfolioGoals.websitePurpose") || []}
          onChange={(values) => setValue("portfolioGoals.websitePurpose", values)}
          columns={2}
        />
      </FormField>

      <FormField label="What's your primary goal?">
        <Select
          value={watch("portfolioGoals.primaryGoal") || ""}
          onChange={(e) => setValue("portfolioGoals.primaryGoal", e.target.value)}
        >
          <option value="">Select...</option>
          <option value="more_inquiries">Get more project inquiries</option>
          <option value="higher_rates">Attract higher-paying clients</option>
          <option value="specific_niche">Focus on a specific niche</option>
          <option value="brand_presence">Establish online presence</option>
          <option value="showcase_range">Show range of capabilities</option>
        </Select>
      </FormField>

      <FormField label="How will you measure success?">
        <CheckboxGroup
          options={[
            { value: "inquiries", label: "Number of inquiries" },
            { value: "bookings", label: "Project bookings" },
            { value: "traffic", label: "Website traffic" },
            { value: "social_followers", label: "Social media growth" },
            { value: "recognition", label: "Industry recognition" },
            { value: "referrals", label: "Client referrals" },
          ]}
          value={watch("portfolioGoals.successMeasures") || []}
          onChange={(values) => setValue("portfolioGoals.successMeasures", values)}
          columns={2}
        />
      </FormField>

      <FormField
        label="Who is your target audience?"
        description="Describe your ideal client or viewer"
      >
        <Textarea
          placeholder="Engaged couples looking for a wedding photographer, tech startups needing brand identity..."
          rows={3}
          {...register("portfolioGoals.targetAudience")}
        />
      </FormField>

      <FormField
        label="Portfolio sites you admire"
        description="Share links to portfolios that inspire you (optional)"
      >
        <Textarea
          placeholder="https://example1.com - I love their minimal layout&#10;https://example2.com - Great project presentations"
          rows={4}
          {...register("portfolioGoals.competitorSites")}
        />
      </FormField>
    </div>
  );
}
