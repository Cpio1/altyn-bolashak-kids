"use client";

import { m } from "framer-motion";
import { Clock, FileText } from "lucide-react";
import { nutrition } from "@/config/content";
import { useLanguage } from "@/i18n/LanguageProvider";
import type { Dictionary } from "@/i18n/kk";
import { assetPath, isExternal } from "@/lib/assets";
import { cn } from "@/lib/scroll";
import { Cloud, Koshkar, OrnamentBand, Sparkle } from "@/components/decor/Decor";
import { Dairy, Fruits, Porridge, Tableware, Vegetables } from "@/components/decor/Food";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { ActionButton } from "@/components/ui/Buttons";

type FoodKey = keyof Dictionary["nutrition"]["foods"];
const foods: { key: FoodKey; Art: (p: { className?: string }) => React.ReactElement; tone: string }[] = [
  { key: "fruits", Art: Fruits, tone: "bg-[#fdeeed] ring-[#f6c9c5]" },
  { key: "porridge", Art: Porridge, tone: "bg-teal-50 ring-teal-200" },
  { key: "vegetables", Art: Vegetables, tone: "bg-green-50 ring-green-400/50" },
  { key: "dairy", Art: Dairy, tone: "bg-white ring-teal-100" },
  { key: "tableware", Art: Tableware, tone: "bg-gold-50 ring-gold-200" },
];

/* Positions on an arc around the "5" medallion (desktop) — Arcs principle. */
const arc = [
  { left: "6%", top: "56%" },
  { left: "16%", top: "14%" },
  { left: "50%", top: "0%" },
  { left: "84%", top: "14%" },
  { left: "94%", top: "56%" },
];

function Medallion({ size }: { size: "lg" | "sm" }) {
  const { t } = useLanguage();
  const lg = size === "lg";
  return (
    <div className={cn("relative grid shrink-0 place-items-center rounded-full bg-white shadow-card ring-[6px] ring-gold-200", lg ? "h-52 w-52 xl:h-56 xl:w-56" : "h-[104px] w-[104px] sm:h-28 sm:w-28")}>
      <svg aria-hidden="true" viewBox="0 0 100 100" className="anim-spin-slow absolute inset-1.5 h-[calc(100%-12px)] w-[calc(100%-12px)]">
        <circle cx="50" cy="50" r="46" fill="none" stroke="#F4BE49" strokeWidth="2.2" strokeDasharray="1 6.2" strokeLinecap="round" />
      </svg>
      <div className="flex flex-col items-center leading-none">
        <span className={cn("font-display font-black text-teal-600", lg ? "text-[5.5rem]" : "text-[2.9rem] sm:text-[3.2rem]")}>5</span>
        <span className={cn("max-w-[80%] text-center font-display font-bold text-ink-soft", lg ? "mt-1 text-[0.95rem]" : "mt-0.5 text-[0.66rem] sm:text-[0.72rem]")}>{t.nutrition.perDay}</span>
      </div>
      {lg ? <Koshkar className="absolute -bottom-4 h-7 w-11 text-gold-500" /> : null}
    </div>
  );
}

function FoodBubble({ k, Art, tone, i, size }: { k: FoodKey; Art: (p: { className?: string }) => React.ReactElement; tone: string; i: number; size: "lg" | "sm" }) {
  const { t } = useLanguage();
  const lg = size === "lg";
  return (
    <m.div
      whileHover={{ y: -6, rotate: i % 2 ? 4 : -4, scale: 1.04 }}
      whileTap={{ scale: 0.94 }}
      transition={{ type: "spring", stiffness: 380, damping: 14 }}
      className="flex flex-col items-center gap-1.5"
    >
      <span className={cn("grid place-items-center rounded-[38%] ring-2 shadow-soft", tone, lg ? "h-[92px] w-[92px]" : "h-[64px] w-[64px] sm:h-[72px] sm:w-[72px]")}>
        <Art className={lg ? "h-14 w-14" : "h-10 w-10 sm:h-11 sm:w-11"} />
      </span>
      <span className={cn("text-center font-display leading-tight font-bold text-ink", lg ? "text-[0.95rem]" : "text-[0.78rem] sm:text-[0.85rem]")}>{t.nutrition.foods[k]}</span>
    </m.div>
  );
}

