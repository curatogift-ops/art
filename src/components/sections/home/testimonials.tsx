import { Reveal } from "@/components/ui";
import type { Testimonial } from "@/types";

export function Testimonials({ items }: { items: Testimonial[] }) {
  return (
    <section className="border-b border-stone-line py-20 lg:py-28">
      <div className="container-gallery">
        <Reveal>
          <p className="label-caps text-brass">[Section 08]</p>
          <h2 className="mt-3 font-display text-display-lg">[Testimonials]</h2>
        </Reveal>

        <div className="mt-14 grid gap-10 lg:grid-cols-12">
          {items.map((item, i) => (
            <Reveal
              key={item.id}
              delay={i * 90}
              className={
                i === 0
                  ? "lg:col-span-6"
                  : i === 1
                    ? "lg:col-span-5 lg:col-start-8 lg:mt-20"
                    : "lg:col-span-7 lg:mt-8"
              }
            >
              <blockquote className="border-l border-brass pl-6">
                <p className="font-display text-2xl leading-snug text-ink md:text-3xl">
                  {item.quote}
                </p>
                <footer className="mt-6">
                  <cite className="not-italic label-caps text-ink-soft">
                    {item.name}
                  </cite>
                  <p className="mt-1 text-xs text-stone">{item.location}</p>
                </footer>
              </blockquote>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
