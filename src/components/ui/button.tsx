"use client";

import { cn } from "@/lib/utils";
import { forwardRef } from "react";

type Variant = "primary" | "secondary" | "ghost" | "outline" | "brass";
type Size = "sm" | "md" | "lg";

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  size?: Size;
  loading?: boolean;
  fullWidth?: boolean;
}

const variants: Record<Variant, string> = {
  primary:
    "bg-ink text-wall hover:bg-ink/90 active:bg-ink disabled:bg-stone disabled:text-wall/70",
  secondary:
    "bg-wall-muted text-ink hover:bg-stone-soft active:bg-stone disabled:opacity-50",
  ghost:
    "bg-transparent text-ink hover:bg-wall-muted active:bg-stone-soft disabled:opacity-40",
  outline:
    "border border-ink bg-transparent text-ink hover:bg-ink hover:text-wall active:bg-ink/90 disabled:border-stone disabled:text-stone",
  brass:
    "bg-brass text-wall hover:bg-brass-soft active:bg-brass disabled:opacity-50",
};

const sizes: Record<Size, string> = {
  sm: "h-9 px-4 text-xs tracking-[0.08em]",
  md: "h-11 px-6 text-xs tracking-[0.1em]",
  lg: "h-13 px-8 text-sm tracking-[0.12em] min-h-[3.25rem]",
};

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className,
      variant = "primary",
      size = "md",
      loading = false,
      fullWidth,
      disabled,
      children,
      ...props
    },
    ref,
  ) => {
    return (
      <button
        ref={ref}
        className={cn(
          "inline-flex items-center justify-center gap-2 font-sans font-medium uppercase transition-all duration-300 ease-gallery",
          "focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-2 focus-visible:outline-brass",
          "disabled:cursor-not-allowed",
          variants[variant],
          sizes[size],
          fullWidth && "w-full",
          loading && "pointer-events-none opacity-70",
          className,
        )}
        disabled={disabled || loading}
        aria-busy={loading || undefined}
        {...props}
      >
        {loading && (
          <span
            className="h-3.5 w-3.5 animate-spin rounded-full border border-current border-t-transparent"
            aria-hidden
          />
        )}
        {children}
      </button>
    );
  },
);

Button.displayName = "Button";
