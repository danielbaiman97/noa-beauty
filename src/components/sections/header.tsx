"use client";

import { useEffect, useRef, useState } from "react";
import { useCalEmbed } from "@/components/cal-embed-provider";
import { useLanguage } from "@/components/language-provider";
import { ButtonLink } from "@/components/ui/button-link";
import { CalBookingButton } from "@/components/ui/cal-booking-button";
import { whatsappUrl } from "@/lib/config";
import { languages, type Language } from "@/lib/translations";

const navItems = [
  { key: "home", href: "#home" },
  { key: "services", href: "#services" },
  { key: "gallery", href: "#gallery" },
  { key: "faq", href: "#faq" },
  { key: "contact", href: "#contact" },
] as const;

export function Header() {
  const { language, setLanguage, t } = useLanguage();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const { isCalModalOpen } = useCalEmbed();

  function closeMenu() {
    setIsMenuOpen(false);
  }

  useEffect(() => {
    if (isCalModalOpen) {
      const frame = window.requestAnimationFrame(closeMenu);

      return () => window.cancelAnimationFrame(frame);
    }
  }, [isCalModalOpen]);

  useEffect(() => {
    if (!isMenuOpen) {
      return;
    }

    function handlePointerDown(event: PointerEvent) {
      if (
        headerRef.current &&
        !headerRef.current.contains(event.target as Node)
      ) {
        closeMenu();
      }
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        closeMenu();
      }
    }

    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isMenuOpen]);

  return (
    <header
      ref={headerRef}
      className="sticky top-0 z-50 border-b border-[#eadbd3]/80 bg-[#fbf6f1]/88 backdrop-blur-xl"
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-5 py-4 sm:px-8">
        <a
          href="#home"
          onClick={closeMenu}
          className="text-xl font-bold tracking-wide text-[#3d2a22]"
        >
          Noa Beauty
        </a>
        <nav className="hidden items-center gap-7 text-sm font-medium text-[#6f5a50] md:flex">
          {navItems.map((item) => (
            <a key={item.href} href={item.href} className="transition hover:text-[#9c6556]">
              {t.nav[item.key]}
            </a>
          ))}
        </nav>
        <div className="hidden items-center gap-2 md:flex">
          <select
            aria-label={t.nav.languageLabel}
            value={language}
            onChange={(event) => setLanguage(event.target.value as Language)}
            className="min-h-10 rounded-full border border-[#d9b9aa] bg-white/70 px-3 text-xs font-semibold text-[#5b3b31] outline-none transition hover:border-[#b88978] focus:border-[#9c6556] sm:min-h-11 sm:text-sm"
          >
            {Object.entries(languages).map(([code, item]) => (
              <option key={code} value={code}>
                {item.shortLabel}
              </option>
            ))}
          </select>
          <CalBookingButton
            className="min-h-10 px-4 text-xs sm:min-h-11 sm:px-5 sm:text-sm"
          >
            {t.nav.booking}
          </CalBookingButton>
          <ButtonLink
            href={whatsappUrl}
            target="_blank"
            rel="noreferrer"
            variant="secondary"
            className="min-h-10 px-4 text-xs sm:min-h-11 sm:px-5 sm:text-sm"
          >
            {t.nav.whatsapp}
          </ButtonLink>
        </div>
        <button
          type="button"
          aria-label={isMenuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={isMenuOpen}
          onClick={() => setIsMenuOpen((current) => !current)}
          className="flex h-11 w-11 items-center justify-center rounded-full border border-[#d8c2a8] bg-white/76 text-[#4f3329] shadow-[0_12px_28px_rgba(78,50,40,0.08)] md:hidden"
        >
          <span className="sr-only">
            {isMenuOpen ? "Close navigation menu" : "Open navigation menu"}
          </span>
          <span className="flex flex-col gap-1.5" aria-hidden="true">
            <span
              className={`h-0.5 w-5 rounded-full bg-current transition ${
                isMenuOpen ? "translate-y-2 rotate-45" : ""
              }`}
            />
            <span
              className={`h-0.5 w-5 rounded-full bg-current transition ${
                isMenuOpen ? "opacity-0" : ""
              }`}
            />
            <span
              className={`h-0.5 w-5 rounded-full bg-current transition ${
                isMenuOpen ? "-translate-y-2 -rotate-45" : ""
              }`}
            />
          </span>
        </button>
      </div>
      {isMenuOpen ? (
        <div className="absolute inset-x-0 top-full z-[60] px-5 pt-3 sm:px-8 md:hidden">
          <div className="mx-auto max-w-7xl rounded-[28px] border border-[#eadcc9] bg-[#fffaf3]/96 p-4 text-start shadow-[0_20px_55px_rgba(78,50,40,0.14)]">
            <nav className="grid gap-1 text-sm font-semibold text-[#5f473c]">
              {navItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={closeMenu}
                  className="rounded-2xl px-4 py-3 transition hover:bg-[#f6ead7] hover:text-[#4f3329]"
                >
                  {t.nav[item.key]}
                </a>
              ))}
            </nav>
            <div className="mt-4 grid gap-3 border-t border-[#eadcc9] pt-4">
              <select
                aria-label={t.nav.languageLabel}
                value={language}
                onChange={(event) => setLanguage(event.target.value as Language)}
                className="min-h-12 rounded-2xl border border-[#d8c2a8] bg-white/82 px-4 text-sm font-semibold text-[#5b3b31] outline-none transition hover:border-[#b88978] focus:border-[#9c6556]"
              >
                {Object.entries(languages).map(([code, item]) => (
                  <option key={code} value={code}>
                    {item.label}
                  </option>
                ))}
              </select>
              <CalBookingButton
                onClick={closeMenu}
                className="w-full"
              >
                {t.nav.booking}
              </CalBookingButton>
              <ButtonLink
                href={whatsappUrl}
                target="_blank"
                rel="noreferrer"
                onClick={closeMenu}
                variant="secondary"
                className="w-full"
              >
                {t.nav.whatsapp}
              </ButtonLink>
            </div>
          </div>
        </div>
      ) : null}
    </header>
  );
}
