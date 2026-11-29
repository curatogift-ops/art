import { PolicyPage } from "@/components/sections/policy-page";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "[Return & Refund Policy]",
  alternates: { canonical: "/returns" },
};

export default function ReturnsPage() {
  return (
    <PolicyPage
      title="[Return & Refund Policy]"
      paragraphs={[
        "[Return & Refund paragraph 01]",
        "[Return & Refund paragraph 02]",
        "[Return & Refund paragraph 03]",
        "[Return & Refund paragraph 04]",
      ]}
    />
  );
}
