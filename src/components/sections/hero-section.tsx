"use client";

import Image from "next/image";
import { useLanguage } from "@/components/language-provider";
import { ButtonLink } from "@/components/ui/button-link";
import { CalBookingButton } from "@/components/ui/cal-booking-button";
import { whatsappUrl } from "@/lib/config";

export function HeroSection() {
  const { t } = useLanguage();

  return (
    <section id="home" className="px-5 pb-16 pt-8 sm:px-8 lg:pb-24 lg:pt-14">
      <div className="mx-auto max-w-7xl">
        <div className="relative min-h-[620px] overflow-hidden rounded-[2rem] px-5 py-10 shadow-[0_24px_70px_rgba(61,42,34,0.14)] ring-1 ring-white/55 sm:px-8 lg:hidden">
          <Image
            src="/images/gallery/noa-hero-treatment.png"
            alt={t.hero.imageAlt}
            fill
            priority
            className="object-cover object-center"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#fffaf3]/68 via-[#fffaf3]/36 to-[#3d2a22]/48" />
          <div className="absolute inset-0 bg-[#eadcc9]/15" />

          <div className="relative z-10 flex min-h-[540px] flex-col justify-end">
            <div className="rounded-[1.75rem] border border-white/45 bg-white/42 p-5 shadow-[0_18px_50px_rgba(61,42,34,0.16)] backdrop-blur-[2px]">
              <p className="mb-5 inline-flex rounded-full border border-[#d8c2a8] bg-[#fffaf3]/82 px-4 py-2 text-sm font-semibold text-[#7a5b2f]">
                {t.hero.eyebrow}
              </p>

              <h1 className="text-4xl font-semibold leading-[1.08] text-[#33231d]">
                {t.hero.title}
              </h1>

              <p className="mt-5 text-base leading-8 text-[#5f473d]">
                {t.hero.subtitle}
              </p>

              <div className="mt-8 flex flex-col gap-3">
                <CalBookingButton>
                  {t.hero.primaryCta}
                </CalBookingButton>

                <ButtonLink
                  href={whatsappUrl}
                  target="_blank"
                  rel="noreferrer"
                  variant="secondary"
                >
                  {t.hero.secondaryCta}
                </ButtonLink>
              </div>

              <div className="mt-7 grid gap-3">
                {t.hero.trustPoints.map((point) => (
                  <div
                    key={point}
                    className="rounded-2xl border border-[#eadcc9] bg-[#fffaf3]/72 px-4 py-3 text-sm font-semibold text-[#4f3329] shadow-sm backdrop-blur"
                  >
                    {point}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="hidden items-center gap-14 lg:grid lg:grid-cols-[1.02fr_0.98fr]">
          <div className="max-w-3xl">
            <p className="mb-6 inline-flex rounded-full border border-[#d8c2a8] bg-[#fffaf3]/82 px-4 py-2 text-sm font-semibold text-[#7a5b2f] shadow-sm">
              {t.hero.eyebrow}
            </p>

            <div className="max-w-3xl text-6xl font-semibold leading-[1.04] text-[#33231d]">
              {t.hero.title}
            </div>

            <p className="mt-7 max-w-2xl text-lg leading-9 text-[#6f574b]">
              {t.hero.subtitle}
            </p>

            <div className="mt-9 flex gap-3">
              <CalBookingButton>
                {t.hero.primaryCta}
              </CalBookingButton>

              <ButtonLink
                href={whatsappUrl}
                target="_blank"
                rel="noreferrer"
                variant="secondary"
              >
                {t.hero.secondaryCta}
              </ButtonLink>
            </div>

            <div className="mt-10 grid grid-cols-3 gap-3">
              {t.hero.trustPoints.map((point) => (
                <div
                  key={point}
                  className="rounded-2xl border border-[#eadcc9] bg-white/64 px-4 py-3 text-sm font-semibold text-[#4f3329] shadow-sm"
                >
                  {point}
                </div>
              ))}
            </div>
          </div>

          <div className="relative min-h-[590px]">
            <div className="relative h-[590px] overflow-hidden rounded-[2rem] shadow-[0_28px_80px_rgba(61,42,34,0.2)] ring-1 ring-white/70">
              <Image
                src="/images/gallery/noa-hero-treatment.png"
                alt={t.hero.imageAlt}
                fill
                priority
                className="object-cover"
                sizes="45vw"
              />
            </div>

            <div className="absolute end-5 top-5 rounded-3xl border border-white/60 bg-[#fffaf3]/82 p-5 shadow-[0_18px_45px_rgba(61,42,34,0.14)] backdrop-blur">
              <p className="text-3xl font-semibold text-[#5b3a2f]">
                {t.hero.statNumber}
              </p>
              <p className="text-sm text-[#765d51]">{t.hero.statText}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
