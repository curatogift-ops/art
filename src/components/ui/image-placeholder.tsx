import { cn } from "@/lib/utils";
import type { AspectRatio } from "@/types";

const ratioMap: Record<AspectRatio, string> = {
  "3:4": "3 / 4",
  "4:5": "4 / 5",
  "1:1": "1 / 1",
  "16:9": "16 / 9",
  "2:3": "2 / 3",
  "5:4": "5 / 4",
  "3:2": "3 / 2",
};

export function ImagePlaceholder({
  label,
  aspectRatio,
  alt,
  className,
  framed = false,
  zoom = false,
}: {
  label: string;
  aspectRatio: AspectRatio;
  alt?: string;
  className?: string;
  framed?: boolean;
  zoom?: boolean;
}) {
  const inner = (
    <div
      role="img"
      aria-label={alt ?? label}
      className={cn(
        "relative flex w-full items-center justify-center bg-wall-muted",
        zoom && "art-zoom-target",
        className,
      )}
      style={{ aspectRatio: ratioMap[aspectRatio] }}
    >
      <div className="absolute inset-0 bg-[linear-gradient(135deg,var(--color-wall-muted)_0%,var(--color-stone-soft)_50%,var(--color-wall-muted)_100%)] opacity-80" />
      <div className="relative z-[1] px-4 text-center">
        <p className="label-caps text-ink-soft/80">{label}</p>
        <p className="mt-2 font-sans text-[0.625rem] tracking-[0.14em] text-stone uppercase">
          {aspectRatio}
        </p>
      </div>
    </div>
  );

  if (framed) {
    return <div className={cn("frame-art", zoom && "art-zoom")}>{inner}</div>;
  }

  if (zoom) {
    return <div className="art-zoom">{inner}</div>;
  }

  return inner;
}
