"use client";

import { useLanguage } from "@/components/language-provider";
import { CalBookingButton } from "@/components/ui/cal-booking-button";
import { Reveal } from "@/components/ui/reveal";

export function FinalCTA() {
  const { t } = useLanguage();

  return (
    <section className="px-5 py-16 sm:px-8 lg:py-24">
      <div className="mx-auto max-w-5xl rounded-[36px] bg-[#6f4638] px-6 py-12 text-center text-white shadow-[0_28px_80px_rgba(61,42,34,0.24)] sm:px-10 lg:py-16">
        <Reveal>
          <p className="text-sm font-semibold tracking-[0.22em] text-[#f2d5cb]">
            {t.finalCta.eyebrow}
          </p>
        </Reveal>
        <Reveal delay={0.06}>
          <h2 className="mx-auto mt-4 max-w-3xl text-3xl font-semibold leading-tight sm:text-4xl">
            {t.finalCta.title}
          </h2>
        </Reveal>
        <Reveal delay={0.12}>
          <p className="mx-auto mt-5 max-w-2xl leading-8 text-[#f6e7e0]">
            {t.finalCta.description}
          </p>
        </Reveal>
        <Reveal delay={0.18}>
          <CalBookingButton
            variant="light"
            className="mt-8"
          >
            {t.finalCta.cta}
          </CalBookingButton>
        </Reveal>
      </div>
    </section>
  );
}
