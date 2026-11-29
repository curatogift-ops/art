import { PolicyPage } from "@/components/sections/policy-page";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "[Terms & Conditions]",
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <PolicyPage
      title="[Terms & Conditions]"
      paragraphs={[
        "[Terms paragraph 01]",
        "[Terms paragraph 02]",
        "[Terms paragraph 03]",
        "[Terms paragraph 04]",
      ]}
    />
  );
}
