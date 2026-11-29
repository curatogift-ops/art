import { Suspense } from "react";
import { notFound } from "next/navigation";
import { ShopFilters } from "@/components/features/shop-filters";
import { ShopGrid } from "@/components/features/shop-grid";
import { Breadcrumbs, Skeleton } from "@/components/ui";
import { api } from "@/lib/api";
import type { Metadata } from "next";
import type { ShopFilters as Filters } from "@/types";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ category: string }>;
}): Promise<Metadata> {
  const { category } = await params;
  const cat = await api.getCategoryBySlug(category);
  return {
    title: cat?.name ?? "[Category]",
    description: cat?.description ?? "[Category meta description]",
    alternates: { canonical: `/shop/${category}` },
  };
}

export default async function CategoryPage({
  params,
  searchParams,
}: {
  params: Promise<{ category: string }>;
  searchParams: Promise<Record<string, string | undefined>>;
}) {
  const { category } = await params;
  const sp = await searchParams;
  const cat = await api.getCategoryBySlug(category);
  if (!cat) notFound();

  const filters: Filters = {
    category,
    availability: sp.availability,
    query: sp.q,
    sort: (sp.sort as Filters["sort"]) ?? "featured",
  };

  const [paintings, categories] = await Promise.all([
    api.getPaintings(filters),
    api.getCategories(),
  ]);

  return (
    <div className="container-gallery py-10 lg:py-16">
      <Breadcrumbs
        items={[
          { label: "[Home]", href: "/" },
          { label: "[Shop]", href: "/shop" },
          { label: cat.name },
        ]}
      />

      <div className="mt-8 border-b border-stone-line pb-8">
        <p className="label-caps text-brass">[Category]</p>
        <h1 className="mt-2 font-display text-display-lg">{cat.name}</h1>
        <p className="mt-3 max-w-xl text-sm text-ink-soft">{cat.description}</p>
      </div>

      <div className="mt-10 grid gap-10 lg:grid-cols-12">
        <aside className="lg:col-span-3">
          <Suspense fallback={<Skeleton className="h-64 w-full" />}>
            <ShopFilters
              basePath={`/shop/${category}`}
              categories={categories.map((c) => ({
                value: c.slug,
                label: c.name,
              }))}
            />
          </Suspense>
        </aside>
        <div className="lg:col-span-9">
          <ShopGrid paintings={paintings} />
        </div>
      </div>
    </div>
  );
}
