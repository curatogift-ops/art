import { PaintingCard } from "@/components/features/painting-card";
import { EmptyState } from "@/components/ui";
import type { Painting } from "@/types";

export function ShopGrid({ paintings }: { paintings: Painting[] }) {
  if (paintings.length === 0) {
    return (
      <EmptyState
        title="[No paintings found]"
        description="[No search results description]"
        actionLabel="[View all paintings]"
        actionHref="/shop"
      />
    );
  }

  return (
    <div className="grid gap-x-6 gap-y-12 sm:grid-cols-2 xl:grid-cols-3">
      {paintings.map((painting, i) => (
        <div
          key={painting.id}
          className={i % 3 === 1 ? "xl:mt-12" : i % 3 === 2 ? "xl:mt-6" : undefined}
        >
          <PaintingCard painting={painting} />
        </div>
      ))}
    </div>
  );
}
