"use client";

import { UseFormReturn } from "react-hook-form";
import { QuestionnaireData } from "@/lib/questionnaire-schema";
import { FormField } from "@/components/ui/form-field";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { CheckboxGroup } from "@/components/ui/checkbox-group";

interface SectionProps {
  form: UseFormReturn<QuestionnaireData>;
}

export function BusinessToolsSection({ form }: SectionProps) {
  const { register, watch, setValue } = form;

  return (
    <div className="space-y-6">
      <FormField label="Accounting & Bookkeeping">
        <CheckboxGroup
          options={[
            { value: "quickbooks", label: "QuickBooks" },
            { value: "xero", label: "Xero" },
            { value: "freshbooks", label: "FreshBooks" },
            { value: "wave", label: "Wave" },
            { value: "other", label: "Other" },
            { value: "none", label: "None / Manual" },
          ]}
          value={watch("businessTools.accountingTools") || []}
          onChange={(values) =>
            setValue("businessTools.accountingTools", values)
          }
          columns={2}
        />
      </FormField>

      {watch("businessTools.accountingTools")?.includes("other") && (
        <FormField label="Other Accounting Tool">
          <Input
            placeholder="Name of accounting software"
            {...register("businessTools.accountingToolName")}
          />
        </FormField>
      )}

      <FormField label="Inventory Management">
        <CheckboxGroup
          options={[
            { value: "skubana", label: "Skubana" },
            { value: "cin7", label: "Cin7" },
            { value: "tradegecko", label: "TradeGecko" },
            { value: "ordoro", label: "Ordoro" },
            { value: "spreadsheet", label: "Spreadsheets" },
            { value: "other", label: "Other" },
            { value: "none", label: "None / Need solution" },
          ]}
          value={watch("businessTools.inventoryTools") || []}
          onChange={(values) =>
            setValue("businessTools.inventoryTools", values)
          }
          columns={2}
        />
      </FormField>

      {watch("businessTools.inventoryTools")?.includes("other") && (
        <FormField label="Other Inventory Tool">
          <Input
            placeholder="Name of inventory software"
            {...register("businessTools.inventoryToolName")}
          />
        </FormField>
      )}

      <FormField label="Point of Sale (POS)">
        <CheckboxGroup
          options={[
            { value: "square", label: "Square" },
            { value: "shopify_pos", label: "Shopify POS" },
            { value: "clover", label: "Clover" },
            { value: "lightspeed", label: "Lightspeed" },
            { value: "toast", label: "Toast" },
            { value: "other", label: "Other" },
            { value: "none", label: "No retail location" },
          ]}
          value={watch("businessTools.posTools") || []}
          onChange={(values) => setValue("businessTools.posTools", values)}
          columns={2}
        />
      </FormField>

      {watch("businessTools.posTools")?.includes("other") && (
        <FormField label="Other POS System">
          <Input
            placeholder="Name of POS system"
            {...register("businessTools.posToolName")}
          />
        </FormField>
      )}

      <FormField label="CRM (Customer Relationship Management)">
        <CheckboxGroup
          options={[
            { value: "hubspot", label: "HubSpot" },
            { value: "salesforce", label: "Salesforce" },
            { value: "zoho", label: "Zoho" },
            { value: "pipedrive", label: "Pipedrive" },
            { value: "other", label: "Other" },
            { value: "none", label: "None / Don't need" },
          ]}
          value={watch("businessTools.crmTools") || []}
          onChange={(values) => setValue("businessTools.crmTools", values)}
          columns={2}
        />
      </FormField>

      {watch("businessTools.crmTools")?.includes("other") && (
        <FormField label="Other CRM">
          <Input
            placeholder="Name of CRM"
            {...register("businessTools.crmToolName")}
          />
        </FormField>
      )}

      <FormField label="Project Management Tools">
        <CheckboxGroup
          options={[
            { value: "asana", label: "Asana" },
            { value: "monday", label: "Monday.com" },
            { value: "trello", label: "Trello" },
            { value: "notion", label: "Notion" },
            { value: "basecamp", label: "Basecamp" },
            { value: "clickup", label: "ClickUp" },
            { value: "none", label: "None" },
          ]}
          value={watch("businessTools.projectTools") || []}
          onChange={(values) => setValue("businessTools.projectTools", values)}
          columns={2}
        />
      </FormField>

      <FormField label="Communication Tools">
        <CheckboxGroup
          options={[
            { value: "slack", label: "Slack" },
            { value: "teams", label: "Microsoft Teams" },
            { value: "discord", label: "Discord" },
            { value: "zoom", label: "Zoom" },
            { value: "google_meet", label: "Google Meet" },
          ]}
          value={watch("businessTools.communicationTools") || []}
          onChange={(values) =>
            setValue("businessTools.communicationTools", values)
          }
          columns={2}
        />
      </FormField>

      <div className="pt-4 border-t border-[var(--border)]">
        <h3 className="text-lg font-medium text-[var(--foreground)] mb-4">
          Required Integrations
        </h3>

        <FormField
          label="Tools That MUST Integrate"
          description="Are there any tools that absolutely must connect to your store?"
        >
          <Textarea
            placeholder="Our QuickBooks must sync orders automatically, inventory needs to update from our warehouse system..."
            rows={3}
            {...register("requiredIntegrations.mustIntegrateTools")}
          />
        </FormField>

        <FormField label="What needs to sync?" className="mt-4">
          <CheckboxGroup
            options={[
              { value: "orders", label: "Orders" },
              { value: "inventory", label: "Inventory levels" },
              { value: "products", label: "Product data" },
              { value: "customers", label: "Customer data" },
              { value: "shipping", label: "Shipping/tracking" },
              { value: "accounting", label: "Financial data" },
            ]}
            value={watch("requiredIntegrations.integrationSync") || []}
            onChange={(values) =>
              setValue("requiredIntegrations.integrationSync", values)
            }
            columns={2}
          />
        </FormField>
      </div>
    </div>
  );
}
