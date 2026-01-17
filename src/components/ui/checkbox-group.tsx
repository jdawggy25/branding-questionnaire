"use client";

import * as React from "react";
import { Check } from "lucide-react";
import { cn } from "@/lib/utils";

export interface CheckboxOption {
  value: string;
  label: string;
  description?: string;
}

export interface CheckboxGroupProps {
  options: CheckboxOption[];
  value?: string[];
  onChange?: (values: string[]) => void;
  className?: string;
  columns?: 1 | 2 | 3;
}

const CheckboxGroup = React.forwardRef<HTMLDivElement, CheckboxGroupProps>(
  ({ options, value = [], onChange, className, columns = 1 }, ref) => {
    const handleToggle = (optionValue: string) => {
      const newValues = value.includes(optionValue)
        ? value.filter((v) => v !== optionValue)
        : [...value, optionValue];
      onChange?.(newValues);
    };

    const gridCols = {
      1: "grid-cols-1",
      2: "grid-cols-1 sm:grid-cols-2",
      3: "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3",
    };

    return (
      <div ref={ref} className={cn("grid gap-2 sm:gap-3", gridCols[columns], className)}>
        {options.map((option) => {
          const isChecked = value.includes(option.value);

          return (
            <label
              key={option.value}
              className={cn(
                "group flex items-start gap-3 sm:gap-4 p-3 sm:p-4 rounded-lg sm:rounded-xl border cursor-pointer transition-all duration-200 touch-manipulation",
                "border-[var(--border)] bg-[var(--input-bg)]",
                "hover:border-[var(--border-hover)] hover:bg-[var(--input-bg-hover)]",
                "active:scale-[0.99] active:bg-[var(--input-bg-hover)]",
                isChecked && "border-[var(--primary)] bg-[var(--primary-muted)] shadow-[0_0_15px_rgba(59,130,246,0.15)]"
              )}
            >
              <div className="relative flex items-center justify-center mt-0.5">
                <input
                  type="checkbox"
                  checked={isChecked}
                  onChange={() => handleToggle(option.value)}
                  className="sr-only"
                />
                <div
                  className={cn(
                    "h-6 w-6 sm:h-5 sm:w-5 shrink-0 rounded-md border-2 transition-all duration-200 flex items-center justify-center",
                    isChecked
                      ? "bg-gradient-to-br from-[var(--primary)] to-[var(--accent)] border-transparent"
                      : "border-[var(--border)] bg-transparent group-hover:border-[var(--border-hover)]"
                  )}
                >
                  {isChecked && (
                    <Check className="h-4 w-4 sm:h-3.5 sm:w-3.5 text-white" strokeWidth={3} />
                  )}
                </div>
              </div>
              <div className="select-none flex-1 min-w-0">
                <span className={cn(
                  "text-sm font-medium break-words transition-colors",
                  isChecked ? "text-[var(--foreground)]" : "text-[var(--foreground-muted)]"
                )}>
                  {option.label}
                </span>
                {option.description && (
                  <p className="text-xs sm:text-sm text-[var(--foreground-subtle)] mt-1 break-words leading-relaxed">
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
CheckboxGroup.displayName = "CheckboxGroup";

export { CheckboxGroup };
