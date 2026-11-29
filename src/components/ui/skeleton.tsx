import { cn } from "@/lib/utils";

export function Skeleton({
  className,
  aspect,
}: {
  className?: string;
  aspect?: string;
}) {
  return (
    <div
      className={cn("skeleton-wall", className)}
      style={aspect ? { aspectRatio: aspect } : undefined}
      aria-hidden
    />
  );
}
