"use client";

import { useEffect, useState } from "react";
import { PaintingCard } from "@/components/features/painting-card";
import { AccountNav } from "@/components/layouts/account-nav";
import { EmptyState } from "@/components/ui";
import { api } from "@/lib/api";
import { useWishlist } from "@/lib/providers";
import type { Painting } from "@/types";

export default function WishlistPage() {
  const { ids } = useWishlist();
  const [paintings, setPaintings] = useState<Painting[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      const all = await api.getPaintings();
      setPaintings(all.filter((p) => ids.includes(p.id)));
      setLoading(false);
    })();
  }, [ids]);

  return (
    <div className="container-gallery py-10 lg:py-16">
      <AccountNav />
      <div className="mb-10">
        <p className="label-caps text-brass">[Saved]</p>
        <h1 className="mt-2 font-display text-display-md">[Wishlist]</h1>
      </div>

      {loading ? (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {[1, 2, 3].map((i) => (
            <div key={i} className="skeleton-wall aspect-[4/5]" />
          ))}
        </div>
      ) : paintings.length === 0 ? (
        <EmptyState
          title="[Wishlist is empty]"
          description="[Empty wishlist description]"
          actionLabel="[Browse paintings]"
          actionHref="/shop"
        />
      ) : (
        <div className="grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {paintings.map((painting) => (
            <PaintingCard key={painting.id} painting={painting} />
          ))}
        </div>
      )}
    </div>
  );
}
