import { Breadcrumbs } from "@/components/ui";

export function PolicyPage({
  title,
  eyebrow = "[Policy]",
  paragraphs,
}: {
  title: string;
  eyebrow?: string;
  paragraphs: string[];
}) {
  return (
    <div className="container-gallery py-10 lg:py-16">
      <Breadcrumbs
        items={[
          { label: "[Home]", href: "/" },
          { label: title },
        ]}
      />
      <article className="mx-auto mt-10 max-w-2xl">
        <p className="label-caps text-brass">{eyebrow}</p>
        <h1 className="mt-3 font-display text-display-lg">{title}</h1>
        <div className="mt-10 space-y-5">
          {paragraphs.map((p) => (
            <p key={p} className="text-sm leading-relaxed text-ink-soft">
              {p}
            </p>
          ))}
        </div>
      </article>
    </div>
  );
}
