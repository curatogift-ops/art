import Link from "next/link";

export default function NotFound() {
  return (
    <div className="container-gallery flex min-h-[60vh] flex-col items-start justify-center py-20">
      <p className="label-caps text-brass">[404]</p>
      <h1 className="mt-4 font-display text-display-lg">[Page not found]</h1>
      <p className="mt-4 max-w-md text-sm leading-relaxed text-ink-soft">
        [404 description — the room you were looking for is empty]
      </p>
      <div className="mt-10 flex flex-wrap gap-4">
        <Link
          href="/"
          className="inline-flex h-11 items-center bg-ink px-6 text-xs font-medium uppercase tracking-[0.1em] text-wall"
        >
          [Return home]
        </Link>
        <Link
          href="/shop"
          className="inline-flex h-11 items-center border border-ink px-6 text-xs font-medium uppercase tracking-[0.1em]"
        >
          [Browse shop]
        </Link>
      </div>
    </div>
  );
}
