"use client";

import { Button, Input, Select, Sheet } from "@/components/ui";
import { useRouter, useSearchParams } from "next/navigation";
import { useMemo, useState, useTransition } from "react";

export function ShopFilters({
  categories,
  basePath = "/shop",
}: {
  categories: { value: string; label: string }[];
  basePath?: string;
}) {
  const router = useRouter();
  const params = useSearchParams();
  const [pending, startTransition] = useTransition();
  const [sheetOpen, setSheetOpen] = useState(false);
  const [query, setQuery] = useState(params.get("q") ?? "");

  const current = useMemo(
    () => ({
      category: params.get("category") ?? "",
      availability: params.get("availability") ?? "",
      sort: params.get("sort") ?? "featured",
      q: params.get("q") ?? "",
    }),
    [params],
  );

  function pushFilters(next: Record<string, string>) {
    const sp = new URLSearchParams(params.toString());
    Object.entries(next).forEach(([key, value]) => {
      if (!value) sp.delete(key);
      else sp.set(key, value);
    });
    startTransition(() => {
      router.push(`${basePath}?${sp.toString()}`);
    });
  }

  const filterForm = (
    <div className="space-y-5">
      <form
        onSubmit={(e) => {
          e.preventDefault();
          pushFilters({ q: query });
          setSheetOpen(false);
        }}
        className="flex gap-2"
      >
        <Input
          label="[Search]"
          name="q"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="[Search paintings]"
        />
        <Button type="submit" className="mt-7 shrink-0" loading={pending}>
          [Go]
        </Button>
      </form>

      <Select
        label="[Category]"
        name="category"
        value={current.category}
        onChange={(e) => {
          pushFilters({ category: e.target.value });
          setSheetOpen(false);
        }}
        options={[
          { value: "", label: "[All categories]" },
          ...categories,
        ]}
      />

      <Select
        label="[Availability]"
        name="availability"
        value={current.availability}
        onChange={(e) => {
          pushFilters({ availability: e.target.value });
          setSheetOpen(false);
        }}
        options={[
          { value: "", label: "[Any]" },
          { value: "available", label: "[Available]" },
          { value: "reserved", label: "[Reserved]" },
          { value: "sold", label: "[Sold]" },
        ]}
      />

      <Select
        label="[Sort]"
        name="sort"
        value={current.sort}
        onChange={(e) => {
          pushFilters({ sort: e.target.value });
          setSheetOpen(false);
        }}
        options={[
          { value: "featured", label: "[Featured]" },
          { value: "newest", label: "[Newest]" },
          { value: "title", label: "[Title A–Z]" },
          { value: "price-asc", label: "[Price: Low to High]" },
          { value: "price-desc", label: "[Price: High to Low]" },
        ]}
      />

      <Button
        variant="ghost"
        fullWidth
        onClick={() => {
          setQuery("");
          startTransition(() => router.push(basePath));
          setSheetOpen(false);
        }}
      >
        [Clear filters]
      </Button>
    </div>
  );

  return (
    <>
      <div className="hidden lg:block">{filterForm}</div>

      <div className="lg:hidden">
        <Button variant="outline" fullWidth onClick={() => setSheetOpen(true)}>
          [Filters & Sort]
        </Button>
        <Sheet
          open={sheetOpen}
          onClose={() => setSheetOpen(false)}
          title="[Filters]"
          side="bottom"
        >
          {filterForm}
        </Sheet>
      </div>
    </>
  );
}
