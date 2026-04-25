import { ContactForm } from "@/components/sections/contact-form";
import { ConsultationCTA } from "@/components/sections/consultation-cta";
import { FAQSection } from "@/components/sections/faq-section";
import { FinalCTA } from "@/components/sections/final-cta";
import { Footer } from "@/components/sections/footer";
import { GallerySection } from "@/components/sections/gallery-section";
import { Header } from "@/components/sections/header";
import { HeroSection } from "@/components/sections/hero-section";
import { MobileWhatsAppCTA } from "@/components/sections/mobile-whatsapp-cta";
import { ProcessSection } from "@/components/sections/process-section";
import { ServicesSection } from "@/components/sections/services-section";
import { TestimonialsSection } from "@/components/sections/testimonials-section";
import { WhyChooseSection } from "@/components/sections/why-choose-section";
import {
  bookingUrl,
  businessName,
  businessPhone,
  instagramUrl,
  siteUrl,
} from "@/lib/config";

const localBusinessJsonLd = {
  "@context": "https://schema.org",
  "@type": ["BeautySalon", "LocalBusiness"],
  name: businessName,
  url: siteUrl,
  telephone: businessPhone,
  image: `${siteUrl}/og-image.png`,
  sameAs: [instagramUrl],
  areaServed: {
    "@type": "Place",
    name: "אזור השירות יעודכן בהמשך",
  },
  potentialAction: {
    "@type": "ReserveAction",
    target: bookingUrl,
  },
};

export default function Home() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#fbf6f1] text-[#3d2a22]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(localBusinessJsonLd),
        }}
      />
      <Header />
      <HeroSection />
      <WhyChooseSection />
      <ServicesSection />
      <ProcessSection />
      <GallerySection />
      <TestimonialsSection />
      <FAQSection />
      <ConsultationCTA />
      <FinalCTA />
      <ContactForm />
      <Footer />
      <MobileWhatsAppCTA />
    </main>
  );
}
