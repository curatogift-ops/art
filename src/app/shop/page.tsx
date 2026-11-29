import { Suspense } from "react";
import { ShopFilters } from "@/components/features/shop-filters";
import { ShopGrid } from "@/components/features/shop-grid";
import { Breadcrumbs, Skeleton } from "@/components/ui";
import { api } from "@/lib/api";
import type { Metadata } from "next";
import type { ShopFilters as Filters } from "@/types";

export const metadata: Metadata = {
  title: "[Shop]",
  description: "[Shop page meta description]",
  alternates: { canonical: "/shop" },
};

export default async function ShopPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | undefined>>;
}) {
  const sp = await searchParams;
  const filters: Filters = {
    category: sp.category,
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
          { label: "[Shop]" },
        ]}
      />

      <div className="mt-8 flex flex-col gap-4 border-b border-stone-line pb-8 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="label-caps text-brass">[Catalogue]</p>
          <h1 className="mt-2 font-display text-display-lg">[All Paintings]</h1>
          <p className="mt-3 text-sm text-ink-soft">
            [Shop intro sentence]
          </p>
        </div>
        <p className="label-caps text-ink-soft">
          [{paintings.length} works]
        </p>
      </div>

      <div className="mt-10 grid gap-10 lg:grid-cols-12">
        <aside className="lg:col-span-3">
          <Suspense fallback={<Skeleton className="h-64 w-full" />}>
            <ShopFilters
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
