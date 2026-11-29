import { CartView } from "@/components/features/cart-view";
import { Breadcrumbs } from "@/components/ui";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "[Cart]",
  alternates: { canonical: "/cart" },
};

export default function CartPage() {
  return (
    <div className="container-gallery py-10 lg:py-16">
      <Breadcrumbs
        items={[
          { label: "[Home]", href: "/" },
          { label: "[Cart]" },
        ]}
      />
      <div className="mt-8 mb-10">
        <p className="label-caps text-brass">[Step 01 · Cart]</p>
        <h1 className="mt-2 font-display text-display-lg">[Shopping Cart]</h1>
      </div>
      <CartView />
    </div>
  );
}
