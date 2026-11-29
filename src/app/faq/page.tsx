import { api } from "@/lib/api";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "[FAQ]",
  description: "[FAQ meta description]",
  alternates: { canonical: "/faq" },
};

export default async function FaqPage() {
  const faqs = await api.getFaqs();

  return (
    <div className="container-gallery py-10 lg:py-16">
      <p className="label-caps text-brass">[Help]</p>
      <h1 className="mt-3 font-display text-display-lg">
        [Frequently Asked Questions]
      </h1>
      <p className="mt-4 max-w-xl text-sm text-ink-soft">
        [FAQ intro sentence]
      </p>

      <div className="mx-auto mt-12 max-w-2xl divide-y divide-stone-line border-y border-stone-line">
        {faqs.map((faq) => (
          <details key={faq.id} className="group py-6">
            <summary className="cursor-pointer list-none font-display text-xl marker:content-none">
              <span className="flex items-start justify-between gap-4">
                {faq.question}
                <span className="label-caps text-stone group-open:hidden">
                  [+]
                </span>
                <span className="label-caps hidden text-stone group-open:inline">
                  [−]
                </span>
              </span>
            </summary>
            <p className="mt-4 text-sm leading-relaxed text-ink-soft">
              {faq.answer}
            </p>
          </details>
        ))}
      </div>
    </div>
  );
}
