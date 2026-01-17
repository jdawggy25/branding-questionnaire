"use client";

import * as React from "react";
import { motion, HTMLMotionProps } from "framer-motion";
import { cn } from "@/lib/utils";

type ButtonVariant = "primary" | "secondary" | "ghost" | "outline" | "gradient";
type ButtonSize = "sm" | "md" | "lg" | "xl";

interface ButtonProps extends Omit<HTMLMotionProps<"button">, "children"> {
  children: React.ReactNode;
  variant?: ButtonVariant;
  size?: ButtonSize;
  isLoading?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  glow?: boolean;
}

const variantStyles: Record<ButtonVariant, string> = {
  primary: cn(
    "bg-white text-black",
    "hover:bg-white/90",
    "shadow-[0_1px_2px_rgba(0,0,0,0.2)]",
    "hover:shadow-[0_4px_12px_rgba(255,255,255,0.1)]"
  ),
  gradient: cn(
    "bg-gradient-to-r from-white to-white/80 text-black",
    "shadow-[0_1px_2px_rgba(0,0,0,0.2)]",
    "hover:shadow-[0_4px_16px_rgba(255,255,255,0.15)]",
    "hover:brightness-105"
  ),
  secondary: cn(
    "bg-white/[0.05] text-white",
    "border border-white/10",
    "hover:bg-white/[0.08] hover:border-white/15",
    "shadow-[0_1px_2px_rgba(0,0,0,0.2)]"
  ),
  ghost: cn(
    "bg-transparent text-white/50",
    "hover:bg-white/[0.05] hover:text-white/80"
  ),
  outline: cn(
    "bg-transparent text-white",
    "border border-white/15",
    "hover:bg-white/[0.05] hover:border-white/25"
  ),
};

const sizeStyles: Record<ButtonSize, string> = {
  sm: "h-10 sm:h-9 px-4 text-sm gap-1.5 rounded-lg touch-manipulation",
  md: "h-12 sm:h-11 px-5 sm:px-6 text-sm gap-2 rounded-xl touch-manipulation",
  lg: "h-14 sm:h-12 px-6 sm:px-8 text-base gap-2.5 rounded-xl touch-manipulation",
  xl: "h-14 px-8 sm:px-10 text-base sm:text-lg gap-3 rounded-2xl touch-manipulation",
};

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      children,
      className,
      variant = "primary",
      size = "md",
      isLoading,
      leftIcon,
      rightIcon,
      glow,
      disabled,
      ...props
    },
    ref
  ) => {
    return (
      <motion.button
        ref={ref}
        className={cn(
          "relative inline-flex items-center justify-center font-medium whitespace-nowrap",
          "transition-all duration-200",
          "focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--background)]",
          "disabled:opacity-50 disabled:cursor-not-allowed disabled:pointer-events-none",
          variantStyles[variant],
          sizeStyles[size],
          glow && (variant === "primary" || variant === "gradient") && "pulse-glow",
          className
        )}
        whileHover={{ scale: disabled || isLoading ? 1 : 1.02, y: disabled || isLoading ? 0 : -1 }}
        whileTap={{ scale: disabled || isLoading ? 1 : 0.98 }}
        transition={{ type: "spring", stiffness: 400, damping: 25 }}
        disabled={disabled || isLoading}
        {...props}
      >
        {/* Shine effect overlay */}
        {(variant === "primary" || variant === "gradient") && (
          <span className="absolute inset-0 rounded-inherit overflow-hidden pointer-events-none">
            <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
          </span>
        )}

        {isLoading ? (
          <div className="flex items-center justify-center">
            <svg
              className="animate-spin h-5 w-5"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
            >
              <circle
                className="opacity-25"
                cx="12"
                cy="12"
                r="10"
                stroke="currentColor"
                strokeWidth="4"
              />
              <path
                className="opacity-75"
                fill="currentColor"
                d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
              />
            </svg>
          </div>
        ) : (
          <div className="relative z-10 flex items-center justify-center gap-[inherit] whitespace-nowrap">
            {leftIcon}
            <span className="inline-flex items-center gap-2">{children}</span>
            {rightIcon}
          </div>
        )}
      </motion.button>
    );
  }
);
Button.displayName = "Button";

export { Button };
export type { ButtonProps, ButtonVariant, ButtonSize };
