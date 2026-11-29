import Link from "next/link";
import { cn } from "@/lib/utils";

export function EmptyState({
  title,
  description,
  actionLabel,
  actionHref,
}: {
  title: string;
  description: string;
  actionLabel?: string;
  actionHref?: string;
}) {
  return (
    <div className="flex flex-col items-start border border-stone-line bg-wall px-8 py-16">
      <p className="label-caps text-brass">[Empty]</p>
      <h2 className="mt-4 font-display text-display-sm">{title}</h2>
      <p className="mt-3 max-w-md text-sm leading-relaxed text-ink-soft">
        {description}
      </p>
      {actionLabel && actionHref && (
        <Link
          href={actionHref}
          className={cn(
            "mt-8 inline-flex h-11 items-center border border-ink px-6",
            "font-sans text-xs font-medium uppercase tracking-[0.1em] text-ink",
            "transition-colors duration-300 hover:bg-ink hover:text-wall",
          )}
        >
          {actionLabel}
        </Link>
      )}
    </div>
  );
}
