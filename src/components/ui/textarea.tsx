"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

export interface TextareaProps
  extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  error?: boolean;
}

const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ className, error, ...props }, ref) => {
    return (
      <textarea
        className={cn(
          "flex min-h-[100px] sm:min-h-[120px] w-full rounded-lg sm:rounded-xl border bg-[var(--input-bg)] px-3 sm:px-4 py-3",
          "text-base text-[var(--foreground)] placeholder:text-[var(--foreground-subtle)]",
          "border-[var(--border)] transition-all duration-200 resize-y",
          "hover:bg-[var(--input-bg-hover)] hover:border-[var(--border-hover)]",
          "focus:outline-none focus:ring-2 focus:ring-[var(--ring)] focus:border-[var(--border-focus)]",
          "focus:bg-[var(--input-bg-focus)]",
          "disabled:cursor-not-allowed disabled:opacity-50",
          "touch-manipulation",
          error && "border-[var(--error)] focus:ring-[var(--error-muted)]",
          className
        )}
        ref={ref}
        {...props}
      />
    );
  }
);
Textarea.displayName = "Textarea";

export { Textarea };
