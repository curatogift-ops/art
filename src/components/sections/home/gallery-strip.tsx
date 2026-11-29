import { ImagePlaceholder, Reveal } from "@/components/ui";
import type { ImageSlot } from "@/types";

export function GalleryStrip({ images }: { images: ImageSlot[] }) {
  return (
    <section className="border-b border-stone-line py-20 lg:py-24">
      <div className="container-gallery">
        <Reveal>
          <div className="flex items-end justify-between gap-4">
            <div>
              <p className="label-caps text-brass">[Section 09]</p>
              <h2 className="mt-3 font-display text-display-md">
                [Gallery / Instagram]
              </h2>
            </div>
            <p className="label-caps text-ink-soft">[Instagram Handle]</p>
          </div>
        </Reveal>
      </div>

      <div className="mt-10 flex gap-3 overflow-x-auto px-4 pb-2 sm:px-6 lg:px-10">
        {images.map((image, i) => (
          <Reveal
            key={image.id}
            delay={i * 50}
            className="w-[220px] shrink-0 sm:w-[260px]"
          >
            <ImagePlaceholder
              label={image.label}
              aspectRatio={image.aspectRatio}
              alt={image.alt}
              zoom
            />
          </Reveal>
        ))}
      </div>
    </section>
  );
}
