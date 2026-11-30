"use client";

import { ArrowUpRight, BookOpen, FileText, Landmark, Paperclip, type LucideIcon } from "lucide-react";
import { documents, type DocumentKind } from "@/config/content";
import { useLanguage } from "@/i18n/LanguageProvider";
import { assetPath, isExternal } from "@/lib/assets";
import { cn } from "@/lib/scroll";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";

const kindIcon: Record<DocumentKind, { Icon: LucideIcon; tone: string }> = {
  general: { Icon: FileText, tone: "bg-teal-100 text-teal-700" },
  founding: { Icon: Landmark, tone: "bg-gold-100 text-gold-600" },
  education: { Icon: BookOpen, tone: "bg-green-100 text-green-600" },
  other: { Icon: Paperclip, tone: "bg-[#fde3e1] text-coral-600" },
};

/** Hidden automatically until at least one document is added in config/content.ts. */
export function Documents() {
  const { t, lang } = useLanguage();
  if (documents.length === 0) return null;
  return (
    <Section id="documents" bg="#FFF8E7">
      <SectionHeading id="documents" eyebrow={t.documents.eyebrow} title={t.documents.title} tone="gold" />
      <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:mt-8 lg:grid-cols-3 lg:gap-4">
        {documents.map((doc, i) => {
          const { Icon, tone } = kindIcon[doc.kind];
          const href = isExternal(doc.href) ? doc.href : assetPath(doc.href);
          return (
            <Reveal as="li" key={doc.id} variant="up" delay={(i % 6) * 60}>
              <article className={cn("flex h-full items-start gap-3 bg-white p-4 ring-1 ring-teal-100 shadow-soft", i % 2 ? "rounded-[14px_28px_28px_28px]" : "rounded-[28px_28px_28px_14px]")}>
                <span className={cn("grid h-12 w-12 shrink-0 place-items-center rounded-2xl", tone)}>
                  <Icon className="h-6 w-6" aria-hidden="true" />
                </span>
                <div className="flex min-w-0 flex-1 flex-col">
                  <p className="text-[0.75rem] font-bold text-teal-600">{t.documents.kinds[doc.kind]}</p>
                  <h3 className="font-display text-[1.08rem] leading-snug font-extrabold text-ink">{doc.title[lang]}</h3>
                  {doc.description ? <p className="mt-1 text-sm leading-snug text-ink-soft">{doc.description[lang]}</p> : null}
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-3 inline-flex min-h-11 w-fit items-center gap-1.5 rounded-xl bg-teal-600 px-4 font-display font-extrabold text-white shadow-[0_4px_0_0_#0a6466] transition-transform active:translate-y-1 active:shadow-none"
                  >
                    {t.documents.open}
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    <span className="sr-only">({doc.title[lang]}, {t.documents.newTab})</span>
                  </a>
                </div>
              </article>
            </Reveal>
          );
        })}
      </ul>
    </Section>
  );
}
