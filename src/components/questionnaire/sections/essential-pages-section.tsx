"use client";

import { UseFormReturn } from "react-hook-form";
import { QuestionnaireData } from "@/lib/questionnaire-schema";
import { FormField } from "@/components/ui/form-field";
import { Input } from "@/components/ui/input";
import { CheckboxGroup } from "@/components/ui/checkbox-group";

interface SectionProps {
  form: UseFormReturn<QuestionnaireData>;
}

export function EssentialPagesSection({ form }: SectionProps) {
  const { register, watch, setValue } = form;

  return (
    <div className="space-y-6">
      <FormField label="About Company Pages">
        <CheckboxGroup
          options={[
            { value: "about_us", label: "About Us" },
            { value: "our_story", label: "Our Story" },
            { value: "team", label: "Meet the Team" },
            { value: "mission", label: "Mission/Values" },
            { value: "sustainability", label: "Sustainability" },
            { value: "press", label: "Press/Media" },
            { value: "careers", label: "Careers" },
          ]}
          value={watch("essentialPages.aboutCompanyPages") || []}
          onChange={(values) =>
            setValue("essentialPages.aboutCompanyPages", values)
          }
          columns={2}
        />
      </FormField>

      <FormField label="Customer Service Pages">
        <CheckboxGroup
          options={[
            { value: "contact", label: "Contact Us" },
            { value: "faq", label: "FAQ" },
            { value: "shipping_info", label: "Shipping Information" },
            { value: "returns_info", label: "Returns & Exchanges" },
            { value: "size_guide", label: "Size Guide" },
            { value: "product_care", label: "Product Care" },
            { value: "warranty", label: "Warranty Information" },
            { value: "order_tracking", label: "Track Your Order" },
          ]}
          value={watch("essentialPages.customerServicePages") || []}
          onChange={(values) =>
            setValue("essentialPages.customerServicePages", values)
          }
          columns={2}
        />
      </FormField>

      <FormField label="Legal & Policy Pages">
        <CheckboxGroup
          options={[
            { value: "privacy", label: "Privacy Policy" },
            { value: "terms", label: "Terms of Service" },
            { value: "return_policy", label: "Return Policy" },
            { value: "shipping_policy", label: "Shipping Policy" },
            { value: "cookie_policy", label: "Cookie Policy" },
            { value: "accessibility", label: "Accessibility Statement" },
          ]}
          value={watch("essentialPages.legalPolicyPages") || []}
          onChange={(values) =>
            setValue("essentialPages.legalPolicyPages", values)
          }
          columns={2}
        />
      </FormField>

      <FormField label="Marketing & Content Pages">
        <CheckboxGroup
          options={[
            { value: "blog", label: "Blog" },
            { value: "lookbook", label: "Lookbook/Gallery" },
            { value: "testimonials", label: "Testimonials Page" },
            { value: "gift_guide", label: "Gift Guide" },
            { value: "sale", label: "Sale/Clearance Page" },
            { value: "new_arrivals", label: "New Arrivals Page" },
            { value: "coming_soon", label: "Coming Soon Page" },
          ]}
          value={watch("essentialPages.marketingContentPages") || []}
          onChange={(values) =>
            setValue("essentialPages.marketingContentPages", values)
          }
          columns={2}
        />
      </FormField>

      <FormField label="Store Feature Pages">
        <CheckboxGroup
          options={[
            { value: "store_locator", label: "Store Locator" },
            { value: "wholesale", label: "Wholesale Inquiries" },
            { value: "affiliate", label: "Affiliate Program" },
            { value: "loyalty", label: "Loyalty Program" },
            { value: "gift_cards", label: "Gift Cards" },
            { value: "refer_friend", label: "Refer a Friend" },
          ]}
          value={watch("essentialPages.storeFeaturePages") || []}
          onChange={(values) =>
            setValue("essentialPages.storeFeaturePages", values)
          }
          columns={2}
        />
      </FormField>

      <FormField label="Other Pages Needed">
        <Input
          placeholder="Any other specific pages you need..."
          {...register("essentialPages.otherPages")}
        />
      </FormField>
    </div>
  );
}
