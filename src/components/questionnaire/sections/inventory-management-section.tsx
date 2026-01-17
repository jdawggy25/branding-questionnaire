"use client";

import { UseFormReturn } from "react-hook-form";
import { QuestionnaireData } from "@/lib/questionnaire-schema";
import { FormField } from "@/components/ui/form-field";
import { Select } from "@/components/ui/select";
import { CheckboxGroup } from "@/components/ui/checkbox-group";

interface SectionProps {
  form: UseFormReturn<QuestionnaireData>;
}

export function InventoryManagementSection({ form }: SectionProps) {
  const { watch, setValue } = form;

  return (
    <div className="space-y-6">
      <FormField label="How do you currently track inventory?">
        <Select
          value={watch("inventoryManagement.currentInventoryTracking") || ""}
          onChange={(e) =>
            setValue(
              "inventoryManagement.currentInventoryTracking",
              e.target.value
            )
          }
        >
          <option value="">Select...</option>
          <option value="manually">Manually (spreadsheets, paper)</option>
          <option value="platform">Through my website platform</option>
          <option value="software">Dedicated inventory software</option>
          <option value="erp">ERP system</option>
          <option value="none">Don't track inventory</option>
        </Select>
      </FormField>

      <FormField label="Do you sell the same inventory in multiple places?">
        <Select
          value={
            watch("inventoryManagement.sellSameInventoryMultiplePlaces") || ""
          }
          onChange={(e) =>
            setValue(
              "inventoryManagement.sellSameInventoryMultiplePlaces",
              e.target.value
            )
          }
        >
          <option value="">Select...</option>
          <option value="no">No, only selling online</option>
          <option value="yes_manual">Yes, I update inventory manually</option>
          <option value="yes_sync">Yes, with automatic syncing</option>
        </Select>
      </FormField>

      {watch("inventoryManagement.sellSameInventoryMultiplePlaces")?.includes(
        "yes"
      ) && (
        <FormField label="How do you sync inventory across channels?">
          <Select
            value={watch("inventoryManagement.inventorySyncMethod") || ""}
            onChange={(e) =>
              setValue("inventoryManagement.inventorySyncMethod", e.target.value)
            }
          >
            <option value="">Select...</option>
            <option value="manual">Manual updates</option>
            <option value="csv">CSV imports/exports</option>
            <option value="integration">Integration/app</option>
            <option value="api">API connection</option>
            <option value="need_solution">Need a solution</option>
          </Select>
        </FormField>
      )}

      <FormField label="Which inventory features do you need?">
        <CheckboxGroup
          options={[
            { value: "stock_levels", label: "Track stock levels" },
            { value: "low_stock_alerts", label: "Low stock alerts" },
            { value: "reorder_points", label: "Automatic reorder points" },
            { value: "multiple_locations", label: "Multiple warehouse locations" },
            { value: "backorders", label: "Backorder capability" },
            { value: "preorders", label: "Pre-order support" },
            { value: "inventory_history", label: "Inventory history/logs" },
            { value: "cost_tracking", label: "Cost of goods tracking" },
            { value: "barcode_scanning", label: "Barcode/SKU scanning" },
            { value: "batch_tracking", label: "Batch/lot tracking" },
          ]}
          value={watch("inventoryManagement.inventoryFeatures") || []}
          onChange={(values) =>
            setValue("inventoryManagement.inventoryFeatures", values)
          }
          columns={2}
        />
      </FormField>

      <FormField label="How should out-of-stock items be handled?">
        <Select
          value={watch("inventoryManagement.outOfStockHandling") || ""}
          onChange={(e) =>
            setValue("inventoryManagement.outOfStockHandling", e.target.value)
          }
        >
          <option value="">Select...</option>
          <option value="hide">Hide from store</option>
          <option value="show_unavailable">Show as "Out of Stock"</option>
          <option value="notify_me">Allow "Notify me" sign-ups</option>
          <option value="backorder">Accept backorders</option>
          <option value="preorder">Convert to pre-order</option>
        </Select>
      </FormField>
    </div>
  );
}
