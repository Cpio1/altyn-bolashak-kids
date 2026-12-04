"use client";

import { Baby, Clock, Languages, Users, Utensils, type LucideIcon } from "lucide-react";
import { sectionPhotos } from "@/config/content";
import { useLanguage } from "@/i18n/LanguageProvider";
import type { Dictionary } from "@/i18n/kk";
import { cn } from "@/lib/scroll";
import { Koshkar, Shanyrak, Sparkle, Tulip } from "@/components/decor/Decor";
import { AboutScene } from "@/components/decor/Scenes";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SectionPhoto } from "@/components/ui/SectionPhoto";
import { Reveal } from "@/components/ui/Reveal";

type FactKey = keyof Dictionary["about"]["facts"];
const facts: { key: FactKey; Icon: LucideIcon; tone: string; card: string }[] = [
  { key: "groups", Icon: Users, tone: "bg-teal-500 text-white", card: "bg-teal-50 shape-leaf" },
  { key: "ages", Icon: Baby, tone: "bg-gold-400 text-ink", card: "bg-gold-50 shape-leaf-alt" },
  { key: "language", Icon: Languages, tone: "bg-coral text-white", card: "bg-[#fdeeed] shape-leaf" },
  { key: "meals", Icon: Utensils, tone: "bg-green-400 text-ink", card: "bg-green-50 shape-leaf-alt" },
  { key: "hours", Icon: Clock, tone: "bg-ink text-white", card: "bg-sky shape-leaf" },
];

function Facts() {
  const { t } = useLanguage();
  return (
    <ul className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:gap-3">
      {facts.map(({ key, Icon, tone, card }, i) => (
        <Reveal
          as="li"
          key={key}
          variant="pop"
          delay={i * 60}
          className={cn(
            "flex min-w-0 items-center gap-2.5 p-2.5 pr-3 transition-transform duration-300 hover:-translate-y-1 lg:p-3",
            card,
            i === 4 && "col-span-2 sm:col-span-1",
          )}
        >
          <span className={cn("grid h-10 w-10 shrink-0 place-items-center rounded-xl lg:h-11 lg:w-11", tone)}>
            <Icon className="h-5 w-5" strokeWidth={2.4} aria-hidden="true" />
          </span>
          <span className="flex min-w-0 flex-col">
            <span className="font-display text-[0.98rem] leading-tight font-extrabold text-ink lg:text-[1.05rem]">{t.about.facts[key].value}</span>
            <span className="text-[0.78rem] leading-tight text-ink-soft">{t.about.facts[key].label}</span>
          </span>
        </Reveal>
      ))}
    </ul>
  );
}

function Frame({ className, mobile }: { className?: string; mobile?: boolean }) {
  const { t } = useLanguage();
  const photo = sectionPhotos.about;
  // The small mobile frame only needs the lighter preview.
  const shown = photo && mobile && photo.thumb ? { ...photo, src: photo.thumb } : photo;
  return (
    <div className={cn("relative isolate", className)}>
      <div aria-hidden="true" className="shape-blob-b absolute inset-0 -z-10 translate-x-2 translate-y-2 bg-gold-200 md:translate-x-3 md:translate-y-3 lg:translate-x-5 lg:translate-y-5" />
      <div aria-hidden="true" className="bg-dots-gold absolute -top-3 -left-3 -z-10 h-16 w-16 rounded-full md:-top-4 md:-left-4 md:h-24 md:w-24 lg:h-32 lg:w-32" />
      <div className={cn("shape-blob-a relative h-full w-full overflow-hidden bg-cream shadow-card", mobile ? "ring-4 md:ring-[6px]" : "ring-[6px]", "ring-white")}>
        <SectionPhoto
          photo={shown}
          sizes={mobile ? "(min-width: 768px) 300px, 150px" : "(min-width: 1280px) 420px, 34vw"}
          fallback={<AboutScene label={t.hero.illustrationLabel} className="absolute inset-0 h-full w-full" />}
        />
      </div>
      <span aria-hidden="true" className="absolute -right-3 bottom-1 grid h-9 w-9 place-items-center rounded-full bg-white text-teal-500 shadow-soft md:bottom-6 md:h-12 md:w-12 lg:-right-4 lg:h-16 lg:w-16">
        <Shanyrak className="anim-spin-slow h-6 w-6 md:h-8 md:w-8 lg:h-10 lg:w-10" />
      </span>
    </div>
  );
}

function Goal() {
  const { t } = useLanguage();
  return (
    <Reveal className="relative overflow-hidden rounded-[22px_22px_22px_6px] bg-teal-600 p-4 text-white lg:p-5" delay={80}>
      <Koshkar className="absolute -right-2 -bottom-2 h-16 w-24 text-white/12" />
      <p className="flex items-center gap-2 text-sm font-bold text-gold-200">
        <Sparkle className="h-4 w-4" color="#F4BE49" />
        {t.about.goalLabel}
      </p>
      <p className="relative mt-1 font-display text-[1.08rem] leading-snug font-extrabold lg:text-[1.2rem]">{t.about.goal}</p>
    </Reveal>
  );
}

export function About() {
  const { t } = useLanguage();
  return (
    <Section
      id="about"
      bg="#FFFFFF"
      decor={
        <>
          <Tulip className="absolute right-[3%] bottom-6 hidden h-14 w-9 opacity-80 lg:block" />
          <Sparkle className="anim-twinkle absolute top-16 right-[8%] h-5 w-5" color="#91C9A3" />
        </>
      }
    >
      {/* Desktop */}
      <div className="hidden grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] items-center gap-12 lg:grid xl:gap-16">
        <Reveal variant="left" className="mx-auto aspect-[3/4] h-[min(500px,calc(100svh-var(--header-h)-10rem))] max-w-full">
          <Frame className="h-full w-full" />
        </Reveal>
        <div className="min-w-0">
          <SectionHeading id="about" eyebrow={t.about.eyebrow} title={t.about.title} mascot="boy" />
          <Reveal as="p" className="mt-4 font-display text-[1.25rem] leading-snug font-bold text-ink" delay={100}>
            {t.about.lead}
          </Reveal>
          <Reveal as="p" className="mt-3 leading-relaxed text-ink-soft" delay={160}>
            {t.about.body}
          </Reveal>
          <div className="mt-5">
            <Goal />
          </div>
          <div className="mt-5">
            <Facts />
          </div>
        </div>
      </div>

      {/* Mobile / tablet */}
      <div className="lg:hidden">
        <SectionHeading id="about-m" eyebrow={t.about.eyebrow} title={t.about.title} mascot="boy" />
        {/* Phone: a compact portrait photo with the text flowing around it; tablet: two columns. */}
        <div className="mt-5 flow-root md:grid md:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] md:items-center md:gap-8">
          <Reveal className="float-left mt-1 mr-5 mb-3 aspect-[3/4] w-[clamp(100px,30vw,150px)] md:float-none md:mx-auto md:my-0 md:w-full md:max-w-[300px]">
            <Frame mobile className="h-full w-full" />
          </Reveal>
          <div>
            <Reveal as="p" className="font-display text-[1.08rem] leading-snug font-bold text-ink">
              {t.about.lead}
            </Reveal>
            <Reveal as="p" className="mt-2.5 text-[0.95rem] leading-relaxed text-ink-soft" delay={60}>
              {t.about.body}
            </Reveal>
          </div>
        </div>
        <div className="mt-5">
          <Goal />
        </div>
        <div className="mt-4">
          <Facts />
        </div>
      </div>
    </Section>
  );
}
