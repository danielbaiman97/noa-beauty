"use client";

import { useLanguage } from "@/components/language-provider";
import { instagramUrl, whatsappUrl } from "@/lib/config";

export function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="bg-[#3d2a22] px-5 py-10 text-[#f8eee9] sm:px-8">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="text-xl font-bold">Noa Beauty</p>
          <p className="mt-2 text-sm text-[#e4cfc5]">{t.footer.tagline}</p>
        </div>
        <div className="flex flex-col gap-2 text-sm text-[#e4cfc5] sm:flex-row sm:gap-6">
          <a href={whatsappUrl} target="_blank" rel="noreferrer">
            WhatsApp: 054-521-4895
          </a>
          <a href={instagramUrl} aria-label="Instagram placeholder">
            {t.footer.instagram}
          </a>
          <span>{t.footer.location}</span>
        </div>
        <p className="text-sm text-[#d6bdb2]">{t.footer.copyright}</p>
      </div>
    </footer>
  );
}
