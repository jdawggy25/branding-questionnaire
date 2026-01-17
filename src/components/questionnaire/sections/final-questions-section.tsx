"use client";

import { UseFormReturn } from "react-hook-form";
import { QuestionnaireData } from "@/lib/questionnaire-schema";
import { FormField } from "@/components/ui/form-field";
import { Textarea } from "@/components/ui/textarea";

interface SectionProps {
  form: UseFormReturn<QuestionnaireData>;
}

export function FinalQuestionsSection({ form }: SectionProps) {
  const { register } = form;

  return (
    <div className="space-y-6">
      <div className="bg-[var(--primary-muted)] border border-[var(--primary)] rounded-lg p-4 mb-6">
        <p className="text-sm text-[var(--foreground)]">
          You're almost done! These final questions help us understand your priorities
          and ensure we build exactly what you need.
        </p>
      </div>

      <FormField
        label="What's your biggest concern about this project?"
        description="What keeps you up at night?"
      >
        <Textarea
          placeholder="I'm worried about getting it done on time, staying within budget, the site being difficult to manage..."
          rows={4}
          {...register("finalQuestions.biggestConcern")}
        />
      </FormField>

      <FormField
        label="What would make this project a failure?"
        description="Help us understand what to avoid at all costs."
      >
        <Textarea
          placeholder="If the site is slow, if I can't update products myself, if customers can't check out easily..."
          rows={4}
          {...register("finalQuestions.wouldMakeFailure")}
        />
      </FormField>

      <FormField
        label="What would make this project a huge success?"
        description="What's your dream outcome?"
      >
        <Textarea
          placeholder="If sales increase 50%, if customers compliment the shopping experience, if managing the store becomes effortless..."
          rows={4}
          {...register("finalQuestions.wouldMakeSuccess")}
        />
      </FormField>

      <FormField
        label="Is there anything else we should know?"
        description="Anything we haven't covered that's important to you."
      >
        <Textarea
          placeholder="Any additional context, special requirements, or things you want to make sure we don't miss..."
          rows={4}
          {...register("finalQuestions.anythingElse")}
        />
      </FormField>

      <FormField
        label="Questions for Us?"
        description="What would you like to know about our process, team, or approach?"
      >
        <Textarea
          placeholder="How long does the design process take? What's your revision policy? Who will I be working with?..."
          rows={4}
          {...register("finalQuestions.questionsForUs")}
        />
      </FormField>
    </div>
  );
}
