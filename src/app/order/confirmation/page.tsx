import { Suspense } from "react";
import { OrderConfirmation } from "@/components/features/order-confirmation";
import { Breadcrumbs, Skeleton } from "@/components/ui";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "[Order Confirmation]",
  robots: { index: false, follow: false },
};

export default function ConfirmationPage() {
  return (
    <div className="container-gallery py-10 lg:py-16">
      <Breadcrumbs
        items={[
          { label: "[Home]", href: "/" },
          { label: "[Order Confirmation]" },
        ]}
      />
      <div className="mt-10">
        <Suspense fallback={<Skeleton className="h-64 w-full max-w-2xl" />}>
          <OrderConfirmation />
        </Suspense>
      </div>
    </div>
  );
}
