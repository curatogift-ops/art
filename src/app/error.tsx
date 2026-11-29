"use client";

import Link from "next/link";
import { useEffect } from "react";
import { Button } from "@/components/ui";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="container-gallery flex min-h-[60vh] flex-col items-start justify-center py-20">
      <p className="label-caps text-brass">[500]</p>
      <h1 className="mt-4 font-display text-display-lg">[Something went wrong]</h1>
      <p className="mt-4 max-w-md text-sm leading-relaxed text-ink-soft">
        [500 error description]
      </p>
      <div className="mt-10 flex flex-wrap gap-4">
        <Button onClick={reset}>[Try again]</Button>
        <Link
          href="/"
          className="inline-flex h-11 items-center border border-ink px-6 text-xs font-medium uppercase tracking-[0.1em]"
        >
          [Return home]
        </Link>
      </div>
    </div>
  );
}
