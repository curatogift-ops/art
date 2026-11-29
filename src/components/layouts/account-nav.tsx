"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { useAuth } from "@/lib/providers";

const links = [
  { href: "/account/profile", label: "[Profile]" },
  { href: "/account/addresses", label: "[Addresses]" },
  { href: "/account/orders", label: "[Orders]" },
  { href: "/account/wishlist", label: "[Wishlist]" },
];

export function AccountNav() {
  const pathname = usePathname();
  const { logout, isAuthenticated } = useAuth();

  if (!isAuthenticated) return null;

  return (
    <nav className="mb-10 flex flex-wrap gap-x-6 gap-y-3 border-b border-stone-line pb-4" aria-label="Account">
      {links.map((link) => (
        <Link
          key={link.href}
          href={link.href}
          className={cn(
            "label-caps",
            pathname === link.href ? "text-ink" : "text-ink-soft hover:text-ink",
          )}
        >
          {link.label}
        </Link>
      ))}
      <button
        type="button"
        onClick={logout}
        className="label-caps text-ink-soft hover:text-ink"
      >
        [Sign out]
      </button>
    </nav>
  );
}
