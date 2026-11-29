import { BrandIntro } from "@/components/sections/home/brand-intro";
import { CuratedCollections } from "@/components/sections/home/curated-collections";
import { FeaturedArtwork } from "@/components/sections/home/featured-artwork";
import { FeaturedCollections } from "@/components/sections/home/featured-collections";
import { GalleryStrip } from "@/components/sections/home/gallery-strip";
import { HeroSection } from "@/components/sections/home/hero";
import { Newsletter } from "@/components/sections/home/newsletter";
import { PaintingRail } from "@/components/sections/home/painting-rail";
import { ShopByCategory } from "@/components/sections/home/shop-by-category";
import { Testimonials } from "@/components/sections/home/testimonials";
import { api } from "@/lib/api";

export default async function HomePage() {
  const [
    featured,
    collections,
    categories,
    bestsellers,
    newArrivals,
    testimonials,
    gallery,
  ] = await Promise.all([
    api.getFeatured(),
    api.getCollections(),
    api.getCategories(),
    api.getBestsellers(),
    api.getNewArrivals(),
    api.getTestimonials(),
    api.getGalleryStrip(),
  ]);

  const heroPainting = featured[0] ?? bestsellers[0];
  const spotlight = featured[1] ?? featured[0] ?? bestsellers[0];

  return (
    <>
      {heroPainting && <HeroSection painting={heroPainting} />}
      <FeaturedCollections collections={collections} />
      <ShopByCategory categories={categories} />
      <PaintingRail
        eyebrow="[Section 03]"
        title="[Bestsellers]"
        supporting="[Bestsellers supporting sentence]"
        paintings={bestsellers}
      />
      <PaintingRail
        eyebrow="[Section 04]"
        title="[New Arrivals]"
        supporting="[New arrivals supporting sentence]"
        paintings={newArrivals}
        href="/shop?sort=newest"
      />
      {spotlight && <FeaturedArtwork painting={spotlight} />}
      <BrandIntro />
      <CuratedCollections collections={collections} />
      <Testimonials items={testimonials} />
      <GalleryStrip images={gallery} />
      <Newsletter />
    </>
  );
}
