import { ImagePlaceholder } from "@/components/ui";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "[About]",
  description: "[About page meta description]",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <div>
      <section className="border-b border-stone-line">
        <div className="container-gallery grid gap-10 py-16 lg:grid-cols-12 lg:py-24">
          <div className="lg:col-span-5">
            <p className="label-caps text-brass">[About]</p>
            <h1 className="mt-3 font-display text-display-lg">
              [About Headline]
            </h1>
            <p className="mt-6 text-sm leading-relaxed text-ink-soft">
              [Brand Story Paragraph]
            </p>
            <p className="mt-4 text-sm leading-relaxed text-ink-soft">
              [Brand Story Paragraph continued]
            </p>
          </div>
          <div className="lg:col-span-6 lg:col-start-7">
            <ImagePlaceholder
              label="[About Image 4:5]"
              aspectRatio="4:5"
              alt="[About image alt]"
            />
          </div>
        </div>
      </section>

      <section className="container-gallery py-20">
        <div className="grid gap-10 lg:grid-cols-12">
          <h2 className="font-display text-display-sm lg:col-span-4">
            [Studio Values Headline]
          </h2>
          <div className="space-y-6 lg:col-span-7 lg:col-start-6">
            <p className="text-sm leading-relaxed text-ink-soft">
              [About values paragraph 01]
            </p>
            <p className="text-sm leading-relaxed text-ink-soft">
              [About values paragraph 02]
            </p>
            <p className="text-sm leading-relaxed text-ink-soft">
              [About values paragraph 03]
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
