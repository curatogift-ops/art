import { SITE } from "@/lib/data/mock";

export function AnnouncementBar() {
  return (
    <div className="border-b border-stone-line bg-ink text-wall">
      <div className="container-gallery flex h-9 items-center justify-center">
        <p className="label-caps text-[0.625rem] text-wall/90">
          {SITE.announcement}
        </p>
      </div>
    </div>
  );
}
