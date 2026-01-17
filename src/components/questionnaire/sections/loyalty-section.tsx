"use client";

import { UseFormReturn } from "react-hook-form";
import { QuestionnaireData } from "@/lib/questionnaire-schema";
import { FormField } from "@/components/ui/form-field";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { CheckboxGroup } from "@/components/ui/checkbox-group";

interface SectionProps {
  form: UseFormReturn<QuestionnaireData>;
}

export function LoyaltySection({ form }: SectionProps) {
  const { register, watch, setValue } = form;

  return (
    <div className="space-y-6">
      <FormField label="Do you want a loyalty/rewards program?">
        <Select
          value={watch("loyalty.wantsLoyaltyProgram") || ""}
          onChange={(e) =>
            setValue("loyalty.wantsLoyaltyProgram", e.target.value)
          }
        >
          <option value="">Select...</option>
          <option value="yes">Yes, important for retention</option>
          <option value="future">Maybe in the future</option>
          <option value="no">No, not needed</option>
        </Select>
      </FormField>

      {watch("loyalty.wantsLoyaltyProgram") === "yes" && (
        <>
          <FormField label="Loyalty Program Type">
            <CheckboxGroup
              options={[
                { value: "points_purchase", label: "Points per purchase" },
                { value: "points_dollar", label: "Points per dollar spent" },
                { value: "tiered", label: "Tiered rewards (Bronze, Silver, Gold)" },
                { value: "visits", label: "Reward after X purchases" },
                { value: "birthday", label: "Birthday rewards" },
                { value: "referral_points", label: "Points for referrals" },
                { value: "social_points", label: "Points for social actions" },
                { value: "vip", label: "VIP membership program" },
              ]}
              value={watch("loyalty.loyaltyProgramType") || []}
              onChange={(values) =>
                setValue("loyalty.loyaltyProgramType", values)
              }
              columns={2}
            />
          </FormField>

          <FormField label="Points Redemption Options">
            <CheckboxGroup
              options={[
                { value: "discount_dollar", label: "Dollar off discounts" },
                { value: "discount_percent", label: "Percentage off discounts" },
                { value: "free_shipping", label: "Free shipping" },
                { value: "free_product", label: "Free products" },
                { value: "exclusive_access", label: "Exclusive product access" },
              ]}
              value={watch("loyalty.pointsRedemption") || []}
              onChange={(values) =>
                setValue("loyalty.pointsRedemption", values)
              }
              columns={2}
            />
          </FormField>
        </>
      )}

      <div className="pt-4 border-t border-[var(--border)]">
        <h3 className="text-lg font-medium text-[var(--foreground)] mb-4">
          Referral Program
        </h3>

        <FormField label="Do you want a referral program?">
          <Select
            value={watch("referral.wantsReferralProgram") || ""}
            onChange={(e) =>
              setValue("referral.wantsReferralProgram", e.target.value)
            }
          >
            <option value="">Select...</option>
            <option value="yes">Yes</option>
            <option value="future">Maybe later</option>
            <option value="no">No</option>
          </Select>
        </FormField>

        {watch("referral.wantsReferralProgram") === "yes" && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-4">
            <FormField label="Reward for referrer">
              <Input
                placeholder="$10 credit, 15% off, etc."
                {...register("referral.referrerReward")}
              />
            </FormField>

            <FormField label="Reward for referred friend">
              <Input
                placeholder="$10 off first order, etc."
                {...register("referral.referredReward")}
              />
            </FormField>
          </div>
        )}
      </div>
    </div>
  );
}
