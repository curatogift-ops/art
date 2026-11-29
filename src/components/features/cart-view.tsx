"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Button, EmptyState, ImagePlaceholder, Input } from "@/components/ui";
import { api } from "@/lib/api";
import { useCart } from "@/lib/providers";
import type { Painting } from "@/types";

export function CartView() {
  const {
    items,
    updateQuantity,
    removeItem,
    discountCode,
    setDiscountCode,
    discountApplied,
    applyDiscount,
  } = useCart();
  const [paintings, setPaintings] = useState<Painting[]>([]);
  const [loading, setLoading] = useState(true);
  const [discountMsg, setDiscountMsg] = useState("");

  useEffect(() => {
    let active = true;
    (async () => {
      const all = await api.getPaintings();
      if (active) {
        setPaintings(all);
        setLoading(false);
      }
    })();
    return () => {
      active = false;
    };
  }, []);

  if (loading) {
    return (
      <div className="space-y-4">
        {[1, 2].map((i) => (
          <div key={i} className="skeleton-wall h-32 w-full" />
        ))}
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <EmptyState
        title="[Your cart is empty]"
        description="[Empty cart description]"
        actionLabel="[Continue shopping]"
        actionHref="/shop"
      />
    );
  }

  const lines = items
    .map((item) => {
      const painting = paintings.find((p) => p.id === item.paintingId);
      const variant = painting?.variants.find((v) => v.id === item.variantId);
      if (!painting || !variant) return null;
      return { item, painting, variant };
    })
    .filter(Boolean) as {
    item: (typeof items)[number];
    painting: Painting;
    variant: Painting["variants"][number];
  }[];

  return (
    <div className="grid gap-12 lg:grid-cols-12">
      <div className="space-y-8 lg:col-span-7">
        {lines.map(({ item, painting, variant }) => (
          <article
            key={`${item.paintingId}-${item.variantId}`}
            className="grid grid-cols-[100px_1fr] gap-5 border-b border-stone-line pb-8 sm:grid-cols-[140px_1fr]"
          >
            <Link href={`/product/${painting.slug}`}>
              <ImagePlaceholder
                label={painting.images[0].label}
                aspectRatio="4:5"
                alt={painting.images[0].alt}
              />
            </Link>
            <div>
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h2 className="font-display text-xl">
                    <Link href={`/product/${painting.slug}`} className="link-underline">
                      {painting.title}
                    </Link>
                  </h2>
                  <p className="mt-1 text-sm text-ink-soft">{variant.label}</p>
                  <p className="mt-2 text-sm">{variant.priceLabel}</p>
                </div>
                <button
                  type="button"
                  className="label-caps text-ink-soft hover:text-ink"
                  onClick={() => removeItem(item.paintingId, item.variantId)}
                >
                  [Remove]
                </button>
              </div>

              <div className="mt-5 flex h-10 w-fit items-center border border-stone-line">
                <button
                  type="button"
                  className="h-full px-3 disabled:opacity-40"
                  onClick={() =>
                    updateQuantity(
                      item.paintingId,
                      item.variantId,
                      item.quantity - 1,
                    )
                  }
                  disabled={item.quantity <= 1}
                  aria-label="Decrease"
                >
                  −
                </button>
                <span className="min-w-8 text-center text-sm">{item.quantity}</span>
                <button
                  type="button"
                  className="h-full px-3"
                  onClick={() =>
                    updateQuantity(
                      item.paintingId,
                      item.variantId,
                      item.quantity + 1,
                    )
                  }
                  aria-label="Increase"
                >
                  +
                </button>
              </div>
            </div>
          </article>
        ))}
      </div>

      <aside className="lg:col-span-5">
        <div className="border border-stone-line p-6 lg:sticky lg:top-28">
          <h2 className="font-display text-2xl">[Order Summary]</h2>
          <dl className="mt-6 space-y-3 text-sm">
            <div className="flex justify-between">
              <dt className="text-ink-soft">[Subtotal]</dt>
              <dd>[Subtotal]</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-ink-soft">[Tax]</dt>
              <dd>[Tax]</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-ink-soft">[Shipping]</dt>
              <dd>[Shipping]</dd>
            </div>
            {discountApplied && (
              <div className="flex justify-between text-brass">
                <dt>[Discount]</dt>
                <dd>[Discount Applied]</dd>
              </div>
            )}
            <div className="flex justify-between border-t border-stone-line pt-4 font-medium">
              <dt>[Total]</dt>
              <dd>[Total]</dd>
            </div>
          </dl>

          <div className="mt-6 flex gap-2">
            <Input
              label="[Discount code]"
              value={discountCode}
              onChange={(e) => setDiscountCode(e.target.value)}
              placeholder="[Enter code]"
            />
            <Button
              variant="outline"
              className="mt-7 shrink-0"
              onClick={() => {
                const result = applyDiscount(discountCode);
                setDiscountMsg(result.message);
              }}
            >
              [Apply]
            </Button>
          </div>
          {discountMsg && (
            <p className="mt-2 text-xs text-ink-soft" role="status">
              {discountMsg}
            </p>
          )}

          <Link
            href="/checkout"
            className="mt-8 inline-flex h-11 w-full items-center justify-center bg-ink px-6 font-sans text-xs font-medium uppercase tracking-[0.1em] text-wall transition-colors hover:bg-ink/90"
          >
            [Proceed to Checkout]
          </Link>
          <Link
            href="/shop"
            className="mt-4 block text-center label-caps link-underline"
          >
            [Continue shopping]
          </Link>
        </div>
      </aside>
    </div>
  );
}
