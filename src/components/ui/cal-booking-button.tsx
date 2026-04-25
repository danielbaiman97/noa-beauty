"use client";

import { type ButtonHTMLAttributes, type MouseEvent, type ReactNode } from "react";
import { useCalEmbed } from "@/components/cal-embed-provider";
import { buttonLinkClassName } from "@/components/ui/button-link";
import { bookingUrl } from "@/lib/config";

type CalBookingButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  children: ReactNode;
  className?: string;
  variant?: "primary" | "secondary" | "light";
};

export function CalBookingButton({
  children,
  className = "",
  variant = "primary",
  type = "button",
  onClick,
  ...props
}: CalBookingButtonProps) {
  const { openCalModal } = useCalEmbed();

  function handleClick(event: MouseEvent<HTMLButtonElement>) {
    onClick?.(event);

    if (event.defaultPrevented) {
      return;
    }

    const isMobile = window.matchMedia("(max-width: 767px)").matches;

    if (isMobile) {
      window.open(bookingUrl, "_blank", "noopener,noreferrer");
      return;
    }

    openCalModal();
  }

  return (
    <button
      type={type}
      onClick={handleClick}
      className={buttonLinkClassName({ className, variant })}
      {...props}
    >
      {children}
    </button>
  );
}
