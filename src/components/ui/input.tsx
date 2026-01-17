"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

export interface InputProps
  extends React.InputHTMLAttributes<HTMLInputElement> {
  error?: boolean;
  icon?: React.ReactNode;
}

const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, type, error, icon, ...props }, ref) => {
    return (
      <div className="relative">
        {icon && (
          <div className="absolute left-4 top-1/2 -translate-y-1/2 text-[var(--foreground-subtle)]">
            {icon}
          </div>
        )}
        <input
          type={type}
          className={cn(
            "flex h-12 sm:h-12 w-full rounded-lg sm:rounded-xl border bg-[var(--input-bg)] px-3 sm:px-4 py-3",
            "text-base text-[var(--foreground)] placeholder:text-[var(--foreground-subtle)]",
            "border-[var(--border)] transition-all duration-200",
            "hover:bg-[var(--input-bg-hover)] hover:border-[var(--border-hover)]",
            "focus:outline-none focus:ring-2 focus:ring-[var(--ring)] focus:border-[var(--border-focus)]",
            "focus:bg-[var(--input-bg-focus)]",
            "disabled:cursor-not-allowed disabled:opacity-50",
            "touch-manipulation",
            error && "border-[var(--error)] focus:ring-[var(--error-muted)]",
            icon && "pl-10 sm:pl-11",
            className
          )}
          ref={ref}
          {...props}
        />
      </div>
    );
  }
);
Input.displayName = "Input";

export { Input };
