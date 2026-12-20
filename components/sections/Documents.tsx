"use client";

import { useId } from "react";
import { ArrowUpRight, FolderOpen } from "lucide-react";
import { documentsFolderUrl } from "@/config/content";
import { useLanguage } from "@/i18n/LanguageProvider";
import { assetPath, isExternal } from "@/lib/assets";
import { cn } from "@/lib/scroll";
import { Koshkar, OrnamentBand, Shanyrak, Sparkle, Star } from "@/components/decor/Decor";
import { ActionButton } from "@/components/ui/Buttons";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";

/** Google Drive / Облако Mail.ru (https) or a local file from /public. Anything else counts as "not set yet". */
function resolveFolderHref(url: string | null): string | null {
  const v = url?.trim();
  if (!v) return null;
  if (isExternal(v)) return v;
  if (v.startsWith("/")) return assetPath(v);
  return null;
}

/** Turquoise folder with papers and a golden ram-horn ornament. Decorative. */
function FolderArt({ className }: { className?: string }) {
  const uid = useId().replace(/:/g, "");
  const front = `docs-front-${uid}`;
  const back = `docs-back-${uid}`;
  return (
    <svg aria-hidden="true" focusable="false" viewBox="0 0 160 132" className={className} fill="none">
      <defs>
        <linearGradient id={back} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#0E7E80" />
          <stop offset="1" stopColor="#0A6466" />
        </linearGradient>
        <linearGradient id={front} x1="0" y1="0" x2="0.35" y2="1">
          <stop offset="0" stopColor="#2DB3B5" />
          <stop offset="1" stopColor="#159A9C" />
        </linearGradient>
      </defs>

      {/* back panel with tab */}
      <path d="M14 28a10 10 0 0 1 10-10h34a8 8 0 0 1 6 2.6l7 7.4h65a10 10 0 0 1 10 10v74a10 10 0 0 1-10 10H24a10 10 0 0 1-10-10z" fill={`url(#${back})`} />
      <path d="M22 26h34" stroke="#F4BE49" strokeWidth="3" strokeLinecap="round" />

      {/* papers */}
      <g transform="rotate(-7 70 60)">
        <rect x="30" y="26" width="84" height="74" rx="7" fill="#FFF6DE" />
        <path d="M42 42h50M42 52h58M42 62h40" stroke="#FADF9A" strokeWidth="4" strokeLinecap="round" />
      </g>
      <g transform="rotate(5 92 58)">
        <rect x="46" y="22" width="84" height="78" rx="7" fill="#FFFFFF" />
        <path d="M58 38h44M58 48h58M58 58h50" stroke="#A6DFE0" strokeWidth="4" strokeLinecap="round" />
        <circle cx="116" cy="37" r="6" fill="#F4BE49" />
      </g>

      {/* front panel */}
      <path d="M8 60a10 10 0 0 1 10-10h124a10 10 0 0 1 10 10.9l-5.6 56a10 10 0 0 1-10 9.1H23.6a10 10 0 0 1-10-9.1z" fill={`url(#${front})`} />
      <path d="M20 58h120a4 4 0 0 1 4 4.4l-4.8 48a4 4 0 0 1-4 3.6H25a4 4 0 0 1-4-3.6l-4.8-48A4 4 0 0 1 20 58z" stroke="#FADF9A" strokeWidth="1.6" strokeDasharray="4 4" opacity=".85" />

      {/* golden ram-horn (қошқар мүйіз) on the front */}
      <g stroke="#F4BE49" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round" transform="translate(56 66) scale(0.75)">
        <path d="M32 38V20" />
        <path d="M32 22c-2-8-9-13-17-11-7 2-9 11-3 15 5 3 10-1 8-5-1.5-3-5-2.5-5.5 0" />
        <path d="M32 22c2-8 9-13 17-11 7 2 9 11 3 15-5 3-10-1-8-5 1.5-3 5-2.5 5.5 0" />
        <path d="M32 12V3" />
        <path d="M27 6.5 32 2.5l5 4" />
      </g>
      <circle cx="30" cy="104" r="3" fill="#FADF9A" />
      <circle cx="130" cy="104" r="3" fill="#FADF9A" />
    </svg>
  );
}

