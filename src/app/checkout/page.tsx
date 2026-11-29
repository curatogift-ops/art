import { CheckoutForm } from "@/components/features/checkout-form";
import { Breadcrumbs } from "@/components/ui";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "[Checkout]",
  alternates: { canonical: "/checkout" },
  robots: { index: false, follow: false },
};

export default function CheckoutPage() {
  return (
    <div className="container-gallery py-10 lg:py-16">
      <Breadcrumbs
        items={[
          { label: "[Home]", href: "/" },
          { label: "[Cart]", href: "/cart" },
          { label: "[Checkout]" },
        ]}
      />
      <div className="mt-8 mb-10">
        <p className="label-caps text-brass">[Step 02 · Checkout]</p>
        <h1 className="mt-2 font-display text-display-lg">[Checkout]</h1>
        <p className="mt-3 text-sm text-ink-soft">
          [Checkout progress: Cart → Checkout → Confirmation → Tracking]
        </p>
      </div>
      <CheckoutForm />
    </div>
  );
}
