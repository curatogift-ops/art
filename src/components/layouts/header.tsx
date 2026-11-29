"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { cn } from "@/lib/utils";
import { useCart, useWishlist } from "@/lib/providers";
import { SITE } from "@/lib/data/mock";

const nav = [
  { href: "/shop", label: "[Shop]" },
  { href: "/collections/collection-01", label: "[Collections]" },
  { href: "/about", label: "[About]" },
  { href: "/contact", label: "[Contact]" },
];

export function Header() {
  const pathname = usePathname();
  const { itemCount } = useCart();
  const { ids } = useWishlist();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-stone-line bg-wall/95 backdrop-blur-[2px]">
      <div className="container-gallery flex h-[4.5rem] items-center justify-between gap-4">
        <button
          type="button"
          className="label-caps lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? "[Close]" : "[Menu]"}
        </button>

        <nav className="hidden items-center gap-8 lg:flex" aria-label="Primary">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "label-caps link-underline",
                pathname.startsWith(item.href) ? "text-ink" : "text-ink-soft",
              )}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <Link
          href="/"
          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
          aria-label="Home"
        >
          <span className="font-display text-xl tracking-[-0.02em] text-ink sm:text-2xl">
            [Brand Logo]
          </span>
          <span className="sr-only">{SITE.name}</span>
        </Link>

        <div className="ml-auto flex items-center gap-5">
          <Link
            href="/shop"
            className="label-caps hidden text-ink-soft hover:text-ink sm:inline"
          >
            [Search]
          </Link>
          <Link
            href="/account/wishlist"
            className="label-caps text-ink-soft hover:text-ink"
          >
            [Wish {ids.length > 0 ? `(${ids.length})` : ""}]
          </Link>
          <Link
            href="/account/login"
            className="label-caps hidden text-ink-soft hover:text-ink md:inline"
          >
            [Account]
          </Link>
          <Link href="/cart" className="label-caps text-ink hover:text-brass">
            [Cart{itemCount > 0 ? ` (${itemCount})` : ""}]
          </Link>
        </div>
      </div>

      {open && (
        <div
          id="mobile-nav"
          className="border-t border-stone-line bg-wall lg:hidden"
        >
          <nav className="container-gallery flex flex-col gap-1 py-4" aria-label="Mobile">
            {nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="py-3 font-display text-2xl"
                onClick={() => setOpen(false)}
              >
                {item.label}
              </Link>
            ))}
            <Link
              href="/account/login"
              className="py-3 font-display text-2xl"
              onClick={() => setOpen(false)}
            >
              [Account]
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
