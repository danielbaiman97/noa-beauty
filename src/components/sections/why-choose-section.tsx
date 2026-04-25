"use client";

import { useLanguage } from "@/components/language-provider";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeader } from "@/components/ui/section-header";

export function WhyChooseSection() {
  const { t } = useLanguage();

  return (
    <section className="bg-white px-5 py-16 sm:px-8 lg:py-24">
      <div className="mx-auto max-w-7xl">
        <Reveal>
          <SectionHeader
            eyebrow={t.why.eyebrow}
            title={t.why.title}
            description={t.why.description}
          />
        </Reveal>
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {t.why.benefits.map((benefit, index) => (
            <Reveal key={benefit.title} delay={index * 0.03} className="h-full">
              <article className="h-full rounded-[28px] border border-[#f0dfd8] bg-[#fffaf7] p-7 shadow-[0_18px_50px_rgba(61,42,34,0.08)]">
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-[#f3d6ce] text-lg font-bold text-[#6f4638]">
                  {index + 1}
                </span>
                <h3 className="mt-6 text-xl font-semibold text-[#3d2a22]">
                  {benefit.title}
                </h3>
                <p className="mt-3 leading-8 text-[#765d51]">{benefit.text}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
