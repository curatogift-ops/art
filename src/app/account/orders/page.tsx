"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { AccountNav } from "@/components/layouts/account-nav";
import { EmptyState } from "@/components/ui";
import { api } from "@/lib/api";
import { useAuth } from "@/lib/providers";
import type { Order } from "@/types";

export default function OrdersPage() {
  const { isAuthenticated, isLoading } = useAuth();
  const [orders, setOrders] = useState<Order[]>([]);

  useEffect(() => {
    if (isAuthenticated) api.getOrders().then(setOrders);
  }, [isAuthenticated]);

  if (isLoading) return <div className="container-gallery py-16 skeleton-wall h-64" />;

  if (!isAuthenticated) {
    return (
      <div className="container-gallery py-16">
        <Link href="/account/login" className="label-caps link-underline">
          [Sign in to view orders]
        </Link>
      </div>
    );
  }

  return (
    <div className="container-gallery py-10 lg:py-16">
      <AccountNav />
      <h1 className="font-display text-display-md">[Order History]</h1>

      {orders.length === 0 ? (
        <div className="mt-8">
          <EmptyState
            title="[No orders yet]"
            description="[Empty orders description]"
            actionLabel="[Shop paintings]"
            actionHref="/shop"
          />
        </div>
      ) : (
        <ul className="mt-8 divide-y divide-stone-line border-y border-stone-line">
          {orders.map((order) => (
            <li
              key={order.id}
              className="flex flex-col gap-4 py-6 sm:flex-row sm:items-center sm:justify-between"
            >
              <div>
                <p className="font-display text-xl">{order.orderNumber}</p>
                <p className="mt-1 text-sm text-ink-soft">
                  {order.createdAt} · [{order.status}]
                </p>
                <p className="mt-1 text-sm">{order.totalLabel}</p>
              </div>
              <Link
                href={`/order/tracking/${order.id}`}
                className="label-caps link-underline"
              >
                [Track order]
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
