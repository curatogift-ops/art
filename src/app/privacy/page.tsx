import { PolicyPage } from "@/components/sections/policy-page";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "[Privacy Policy]",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <PolicyPage
      title="[Privacy Policy]"
      paragraphs={[
        "[Privacy Policy paragraph 01]",
        "[Privacy Policy paragraph 02]",
        "[Privacy Policy paragraph 03]",
        "[Privacy Policy paragraph 04]",
      ]}
    />
  );
}
