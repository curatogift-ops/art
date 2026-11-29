import { ContactForm } from "@/components/features/contact-form";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "[Contact]",
  description: "[Contact page meta description]",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <div className="container-gallery py-10 lg:py-16">
      <ContactForm />
    </div>
  );
}
