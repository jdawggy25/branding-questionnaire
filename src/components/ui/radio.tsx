"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

export interface RadioOption {
  value: string;
  label: string;
  description?: string;
}

export interface RadioGroupProps {
  name: string;
  options: RadioOption[];
  value?: string;
  onChange?: (value: string) => void;
  className?: string;
  error?: boolean;
  layout?: "vertical" | "cards";
}

const RadioGroup = React.forwardRef<HTMLDivElement, RadioGroupProps>(
  ({ name, options, value, onChange, className, error, layout = "vertical" }, ref) => {
    if (layout === "cards") {
      return (
        <div ref={ref} className={cn("grid gap-3 sm:grid-cols-2", className)} role="radiogroup">
          {options.map((option) => {
            const isSelected = value === option.value;
            return (
              <label
                key={option.value}
                className={cn(
                  "group flex items-start gap-4 p-4 rounded-xl border cursor-pointer transition-all duration-200",
                  "border-[var(--border)] bg-[var(--input-bg)]",
                  "hover:border-[var(--border-hover)] hover:bg-[var(--input-bg-hover)]",
                  isSelected && "border-[var(--primary)] bg-[var(--primary-muted)] shadow-[0_0_15px_rgba(59,130,246,0.15)]",
                  error && "border-[var(--error)]"
                )}
              >
                <div className="relative flex items-center justify-center mt-0.5">
                  <input
                    type="radio"
                    name={name}
                    value={option.value}
                    checked={isSelected}
                    onChange={(e) => onChange?.(e.target.value)}
                    className="sr-only"
                  />
                  <div
                    className={cn(
                      "h-5 w-5 shrink-0 rounded-full border-2 transition-all duration-200 flex items-center justify-center",
                      isSelected
                        ? "border-[var(--primary)] bg-[var(--primary)]"
                        : "border-[var(--border)] bg-transparent group-hover:border-[var(--border-hover)]"
                    )}
                  >
                    {isSelected && (
                      <div className="h-2 w-2 rounded-full bg-white" />
                    )}
                  </div>
                </div>
                <div className="select-none flex-1">
                  <span className={cn(
                    "text-sm font-medium transition-colors",
                    isSelected ? "text-[var(--foreground)]" : "text-[var(--foreground-muted)]"
                  )}>
                    {option.label}
                  </span>
                  {option.description && (
                    <p className="text-sm text-[var(--foreground-subtle)] mt-1 leading-relaxed">
                      {option.description}
                    </p>
                  )}
                </div>
              </label>
            );
          })}
        </div>
      );
    }

    return (
      <div ref={ref} className={cn("space-y-3", className)} role="radiogroup">
        {options.map((option) => {
          const isSelected = value === option.value;
          return (
            <label
              key={option.value}
              className={cn(
                "flex items-start gap-4 cursor-pointer group"
              )}
            >
              <div className="relative flex items-center justify-center mt-0.5">
                <input
                  type="radio"
                  name={name}
                  value={option.value}
                  checked={isSelected}
                  onChange={(e) => onChange?.(e.target.value)}
                  className="sr-only"
                />
                <div
                  className={cn(
                    "h-5 w-5 shrink-0 rounded-full border-2 transition-all duration-200 flex items-center justify-center",
                    isSelected
                      ? "border-[var(--primary)] bg-[var(--primary)]"
                      : "border-[var(--border)] bg-transparent group-hover:border-[var(--border-hover)]",
                    error && "border-[var(--error)]"
                  )}
                >
                  {isSelected && (
                    <div className="h-2 w-2 rounded-full bg-white" />
                  )}
                </div>
              </div>
              <div className="select-none">
                <span className={cn(
                  "text-sm font-medium transition-colors",
                  isSelected ? "text-[var(--foreground)]" : "text-[var(--foreground-muted)]"
                )}>
                  {option.label}
                </span>
                {option.description && (
                  <p className="text-sm text-[var(--foreground-subtle)] mt-1 leading-relaxed">
                    {option.description}
                  </p>
                )}
              </div>
            </label>
          );
        })}
      </div>
    );
  }
);
RadioGroup.displayName = "RadioGroup";

export { RadioGroup };
