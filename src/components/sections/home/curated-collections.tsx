import Link from "next/link";
import { ImagePlaceholder, Reveal } from "@/components/ui";
import type { Collection } from "@/types";

export function CuratedCollections({
  collections,
}: {
  collections: Collection[];
}) {
  return (
    <section className="border-b border-stone-line py-20 lg:py-28">
      <div className="container-gallery">
        <Reveal>
          <p className="label-caps text-brass">[Section 07]</p>
          <h2 className="mt-3 max-w-xl font-display text-display-lg">
            [Curated Collections]
          </h2>
        </Reveal>

        <div className="mt-14 space-y-16">
          {collections.map((col, i) => (
            <Reveal key={col.id} delay={i * 60}>
              <article className="grid items-center gap-8 border-t border-stone-line pt-10 lg:grid-cols-12">
                <div
                  className={
                    i % 2 === 0
                      ? "lg:col-span-5 lg:order-1"
                      : "lg:col-span-5 lg:order-2"
                  }
                >
                  <p className="label-caps text-brass">[No. {col.plateNumber}]</p>
                  <h3 className="mt-3 font-display text-display-sm">{col.name}</h3>
                  <p className="mt-4 text-sm leading-relaxed text-ink-soft">
                    {col.description}
                  </p>
                  <Link
                    href={`/collections/${col.slug}`}
                    className="mt-6 inline-block label-caps link-underline"
                  >
                    [Explore collection]
                  </Link>
                </div>
                <div
                  className={
                    i % 2 === 0
                      ? "lg:col-span-6 lg:col-start-7 lg:order-2"
                      : "lg:col-span-6 lg:order-1"
                  }
                >
                  <ImagePlaceholder
                    label={col.image.label}
                    aspectRatio={col.image.aspectRatio}
                    alt={col.image.alt}
                    zoom
                  />
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
