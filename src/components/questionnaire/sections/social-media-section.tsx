"use client";

import { UseFormReturn } from "react-hook-form";
import { QuestionnaireData } from "@/lib/questionnaire-schema";
import { FormField } from "@/components/ui/form-field";
import { Input } from "@/components/ui/input";
import { CheckboxGroup } from "@/components/ui/checkbox-group";

interface SectionProps {
  form: UseFormReturn<QuestionnaireData>;
}

export function SocialMediaSection({ form }: SectionProps) {
  const { register, watch, setValue } = form;

  return (
    <div className="space-y-6">
      <FormField label="Which social media platforms do you use?">
        <CheckboxGroup
          options={[
            { value: "instagram", label: "Instagram" },
            { value: "facebook", label: "Facebook" },
            { value: "tiktok", label: "TikTok" },
            { value: "pinterest", label: "Pinterest" },
            { value: "youtube", label: "YouTube" },
            { value: "twitter", label: "Twitter/X" },
            { value: "linkedin", label: "LinkedIn" },
            { value: "threads", label: "Threads" },
          ]}
          value={watch("socialMedia.socialMediaAccounts") || []}
          onChange={(values) =>
            setValue("socialMedia.socialMediaAccounts", values)
          }
          columns={2}
        />
      </FormField>

      {watch("socialMedia.socialMediaAccounts")?.includes("instagram") && (
        <FormField label="Instagram Handle">
          <Input
            placeholder="@yourbrand"
            {...register("socialMedia.instagramHandle")}
          />
        </FormField>
      )}

      {watch("socialMedia.socialMediaAccounts")?.includes("facebook") && (
        <FormField label="Facebook Page">
          <Input
            placeholder="facebook.com/yourbrand"
            {...register("socialMedia.facebookPage")}
          />
        </FormField>
      )}

      {watch("socialMedia.socialMediaAccounts")?.includes("tiktok") && (
        <FormField label="TikTok Handle">
          <Input
            placeholder="@yourbrand"
            {...register("socialMedia.tiktokHandle")}
          />
        </FormField>
      )}

      {watch("socialMedia.socialMediaAccounts")?.includes("pinterest") && (
        <FormField label="Pinterest Profile">
          <Input
            placeholder="pinterest.com/yourbrand"
            {...register("socialMedia.pinterestProfile")}
          />
        </FormField>
      )}

      {watch("socialMedia.socialMediaAccounts")?.includes("youtube") && (
        <FormField label="YouTube Channel">
          <Input
            placeholder="youtube.com/@yourbrand"
            {...register("socialMedia.youtubeChannel")}
          />
        </FormField>
      )}

      <FormField label="Social Media Integrations">
        <CheckboxGroup
          options={[
            { value: "social_links", label: "Social links in header/footer" },
            { value: "share_buttons", label: "Share buttons on products" },
            { value: "instagram_feed", label: "Instagram feed on site" },
            { value: "instagram_shop", label: "Instagram shopping tags" },
            { value: "facebook_pixel", label: "Facebook Pixel" },
            { value: "tiktok_pixel", label: "TikTok Pixel" },
            { value: "pinterest_tag", label: "Pinterest Tag" },
            { value: "ugc", label: "User-generated content gallery" },
          ]}
          value={watch("socialMedia.socialIntegrations") || []}
          onChange={(values) =>
            setValue("socialMedia.socialIntegrations", values)
          }
          columns={2}
        />
      </FormField>

      <FormField label="Social Commerce Features">
        <CheckboxGroup
          options={[
            { value: "instagram_checkout", label: "Instagram Checkout" },
            { value: "facebook_shop", label: "Facebook Shop" },
            { value: "pinterest_buyable", label: "Pinterest Buyable Pins" },
            { value: "tiktok_shop", label: "TikTok Shop" },
            { value: "none", label: "Not interested in social commerce" },
          ]}
          value={watch("socialMedia.socialCommerce") || []}
          onChange={(values) =>
            setValue("socialMedia.socialCommerce", values)
          }
          columns={2}
        />
      </FormField>
    </div>
  );
}
