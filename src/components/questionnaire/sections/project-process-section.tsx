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

export function ProjectProcessSection({ form }: SectionProps) {
  const { register, watch, setValue } = form;

  return (
    <div className="space-y-6">
      <FormField label="Who will be making decisions on this project?">
        <Select
          value={watch("projectProcess.decisionMaker") || ""}
          onChange={(e) =>
            setValue("projectProcess.decisionMaker", e.target.value)
          }
        >
          <option value="">Select...</option>
          <option value="me_only">Just me</option>
          <option value="me_partner">Me and a business partner</option>
          <option value="team">A team (multiple stakeholders)</option>
          <option value="board">Board/committee approval needed</option>
        </Select>
      </FormField>

      <FormField label="How quickly can you make decisions?">
        <Select
          value={watch("projectProcess.decisionSpeed") || ""}
          onChange={(e) =>
            setValue("projectProcess.decisionSpeed", e.target.value)
          }
        >
          <option value="">Select...</option>
          <option value="immediate">Immediately during meetings</option>
          <option value="24_hours">Within 24 hours</option>
          <option value="few_days">A few days</option>
          <option value="week">About a week</option>
          <option value="longer">Longer (multiple approvals needed)</option>
        </Select>
      </FormField>

      <FormField label="How involved do you want to be in the process?">
        <Select
          value={watch("projectProcess.involvementLevel") || ""}
          onChange={(e) =>
            setValue("projectProcess.involvementLevel", e.target.value)
          }
        >
          <option value="">Select...</option>
          <option value="very_involved">Very involved - want to see everything</option>
          <option value="regular_updates">Regular updates and milestone reviews</option>
          <option value="minimal">Minimal - trust the experts</option>
          <option value="delegate">Will delegate to someone else</option>
        </Select>
      </FormField>

      <FormField label="Weekly Time Commitment">
        <Select
          value={watch("projectProcess.weeklyTimeCommitment") || ""}
          onChange={(e) =>
            setValue("projectProcess.weeklyTimeCommitment", e.target.value)
          }
        >
          <option value="">Select...</option>
          <option value="under_1_hour">Under 1 hour</option>
          <option value="1_2_hours">1-2 hours</option>
          <option value="3_5_hours">3-5 hours</option>
          <option value="5_plus_hours">5+ hours</option>
        </Select>
      </FormField>

      <FormField label="Preferred Communication Methods">
        <CheckboxGroup
          options={[
            { value: "email", label: "Email" },
            { value: "phone", label: "Phone calls" },
            { value: "video", label: "Video calls (Zoom, Meet)" },
            { value: "slack", label: "Slack/Teams" },
            { value: "project_management", label: "Project management tool" },
            { value: "text", label: "Text messages" },
          ]}
          value={watch("projectProcess.preferredCommunication") || []}
          onChange={(values) =>
            setValue("projectProcess.preferredCommunication", values)
          }
          columns={2}
        />
      </FormField>

      <FormField label="How often do you want progress updates?">
        <Select
          value={watch("projectProcess.updateFrequency") || ""}
          onChange={(e) =>
            setValue("projectProcess.updateFrequency", e.target.value)
          }
        >
          <option value="">Select...</option>
          <option value="daily">Daily</option>
          <option value="twice_weekly">Twice a week</option>
          <option value="weekly">Weekly</option>
          <option value="biweekly">Every two weeks</option>
          <option value="milestones">At milestones only</option>
        </Select>
      </FormField>

      <div className="pt-4 border-t border-[var(--border)]">
        <h3 className="text-lg font-medium text-[var(--foreground)] mb-4">
          Post-Launch
        </h3>

        <FormField label="Who will manage the website after launch?">
          <Select
            value={watch("postLaunch.websiteManager") || ""}
            onChange={(e) =>
              setValue("postLaunch.websiteManager", e.target.value)
            }
          >
            <option value="">Select...</option>
            <option value="me">Me / Business owner</option>
            <option value="employee">An employee</option>
            <option value="agency">Want ongoing agency support</option>
            <option value="unsure">Not sure yet</option>
          </Select>
        </FormField>

        <FormField label="Ongoing Help Needed" className="mt-4">
          <CheckboxGroup
            options={[
              { value: "product_updates", label: "Adding/updating products" },
              { value: "content_updates", label: "Content updates" },
              { value: "marketing", label: "Marketing campaigns" },
              { value: "technical", label: "Technical maintenance" },
              { value: "analytics", label: "Analytics & reporting" },
              { value: "none", label: "Want to be self-sufficient" },
            ]}
            value={watch("postLaunch.ongoingHelpNeeded") || []}
            onChange={(values) =>
              setValue("postLaunch.ongoingHelpNeeded", values)
            }
            columns={2}
          />
        </FormField>

        <FormField label="Do you need training?" className="mt-4">
          <Select
            value={watch("postLaunch.needsTraining") || ""}
            onChange={(e) =>
              setValue("postLaunch.needsTraining", e.target.value)
            }
          >
            <option value="">Select...</option>
            <option value="yes_comprehensive">Yes, comprehensive training</option>
            <option value="yes_basic">Yes, basic training</option>
            <option value="documentation">Just documentation/guides</option>
            <option value="no">No, I'm experienced</option>
          </Select>
        </FormField>

        {(watch("postLaunch.needsTraining") === "yes_comprehensive" ||
          watch("postLaunch.needsTraining") === "yes_basic") && (
          <FormField label="Training Format" className="mt-4">
            <CheckboxGroup
              options={[
                { value: "live_video", label: "Live video calls" },
                { value: "recorded", label: "Recorded videos" },
                { value: "written", label: "Written documentation" },
                { value: "in_person", label: "In-person (if local)" },
              ]}
              value={watch("postLaunch.trainingFormat") || []}
              onChange={(values) =>
                setValue("postLaunch.trainingFormat", values)
              }
              columns={2}
            />
          </FormField>
        )}
      </div>
    </div>
  );
}
