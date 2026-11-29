"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { AccountNav } from "@/components/layouts/account-nav";
import { useAuth } from "@/lib/providers";
import { api } from "@/lib/api";
import type { Address } from "@/types";

export default function AddressesPage() {
  const { isAuthenticated, isLoading } = useAuth();
  const [addresses, setAddresses] = useState<Address[]>([]);

  useEffect(() => {
    if (isAuthenticated) api.getAddresses().then(setAddresses);
  }, [isAuthenticated]);

  if (isLoading) return <div className="container-gallery py-16 skeleton-wall h-64" />;

  if (!isAuthenticated) {
    return (
      <div className="container-gallery py-16">
        <Link href="/account/login" className="label-caps link-underline">
          [Sign in to view addresses]
        </Link>
      </div>
    );
  }

  return (
    <div className="container-gallery py-10 lg:py-16">
      <AccountNav />
      <h1 className="font-display text-display-md">[Saved Addresses]</h1>
      <div className="mt-8 grid gap-6 md:grid-cols-2">
        {addresses.map((addr) => (
          <article key={addr.id} className="border border-stone-line p-6">
            <p className="label-caps text-brass">
              {addr.label}
              {addr.isDefault ? " · [Default]" : ""}
            </p>
            <p className="mt-3 text-sm">{addr.fullName}</p>
            <p className="mt-1 text-sm text-ink-soft">{addr.line1}</p>
            {addr.line2 && (
              <p className="text-sm text-ink-soft">{addr.line2}</p>
            )}
            <p className="text-sm text-ink-soft">
              {addr.city}, {addr.state} {addr.postalCode}
            </p>
            <p className="text-sm text-ink-soft">{addr.country}</p>
            <p className="mt-2 text-sm text-ink-soft">{addr.phone}</p>
          </article>
        ))}
      </div>
      <p className="mt-8 text-sm text-ink-soft">
        [Add / edit address form placeholder for backend]
      </p>
    </div>
  );
}
