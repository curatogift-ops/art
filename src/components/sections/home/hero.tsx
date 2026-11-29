import Link from "next/link";
import { ImagePlaceholder, Reveal } from "@/components/ui";
import type { Painting } from "@/types";

export function HeroSection({ painting }: { painting: Painting }) {
  const image = painting.images[0];

  return (
    <section className="relative overflow-hidden border-b border-stone-line">
      <div className="container-gallery grid min-h-[calc(100dvh-6.75rem)] items-end gap-10 py-12 lg:grid-cols-12 lg:gap-8 lg:py-16">
        <Reveal className="lg:col-span-5 lg:pb-10">
          <p className="label-caps text-brass">{painting.plateNumber}</p>
          <h1 className="mt-6 font-display text-display-xl text-ink">
            [Brand Name]
          </h1>
          <p className="mt-6 max-w-md text-base leading-relaxed text-ink-soft">
            [Hero supporting sentence]
          </p>
          <div className="mt-10 flex flex-wrap items-center gap-4">
            <Link
              href="/shop"
              className="inline-flex h-12 items-center bg-ink px-7 font-sans text-xs font-medium uppercase tracking-[0.12em] text-wall transition-colors hover:bg-ink/90"
            >
              [View Collection]
            </Link>
            <Link
              href={`/product/${painting.slug}`}
              className="label-caps link-underline link-underline-brass text-ink-soft"
            >
              [Featured Work]
            </Link>
          </div>
        </Reveal>

        <Reveal delay={120} className="lg:col-span-7">
          <div className="relative lg:-mr-10">
            <ImagePlaceholder
              label="[Hero Image 3:4]"
              aspectRatio="3:4"
              alt={image.alt}
              framed
              zoom
              className="max-h-[78vh] w-full object-cover"
            />
            <div className="mt-4 flex items-end justify-between gap-4">
              <div>
                <p className="label-caps">{painting.title}</p>
                <p className="mt-1 text-sm text-ink-soft">{painting.artist}</p>
              </div>
              <p className="label-caps text-stone">01 / 01</p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
