"use client";

import { useLanguage } from "@/components/language-provider";
import { ButtonLink } from "@/components/ui/button-link";
import { CalBookingButton } from "@/components/ui/cal-booking-button";
import { Reveal } from "@/components/ui/reveal";
import { whatsappUrl } from "@/lib/config";

export function ConsultationCTA() {
  const { t } = useLanguage();

  return (
    <section className="bg-white px-5 pb-16 sm:px-8 lg:pb-24">
      <Reveal>
        <div className="mx-auto max-w-5xl rounded-[32px] border border-[#eadcc9] bg-[#fffaf3] p-6 text-center shadow-[0_18px_55px_rgba(78,50,40,0.08)] sm:p-8">
          <h2 className="text-2xl font-semibold leading-tight text-[#33231d] sm:text-3xl">
            {t.consultationCta.title}
          </h2>
          <p className="mx-auto mt-4 max-w-3xl leading-8 text-[#72594e]">
            {t.consultationCta.text}
          </p>
          <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
            <CalBookingButton>{t.consultationCta.primary}</CalBookingButton>
            <ButtonLink
              href={whatsappUrl}
              target="_blank"
              rel="noreferrer"
              variant="secondary"
            >
              {t.consultationCta.secondary}
            </ButtonLink>
            <ButtonLink href="#contact" variant="secondary">
              {t.consultationCta.details}
            </ButtonLink>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
