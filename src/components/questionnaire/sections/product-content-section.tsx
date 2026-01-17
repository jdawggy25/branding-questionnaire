"use client";

import { UseFormReturn } from "react-hook-form";
import { QuestionnaireData } from "@/lib/questionnaire-schema";
import { FormField } from "@/components/ui/form-field";
import { Select } from "@/components/ui/select";
import { CheckboxGroup } from "@/components/ui/checkbox-group";

interface SectionProps {
  form: UseFormReturn<QuestionnaireData>;
}

export function ProductContentSection({ form }: SectionProps) {
  const { watch, setValue } = form;

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <FormField label="Do you have product photos ready?">
          <Select
            value={watch("productContent.hasProductPhotos") || ""}
            onChange={(e) =>
              setValue("productContent.hasProductPhotos", e.target.value)
            }
          >
            <option value="">Select...</option>
            <option value="yes_professional">Yes, professional photos</option>
            <option value="yes_basic">Yes, but basic quality</option>
            <option value="some">For some products</option>
            <option value="no">No, need to take photos</option>
          </Select>
        </FormField>

        <FormField label="How many photos per product?">
          <Select
            value={watch("productContent.photosPerProduct") || ""}
            onChange={(e) =>
              setValue("productContent.photosPerProduct", e.target.value)
            }
          >
            <option value="">Select...</option>
            <option value="1">1 photo</option>
            <option value="2_3">2-3 photos</option>
            <option value="4_6">4-6 photos</option>
            <option value="7_plus">7+ photos</option>
            <option value="varies">Varies by product</option>
          </Select>
        </FormField>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <FormField label="Do you have product videos?">
          <Select
            value={watch("productContent.hasProductVideos") || ""}
            onChange={(e) =>
              setValue("productContent.hasProductVideos", e.target.value)
            }
          >
            <option value="">Select...</option>
            <option value="yes">Yes</option>
            <option value="some">For some products</option>
            <option value="no">No</option>
            <option value="want">No, but want to add</option>
          </Select>
        </FormField>

        <FormField label="Do you have 360° product views?">
          <Select
            value={watch("productContent.has360Views") || ""}
            onChange={(e) =>
              setValue("productContent.has360Views", e.target.value)
            }
          >
            <option value="">Select...</option>
            <option value="yes">Yes</option>
            <option value="some">For some products</option>
            <option value="no">No</option>
            <option value="want">No, but interested</option>
          </Select>
        </FormField>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <FormField label="Do you have product descriptions written?">
          <Select
            value={watch("productContent.hasProductDescriptions") || ""}
            onChange={(e) =>
              setValue("productContent.hasProductDescriptions", e.target.value)
            }
          >
            <option value="">Select...</option>
            <option value="yes_detailed">Yes, detailed descriptions</option>
            <option value="yes_basic">Yes, basic descriptions</option>
            <option value="some">For some products</option>
            <option value="no">No, need to write them</option>
          </Select>
        </FormField>

        <FormField label="Do you have detailed specifications?">
          <Select
            value={watch("productContent.hasDetailedSpecs") || ""}
            onChange={(e) =>
              setValue("productContent.hasDetailedSpecs", e.target.value)
            }
          >
            <option value="">Select...</option>
            <option value="yes">Yes, for all products</option>
            <option value="some">For some products</option>
            <option value="no">No</option>
          </Select>
        </FormField>
      </div>

      <FormField label="Do you have product data in a spreadsheet?">
        <Select
          value={watch("productContent.hasProductDataSpreadsheet") || ""}
          onChange={(e) =>
            setValue("productContent.hasProductDataSpreadsheet", e.target.value)
          }
        >
          <option value="">Select...</option>
          <option value="yes_complete">Yes, complete and organized</option>
          <option value="yes_partial">Yes, but incomplete</option>
          <option value="no">No spreadsheet</option>
        </Select>
      </FormField>

      <FormField label="What product data do you have available?">
        <CheckboxGroup
          options={[
            { value: "names", label: "Product names" },
            { value: "descriptions", label: "Descriptions" },
            { value: "prices", label: "Prices" },
            { value: "skus", label: "SKU/Part numbers" },
            { value: "weights", label: "Weights" },
            { value: "dimensions", label: "Dimensions" },
            { value: "photos", label: "Product photos" },
            { value: "categories", label: "Categories" },
            { value: "tags", label: "Tags/keywords" },
            { value: "inventory", label: "Inventory counts" },
            { value: "cost", label: "Cost of goods" },
            { value: "barcodes", label: "Barcodes/UPCs" },
          ]}
          value={watch("productContent.productDataAvailable") || []}
          onChange={(values) =>
            setValue("productContent.productDataAvailable", values)
          }
          columns={3}
        />
      </FormField>
    </div>
  );
}
