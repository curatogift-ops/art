import { notFound } from "next/navigation";
import { PaintingCard } from "@/components/features/painting-card";
import { Breadcrumbs, ImagePlaceholder } from "@/components/ui";
import { api } from "@/lib/api";
import type { Metadata } from "next";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const data = await api.getCollectionBySlug(slug);
  return {
    title: data?.collection.name ?? "[Collection]",
    description: data?.collection.description,
    alternates: { canonical: `/collections/${slug}` },
  };
}

export default async function CollectionPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const data = await api.getCollectionBySlug(slug);
  if (!data) notFound();
  const { collection, items } = data;

  return (
    <div>
      <div className="border-b border-stone-line">
        <div className="container-gallery py-10 lg:py-16">
          <Breadcrumbs
            items={[
              { label: "[Home]", href: "/" },
              { label: "[Collections]" },
              { label: collection.name },
            ]}
          />
          <div className="mt-10 grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="label-caps text-brass">
                [Collection No. {collection.plateNumber}]
              </p>
              <h1 className="mt-3 font-display text-display-lg">
                {collection.name}
              </h1>
              <p className="mt-5 max-w-md text-sm leading-relaxed text-ink-soft">
                {collection.description}
              </p>
            </div>
            <div className="lg:col-span-7">
              <ImagePlaceholder
                label={collection.image.label}
                aspectRatio={collection.image.aspectRatio}
                alt={collection.image.alt}
              />
            </div>
          </div>
        </div>
      </div>

      <div className="container-gallery py-16">
        <div className="grid gap-x-6 gap-y-12 md:grid-cols-12">
          {items.map((painting, i) => (
            <div
              key={painting.id}
              className={
                i % 3 === 0
                  ? "md:col-span-5"
                  : i % 3 === 1
                    ? "md:col-span-3 md:mt-16"
                    : "md:col-span-4"
              }
            >
              <PaintingCard painting={painting} size={i === 0 ? "lg" : "md"} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
