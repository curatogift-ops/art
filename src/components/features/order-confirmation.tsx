"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { EmptyState } from "@/components/ui";
import type { Order } from "@/types";

export function OrderConfirmation() {
  const params = useSearchParams();
  const [order, setOrder] = useState<Order | null>(null);

  useEffect(() => {
    try {
      const raw = sessionStorage.getItem("last-order");
      if (raw) setOrder(JSON.parse(raw) as Order);
    } catch {
      /* ignore */
    }
  }, []);

  if (!order) {
    return (
      <EmptyState
        title="[No order found]"
        description="[Confirmation empty state]"
        actionLabel="[Go to shop]"
        actionHref="/shop"
      />
    );
  }

  return (
    <div className="max-w-2xl">
      <p className="label-caps text-brass">[Step 03 · Confirmed]</p>
      <h1 className="mt-3 font-display text-display-lg">[Order Confirmation]</h1>
      <p className="mt-4 text-sm text-ink-soft">
        [Confirmation message] {params.get("id") ? `· ${order.orderNumber}` : ""}
      </p>

      <dl className="mt-10 space-y-4 border border-stone-line p-6 text-sm">
        <div className="flex justify-between gap-4">
          <dt className="text-ink-soft">[Order number]</dt>
          <dd>{order.orderNumber}</dd>
        </div>
        <div className="flex justify-between gap-4">
          <dt className="text-ink-soft">[Date]</dt>
          <dd>{order.createdAt}</dd>
        </div>
        <div className="flex justify-between gap-4">
          <dt className="text-ink-soft">[Total]</dt>
          <dd>{order.totalLabel}</dd>
        </div>
        <div className="flex justify-between gap-4">
          <dt className="text-ink-soft">[Status]</dt>
          <dd>[{order.status}]</dd>
        </div>
      </dl>

      <ul className="mt-8 space-y-3 border-t border-stone-line pt-6">
        {order.items.map((item) => (
          <li
            key={`${item.paintingId}-${item.variantId}`}
            className="flex justify-between gap-4 text-sm"
          >
            <span>
              {item.title} · {item.variantLabel} × {item.quantity}
            </span>
            <span>{item.priceLabel}</span>
          </li>
        ))}
      </ul>

      <div className="mt-10 flex flex-wrap gap-4">
        <Link
          href={`/order/tracking/${order.id}`}
          className="inline-flex h-11 items-center bg-ink px-6 font-sans text-xs font-medium uppercase tracking-[0.1em] text-wall transition-colors hover:bg-ink/90"
        >
          [Track Order]
        </Link>
        <Link
          href="/shop"
          className="inline-flex h-11 items-center border border-ink px-6 font-sans text-xs font-medium uppercase tracking-[0.1em] transition-colors hover:bg-ink hover:text-wall"
        >
          [Continue shopping]
        </Link>
      </div>
    </div>
  );
}
