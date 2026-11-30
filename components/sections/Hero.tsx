"use client";

import { Baby, Clock, Users, Utensils, type LucideIcon } from "lucide-react";
import { sectionPhotos } from "@/config/content";
import { whatsappLink } from "@/config/site";
import { useLanguage } from "@/i18n/LanguageProvider";
import type { Dictionary } from "@/i18n/kk";
import { cn, scrollToSection } from "@/lib/scroll";
import { Bird, Cloud, Koshkar, Sparkle, Star } from "@/components/decor/Decor";
import { HeroScene } from "@/components/decor/Scenes";
import { Mascot } from "@/components/mascots/Mascot";
import { ActionButton } from "@/components/ui/Buttons";
import { SectionPhoto } from "@/components/ui/SectionPhoto";
import { WhatsAppIcon } from "@/components/icons/Brand";
import { Phone } from "lucide-react";

type StatKey = keyof Dictionary["hero"]["stats"];
const stats: { key: StatKey; Icon: LucideIcon; tone: string }[] = [
  { key: "ages", Icon: Baby, tone: "bg-gold-100 text-gold-600" },
  { key: "groups", Icon: Users, tone: "bg-teal-100 text-teal-700" },
  { key: "meals", Icon: Utensils, tone: "bg-green-100 text-green-600" },
  { key: "hours", Icon: Clock, tone: "bg-[#fde3e1] text-coral-600" },
];

function Eyebrow({ text, className }: { text: string; className?: string }) {
  return (
    <p className={cn("inline-flex items-center gap-2 rounded-full bg-white/90 py-1.5 pr-4 pl-2.5 text-sm font-bold text-teal-700 shadow-soft ring-1 ring-teal-100", className)}>
      <Koshkar className="h-4 w-6 text-gold-500" />
      {text}
    </p>
  );
}

/** "Алтын" / "Болашақ" with a golden swash under the second word. */
function Title({ className }: { className?: string }) {
  const { t } = useLanguage();
  const [first, ...rest] = t.hero.title.split(" ");
  return (
    <h1 className={cn("font-display font-black tracking-[-0.01em] text-ink", className)}>
      <span className="block">{first}</span>
      <span className="relative inline-block text-teal-600">
        {rest.join(" ")}
        <svg aria-hidden="true" viewBox="0 0 220 18" preserveAspectRatio="none" className="absolute -bottom-[0.12em] left-0 h-[0.22em] w-full">
          <path d="M3 13C50 4 120 2 217 9" stroke="#F4BE49" strokeWidth="7" strokeLinecap="round" fill="none" />
        </svg>
      </span>
    </h1>
  );
}

function Stats({ variant }: { variant: "desktop" | "mobile" }) {
  const { t } = useLanguage();
  const desktop = variant === "desktop";
  return (
    <ul className={cn("grid grid-cols-2", desktop ? "gap-3" : "gap-2 md:grid-cols-4")}>
      {stats.map(({ key, Icon, tone }, i) => (
        <li
          key={key}
          className={cn(
            "animate-rise flex min-w-0 items-center rounded-2xl bg-white/85 ring-1 ring-teal-100/80 backdrop-blur-sm",
            desktop ? "gap-3 p-2 pr-3 shadow-soft [@media(min-height:820px)]:p-2.5" : "gap-2 p-2 shadow-[0_6px_16px_-12px_rgb(35_79_83/0.4)]",
            i % 2 === 1 && desktop && "translate-x-2",
          )}
          style={{ ["--d" as string]: `${380 + i * 70}ms` }}
        >
          <span className={cn("grid shrink-0 place-items-center rounded-xl", tone, desktop ? "h-11 w-11" : "h-9 w-9")}>
            <Icon className={desktop ? "h-5 w-5" : "h-[18px] w-[18px]"} strokeWidth={2.4} aria-hidden="true" />
          </span>
          <span className="flex min-w-0 flex-col">
            <span className={cn("font-display leading-tight font-extrabold text-ink", desktop ? "text-[1.02rem]" : "text-[0.9rem] min-[375px]:text-[0.95rem]")}>{t.hero.stats[key]}</span>
            <span className={cn("leading-tight text-ink-soft", desktop ? "text-[0.8rem]" : "text-[0.72rem] max-[374px]:hidden")}>{t.hero.statsHint[key]}</span>
          </span>
        </li>
      ))}
    </ul>
  );
}

