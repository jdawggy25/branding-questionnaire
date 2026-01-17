"use client";

import { UseFormReturn } from "react-hook-form";
import { QuestionnaireData } from "@/lib/questionnaire-schema";
import { FormField } from "@/components/ui/form-field";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";

interface SectionProps {
  form: UseFormReturn<QuestionnaireData>;
}

export function DomainSection({ form }: SectionProps) {
  const { register, watch, setValue } = form;

  return (
    <div className="space-y-6">
      <FormField label="Do you already have a domain name?">
        <Select
          value={watch("domain.hasDomain") || ""}
          onChange={(e) => setValue("domain.hasDomain", e.target.value)}
        >
          <option value="">Select...</option>
          <option value="yes">Yes, I own a domain</option>
          <option value="reserved">Yes, but need to purchase it</option>
          <option value="no">No, need to get one</option>
        </Select>
      </FormField>

      {watch("domain.hasDomain") === "yes" && (
        <>
          <FormField label="Your Domain Name">
            <Input
              placeholder="yourbrand.com"
              {...register("domain.domainName")}
            />
          </FormField>

          <FormField label="Domain Registrar">
            <Select
              value={watch("domain.domainRegistrar") || ""}
              onChange={(e) =>
                setValue("domain.domainRegistrar", e.target.value)
              }
            >
              <option value="">Select...</option>
              <option value="godaddy">GoDaddy</option>
              <option value="namecheap">Namecheap</option>
              <option value="google_domains">Google Domains</option>
              <option value="cloudflare">Cloudflare</option>
              <option value="hover">Hover</option>
              <option value="other">Other</option>
              <option value="unknown">Don't know</option>
            </Select>
          </FormField>

          <FormField label="Do you have access to your domain settings?">
            <Select
              value={watch("domain.hasDomainAccess") || ""}
              onChange={(e) =>
                setValue("domain.hasDomainAccess", e.target.value)
              }
            >
              <option value="">Select...</option>
              <option value="yes">Yes, I can log in and make changes</option>
              <option value="need_help">I have an account but need help</option>
              <option value="someone_else">Someone else manages it</option>
              <option value="lost_access">Lost access</option>
            </Select>
          </FormField>
        </>
      )}

      {(watch("domain.hasDomain") === "reserved" ||
        watch("domain.hasDomain") === "no") && (
        <FormField
          label="Domain Name Ideas"
          description="What domain names are you considering?"
        >
          <Input
            placeholder="mybrand.com, shopmy brand.com, etc."
            {...register("domain.domainIdeas")}
          />
        </FormField>
      )}

      <div className="pt-4 border-t border-[var(--border)]">
        <h3 className="text-lg font-medium text-[var(--foreground)] mb-4">
          Hosting & Email
        </h3>

        <FormField label="Do you have existing hosting?">
          <Select
            value={watch("hosting.hasHosting") || ""}
            onChange={(e) => setValue("hosting.hasHosting", e.target.value)}
          >
            <option value="">Select...</option>
            <option value="yes">Yes</option>
            <option value="no">No</option>
            <option value="unsure">Not sure</option>
          </Select>
        </FormField>

        {watch("hosting.hasHosting") === "yes" && (
          <FormField label="Hosting Provider" className="mt-4">
            <Input
              placeholder="Vercel, Netlify, AWS, etc."
              {...register("hosting.hostingProvider")}
            />
          </FormField>
        )}

        <FormField label="Do you have domain-based email?" className="mt-4">
          <Select
            value={watch("hosting.hasDomainEmail") || ""}
            onChange={(e) =>
              setValue("hosting.hasDomainEmail", e.target.value)
            }
          >
            <option value="">Select...</option>
            <option value="yes">Yes (e.g., you@yourbrand.com)</option>
            <option value="no">No, using personal email</option>
            <option value="want">No, but want to set up</option>
          </Select>
        </FormField>

        {watch("hosting.hasDomainEmail") === "yes" && (
          <FormField label="Email Provider" className="mt-4">
            <Select
              value={watch("hosting.emailProvider") || ""}
              onChange={(e) =>
                setValue("hosting.emailProvider", e.target.value)
              }
            >
              <option value="">Select...</option>
              <option value="google_workspace">Google Workspace</option>
              <option value="microsoft_365">Microsoft 365</option>
              <option value="zoho">Zoho Mail</option>
              <option value="host_email">Hosting provider email</option>
              <option value="other">Other</option>
              <option value="unknown">Don't know</option>
            </Select>
          </FormField>
        )}
      </div>
    </div>
  );
}
