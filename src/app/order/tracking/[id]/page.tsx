import Link from "next/link";
import { Breadcrumbs } from "@/components/ui";
import { api } from "@/lib/api";
import type { Metadata } from "next";
import { TrackingClientFallback } from "@/components/features/tracking-fallback";

export const metadata: Metadata = {
  title: "[Order Tracking]",
  robots: { index: false, follow: false },
};

export default async function TrackingPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const order = await api.getOrderById(id);

  return (
    <div className="container-gallery py-10 lg:py-16">
      <Breadcrumbs
        items={[
          { label: "[Home]", href: "/" },
          { label: "[Account]", href: "/account/orders" },
          { label: "[Tracking]" },
        ]}
      />

      <div className="mt-8 mb-10">
        <p className="label-caps text-brass">[Step 04 · Tracking]</p>
        <h1 className="mt-2 font-display text-display-lg">[Order Tracking]</h1>
      </div>

      {order ? (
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
            <div className="flex justify-between gap-4">
              <dt className="text-ink-soft">[Status]</dt>
              <dd>[{order.status}]</dd>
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

          <Link
            href="/account/orders"
            className="mt-12 inline-block label-caps link-underline"
          >
            [View order history]
          </Link>
        </div>
      ) : (
        <TrackingClientFallback id={id} />
      )}
    </div>
  );
}
