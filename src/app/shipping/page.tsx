import { PolicyPage } from "@/components/sections/policy-page";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "[Shipping Policy]",
  alternates: { canonical: "/shipping" },
};

export default function ShippingPage() {
  return (
    <PolicyPage
      title="[Shipping Policy]"
      paragraphs={[
        "[Shipping Policy paragraph 01]",
        "[Shipping Policy paragraph 02]",
        "[Shipping Policy paragraph 03]",
        "[Shipping Policy paragraph 04]",
      ]}
    />
  );
}
