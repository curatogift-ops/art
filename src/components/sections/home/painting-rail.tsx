import Link from "next/link";
import { PaintingCard } from "@/components/features/painting-card";
import { Reveal } from "@/components/ui";
import type { Painting } from "@/types";

export function PaintingRail({
  eyebrow,
  title,
  supporting,
  paintings,
  href = "/shop",
}: {
  eyebrow: string;
  title: string;
  supporting: string;
  paintings: Painting[];
  href?: string;
}) {
  return (
    <section className="border-b border-stone-line py-20 lg:py-28">
      <div className="container-gallery">
        <Reveal>
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="label-caps text-brass">{eyebrow}</p>
              <h2 className="mt-3 font-display text-display-lg">{title}</h2>
              <p className="mt-4 max-w-md text-sm text-ink-soft">{supporting}</p>
            </div>
            <Link href={href} className="label-caps link-underline shrink-0">
              [View all]
            </Link>
          </div>
        </Reveal>

        <div className="mt-14 grid gap-x-6 gap-y-12 md:grid-cols-12">
          {paintings.slice(0, 4).map((painting, i) => {
            const spans = [
              "md:col-span-5",
              "md:col-span-3 md:mt-16",
              "md:col-span-4",
              "md:col-span-6 md:col-start-7",
            ];
            return (
              <Reveal key={painting.id} delay={i * 80} className={spans[i]}>
                <PaintingCard
                  painting={painting}
                  size={i === 0 ? "lg" : "md"}
                />
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
