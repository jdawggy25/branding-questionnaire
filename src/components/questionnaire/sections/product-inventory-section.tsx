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

export function ProductInventorySection({ form }: SectionProps) {
  const { register, watch, setValue } = form;

  return (
    <div className="space-y-6">
      <FormField label="How many unique products do you have?">
        <Select
          value={watch("productInventory.uniqueProductCount") || ""}
          onChange={(e) =>
            setValue("productInventory.uniqueProductCount", e.target.value)
          }
        >
          <option value="">Select...</option>
          <option value="1_10">1-10 products</option>
          <option value="11_50">11-50 products</option>
          <option value="51_100">51-100 products</option>
          <option value="101_500">101-500 products</option>
          <option value="501_1000">501-1,000 products</option>
          <option value="1000_plus">1,000+ products</option>
        </Select>
      </FormField>

      <FormField label="How often do you add new products?">
        <Select
          value={watch("productInventory.addNewProductsFrequency") || ""}
          onChange={(e) =>
            setValue("productInventory.addNewProductsFrequency", e.target.value)
          }
        >
          <option value="">Select...</option>
          <option value="rarely">Rarely (stable catalog)</option>
          <option value="monthly">Monthly</option>
          <option value="weekly">Weekly</option>
          <option value="daily">Daily</option>
          <option value="seasonal">Seasonally (collections)</option>
        </Select>
      </FormField>

      <FormField label="Do you discontinue products?">
        <Select
          value={watch("productInventory.discontinueProducts") || ""}
          onChange={(e) =>
            setValue("productInventory.discontinueProducts", e.target.value)
          }
        >
          <option value="">Select...</option>
          <option value="no">No, all products stay available</option>
          <option value="rarely">Rarely</option>
          <option value="sometimes">Sometimes</option>
          <option value="often">Often (rotating inventory)</option>
        </Select>
      </FormField>

      <FormField label="Do your products have variations (size, color, etc.)?">
        <Select
          value={watch("productInventory.hasVariations") || ""}
          onChange={(e) =>
            setValue("productInventory.hasVariations", e.target.value)
          }
        >
          <option value="">Select...</option>
          <option value="no">No variations</option>
          <option value="simple">Simple variations (1-2 options)</option>
          <option value="moderate">Moderate (several options)</option>
          <option value="complex">Complex (many combinations)</option>
        </Select>
      </FormField>

      {watch("productInventory.hasVariations") !== "no" && (
        <>
          <FormField label="What types of variations?">
            <CheckboxGroup
              options={[
                { value: "size", label: "Size" },
                { value: "color", label: "Color" },
                { value: "material", label: "Material" },
                { value: "style", label: "Style" },
                { value: "scent", label: "Scent/Flavor" },
                { value: "length", label: "Length" },
                { value: "capacity", label: "Capacity/Volume" },
                { value: "bundle_size", label: "Bundle Size (pack of 3, etc.)" },
                { value: "other", label: "Other" },
              ]}
              value={watch("productInventory.variationTypes") || []}
              onChange={(values) =>
                setValue("productInventory.variationTypes", values)
              }
              columns={3}
            />
          </FormField>

          <FormField
            label="Most Complex Product Variations"
            description="Describe your product with the most variations"
          >
            <Textarea
              placeholder="Our t-shirts come in 5 sizes, 12 colors, and 3 fits = 180 combinations..."
              rows={3}
              {...register("productInventory.mostComplexVariations")}
            />
          </FormField>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <FormField label="Do variations have different prices?">
              <Select
                value={watch("productInventory.variationsDifferentPrices") || ""}
                onChange={(e) =>
                  setValue(
                    "productInventory.variationsDifferentPrices",
                    e.target.value
                  )
                }
              >
                <option value="">Select...</option>
                <option value="no">No, same price for all</option>
                <option value="some">Some variations differ</option>
                <option value="yes">Yes, prices vary significantly</option>
              </Select>
            </FormField>

            <FormField label="Do variations have different weights?">
              <Select
                value={watch("productInventory.variationsDifferentWeights") || ""}
                onChange={(e) =>
                  setValue(
                    "productInventory.variationsDifferentWeights",
                    e.target.value
                  )
                }
              >
                <option value="">Select...</option>
                <option value="no">No, similar weights</option>
                <option value="some">Some differences</option>
                <option value="yes">Yes, significant differences</option>
              </Select>
            </FormField>
          </div>
        </>
      )}

      <FormField label="Where do your products come from?">
        <CheckboxGroup
          options={[
            { value: "make_myself", label: "I make them myself" },
            { value: "local_artisans", label: "Local artisans/makers" },
            { value: "manufacturer", label: "Manufacturer (domestic)" },
            { value: "overseas", label: "Overseas manufacturing" },
            { value: "wholesale", label: "Wholesale suppliers" },
            { value: "dropship", label: "Dropship suppliers" },
            { value: "print_on_demand", label: "Print-on-demand" },
          ]}
          value={watch("productInventory.productSourcing") || []}
          onChange={(values) =>
            setValue("productInventory.productSourcing", values)
          }
          columns={2}
        />
      </FormField>
    </div>
  );
}
