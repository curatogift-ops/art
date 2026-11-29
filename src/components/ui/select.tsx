"use client";

import { cn } from "@/lib/utils";
import { forwardRef } from "react";

export interface SelectProps
  extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  error?: string;
  options: { value: string; label: string; disabled?: boolean }[];
}

export const Select = forwardRef<HTMLSelectElement, SelectProps>(
  ({ className, label, error, options, id, ...props }, ref) => {
    const inputId = id ?? props.name;
    return (
      <div className="w-full space-y-2">
        {label && (
          <label htmlFor={inputId} className="label-caps block">
            {label}
          </label>
        )}
        <div className="relative">
          <select
            ref={ref}
            id={inputId}
            className={cn(
              "h-11 w-full appearance-none border border-stone-line bg-transparent px-4 pr-10 font-sans text-sm text-ink",
              "transition-colors duration-300 hover:border-stone focus:border-ink focus:outline-none",
              "disabled:cursor-not-allowed disabled:bg-wall-muted disabled:text-stone",
              error && "border-brass",
              className,
            )}
            aria-invalid={!!error}
            {...props}
          >
            {options.map((opt) => (
              <option key={opt.value} value={opt.value} disabled={opt.disabled}>
                {opt.label}
              </option>
            ))}
          </select>
          <span
            className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-ink-soft"
            aria-hidden
          >
            ▾
          </span>
        </div>
        {error && (
          <p className="text-xs text-brass" role="alert">
            {error}
          </p>
        )}
      </div>
    );
  },
);

Select.displayName = "Select";
