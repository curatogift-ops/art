"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import {
  Breadcrumbs,
  Button,
  ImagePlaceholder,
  Select,
} from "@/components/ui";
import { useCart, useWishlist } from "@/lib/providers";
import { cn } from "@/lib/utils";
import type { Painting } from "@/types";
import { PaintingCard } from "./painting-card";

export function ProductDetail({
  painting,
  related,
}: {
  painting: Painting;
  related: Painting[];
}) {
  const router = useRouter();
  const { addItem } = useCart();
  const { has, toggle } = useWishlist();
  const [activeImage, setActiveImage] = useState(0);
  const [variantId, setVariantId] = useState(painting.variants[0]?.id ?? "");
  const [quantity, setQuantity] = useState(1);
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">(
    "idle",
  );
  const [wallView, setWallView] = useState(false);
  const [message, setMessage] = useState("");

  const variant =
    painting.variants.find((v) => v.id === variantId) ?? painting.variants[0];
  const image = painting.images[activeImage] ?? painting.images[0];
  const available =
    painting.availability === "available" && (variant?.available ?? false);
  const wished = has(painting.id);

  async function handleAdd(buyNow = false) {
    if (!available || !variant) {
      setStatus("error");
      setMessage("[This variation is unavailable]");
      return;
    }
    setStatus("loading");
    await new Promise((r) => setTimeout(r, 350));
    addItem({
      paintingId: painting.id,
      variantId: variant.id,
      quantity,
    });
    setStatus("success");
    setMessage("[Added to cart]");
    if (buyNow) router.push("/checkout");
  }

  return (
    <>
      <div className="container-gallery py-10 lg:py-16">
        <Breadcrumbs
          items={[
            { label: "[Home]", href: "/" },
            { label: "[Shop]", href: "/shop" },
            {
              label: painting.category,
              href: `/shop/${painting.categorySlug}`,
            },
            { label: painting.title },
          ]}
        />

        <div className="mt-8 grid gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7">
            <div
              className={cn(
                "relative",
                wallView && "bg-wall-muted p-10 sm:p-16",
              )}
            >
              <div className="overflow-x-auto">
                <div className="flex snap-x snap-mandatory gap-3 lg:block">
                  <div className="min-w-full snap-center lg:min-w-0">
                    <ImagePlaceholder
                      label={image.label}
                      aspectRatio={image.aspectRatio}
                      alt={image.alt}
                      framed={!wallView}
                      zoom
                    />
                  </div>
                </div>
              </div>

              {painting.images.length > 1 && (
                <div className="mt-4 flex gap-3 overflow-x-auto">
                  {painting.images.map((img, i) => (
                    <button
                      key={img.id}
                      type="button"
                      onClick={() => setActiveImage(i)}
                      className={cn(
                        "w-20 shrink-0 border transition-colors",
                        i === activeImage
                          ? "border-ink"
                          : "border-transparent opacity-70 hover:opacity-100",
                      )}
                      aria-label={`View image ${i + 1}`}
                      aria-pressed={i === activeImage}
                    >
                      <ImagePlaceholder
                        label={`[${i + 1}]`}
                        aspectRatio="1:1"
                        alt={img.alt}
                      />
                    </button>
                  ))}
                </div>
              )}
            </div>

            <button
              type="button"
              onClick={() => setWallView((v) => !v)}
              className="mt-4 label-caps text-ink-soft hover:text-ink"
            >
              {wallView ? "[Exit wall view]" : "[View on a wall]"}
            </button>
          </div>

          <div className="lg:col-span-5">
            <p className="label-caps text-brass">{painting.plateNumber}</p>
            <h1 className="mt-3 font-display text-display-md">{painting.title}</h1>
            <p className="mt-2 text-sm text-ink-soft">{painting.artist}</p>
            <p className="mt-5 font-display text-2xl">
              {variant?.priceLabel ?? painting.priceLabel}
            </p>
            <p className="mt-2 label-caps text-ink-soft">
              [{painting.availability}]
            </p>

            <p className="mt-6 text-sm leading-relaxed text-ink-soft">
              {painting.description}
            </p>

            <div className="mt-8 space-y-5 border-t border-stone-line pt-8">
              <Select
                label="[Size / Variation]"
                name="variant"
                value={variantId}
                onChange={(e) => setVariantId(e.target.value)}
                options={painting.variants.map((v) => ({
                  value: v.id,
                  label: `${v.label} — ${v.priceLabel}${v.available ? "" : " [Unavailable]"}`,
                  disabled: !v.available,
                }))}
              />

              <div>
                <p className="label-caps mb-2">[Quantity]</p>
                <div className="flex h-11 w-fit items-center border border-stone-line">
                  <button
                    type="button"
                    className="h-full px-4 text-ink-soft hover:text-ink disabled:opacity-40"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    disabled={quantity <= 1}
                    aria-label="Decrease quantity"
                  >
                    −
                  </button>
                  <span className="min-w-10 text-center text-sm">{quantity}</span>
                  <button
                    type="button"
                    className="h-full px-4 text-ink-soft hover:text-ink"
                    onClick={() => setQuantity((q) => q + 1)}
                    aria-label="Increase quantity"
                  >
                    +
                  </button>
                </div>
              </div>

              <div className="hidden gap-3 sm:grid sm:grid-cols-2 lg:flex lg:flex-col">
                <Button
                  fullWidth
                  loading={status === "loading"}
                  disabled={!available}
                  onClick={() => handleAdd(false)}
                >
                  [Add to Cart]
                </Button>
                <Button
                  fullWidth
                  variant="outline"
                  loading={status === "loading"}
                  disabled={!available}
                  onClick={() => handleAdd(true)}
                >
                  [Buy Now]
                </Button>
              </div>

              <button
                type="button"
                onClick={() => toggle(painting.id)}
                className={cn(
                  "label-caps",
                  wished ? "text-brass" : "text-ink-soft hover:text-ink",
                )}
                aria-pressed={wished}
              >
                {wished ? "[Saved to wishlist]" : "[Add to wishlist]"}
              </button>

              {message && (
                <p
                  className={cn(
                    "text-sm",
                    status === "error" ? "text-brass" : "text-ink-soft",
                  )}
                  role="status"
                >
                  {message}
                </p>
              )}
            </div>

            <div className="mt-10 border-t border-stone-line pt-8">
              <h2 className="font-display text-xl">[Artwork Specifications]</h2>
              <dl className="mt-5 space-y-3 text-sm">
                {[
                  ["[Medium]", painting.medium],
                  ["[Year]", painting.year],
                  ["[Dimensions]", painting.dimensions],
                  ["[Category]", painting.category],
                ].map(([k, v]) => (
                  <div key={k} className="flex justify-between gap-4">
                    <dt className="text-ink-soft">{k}</dt>
                    <dd className="text-right">{v}</dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="mt-8 border-t border-stone-line pt-8">
              <h2 className="font-display text-xl">[Delivery Information]</h2>
              <p className="mt-3 text-sm leading-relaxed text-ink-soft">
                [Delivery information paragraph]
              </p>
              <Link
                href="/shipping"
                className="mt-4 inline-block label-caps link-underline"
              >
                [Shipping policy]
              </Link>
            </div>
          </div>
        </div>

        {related.length > 0 && (
          <section className="mt-20 border-t border-stone-line pt-16">
            <p className="label-caps text-brass">[Related]</p>
            <h2 className="mt-3 font-display text-display-sm">
              [Related Paintings]
            </h2>
            <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((p) => (
                <PaintingCard key={p.id} painting={p} />
              ))}
            </div>
          </section>
        )}
      </div>

      {/* Mobile sticky ATC */}
      <div className="fixed inset-x-0 bottom-0 z-30 border-t border-stone-line bg-wall/95 p-3 backdrop-blur-[2px] sm:hidden">
        <div className="flex items-center gap-3">
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-medium">{painting.title}</p>
            <p className="text-xs text-ink-soft">
              {variant?.priceLabel ?? painting.priceLabel}
            </p>
          </div>
          <Button
            size="sm"
            loading={status === "loading"}
            disabled={!available}
            onClick={() => handleAdd(false)}
          >
            [Add]
          </Button>
        </div>
      </div>
      <div className="h-20 sm:hidden" aria-hidden />
    </>
  );
}
