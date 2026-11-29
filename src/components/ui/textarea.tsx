"use client";

import { cn } from "@/lib/utils";
import { forwardRef } from "react";

export interface TextareaProps
  extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  error?: string;
}

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ className, label, error, id, ...props }, ref) => {
    const inputId = id ?? props.name;
    return (
      <div className="w-full space-y-2">
        {label && (
          <label htmlFor={inputId} className="label-caps block">
            {label}
          </label>
        )}
        <textarea
          ref={ref}
          id={inputId}
          className={cn(
            "min-h-28 w-full border border-stone-line bg-transparent px-4 py-3 font-sans text-sm text-ink",
            "transition-colors duration-300 placeholder:text-stone",
            "hover:border-stone focus:border-ink focus:outline-none",
            "disabled:cursor-not-allowed disabled:bg-wall-muted",
            error && "border-brass",
            className,
          )}
          aria-invalid={!!error}
          {...props}
        />
        {error && (
          <p className="text-xs text-brass" role="alert">
            {error}
          </p>
        )}
      </div>
    );
  },
);

Textarea.displayName = "Textarea";
