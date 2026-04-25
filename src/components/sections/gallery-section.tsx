"use client";

import Image from "next/image";
import { useLanguage } from "@/components/language-provider";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeader } from "@/components/ui/section-header";

const gallerySources = [
  "/images/gallery/clinic-room.png",
  "/images/gallery/noa-hero-treatment.png",
  "/images/gallery/skincare-products.png",
  "/images/gallery/atmosphere.png",
  "/images/gallery/before-and-after-result.png",
  "/images/gallery/glowing-result.png",
];

export function GallerySection() {
  const { t } = useLanguage();

  return (
    <section id="gallery" className="bg-white px-5 py-16 sm:px-8 lg:py-24">
      <div className="mx-auto max-w-7xl">
        <Reveal>
          <SectionHeader
            eyebrow={t.gallery.eyebrow}
            title={t.gallery.title}
            description={t.gallery.description}
          />
        </Reveal>

        <div className="mt-12 grid auto-rows-[180px] grid-cols-2 gap-4 md:auto-rows-[280px] md:grid-cols-3 md:gap-5">
          {t.gallery.items.map((item, index) => (
            <Reveal
              key={gallerySources[index]}
              delay={index * 0.03}
              className={index === 0 || index === 5 ? "md:row-span-2" : ""}
            >
              <div className="group relative h-full overflow-hidden rounded-[2rem] bg-[#f6eee9] shadow-[0_18px_48px_rgba(78,50,40,0.08)] ring-1 ring-[#eadcc9] transition duration-300 md:hover:-translate-y-1 md:hover:shadow-[0_26px_70px_rgba(78,50,40,0.15)]">
                <Image
                  src={gallerySources[index]}
                  alt={item.alt}
                  fill
                  className="object-cover transition duration-700 md:group-hover:scale-[1.04]"
                  sizes="(min-width: 768px) 33vw, 100vw"
                />

                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#2f211c]/72 via-[#2f211c]/18 to-transparent p-5">
                  <p className="text-base font-semibold text-white">{item.label}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
