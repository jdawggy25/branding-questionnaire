"use client";

import * as React from "react";
import { Check } from "lucide-react";
import { cn } from "@/lib/utils";

export interface CheckboxProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "type"> {
  label?: string;
  description?: string;
}

const Checkbox = React.forwardRef<HTMLInputElement, CheckboxProps>(
  ({ className, label, description, id, ...props }, ref) => {
    const inputId = id || React.useId();

    return (
      <div className="flex items-start gap-3">
        <div className="relative flex items-center justify-center">
          <input
            type="checkbox"
            id={inputId}
            className="peer sr-only"
            ref={ref}
            {...props}
          />
          <div
            className={cn(
              "h-5 w-5 shrink-0 rounded border border-[var(--border)] bg-[var(--input-bg)]",
              "transition-all duration-200 cursor-pointer",
              "peer-hover:border-[var(--border-hover)] peer-hover:bg-[var(--input-bg-hover)]",
              "peer-focus-visible:ring-2 peer-focus-visible:ring-[var(--ring)]",
              "peer-checked:bg-[var(--primary)] peer-checked:border-[var(--primary)]",
              "peer-disabled:cursor-not-allowed peer-disabled:opacity-50",
              className
            )}
            onClick={() => document.getElementById(inputId)?.click()}
          >
            <Check
              className={cn(
                "h-4 w-4 text-white absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2",
                "opacity-0 scale-50 transition-all duration-200",
                "peer-checked:opacity-100 peer-checked:scale-100"
              )}
            />
          </div>
          <Check
            className={cn(
              "h-3.5 w-3.5 text-white absolute pointer-events-none",
              "opacity-0 scale-50 transition-all duration-200"
            )}
            style={{
              opacity: "var(--checkbox-checked, 0)",
              transform: "scale(var(--checkbox-scale, 0.5))",
            }}
          />
        </div>
        {(label || description) && (
          <label
            htmlFor={inputId}
            className="cursor-pointer select-none"
          >
            {label && (
              <span className="text-sm font-medium text-[var(--foreground)]">
                {label}
              </span>
            )}
            {description && (
              <p className="text-sm text-[var(--foreground-muted)] mt-0.5">
                {description}
              </p>
            )}
          </label>
        )}
      </div>
    );
  }
);
Checkbox.displayName = "Checkbox";

export { Checkbox };
