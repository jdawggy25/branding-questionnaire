"use client";

import { UseFormReturn } from "react-hook-form";
import { BrandingData } from "@/lib/branding/branding-schema";
import { FormField } from "@/components/ui/form-field";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select } from "@/components/ui/select";
import { CheckboxGroup } from "@/components/ui/checkbox-group";

interface BrandValuesVoiceSectionProps {
  form: UseFormReturn<BrandingData>;
}

export function BrandValuesVoiceSection({ form }: BrandValuesVoiceSectionProps) {
  const { register, watch, setValue } = form;

  return (
    <div className="space-y-6">
      <FormField label="What are your brand's core values? (Select up to 5)">
        <CheckboxGroup
          options={[
            { value: "innovation", label: "Innovation" },
            { value: "quality", label: "Quality" },
            { value: "integrity", label: "Integrity" },
            { value: "customer-focus", label: "Customer Focus" },
            { value: "sustainability", label: "Sustainability" },
            { value: "creativity", label: "Creativity" },
            { value: "excellence", label: "Excellence" },
            { value: "authenticity", label: "Authenticity" },
            { value: "collaboration", label: "Collaboration" },
            { value: "transparency", label: "Transparency" },
            { value: "reliability", label: "Reliability" },
            { value: "passion", label: "Passion" },
            { value: "community", label: "Community" },
            { value: "simplicity", label: "Simplicity" },
            { value: "empowerment", label: "Empowerment" },
          ]}
          value={watch("brandValuesVoice.coreValues") || []}
          onChange={(values) => setValue("brandValuesVoice.coreValues", values)}
          columns={3}
        />
      </FormField>

      <FormField label="Any other values not listed above?">
        <Input
          {...register("brandValuesVoice.customValues")}
          placeholder="e.g., Craftsmanship, Adventure, Heritage..."
        />
      </FormField>

      <FormField label="How would you describe your brand's personality? (Select all that apply)">
        <CheckboxGroup
          options={[
            { value: "professional", label: "Professional" },
            { value: "friendly", label: "Friendly" },
            { value: "bold", label: "Bold" },
            { value: "sophisticated", label: "Sophisticated" },
            { value: "playful", label: "Playful" },
            { value: "trustworthy", label: "Trustworthy" },
            { value: "innovative", label: "Innovative" },
            { value: "luxurious", label: "Luxurious" },
            { value: "approachable", label: "Approachable" },
            { value: "authoritative", label: "Authoritative" },
            { value: "warm", label: "Warm" },
            { value: "edgy", label: "Edgy" },
            { value: "classic", label: "Classic" },
            { value: "modern", label: "Modern" },
            { value: "down-to-earth", label: "Down-to-earth" },
          ]}
          value={watch("brandValuesVoice.brandPersonality") || []}
          onChange={(values) => setValue("brandValuesVoice.brandPersonality", values)}
          columns={3}
        />
      </FormField>

      <FormField label="What tone should your brand communications have?">
        <CheckboxGroup
          options={[
            { value: "formal", label: "Formal" },
            { value: "casual", label: "Casual" },
            { value: "humorous", label: "Humorous" },
            { value: "serious", label: "Serious" },
            { value: "inspirational", label: "Inspirational" },
            { value: "educational", label: "Educational" },
            { value: "conversational", label: "Conversational" },
            { value: "authoritative", label: "Authoritative" },
            { value: "empathetic", label: "Empathetic" },
            { value: "enthusiastic", label: "Enthusiastic" },
          ]}
          value={watch("brandValuesVoice.brandTone") || []}
          onChange={(values) => setValue("brandValuesVoice.brandTone", values)}
          columns={2}
        />
      </FormField>

      <FormField label="How should your brand communicate with customers?">
        <Select {...register("brandValuesVoice.communicationStyle")}>
          <option value="">Select...</option>
          <option value="we">As a team - "We believe..."</option>
          <option value="i">Personally - "I'm here to help..."</option>
          <option value="brand">As the brand - "[Brand name] delivers..."</option>
          <option value="you">Customer-focused - "You'll experience..."</option>
        </Select>
      </FormField>

      <FormField label="Describe your ideal brand voice in your own words">
        <Textarea
          {...register("brandValuesVoice.brandVoiceDescription")}
          placeholder="If your brand were a person, how would they speak? What would they sound like?"
          rows={4}
        />
      </FormField>

      <FormField label="What 3-5 words should people use to describe your brand?">
        <Input
          {...register("brandValuesVoice.wordsToDescribe")}
          placeholder="e.g., Innovative, Reliable, Premium"
        />
      </FormField>

      <FormField label="What words should your brand NEVER be associated with?">
        <Input
          {...register("brandValuesVoice.wordsToAvoid")}
          placeholder="e.g., Cheap, Boring, Generic"
        />
      </FormField>

      <FormField label="If your brand were a character archetype, which would it be?">
        <Select {...register("brandValuesVoice.brandArchetype")}>
          <option value="">Select an archetype...</option>
          <option value="hero">The Hero - Courageous, determined, inspiring</option>
          <option value="outlaw">The Outlaw - Rebellious, disruptive, revolutionary</option>
          <option value="magician">The Magician - Visionary, transformative, innovative</option>
          <option value="everyman">The Everyman - Relatable, honest, down-to-earth</option>
          <option value="lover">The Lover - Passionate, sensual, appreciative</option>
          <option value="jester">The Jester - Fun, playful, entertaining</option>
          <option value="caregiver">The Caregiver - Nurturing, generous, supportive</option>
          <option value="ruler">The Ruler - Authoritative, premium, powerful</option>
          <option value="creator">The Creator - Creative, artistic, imaginative</option>
          <option value="innocent">The Innocent - Pure, optimistic, trustworthy</option>
          <option value="sage">The Sage - Wise, knowledgeable, trusted advisor</option>
          <option value="explorer">The Explorer - Adventurous, independent, pioneering</option>
        </Select>
      </FormField>
    </div>
  );
}
