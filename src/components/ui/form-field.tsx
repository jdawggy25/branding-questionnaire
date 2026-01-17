"use client";

import * as React from "react";
import { cn } from "@/lib/utils";
import { Label } from "./label";

interface FormFieldProps {
  label?: string;
  description?: string;
  error?: string;
  required?: boolean;
  children: React.ReactNode;
  className?: string;
}

const FormField = React.forwardRef<HTMLDivElement, FormFieldProps>(
  ({ label, description, error, required, children, className }, ref) => {
    return (
      <div ref={ref} className={cn("space-y-2", className)}>
        {label && <Label required={required}>{label}</Label>}
        {description && (
          <p className="text-sm text-[var(--foreground-muted)] -mt-1 mb-2">
            {description}
          </p>
        )}
        {children}
        {error && (
          <p className="text-sm text-[var(--error)] mt-1">{error}</p>
        )}
      </div>
    );
  }
);
FormField.displayName = "FormField";

export { FormField };
