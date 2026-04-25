"use client";

import { useLanguage } from "@/components/language-provider";
import { CalBookingButton } from "@/components/ui/cal-booking-button";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeader } from "@/components/ui/section-header";

export function ServicesSection() {
  const { t } = useLanguage();

  return (
    <section id="services" className="px-5 py-16 sm:px-8 lg:py-24">
      <div className="mx-auto max-w-7xl">
        <Reveal>
          <SectionHeader
            eyebrow={t.services.eyebrow}
            title={t.services.title}
            description={t.services.description}
          />
        </Reveal>
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {t.services.items.map((service, index) => (
            <Reveal key={service.title} delay={index * 0.03} className="h-full">
              <article className="group flex h-full min-h-[355px] flex-col rounded-[30px] border border-[#eadcc9] bg-[#fffaf3]/86 p-6 shadow-[0_20px_60px_rgba(78,50,40,0.08)] transition duration-300 hover:-translate-y-1 hover:border-[#c8ab78] hover:shadow-[0_26px_70px_rgba(78,50,40,0.13)]">
                <div className="mb-6 h-px w-16 bg-[#c8ab78]" />
                <h3 className="text-2xl font-semibold leading-tight text-[#33231d]">
                  {service.title}
                </h3>
                <p className="mt-4 flex-1 leading-8 text-[#72594e]">
                  {service.description}
                </p>
                <div className="mt-6 border-t border-[#eadcc9] pt-5">
                  <p className="text-sm font-semibold text-[#8f733f]">
                    {service.duration}
                  </p>
                  <p className="mt-2 text-sm text-[#8a7266]">
                    {t.services.startingFrom}
                  </p>
                  <p className="text-2xl font-bold text-[#5b3a2f]">{service.price}</p>
                </div>
                <CalBookingButton className="mt-5 w-full">
                  {t.services.cta}
                </CalBookingButton>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
