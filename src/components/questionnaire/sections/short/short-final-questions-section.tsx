"use client";

import { UseFormReturn } from "react-hook-form";
import { ShortQuestionnaireData } from "@/lib/short-questionnaire-schema";
import { FormField } from "@/components/ui/form-field";
import { Textarea } from "@/components/ui/textarea";

interface ShortSectionProps {
  form: UseFormReturn<ShortQuestionnaireData>;
}

export function ShortFinalQuestionsSection({ form }: ShortSectionProps) {
  const { register } = form;

  return (
    <div className="space-y-6">
      <div className="bg-[var(--primary-muted)] border border-[var(--primary)] rounded-lg p-4 mb-6">
        <p className="text-sm text-[var(--foreground)]">
          Almost done! Just a few final questions to help us understand your priorities.
        </p>
      </div>

      <FormField
        label="What's your biggest concern about this project?"
        description="What keeps you up at night?"
      >
        <Textarea
          placeholder="Getting it done on time, staying within budget, the site looking professional..."
          rows={3}
          {...register("finalQuestions.biggestConcern")}
        />
      </FormField>

      <FormField
        label="What would make this project a huge success?"
        description="What's your dream outcome?"
      >
        <Textarea
          placeholder="A site that looks professional, easy to manage, customers love shopping on..."
          rows={3}
          {...register("finalQuestions.wouldMakeSuccess")}
        />
      </FormField>

      <FormField
        label="Is there anything else we should know?"
        description="Anything we haven't covered that's important to you."
      >
        <Textarea
          placeholder="Any additional context, special requirements, or things you want to make sure we don't miss..."
          rows={3}
          {...register("finalQuestions.anythingElse")}
        />
      </FormField>
    </div>
  );
}
