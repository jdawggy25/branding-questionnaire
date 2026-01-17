"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface ProgressProps {
  value: number; // 0-100
  max?: number;
  className?: string;
  showLabel?: boolean;
  size?: "sm" | "md" | "lg";
  glow?: boolean;
}

const sizeStyles = {
  sm: "h-1",
  md: "h-1.5",
  lg: "h-2",
};

const Progress = React.forwardRef<HTMLDivElement, ProgressProps>(
  ({ value, max = 100, className, showLabel = false, size = "md", glow = true }, ref) => {
    const percentage = Math.min(Math.max((value / max) * 100, 0), 100);

    return (
      <div ref={ref} className={cn("w-full", className)}>
        {showLabel && (
          <div className="flex justify-between items-center mb-2">
            <span className="text-sm text-[var(--foreground-muted)]">
              Progress
            </span>
            <span className="text-sm font-medium text-[var(--foreground)]">
              {Math.round(percentage)}%
            </span>
          </div>
        )}
        <div
          className={cn(
            "w-full rounded-full bg-[var(--background-surface)] overflow-hidden",
            sizeStyles[size]
          )}
        >
          <motion.div
            className={cn(
              "h-full rounded-full relative",
              "bg-gradient-to-r from-[var(--primary)] via-[var(--primary-hover)] to-[var(--accent)]",
              glow && "shadow-[0_0_10px_rgba(59,130,246,0.5)]"
            )}
            initial={{ width: 0 }}
            animate={{ width: `${percentage}%` }}
            transition={{ duration: 0.6, ease: [0.25, 0.1, 0.25, 1] }}
          >
            {/* Shimmer effect */}
            <div className="absolute inset-0 overflow-hidden rounded-full">
              <div
                className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
                style={{
                  animation: 'shimmer 2s infinite',
                  backgroundSize: '200% 100%'
                }}
              />
            </div>
          </motion.div>
        </div>
      </div>
    );
  }
);
Progress.displayName = "Progress";

export { Progress };
