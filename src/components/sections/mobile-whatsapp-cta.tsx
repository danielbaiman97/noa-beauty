"use client";

import { useLanguage } from "@/components/language-provider";
import { CalBookingButton } from "@/components/ui/cal-booking-button";

export function MobileWhatsAppCTA() {
  const { t } = useLanguage();

  return (
    <CalBookingButton
      className="fixed inset-x-4 bottom-4 z-50 flex min-h-13 items-center justify-center rounded-full bg-[#5b3a2f] px-6 text-sm font-semibold text-white shadow-[0_18px_48px_rgba(61,42,34,0.28)] ring-1 ring-white/35 md:hidden"
    >
      {t.mobileCta}
    </CalBookingButton>
  );
}
