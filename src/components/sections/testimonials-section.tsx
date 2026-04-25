"use client";

import { useLanguage } from "@/components/language-provider";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeader } from "@/components/ui/section-header";

export function TestimonialsSection() {
  const { t } = useLanguage();

  return (
    <section className="px-5 py-16 sm:px-8 lg:py-24">
      <div className="mx-auto max-w-7xl">
        <Reveal>
          <SectionHeader
            eyebrow={t.testimonials.eyebrow}
            title={t.testimonials.title}
          />
        </Reveal>
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {t.testimonials.items.map((testimonial, index) => (
            <Reveal key={testimonial.name} delay={index * 0.03} className="h-full">
              <article className="h-full rounded-[28px] border border-white/80 bg-white/76 p-7 shadow-[0_18px_50px_rgba(84,55,45,0.1)]">
                <p className="text-lg tracking-[0.15em] text-[#c08a7c]">★★★★★</p>
                <p className="mt-5 leading-8 text-[#5f473c]">{testimonial.text}</p>
                <div className="mt-6 border-t border-[#ecd9d1] pt-5">
                  <p className="font-semibold text-[#3d2a22]">{testimonial.name}</p>
                  <p className="text-sm text-[#8a6f63]">{testimonial.treatment}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
