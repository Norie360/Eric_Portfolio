import { GalleryCarousel } from "@/components/gallery-carousel";
import { PartnersSection } from "@/components/partners-section";
import { TestimonialsSection } from "@/components/testimonials-section";
import { ContactCalendlySection } from "@/components/contact-calendly-section";
import { SiteFooter } from "@/components/site-footer";
import { CursorRing } from "@/components/cursor-ring";
import { EricHarrisHero } from "@/components/eric-harris-hero";
import { FoldSection } from "@/components/fold-section";
import { PinnedVideo } from "@/components/pinned-video";
import { ScrollRevealQuote } from "@/components/scroll-reveal-quote";
import { SiteHeader } from "@/components/site-header";
import { VideoGallery } from "@/components/video-gallery";
import { ClipPathLinks } from "@/components/ui/clip-path-links";
import { ServicesWithAnimatedHoverModal } from "@/components/ui/services-with-animated-hover-modal";

export default function Home() {
  return (
    <>
      <SiteHeader />
      <EricHarrisHero />
      <ScrollRevealQuote />
      <PinnedVideo />
      <FoldSection />
      <ServicesWithAnimatedHoverModal />
      <VideoGallery />
      <GalleryCarousel />
      <TestimonialsSection />
      <ContactCalendlySection />
      <PartnersSection />
      <section className="w-full" aria-label="Social">
        <ClipPathLinks />
      </section>
      <SiteFooter />
      <CursorRing />
    </>
  );
}
