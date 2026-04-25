"use client";

import { useLanguage } from "@/components/language-provider";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeader } from "@/components/ui/section-header";

export function ProcessSection() {
  const { t } = useLanguage();

  return (
    <section className="bg-[#f7efe6] px-5 py-16 sm:px-8 lg:py-24">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <SectionHeader
            eyebrow={t.process.eyebrow}
            title={t.process.title}
            description={t.process.description}
          />
        </Reveal>
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {t.process.steps.map((step, index) => (
            <Reveal key={step.title} delay={index * 0.06} className="h-full">
              <article className="relative h-full overflow-hidden rounded-[30px] border border-[#e6d5bf] bg-[#fffaf3] p-7 shadow-[0_18px_55px_rgba(78,50,40,0.08)]">
                <div className="mb-8 flex h-11 w-11 items-center justify-center rounded-full border border-[#c8ab78] bg-[#f6ead7] text-sm font-bold text-[#7a5b2f]">
                  {index + 1}
                </div>
                <h3 className="text-2xl font-semibold text-[#3d2a22]">
                  {step.title}
                </h3>
                <p className="mt-4 leading-8 text-[#72594e]">{step.text}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
