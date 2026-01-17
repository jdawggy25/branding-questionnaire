"use client";

import { UseFormReturn } from "react-hook-form";
import { BrandingData } from "@/lib/branding/branding-schema";
import { FormField } from "@/components/ui/form-field";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select } from "@/components/ui/select";
import { CheckboxGroup } from "@/components/ui/checkbox-group";

interface DesignInspirationSectionProps {
  form: UseFormReturn<BrandingData>;
}

export function DesignInspirationSection({ form }: DesignInspirationSectionProps) {
  const { register, watch, setValue } = form;

  return (
    <div className="space-y-6">
      <FormField label="What design styles appeal to you?">
        <CheckboxGroup
          options={[
            { value: "minimalist", label: "Minimalist - Clean, simple" },
            { value: "bold", label: "Bold - Strong, impactful" },
            { value: "elegant", label: "Elegant - Sophisticated, refined" },
            { value: "playful", label: "Playful - Fun, vibrant" },
            { value: "vintage", label: "Vintage - Retro, nostalgic" },
            { value: "modern", label: "Modern - Contemporary, fresh" },
            { value: "organic", label: "Organic - Natural, flowing" },
            { value: "geometric", label: "Geometric - Structured, tech" },
            { value: "luxury", label: "Luxury - Premium, exclusive" },
            { value: "rustic", label: "Rustic - Handcrafted, artisan" },
            { value: "corporate", label: "Corporate - Professional, established" },
            { value: "artistic", label: "Artistic - Creative, expressive" },
          ]}
          value={watch("designInspiration.preferredStyles") || []}
          onChange={(values) => setValue("designInspiration.preferredStyles", values)}
          columns={3}
        />
      </FormField>

      <FormField label="What visual mood should your brand evoke?">
        <CheckboxGroup
          options={[
            { value: "energetic", label: "Energetic" },
            { value: "calm", label: "Calm" },
            { value: "professional", label: "Professional" },
            { value: "friendly", label: "Friendly" },
            { value: "innovative", label: "Innovative" },
            { value: "trustworthy", label: "Trustworthy" },
            { value: "luxurious", label: "Luxurious" },
            { value: "approachable", label: "Approachable" },
            { value: "bold", label: "Bold" },
            { value: "sophisticated", label: "Sophisticated" },
          ]}
          value={watch("designInspiration.visualMood") || []}
          onChange={(values) => setValue("designInspiration.visualMood", values)}
          columns={3}
        />
      </FormField>

      <div className="space-y-4 pt-4">
        <h3 className="text-lg font-medium text-white/80">Brands You Admire</h3>
        <p className="text-sm text-white/40">Share 1-3 brands whose visual identity inspires you</p>

        <div className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <FormField label="Brand 1">
              <Input
                {...register("designInspiration.inspirationBrand1")}
                placeholder="Brand name"
              />
            </FormField>
            <FormField label="Why do you like their branding?">
              <Input
                {...register("designInspiration.inspirationBrand1Why")}
                placeholder="What specifically appeals to you?"
              />
            </FormField>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <FormField label="Brand 2">
              <Input
                {...register("designInspiration.inspirationBrand2")}
                placeholder="Brand name"
              />
            </FormField>
            <FormField label="Why do you like their branding?">
              <Input
                {...register("designInspiration.inspirationBrand2Why")}
                placeholder="What specifically appeals to you?"
              />
            </FormField>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <FormField label="Brand 3">
              <Input
                {...register("designInspiration.inspirationBrand3")}
                placeholder="Brand name"
              />
            </FormField>
            <FormField label="Why do you like their branding?">
              <Input
                {...register("designInspiration.inspirationBrand3Why")}
                placeholder="What specifically appeals to you?"
              />
            </FormField>
          </div>
        </div>
      </div>

      <div className="space-y-4 pt-4 border-t border-white/10">
        <h3 className="text-lg font-medium text-white/80">Brands to Avoid</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <FormField label="Brand you DON'T want to look like">
            <Input
              {...register("designInspiration.dislikedBrand1")}
              placeholder="Brand name"
            />
          </FormField>
          <FormField label="Why?">
            <Input
              {...register("designInspiration.dislikedBrand1Why")}
              placeholder="What don't you like about their branding?"
            />
          </FormField>
        </div>
      </div>

      <FormField label="What visual elements interest you?">
        <CheckboxGroup
          options={[
            { value: "icons", label: "Icons & symbols" },
            { value: "patterns", label: "Patterns & textures" },
            { value: "illustrations", label: "Illustrations" },
            { value: "photography", label: "Photography" },
            { value: "gradients", label: "Gradients" },
            { value: "lines", label: "Lines & shapes" },
            { value: "3d", label: "3D elements" },
            { value: "animation", label: "Motion/Animation" },
          ]}
          value={watch("designInspiration.visualElements") || []}
          onChange={(values) => setValue("designInspiration.visualElements", values)}
          columns={2}
        />
      </FormField>

      <FormField label="Preferred iconography style">
        <Select {...register("designInspiration.iconographyStyle")}>
          <option value="">Select...</option>
          <option value="outlined">Outlined - Light, modern</option>
          <option value="filled">Filled - Bold, solid</option>
          <option value="duotone">Duotone - Stylized, trendy</option>
          <option value="hand-drawn">Hand-drawn - Casual, friendly</option>
          <option value="3d">3D - Dimensional, dynamic</option>
          <option value="none">No preference</option>
        </Select>
      </FormField>

      <FormField label="Preferred photography style">
        <Select {...register("designInspiration.photographyStyle")}>
          <option value="">Select...</option>
          <option value="professional">Professional studio shots</option>
          <option value="lifestyle">Lifestyle photography</option>
          <option value="candid">Candid/authentic shots</option>
          <option value="artistic">Artistic/editorial style</option>
          <option value="minimal">Minimal/clean compositions</option>
          <option value="bold">Bold/high contrast</option>
          <option value="none">No photography needed</option>
        </Select>
      </FormField>

      <FormField label="Preferred illustration style (if applicable)">
        <Select {...register("designInspiration.illustrationStyle")}>
          <option value="">Select...</option>
          <option value="flat">Flat/vector style</option>
          <option value="line-art">Line art</option>
          <option value="hand-drawn">Hand-drawn/sketch</option>
          <option value="isometric">Isometric/3D</option>
          <option value="realistic">Realistic</option>
          <option value="abstract">Abstract</option>
          <option value="none">No illustrations needed</option>
        </Select>
      </FormField>
    </div>
  );
}
