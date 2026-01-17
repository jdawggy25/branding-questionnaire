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

export function ShippingLocationsSection({ form }: SectionProps) {
  const { register, watch, setValue } = form;

  return (
    <div className="space-y-6">
      <FormField
        label="Where do you ship from?"
        description="Your primary shipping address or warehouse location"
      >
        <Textarea
          placeholder="123 Warehouse Way, City, State, ZIP"
          rows={2}
          {...register("shippingLocations.shipFromAddress")}
        />
      </FormField>

      <FormField label="What type of location is this?">
        <Select
          value={watch("shippingLocations.shipFromLocationType") || ""}
          onChange={(e) =>
            setValue("shippingLocations.shipFromLocationType", e.target.value)
          }
        >
          <option value="">Select...</option>
          <option value="home">Home/Residence</option>
          <option value="warehouse">Warehouse</option>
          <option value="retail_store">Retail Store</option>
          <option value="office">Office/Commercial</option>
          <option value="3pl">Third-party logistics (3PL)</option>
        </Select>
      </FormField>

      <FormField label="Do you have additional shipping locations?">
        <Select
          value={watch("shippingLocations.additionalShipFromLocations") || ""}
          onChange={(e) =>
            setValue(
              "shippingLocations.additionalShipFromLocations",
              e.target.value
            )
          }
        >
          <option value="">Select...</option>
          <option value="no">No, single location only</option>
          <option value="2">2 locations</option>
          <option value="3_5">3-5 locations</option>
          <option value="6_plus">6+ locations</option>
        </Select>
      </FormField>

      <FormField label="Where do you ship to?">
        <CheckboxGroup
          options={[
            { value: "local", label: "Local delivery only" },
            { value: "state", label: "My state only" },
            { value: "regional", label: "Regional (nearby states)" },
            { value: "nationwide", label: "Nationwide (entire country)" },
            { value: "north_america", label: "North America (US, Canada, Mexico)" },
            { value: "international", label: "International" },
          ]}
          value={watch("shippingLocations.shipToLocations") || []}
          onChange={(values) =>
            setValue("shippingLocations.shipToLocations", values)
          }
          columns={2}
        />
      </FormField>

      {watch("shippingLocations.shipToLocations")?.includes("local") && (
        <FormField label="Local delivery radius (miles)">
          <Input
            placeholder="25"
            {...register("shippingLocations.localDeliveryRadius")}
          />
        </FormField>
      )}

      {watch("shippingLocations.shipToLocations")?.includes("regional") && (
        <FormField label="Which states/provinces do you ship to?">
          <Input
            placeholder="CA, OR, WA, NV, AZ..."
            {...register("shippingLocations.shipToRegionalStates")}
          />
        </FormField>
      )}

      {watch("shippingLocations.shipToLocations")?.includes("international") && (
        <FormField label="Which countries do you ship to?">
          <Textarea
            placeholder="Canada, UK, Australia, Germany..."
            rows={2}
            {...register("shippingLocations.shipToInternationalCountries")}
          />
        </FormField>
      )}

      <FormField label="Are there places you DO NOT ship to?">
        <CheckboxGroup
          options={[
            { value: "po_boxes", label: "PO Boxes" },
            { value: "apo_fpo", label: "APO/FPO (military)" },
            { value: "territories", label: "US Territories" },
            { value: "certain_countries", label: "Certain countries" },
            { value: "certain_states", label: "Certain states" },
          ]}
          value={watch("shippingLocations.noShipLocations") || []}
          onChange={(values) =>
            setValue("shippingLocations.noShipLocations", values)
          }
          columns={2}
        />
      </FormField>

      {watch("shippingLocations.noShipLocations")?.includes(
        "certain_countries"
      ) && (
        <FormField label="Which countries do you NOT ship to?">
          <Input
            placeholder="Russia, China, etc."
            {...register("shippingLocations.noShipCountries")}
          />
        </FormField>
      )}

      {watch("shippingLocations.noShipLocations")?.includes("certain_states") && (
        <FormField label="Which states do you NOT ship to?">
          <Input
            placeholder="AK, HI, etc."
            {...register("shippingLocations.noShipStates")}
          />
        </FormField>
      )}
    </div>
  );
}