function Buttons({ variant }: { variant: "desktop" | "mobile" }) {
  const { t } = useLanguage();
  const mobile = variant === "mobile";
  return (
    <>
      <ActionButton
        href="#contacts"
        onClick={(e) => {
          e.preventDefault();
          scrollToSection("contacts");
        }}
        icon={<Phone className="h-5 w-5" aria-hidden="true" />}
        className={mobile ? "flex-1 px-3" : ""}
      >
        {t.hero.contact}
      </ActionButton>
      <ActionButton
        href={whatsappLink(t.contacts.whatsappMessage)}
        external
        variant="whatsapp"
        icon={<WhatsAppIcon className="h-5 w-5 text-whatsapp" />}
        className={mobile ? "flex-1 px-3" : ""}
      >
        {t.hero.whatsapp}
      </ActionButton>
    </>
  );
}

/** Photo (when provided) or illustration inside an arch frame inspired by a yurt door. */
function HeroFrame({ variant }: { variant: "desktop" | "mobile" }) {
  const { t } = useLanguage();
  const desktop = variant === "desktop";
  return (
    <div className={cn("relative isolate", desktop ? "h-full w-full" : "w-full")}>
      {/* offset ornamental outline */}
      <div
        aria-hidden="true"
        className={cn(
          "absolute -z-10 border-[3px] border-dashed border-gold-400/80",
          desktop ? "shape-arch inset-0 translate-x-4 translate-y-4 rotate-[2deg]" : "inset-0 translate-x-2 translate-y-2 rounded-[110px_110px_28px_28px]",
        )}
      />
      <div
        className={cn(
          "animate-pop relative overflow-hidden bg-sky ring-[6px] ring-white shadow-card",
          desktop ? "shape-arch h-full w-full" : "aspect-[16/10] w-full rounded-[110px_110px_28px_28px] sm:aspect-[16/9]",
        )}
        style={{ ["--d" as string]: "120ms" }}
      >
        <SectionPhoto
          photo={sectionPhotos.hero}
          priority
          sizes={desktop ? "(min-width: 1280px) 560px, 45vw" : "100vw"}
          fallback={<HeroScene label={t.hero.illustrationLabel} className="absolute inset-0 h-full w-full" />}
        />
      </div>

      {/* small decorations around (never over the center of the image) */}
      <span aria-hidden="true" className={cn("absolute anim-bob", desktop ? "-top-3 right-6 h-12 w-12" : "-top-2 right-3 h-9 w-9")}>
        <Star className="h-full w-full drop-shadow-[0_3px_0_#e6a92a]" />
      </span>
      <span aria-hidden="true" className={cn("absolute anim-twinkle", desktop ? "top-1/3 -left-5 h-7 w-7" : "top-6 -left-1 h-5 w-5")}>
        <Sparkle className="h-full w-full" color="#159A9C" />
      </span>
      {desktop ? (
        <div aria-hidden="true" className="absolute -bottom-5 left-1/2 flex -translate-x-1/2 items-center gap-2 rounded-full bg-white px-4 py-2 shadow-soft">
          <Koshkar className="h-5 w-8 text-teal-500" />
          <Koshkar className="h-5 w-8 text-gold-500" />
          <Koshkar className="h-5 w-8 text-coral" />
        </div>
      ) : null}
    </div>
  );
}

function HeroBackground() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      <div className="absolute inset-0 bg-[linear-gradient(180deg,#d4f0f5_0%,#e9f8fa_38%,#fff8e7_100%)]" />
      <div className="absolute -top-24 -right-24 h-80 w-80 rounded-full bg-gold-200/45 blur-3xl" />
      <div className="absolute top-1/3 -left-32 h-72 w-72 rounded-full bg-teal-100/70 blur-3xl" />
      <Cloud className="anim-drift absolute top-[14%] left-[3%] w-16 opacity-90 lg:w-24" />
      <Cloud className="anim-drift-slow absolute top-[9%] right-[38%] hidden w-20 opacity-80 lg:block" />
      <Cloud className="anim-drift absolute right-[4%] bottom-[22%] hidden w-16 opacity-80 sm:block" />
      <Bird className="absolute top-[18%] left-[42%] hidden w-7 text-teal-600/40 lg:block" />
      <Bird className="absolute top-[24%] left-[46%] hidden w-5 text-teal-600/30 lg:block" />
      <div className="bg-dots absolute right-0 bottom-10 left-0 h-40 opacity-60 [mask-image:linear-gradient(to_top,black,transparent)]" />
    </div>
  );
}

