import { cn } from "@/lib/utils";

export function Badge({
  children,
  className,
  tone = "default",
}: {
  children: React.ReactNode;
  className?: string;
  tone?: "default" | "brass" | "muted";
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center font-sans text-[0.625rem] uppercase tracking-[0.16em]",
        tone === "default" && "text-ink",
        tone === "brass" && "text-brass",
        tone === "muted" && "text-ink-soft",
        className,
      )}
    >
      {children}
    </span>
  );
}
