import { Hero } from "@/components/home/hero";
import { CategoryTiles } from "@/components/home/category-tiles";
import { FeaturedCarousel } from "@/components/home/featured-carousel";
import { VideoPromo } from "@/components/home/video-promo";
import { WhyChooseUs } from "@/components/home/why-choose-us";
import { EngravingSpotlight } from "@/components/home/engraving-spotlight";
import { BrandsStrip } from "@/components/home/brands-strip";
import { Testimonials } from "@/components/home/testimonials";
import { getFeaturedProducts } from "@/data/products";

export default function HomePage() {
  const featured = getFeaturedProducts();

  return (
    <>
      <Hero />
      <BrandsStrip />
      <CategoryTiles />
      <FeaturedCarousel products={featured} />
      <VideoPromo />
      <WhyChooseUs />
      <EngravingSpotlight />
      <Testimonials />
    </>
  );
}
