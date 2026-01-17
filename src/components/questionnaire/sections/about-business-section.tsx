"use client";

import { UseFormReturn } from "react-hook-form";
import { QuestionnaireData } from "@/lib/questionnaire-schema";
import { FormField } from "@/components/ui/form-field";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select } from "@/components/ui/select";
import { CheckboxGroup } from "@/components/ui/checkbox-group";

interface SectionProps {
  form: UseFormReturn<QuestionnaireData>;
}

export function AboutBusinessSection({ form }: SectionProps) {
  const { register, watch, setValue } = form;

  return (
    <div className="space-y-6">
      <FormField
        label="Describe Your Business"
        description="What do you sell and what makes your business unique?"
      >
        <Textarea
          placeholder="We sell handmade jewelry inspired by nature..."
          rows={4}
          {...register("aboutBusiness.businessDescription")}
        />
      </FormField>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <FormField label="Year Established">
          <Input
            placeholder="2020"
            {...register("aboutBusiness.yearEstablished")}
          />
        </FormField>

        <FormField label="Business Structure">
          <Select
            value={watch("aboutBusiness.businessStructure") || ""}
            onChange={(e) =>
              setValue("aboutBusiness.businessStructure", e.target.value)
            }
          >
            <option value="">Select...</option>
            <option value="sole_proprietor">Sole Proprietorship</option>
            <option value="llc">LLC</option>
            <option value="corporation">Corporation</option>
            <option value="partnership">Partnership</option>
            <option value="nonprofit">Non-profit</option>
            <option value="other">Other</option>
          </Select>
        </FormField>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <FormField label="Number of Employees">
          <Select
            value={watch("aboutBusiness.employeeCount") || ""}
            onChange={(e) =>
              setValue("aboutBusiness.employeeCount", e.target.value)
            }
          >
            <option value="">Select...</option>
            <option value="just_me">Just me</option>
            <option value="2_5">2-5</option>
            <option value="6_10">6-10</option>
            <option value="11_25">11-25</option>
            <option value="26_50">26-50</option>
            <option value="50_plus">50+</option>
          </Select>
        </FormField>

        <FormField label="Physical Location">
          <Select
            value={watch("aboutBusiness.physicalLocation") || ""}
            onChange={(e) =>
              setValue("aboutBusiness.physicalLocation", e.target.value)
            }
          >
            <option value="">Select...</option>
            <option value="home_based">Home-based</option>
            <option value="retail_store">Retail Store</option>
            <option value="office">Office Space</option>
            <option value="warehouse">Warehouse</option>
            <option value="multiple">Multiple Locations</option>
          </Select>
        </FormField>
      </div>

      <FormField label="Current Sales Channels">
        <CheckboxGroup
          options={[
            { value: "in_person", label: "In-person / Retail Store" },
            { value: "farmers_market", label: "Farmers Markets / Craft Fairs" },
            { value: "website", label: "Current Website" },
            { value: "etsy", label: "Etsy" },
            { value: "amazon", label: "Amazon" },
            { value: "ebay", label: "eBay" },
            { value: "social_media", label: "Social Media (Instagram, Facebook, etc.)" },
            { value: "wholesale", label: "Wholesale / B2B" },
            { value: "other", label: "Other" },
          ]}
          value={watch("aboutBusiness.currentSalesChannels") || []}
          onChange={(values) =>
            setValue("aboutBusiness.currentSalesChannels", values)
          }
          columns={2}
        />
      </FormField>

      <FormField
        label="Current E-commerce Platform"
        description="If you currently sell online, what platform do you use?"
      >
        <Input
          placeholder="Shopify, WooCommerce, Squarespace, etc."
          {...register("aboutBusiness.currentPlatform")}
        />
      </FormField>

      <FormField label="What do you like about your current setup?">
        <Textarea
          placeholder="Easy to manage products, good customer support..."
          rows={3}
          {...register("aboutBusiness.currentSetupLikes")}
        />
      </FormField>

      <FormField label="What problems are you experiencing?">
        <Textarea
          placeholder="Slow website, limited customization, high fees..."
          rows={3}
          {...register("aboutBusiness.currentSetupProblems")}
        />
      </FormField>

      <FormField label="Current Monthly Online Revenue">
        <Select
          value={watch("aboutBusiness.monthlyOnlineRevenue") || ""}
          onChange={(e) =>
            setValue("aboutBusiness.monthlyOnlineRevenue", e.target.value)
          }
        >
          <option value="">Select...</option>
          <option value="pre_revenue">Pre-revenue / Just starting</option>
          <option value="under_1k">Under $1,000</option>
          <option value="1k_5k">$1,000 - $5,000</option>
          <option value="5k_10k">$5,000 - $10,000</option>
          <option value="10k_25k">$10,000 - $25,000</option>
          <option value="25k_50k">$25,000 - $50,000</option>
          <option value="50k_100k">$50,000 - $100,000</option>
          <option value="100k_plus">$100,000+</option>
        </Select>
      </FormField>
    </div>
  );
}
