import Link from "next/link";
import { ImagePlaceholder, Reveal } from "@/components/ui";
import type { Category } from "@/types";

export function ShopByCategory({ categories }: { categories: Category[] }) {
  return (
    <section className="border-b border-stone-line bg-wall-muted/40 py-20 lg:py-28">
      <div className="container-gallery">
        <Reveal>
          <p className="label-caps text-brass">[Section 02]</p>
          <h2 className="mt-3 font-display text-display-lg">[Shop by Category]</h2>
        </Reveal>

        <div className="mt-14 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
          {categories.map((cat, i) => (
            <Reveal key={cat.id} delay={i * 70}>
              <Link href={`/shop/${cat.slug}`} className="group block">
                <div className={i % 2 === 1 ? "lg:mt-10" : undefined}>
                  <ImagePlaceholder
                    label={cat.image.label}
                    aspectRatio={cat.image.aspectRatio}
                    alt={cat.image.alt}
                    zoom
                  />
                  <div className="mt-4 border-t border-stone-line pt-4">
                    <p className="label-caps text-stone">{cat.paintingCountLabel}</p>
                    <h3 className="mt-2 font-display text-2xl">{cat.name}</h3>
                    <p className="mt-2 text-sm text-ink-soft line-clamp-2">
                      {cat.description}
                    </p>
                  </div>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
