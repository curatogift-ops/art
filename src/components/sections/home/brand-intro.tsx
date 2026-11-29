import Link from "next/link";
import { Reveal } from "@/components/ui";

export function BrandIntro() {
  return (
    <section className="border-b border-stone-line bg-ink text-wall">
      <div className="container-gallery py-24 lg:py-32">
        <Reveal>
          <p className="label-caps text-brass-soft">[Section 06]</p>
          <div className="mt-8 grid gap-10 lg:grid-cols-12">
            <h2 className="font-display text-display-lg text-wall lg:col-span-5">
              [Brand Introduction Headline]
            </h2>
            <div className="lg:col-span-6 lg:col-start-7">
              <p className="text-base leading-relaxed text-wall/80">
                [Brand Story Paragraph]
              </p>
              <p className="mt-5 text-base leading-relaxed text-wall/80">
                [Brand Story Paragraph continued]
              </p>
              <Link
                href="/about"
                className="mt-10 inline-block label-caps text-brass-soft link-underline link-underline-brass"
              >
                [Read our story]
              </Link>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
