import { HeroSection }          from "@/components/home/HeroSection";
import { MarqueeStrip }          from "@/components/home/MarqueeStrip";
import { BookingBar }            from "@/components/home/BookingBar";
import { ScrollShowcase }        from "@/components/home/ScrollShowcase";
import { FeaturedChalets }       from "@/components/home/FeaturedChalets";
import { SignatureExperience }   from "@/components/home/SignatureExperience";
import { AmenitiesSection }      from "@/components/home/AmenitiesSection";
import { ScrollStory }           from "@/components/home/ScrollStory";
import { GalleryPreview }        from "@/components/home/GalleryPreview";
import { AboutPreview }          from "@/components/home/AboutPreview";
import { HomeCTA }               from "@/components/home/HomeCTA";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <MarqueeStrip />
      <BookingBar />
      <ScrollShowcase />
      <FeaturedChalets />
      <SignatureExperience />
      <AmenitiesSection />
      <ScrollStory />
      <GalleryPreview />
      <AboutPreview />
      <HomeCTA />
    </>
  );
}
