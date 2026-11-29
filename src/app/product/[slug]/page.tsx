import { notFound } from "next/navigation";
import { ProductDetail } from "@/components/features/product-detail";
import { api } from "@/lib/api";
import type { Metadata } from "next";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const painting = await api.getPaintingBySlug(slug);
  if (!painting) return { title: "[Painting]" };
  return {
    title: painting.title,
    description: painting.description,
    alternates: { canonical: `/product/${slug}` },
    openGraph: {
      title: painting.title,
      description: painting.description,
      type: "website",
    },
  };
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const painting = await api.getPaintingBySlug(slug);
  if (!painting) notFound();

  const related = await api.getRelated(painting.relatedIds);

  const productSchema = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: painting.title,
    description: painting.description,
    brand: { "@type": "Brand", name: "[Brand Name]" },
    offers: {
      "@type": "Offer",
      priceCurrency: "[Currency]",
      availability:
        painting.availability === "available"
          ? "https://schema.org/InStock"
          : "https://schema.org/OutOfStock",
      url: `https://example.com/product/${painting.slug}`,
    },
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "[Home]", item: "https://example.com/" },
      { "@type": "ListItem", position: 2, name: "[Shop]", item: "https://example.com/shop" },
      {
        "@type": "ListItem",
        position: 3,
        name: painting.title,
        item: `https://example.com/product/${painting.slug}`,
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([productSchema, breadcrumbSchema]),
        }}
      />
      <ProductDetail painting={painting} related={related} />
    </>
  );
}
