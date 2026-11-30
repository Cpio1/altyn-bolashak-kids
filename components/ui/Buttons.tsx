"use client";

import { m } from "framer-motion";
import { cn } from "@/lib/scroll";

type Variant = "primary" | "whatsapp" | "light" | "gold";

const styles: Record<Variant, string> = {
  primary: "bg-teal-600 text-white shadow-[0_5px_0_0_#0a6466] hover:bg-teal-700",
  whatsapp: "bg-white text-ink ring-2 ring-[#bfe6cf] shadow-[0_5px_0_0_#bfe6cf] hover:ring-whatsapp/50",
  light: "bg-white text-teal-700 ring-2 ring-teal-100 shadow-[0_5px_0_0_#cfeeee]",
  gold: "bg-gold-400 text-ink shadow-[0_5px_0_0_#e6a92a]",
};

type Props = {
  href: string;
  variant?: Variant;
  external?: boolean;
  className?: string;
  icon?: React.ReactNode;
  children: React.ReactNode;
  onClick?: React.MouseEventHandler<HTMLAnchorElement>;
  ariaLabel?: string;
};

/**
 * Chunky "toy" button: anticipation on press (squash), springy release (stretch).
 */
export function ActionButton({ href, variant = "primary", external, className, icon, children, onClick, ariaLabel }: Props) {
  return (
    <m.a
      href={href}
      onClick={onClick}
      aria-label={ariaLabel}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      whileHover={{ y: -2 }}
      whileTap={{ y: 3, scaleX: 1.03, scaleY: 0.95 }}
      transition={{ type: "spring", stiffness: 520, damping: 22 }}
      className={cn(
        "inline-flex min-h-12 items-center justify-center gap-2 rounded-2xl px-5 font-display text-[1.02rem] font-extrabold transition-colors select-none",
        styles[variant],
        className,
      )}
    >
      {icon}
      <span>{children}</span>
    </m.a>
  );
}
