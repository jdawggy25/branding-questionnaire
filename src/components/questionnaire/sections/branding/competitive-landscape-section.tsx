"use client";

import { UseFormReturn } from "react-hook-form";
import { BrandingData } from "@/lib/branding/branding-schema";
import { FormField } from "@/components/ui/form-field";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select } from "@/components/ui/select";

interface CompetitiveLandscapeSectionProps {
  form: UseFormReturn<BrandingData>;
}

export function CompetitiveLandscapeSection({ form }: CompetitiveLandscapeSectionProps) {
  const { register } = form;

  return (
    <div className="space-y-8">
      <div className="space-y-4">
        <h3 className="text-lg font-medium text-white/80">Competitor 1</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <FormField label="Competitor name">
            <Input
              {...register("competitiveLandscape.competitor1Name")}
              placeholder="Company name"
            />
          </FormField>
          <FormField label="Website">
            <Input
              {...register("competitiveLandscape.competitor1Website")}
              placeholder="https://..."
            />
          </FormField>
        </div>
        <FormField label="What do they do well? (Their strengths)">
          <Textarea
            {...register("competitiveLandscape.competitor1Strengths")}
            placeholder="What do you admire about their brand or business?"
            rows={2}
          />
        </FormField>
        <FormField label="Where could they improve? (Their weaknesses)">
          <Textarea
            {...register("competitiveLandscape.competitor1Weaknesses")}
            placeholder="What opportunities do you see that they're missing?"
            rows={2}
          />
        </FormField>
      </div>

      <div className="space-y-4">
        <h3 className="text-lg font-medium text-white/80">Competitor 2</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <FormField label="Competitor name">
            <Input
              {...register("competitiveLandscape.competitor2Name")}
              placeholder="Company name"
            />
          </FormField>
          <FormField label="Website">
            <Input
              {...register("competitiveLandscape.competitor2Website")}
              placeholder="https://..."
            />
          </FormField>
        </div>
        <FormField label="What do they do well?">
          <Textarea
            {...register("competitiveLandscape.competitor2Strengths")}
            placeholder="What do you admire about their brand or business?"
            rows={2}
          />
        </FormField>
        <FormField label="Where could they improve?">
          <Textarea
            {...register("competitiveLandscape.competitor2Weaknesses")}
            placeholder="What opportunities do you see that they're missing?"
            rows={2}
          />
        </FormField>
      </div>

      <div className="space-y-4">
        <h3 className="text-lg font-medium text-white/80">Competitor 3</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <FormField label="Competitor name">
            <Input
              {...register("competitiveLandscape.competitor3Name")}
              placeholder="Company name"
            />
          </FormField>
          <FormField label="Website">
            <Input
              {...register("competitiveLandscape.competitor3Website")}
              placeholder="https://..."
            />
          </FormField>
        </div>
        <FormField label="What do they do well?">
          <Textarea
            {...register("competitiveLandscape.competitor3Strengths")}
            placeholder="What do you admire about their brand or business?"
            rows={2}
          />
        </FormField>
        <FormField label="Where could they improve?">
          <Textarea
            {...register("competitiveLandscape.competitor3Weaknesses")}
            placeholder="What opportunities do you see that they're missing?"
            rows={2}
          />
        </FormField>
      </div>

      <div className="space-y-6 pt-4 border-t border-white/10">
        <FormField label="How would you describe your position in the market?">
          <Select {...register("competitiveLandscape.marketPosition")}>
            <option value="">Select...</option>
            <option value="leader">Market leader</option>
            <option value="challenger">Challenger / Growing</option>
            <option value="niche">Niche player</option>
            <option value="new-entrant">New entrant</option>
            <option value="established-small">Established small player</option>
          </Select>
        </FormField>

        <FormField label="What makes you different from your competitors?">
          <Textarea
            {...register("competitiveLandscape.differentiators")}
            placeholder="What's unique about your approach, product, or service?"
            rows={3}
          />
        </FormField>

        <FormField label="What's your competitive advantage?">
          <Textarea
            {...register("competitiveLandscape.competitiveAdvantage")}
            placeholder="Why should customers choose you over competitors?"
            rows={3}
          />
        </FormField>
      </div>
    </div>
  );
}
