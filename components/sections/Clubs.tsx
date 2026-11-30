"use client";

import { Puzzle } from "lucide-react";
import { clubs } from "@/config/content";
import { useLanguage } from "@/i18n/LanguageProvider";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";

/** Hidden until clubs are added in config/content.ts (menu item appears automatically). */
export function Clubs() {
  const { t, lang } = useLanguage();
  if (clubs.length === 0) return null;
  return (
    <Section id="clubs" bg="#FFFFFF">
      <SectionHeading id="clubs" eyebrow={t.clubs.eyebrow} title={t.clubs.title} tone="green" />
      <ul className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:mt-8 lg:grid-cols-4">
        {clubs.map((c, i) => (
          <Reveal as="li" key={c.id} variant="pop" delay={i * 60} className="flex items-start gap-3 rounded-[24px] bg-green-50 p-4 ring-1 ring-green-100">
            <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-green-400 text-ink">
              <Puzzle className="h-5 w-5" aria-hidden="true" />
            </span>
            <div className="min-w-0">
              <h3 className="font-display text-[1.05rem] font-extrabold text-ink">{c.title[lang]}</h3>
              {c.description ? <p className="mt-0.5 text-sm text-ink-soft">{c.description[lang]}</p> : null}
            </div>
          </Reveal>
        ))}
      </ul>
    </Section>
  );
}
