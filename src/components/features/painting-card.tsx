"use client";

import Link from "next/link";
import { ImagePlaceholder } from "@/components/ui";
import { useWishlist } from "@/lib/providers";
import { cn } from "@/lib/utils";
import type { Painting } from "@/types";

export function PaintingCard({
  painting,
  size = "md",
  className,
  showPlate = true,
}: {
  painting: Painting;
  size?: "sm" | "md" | "lg";
  className?: string;
  showPlate?: boolean;
}) {
  const { has, toggle } = useWishlist();
  const wished = has(painting.id);
  const image = painting.images[0];

  return (
    <article className={cn("group relative", className)}>
      <Link href={`/product/${painting.slug}`} className="block">
        <ImagePlaceholder
          label={image.label}
          aspectRatio={image.aspectRatio}
          alt={image.alt}
          framed
          zoom
        />
      </Link>

      <div
        className={cn(
          "mt-4 flex items-start justify-between gap-4",
          size === "lg" && "mt-5",
        )}
      >
        <div>
          {showPlate && (
            <p className="label-caps text-brass">{painting.plateNumber}</p>
          )}
          <h3
            className={cn(
              "mt-1 font-display leading-tight",
              size === "sm" && "text-lg",
              size === "md" && "text-xl",
              size === "lg" && "text-display-sm",
            )}
          >
            <Link
              href={`/product/${painting.slug}`}
              className="link-underline"
            >
              {painting.title}
            </Link>
          </h3>
          <p className="mt-1 text-sm text-ink-soft">{painting.artist}</p>
          <p className="mt-2 text-sm">{painting.priceLabel}</p>
        </div>

        <button
          type="button"
          onClick={() => toggle(painting.id)}
          className={cn(
            "label-caps shrink-0 pt-1 transition-colors",
            wished ? "text-brass" : "text-ink-soft hover:text-ink",
          )}
          aria-pressed={wished}
          aria-label={wished ? "Remove from wishlist" : "Add to wishlist"}
        >
          {wished ? "[Saved]" : "[Save]"}
        </button>
      </div>
    </article>
  );
}