function OpenButton({ href, className }: { href: string | null; className?: string }) {
  const { t } = useLanguage();
  if (href) {
    return (
      <ActionButton
        href={href}
        external
        className={className}
        ariaLabel={`${t.documents.open}: ${t.documents.title} (${t.documents.newTab})`}
        icon={<FolderOpen className="h-5 w-5" aria-hidden="true" />}
      >
        <span className="inline-flex items-center gap-1.5">
          {t.documents.open}
          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
        </span>
      </ActionButton>
    );
  }
  return (
    <button
      type="button"
      disabled
      className={cn(
        "inline-flex min-h-12 cursor-not-allowed items-center justify-center gap-2 rounded-2xl bg-teal-100 px-5 font-display text-[1.02rem] font-extrabold text-teal-700/70 shadow-[0_5px_0_0_#a6dfe0] select-none",
        className,
      )}
    >
      <FolderOpen className="h-5 w-5" aria-hidden="true" />
      <span>{t.documents.open}</span>
    </button>
  );
}

/** Folder inside a turquoise-and-gold medallion (desktop). */
function Medallion() {
  return (
    <div className="relative grid aspect-square w-[300px] place-items-center xl:w-[330px]">
      <div className="absolute inset-0 rounded-full bg-white shadow-card ring-8 ring-teal-50" />
      <div className="anim-spin-slow absolute inset-4 rounded-full border-[3px] border-dashed border-gold-400/70" />
      <Shanyrak className="absolute top-1/2 left-1/2 h-[76%] w-[76%] -translate-x-1/2 -translate-y-1/2 text-teal-50" />
      <FolderArt className="anim-bob relative w-[64%] drop-shadow-[0_14px_18px_rgb(10_100_102/0.25)]" />
      <Koshkar className="absolute -top-3 left-1/2 h-7 w-11 -translate-x-1/2 text-gold-500" />
      <Sparkle className="anim-twinkle absolute top-6 -right-2 h-6 w-6" color="#F4BE49" />
      <Star className="anim-twinkle absolute bottom-8 -left-3 h-5 w-5" color="#159A9C" />
    </div>
  );
}

export function Documents() {
  const { t } = useLanguage();
  const href = resolveFolderHref(documentsFolderUrl);

  return (
    <Section
      id="documents"
      bg="#FFF8E7"
      decor={
        <>
          <Shanyrak className="absolute -bottom-16 -left-16 h-56 w-56 text-gold-200/50 lg:h-72 lg:w-72" />
          <Sparkle className="anim-twinkle absolute top-14 right-[7%] h-5 w-5" color="#F4BE49" />
        </>
      }
    >
      {/* Desktop */}
      <div className="hidden grid-cols-[minmax(0,1fr)_auto] items-center gap-14 lg:grid">
        <div className="min-w-0">
          <SectionHeading id="documents" eyebrow={t.documents.eyebrow} title={t.documents.title} tone="gold" />
          <OrnamentBand className="reveal reveal-up mt-6 h-4 w-56 text-teal-500" />
          <Reveal delay={140} className="mt-8">
            <OpenButton href={href} className="min-h-14 px-7 text-[1.1rem]" />
          </Reveal>
        </div>
        <Reveal variant="pop" delay={80} className="justify-self-end pr-4">
          <Medallion />
        </Reveal>
      </div>

      {/* Mobile / tablet */}
      <div className="lg:hidden">
        <SectionHeading id="documents-m" eyebrow={t.documents.eyebrow} title={t.documents.title} tone="gold" />
        <Reveal variant="pop" className="relative mt-5 overflow-hidden rounded-[28px_28px_28px_14px] bg-white p-4 shadow-soft ring-1 ring-teal-100 sm:p-5">
          <OrnamentBand className="absolute inset-x-0 top-0 h-3 w-full text-gold-400/70" />
          <div className="flex flex-col items-center gap-4 pt-2 sm:flex-row sm:gap-6">
            <div className="relative grid h-[118px] w-[118px] shrink-0 place-items-center rounded-full bg-teal-50 sm:h-[132px] sm:w-[132px]">
              <div className="absolute inset-1.5 rounded-full border-2 border-dashed border-gold-400/70" />
              <FolderArt className="anim-bob relative w-[76%]" />
              <Sparkle className="anim-twinkle absolute -top-1 right-0 h-4 w-4" color="#F4BE49" />
            </div>
            <div className="flex w-full min-w-0 flex-col items-center gap-3 sm:items-start">
              <Koshkar className="hidden h-5 w-8 text-gold-500 sm:block" />
              <OpenButton href={href} className="w-full sm:w-auto" />
            </div>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
