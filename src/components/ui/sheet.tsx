"use client";

import { cn } from "@/lib/utils";
import { useEffect } from "react";

export function Sheet({
  open,
  onClose,
  title,
  children,
  side = "bottom",
}: {
  open: boolean;
  onClose: () => void;
  title?: string;
  children: React.ReactNode;
  side?: "bottom" | "right";
}) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50" role="dialog" aria-modal="true" aria-label={title}>
      <button
        type="button"
        className="absolute inset-0 bg-ink/40 transition-opacity duration-500"
        aria-label="Close"
        onClick={onClose}
      />
      <div
        className={cn(
          "absolute bg-wall shadow-none",
          side === "bottom" &&
            "inset-x-0 bottom-0 max-h-[85vh] overflow-y-auto border-t border-stone-line animate-fade-up",
          side === "right" &&
            "inset-y-0 right-0 h-full w-full max-w-md overflow-y-auto border-l border-stone-line animate-fade-in",
        )}
      >
        <div className="flex items-center justify-between border-b border-stone-line px-5 py-4">
          {title ? <h2 className="font-display text-display-sm">{title}</h2> : <span />}
          <button
            type="button"
            onClick={onClose}
            className="label-caps text-ink-soft hover:text-ink"
          >
            [Close]
          </button>
        </div>
        <div className="p-5">{children}</div>
      </div>
    </div>
  );
}
