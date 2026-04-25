"use client";

import { useState } from "react";
import { useLanguage } from "@/components/language-provider";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeader } from "@/components/ui/section-header";

export function FAQSection() {
  const [openIndex, setOpenIndex] = useState(0);
  const { t } = useLanguage();

  return (
    <section id="faq" className="bg-white px-5 py-16 sm:px-8 lg:py-24">
      <div className="mx-auto max-w-4xl">
        <Reveal>
          <SectionHeader eyebrow={t.faq.eyebrow} title={t.faq.title} />
        </Reveal>
        <div className="mt-10 space-y-4">
          {t.faq.items.map((faq, index) => {
            const isOpen = openIndex === index;

            return (
              <Reveal key={faq.question} delay={index * 0.03}>
                <div className="overflow-hidden rounded-3xl border border-[#eadcc9] bg-[#fffaf3] shadow-[0_12px_34px_rgba(78,50,40,0.06)]">
                  <button
                    type="button"
                    onClick={() => setOpenIndex(isOpen ? -1 : index)}
                    className="flex w-full items-center justify-between gap-4 px-6 py-5 text-start text-lg font-semibold text-[#33231d]"
                    aria-expanded={isOpen}
                  >
                    <span>{faq.question}</span>
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#d8c2a8] bg-[#f6ead7] text-[#5b3a2f]">
                      {isOpen ? "-" : "+"}
                    </span>
                  </button>
                  {isOpen ? (
                    <p className="px-6 pb-6 leading-8 text-[#765d51]">
                      {faq.answer}
                    </p>
                  ) : null}
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
