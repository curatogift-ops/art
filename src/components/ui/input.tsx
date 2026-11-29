"use client";

import { cn } from "@/lib/utils";
import { forwardRef } from "react";

export interface InputProps
  extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  hint?: string;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ className, label, error, hint, id, ...props }, ref) => {
    const inputId = id ?? props.name;
    return (
      <div className="w-full space-y-2">
        {label && (
          <label htmlFor={inputId} className="label-caps block">
            {label}
          </label>
        )}
        <input
          ref={ref}
          id={inputId}
          className={cn(
            "h-11 w-full border bg-transparent px-4 font-sans text-sm text-ink",
            "border-stone-line transition-colors duration-300",
            "placeholder:text-stone",
            "hover:border-stone",
            "focus:border-ink focus:outline-none",
            "disabled:cursor-not-allowed disabled:bg-wall-muted disabled:text-stone",
            error && "border-brass focus:border-brass",
            className,
          )}
          aria-invalid={!!error}
          aria-describedby={
            error ? `${inputId}-error` : hint ? `${inputId}-hint` : undefined
          }
          {...props}
        />
        {error && (
          <p id={`${inputId}-error`} className="text-xs text-brass" role="alert">
            {error}
          </p>
        )}
        {!error && hint && (
          <p id={`${inputId}-hint`} className="text-xs text-ink-soft">
            {hint}
          </p>
        )}
      </div>
    );
  },
);

Input.displayName = "Input";
