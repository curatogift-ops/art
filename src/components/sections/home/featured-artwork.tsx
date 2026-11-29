import Link from "next/link";
import { ImagePlaceholder, Reveal } from "@/components/ui";
import type { Painting } from "@/types";

export function FeaturedArtwork({ painting }: { painting: Painting }) {
  return (
    <section className="border-b border-stone-line py-20 lg:py-28">
      <div className="container-gallery grid items-center gap-10 lg:grid-cols-12 lg:gap-8">
        <Reveal className="relative lg:col-span-7">
          <ImagePlaceholder
            label="[Featured Artwork 4:5]"
            aspectRatio="4:5"
            alt={painting.images[0]?.alt}
            framed
            zoom
          />
          <p className="absolute -left-2 top-8 hidden -rotate-90 origin-left label-caps text-stone lg:block">
            [View on a wall]
          </p>
        </Reveal>

        <Reveal delay={120} className="lg:col-span-5 lg:pl-6">
          <p className="label-caps text-brass">[Section 05 · Featured]</p>
          <h2 className="mt-4 font-display text-display-md">{painting.title}</h2>
          <p className="mt-3 text-sm text-ink-soft">{painting.artist}</p>
          <p className="mt-6 text-sm leading-relaxed text-ink-soft">
            {painting.description}
          </p>
          <dl className="mt-8 space-y-3 border-t border-stone-line pt-6 text-sm">
            <div className="flex justify-between gap-4">
              <dt className="text-ink-soft">[Medium]</dt>
              <dd>{painting.medium}</dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="text-ink-soft">[Dimensions]</dt>
              <dd>{painting.dimensions}</dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="text-ink-soft">[Price]</dt>
              <dd>{painting.priceLabel}</dd>
            </div>
          </dl>
          <Link
            href={`/product/${painting.slug}`}
            className="mt-10 inline-flex h-12 items-center border border-ink px-7 font-sans text-xs font-medium uppercase tracking-[0.12em] transition-colors hover:bg-ink hover:text-wall"
          >
            [View Artwork]
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
