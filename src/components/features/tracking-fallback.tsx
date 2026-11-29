"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { EmptyState } from "@/components/ui";
import type { Order } from "@/types";

export function TrackingClientFallback({ id }: { id: string }) {
  const [order, setOrder] = useState<Order | null>(null);
  const [checked, setChecked] = useState(false);

  useEffect(() => {
    try {
      const raw = sessionStorage.getItem("last-order");
      if (raw) {
        const parsed = JSON.parse(raw) as Order;
        if (parsed.id === id || parsed.orderNumber === id) setOrder(parsed);
      }
    } catch {
      /* ignore */
    }
    setChecked(true);
  }, [id]);

  if (!checked) {
    return <div className="skeleton-wall h-64 max-w-2xl" />;
  }

  if (!order) {
    return (
      <EmptyState
        title="[Order not found]"
        description="[Tracking not found description]"
        actionLabel="[View orders]"
        actionHref="/account/orders"
      />
    );
  }

  return (
    <div className="max-w-2xl">
      <dl className="space-y-3 text-sm">
        <div className="flex justify-between gap-4">
          <dt className="text-ink-soft">[Order number]</dt>
          <dd>{order.orderNumber}</dd>
        </div>
        <div className="flex justify-between gap-4">
          <dt className="text-ink-soft">[Tracking number]</dt>
          <dd>{order.trackingNumber}</dd>
        </div>
      </dl>
      <ol className="mt-12 space-y-0 border-l border-stone-line">
        {order.trackingSteps.map((step) => (
          <li key={step.label} className="relative pb-10 pl-8 last:pb-0">
            <span
              className={`absolute left-0 top-1.5 h-2.5 w-2.5 -translate-x-1/2 rounded-full ${
                step.complete ? "bg-brass" : "bg-stone"
              }`}
              aria-hidden
            />
            <p className="font-display text-xl">{step.label}</p>
            <p className="mt-1 text-xs text-ink-soft">{step.date}</p>
          </li>
        ))}
      </ol>
      <Link href="/shop" className="mt-12 inline-block label-caps link-underline">
        [Continue shopping]
      </Link>
    </div>
  );
}