function Extras() {
  const { t, lang } = useLanguage();
  if (nutrition.meals.length === 0 && !nutrition.menuHref) return null;
  return (
    <div className="mt-5 grid gap-3">
      {nutrition.meals.length > 0 ? (
        <ol className="grid gap-2 sm:grid-cols-2">
          {nutrition.meals.map((meal) => (
            <li key={meal.id} className="flex items-center gap-3 rounded-2xl bg-white p-3 ring-1 ring-teal-100">
              {meal.time ? (
                <span className="inline-flex items-center gap-1 rounded-full bg-teal-50 px-2.5 py-1 text-sm font-bold text-teal-700">
                  <Clock className="h-4 w-4" aria-hidden="true" />
                  {meal.time}
                </span>
              ) : null}
              <span className="min-w-0">
                <span className="block font-display font-extrabold text-ink">{meal.title[lang]}</span>
                {meal.description ? <span className="block text-sm text-ink-soft">{meal.description[lang]}</span> : null}
              </span>
            </li>
          ))}
        </ol>
      ) : null}
      {nutrition.menuHref ? (
        <div>
          <ActionButton
            href={isExternal(nutrition.menuHref) ? nutrition.menuHref : assetPath(nutrition.menuHref)}
            external
            variant="gold"
            icon={<FileText className="h-5 w-5" aria-hidden="true" />}
          >
            {t.nutrition.openMenu}
          </ActionButton>
        </div>
      ) : null}
    </div>
  );
}

export function Nutrition() {
  const { t } = useLanguage();
  return (
    <Section
      id="nutrition"
      bg="#DDF4F8"
      decor={
        <>
          <Cloud className="anim-drift absolute top-12 left-[4%] w-20 opacity-90" />
          <Cloud className="anim-drift-slow absolute right-[44%] bottom-8 hidden w-16 opacity-80 lg:block" />
          <Sparkle className="anim-twinkle absolute top-20 right-[6%] h-5 w-5" color="#F4BE49" />
        </>
      }
    >
      {/* Desktop */}
      <div className="hidden grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] items-center gap-12 lg:grid">
        <div className="min-w-0">
          <SectionHeading id="nutrition" eyebrow={t.nutrition.eyebrow} title={t.nutrition.title} subtitle={t.nutrition.description} mascot="boy" tone="green" />
          <OrnamentBand className="reveal reveal-up mt-6 h-4 w-48 text-gold-500" />
          <Reveal as="p" className="mt-4 text-sm text-ink-soft italic" delay={120}>
            {t.nutrition.decorNote}
          </Reveal>
          <Extras />
        </div>

        <div className="relative mx-auto aspect-[11/8] w-full max-w-[540px]">
          <div className="absolute inset-x-0 bottom-0 flex justify-center">
            <Reveal variant="pop">
              <Medallion size="lg" />
            </Reveal>
          </div>
          {foods.map((f, i) => (
            <Reveal
              key={f.key}
              variant="pop"
              delay={150 + i * 90}
              className="absolute w-[120px] -translate-x-1/2"
              style={{ left: arc[i].left, top: arc[i].top }}
            >
              <FoodBubble k={f.key} Art={f.Art} tone={f.tone} i={i} size="lg" />
            </Reveal>
          ))}
        </div>
      </div>

      {/* Mobile / tablet */}
      <div className="lg:hidden">
        <SectionHeading id="nutrition-m" eyebrow={t.nutrition.eyebrow} title={t.nutrition.title} mascot="boy" tone="green" />
        <div className="mt-5 flex items-center gap-4 rounded-[28px] bg-white/70 p-3 ring-1 ring-white sm:p-4">
          <Reveal variant="pop">
            <Medallion size="sm" />
          </Reveal>
          <Reveal as="p" className="min-w-0 text-[0.98rem] leading-snug font-semibold text-ink sm:text-[1.05rem]" delay={80}>
            {t.nutrition.description}
          </Reveal>
        </div>
        <ul className="mt-5 flex flex-wrap justify-center gap-x-2 gap-y-4 sm:gap-x-4">
          {foods.map((f, i) => (
            <Reveal as="li" key={f.key} variant="pop" delay={i * 60} className="w-[calc(33.333%-0.5rem)] sm:w-[calc(20%-1rem)]">
              <FoodBubble k={f.key} Art={f.Art} tone={f.tone} i={i} size="sm" />
            </Reveal>
          ))}
        </ul>
        <p className="mt-4 text-center text-[0.8rem] text-ink-soft italic">{t.nutrition.decorNote}</p>
        <Extras />
      </div>
    </Section>
  );
}