/* ------------------------------------------------------------------ */

function DesktopHero() {
  const { t } = useLanguage();
  return (
    <div className="hidden lg:block">
      <div className="container-page grid min-h-[calc(100svh-var(--header-h))] grid-cols-[minmax(0,1.04fr)_minmax(0,0.96fr)] items-center gap-10 py-[clamp(1rem,3svh,3rem)] xl:gap-16">
        <div className="min-w-0">
          <Eyebrow text={t.hero.eyebrow} className="animate-rise" />
          <Title className="animate-rise mt-[clamp(0.5rem,1.6svh,1rem)] text-[clamp(2.8rem,min(5.8vw,9svh),5.4rem)] leading-[0.98]" />
          <p className="animate-rise mt-[clamp(0.75rem,2.4svh,1.25rem)] max-w-[34rem] font-display text-[clamp(1.1rem,min(1.6vw,2.7svh),1.5rem)] leading-snug font-extrabold text-ink" style={{ ["--d" as string]: "160ms" }}>
            {t.hero.subtitle}
          </p>
          <p className="animate-rise mt-[clamp(0.35rem,1.2svh,0.75rem)] max-w-[32rem] text-[clamp(0.95rem,min(1.15vw,2.1svh),1.1rem)] leading-relaxed text-ink-soft" style={{ ["--d" as string]: "240ms" }}>
            {t.hero.description}
          </p>
          <div className="mt-[clamp(0.75rem,2.4svh,1.5rem)] max-w-[34rem]">
            <Stats variant="desktop" />
          </div>
          <div className="animate-rise mt-[clamp(0.9rem,2.8svh,2rem)] flex items-end gap-3" style={{ ["--d" as string]: "640ms" }}>
            <Buttons variant="desktop" />
            <Mascot variant="girl" className="ml-auto h-[clamp(72px,11svh,112px)] w-auto shrink-0 xl:mr-6" />
          </div>
        </div>

        <div className="flex h-[min(590px,calc(100svh-var(--header-h)-5rem))] min-h-[400px] items-center justify-center">
          <div className="aspect-[10/11] h-full max-w-full">
            <HeroFrame variant="desktop" />
          </div>
        </div>
      </div>
    </div>
  );
}

function MobileHero() {
  const { t } = useLanguage();
  return (
    <div className="lg:hidden">
      <div className="container-page pt-4 pb-8 sm:pt-6 md:pb-10">
        <div className="flex items-end justify-between gap-2">
          <div className="min-w-0">
            <Eyebrow text={t.hero.eyebrow} className="animate-rise py-1 text-[0.8rem]" />
            <Title className="animate-rise mt-2.5 text-[clamp(2.3rem,1.5rem+5vw,3.6rem)] leading-[1.02]" />
          </div>
          <Mascot variant="girl" className="h-[92px] w-auto shrink-0 min-[375px]:h-[104px] sm:h-[124px]" />
        </div>

        <p className="animate-rise mt-3 font-display text-[clamp(1.05rem,0.9rem+1vw,1.35rem)] min-[375px]:mt-4 leading-snug font-extrabold text-ink" style={{ ["--d" as string]: "140ms" }}>
          {t.hero.subtitle}
        </p>
        <p className="animate-rise mt-2 text-[0.92rem] leading-relaxed text-ink-soft min-[375px]:text-[0.95rem] sm:text-base" style={{ ["--d" as string]: "220ms" }}>
          {t.hero.description}
        </p>

        <div className="mt-3 min-[375px]:mt-4">
          <Stats variant="mobile" />
        </div>

        <div className="animate-rise mt-3 flex gap-2.5 min-[375px]:mt-4 sm:max-w-md" style={{ ["--d" as string]: "560ms" }}>
          <Buttons variant="mobile" />
        </div>

        <div className="mt-7 sm:mx-auto sm:max-w-xl">
          <HeroFrame variant="mobile" />
        </div>
      </div>
    </div>
  );
}

export function Hero() {
  return (
    <section id="home" data-anchor aria-labelledby="home-title" className="relative isolate overflow-hidden pt-[var(--header-h)]">
      <span id="home-title" className="sr-only">
        Алтын Болашақ
      </span>
      <HeroBackground />
      <DesktopHero />
      <MobileHero />
    </section>
  );
}
