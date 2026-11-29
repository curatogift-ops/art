import Link from "next/link";
import { ImagePlaceholder, Reveal } from "@/components/ui";
import type { Collection } from "@/types";

export function FeaturedCollections({
  collections,
}: {
  collections: Collection[];
}) {
  const [primary, secondary, tertiary] = collections;

  return (
    <section className="border-b border-stone-line py-20 lg:py-28">
      <div className="container-gallery">
        <Reveal>
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="label-caps text-brass">[Section 01]</p>
              <h2 className="mt-3 font-display text-display-lg">
                [Featured Collections]
              </h2>
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-ink-soft">
              [Collections section supporting sentence]
            </p>
          </div>
        </Reveal>

        <div className="mt-14 grid gap-8 lg:grid-cols-12 lg:gap-6">
          {primary && (
            <Reveal className="lg:col-span-7" delay={80}>
              <Link href={`/collections/${primary.slug}`} className="group block">
                <ImagePlaceholder
                  label={primary.image.label}
                  aspectRatio="16:9"
                  alt={primary.image.alt}
                  zoom
                />
                <div className="mt-4 flex items-start justify-between gap-4">
                  <div>
                    <p className="label-caps text-brass">
                      [No. {primary.plateNumber}]
                    </p>
                    <h3 className="mt-2 font-display text-display-sm group-hover:text-ink">
                      {primary.name}
                    </h3>
                  </div>
                  <span className="label-caps link-underline mt-1">[View]</span>
                </div>
              </Link>
            </Reveal>
          )}

          <div className="grid gap-8 lg:col-span-5">
            {secondary && (
              <Reveal delay={140}>
                <Link href={`/collections/${secondary.slug}`} className="group block">
                  <ImagePlaceholder
                    label={secondary.image.label}
                    aspectRatio="3:2"
                    alt={secondary.image.alt}
                    zoom
                  />
                  <div className="mt-4">
                    <p className="label-caps text-brass">
                      [No. {secondary.plateNumber}]
                    </p>
                    <h3 className="mt-2 font-display text-2xl">{secondary.name}</h3>
                  </div>
                </Link>
              </Reveal>
            )}
            {tertiary && (
              <Reveal delay={200}>
                <Link
                  href={`/collections/${tertiary.slug}`}
                  className="group flex items-center justify-between border-t border-stone-line pt-6"
                >
                  <div>
                    <p className="label-caps text-brass">
                      [No. {tertiary.plateNumber}]
                    </p>
                    <h3 className="mt-2 font-display text-2xl">{tertiary.name}</h3>
                  </div>
                  <span className="label-caps">[View]</span>
                </Link>
              </Reveal>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
