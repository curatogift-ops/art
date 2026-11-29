import Link from "next/link";
import { SITE } from "@/lib/data/mock";

const columns = [
  {
    title: "[Shop]",
    links: [
      { href: "/shop", label: "[All Paintings]" },
      { href: "/shop/landscapes", label: "[Landscapes]" },
      { href: "/shop/portraits", label: "[Portraits]" },
      { href: "/shop/abstract", label: "[Abstract]" },
      { href: "/shop/still-life", label: "[Still Life]" },
    ],
  },
  {
    title: "[Atelier]",
    links: [
      { href: "/about", label: "[About]" },
      { href: "/collections/collection-01", label: "[Collections]" },
      { href: "/contact", label: "[Contact]" },
      { href: "/faq", label: "[FAQ]" },
    ],
  },
  {
    title: "[Policies]",
    links: [
      { href: "/shipping", label: "[Shipping Policy]" },
      { href: "/returns", label: "[Return & Refund]" },
      { href: "/privacy", label: "[Privacy Policy]" },
      { href: "/terms", label: "[Terms & Conditions]" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="mt-auto border-t border-stone-line bg-wall">
      <div className="container-gallery py-16 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="font-display text-3xl tracking-[-0.02em]">[Brand Logo]</p>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-ink-soft">
              [Footer brand sentence]
            </p>
            <p className="mt-6 label-caps text-brass">{SITE.social.instagram}</p>
          </div>

          {columns.map((col) => (
            <div key={col.title} className="lg:col-span-2">
              <p className="label-caps mb-4">{col.title}</p>
              <ul className="space-y-3">
                {col.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-ink-soft link-underline hover:text-ink"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div className="lg:col-span-2">
            <p className="label-caps mb-4">[Visit]</p>
            <p className="text-sm leading-relaxed text-ink-soft">{SITE.address}</p>
            <p className="mt-3 text-sm text-ink-soft">{SITE.email}</p>
            <p className="mt-1 text-sm text-ink-soft">{SITE.phone}</p>
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-3 border-t border-stone-line pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-ink-soft">
            © [Year] [Brand Name]. [Rights reserved line]
          </p>
          <p className="text-xs text-stone">[Site credit placeholder]</p>
        </div>
      </div>
    </footer>
  );
}
