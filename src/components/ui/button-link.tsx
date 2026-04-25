import type { AnchorHTMLAttributes, ReactNode } from "react";

type ButtonLinkProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
  children: ReactNode;
  variant?: "primary" | "secondary" | "light";
};

const variants = {
  primary:
    "bg-[#5b3a2f] text-white shadow-[0_18px_42px_rgba(78,50,40,0.24)] hover:bg-[#452c24]",
  secondary:
    "border border-[#d8c2a8] bg-white/72 text-[#4f3329] shadow-[0_12px_28px_rgba(78,50,40,0.08)] hover:border-[#b79a72] hover:bg-white",
  light:
    "bg-[#fffaf4] text-[#5b3a2f] shadow-[0_16px_36px_rgba(61,42,34,0.16)] hover:bg-white",
};

export function buttonLinkClassName({
  className = "",
  variant = "primary",
}: {
  className?: string;
  variant?: ButtonLinkProps["variant"];
}) {
  return `inline-flex min-h-12 items-center justify-center rounded-full px-7 text-center text-sm font-semibold tracking-wide transition duration-300 ${variants[variant]} ${className}`;
}

export function ButtonLink({
  children,
  className = "",
  variant = "primary",
  ...props
}: ButtonLinkProps) {
  return (
    <a
      className={buttonLinkClassName({ className, variant })}
      {...props}
    >
      {children}
    </a>
  );
}
