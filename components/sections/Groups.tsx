"use client";

import { m } from "framer-motion";
import { groups, type Group, type GroupDecor, type GroupTheme } from "@/config/content";
import { useLanguage } from "@/i18n/LanguageProvider";
import { cn } from "@/lib/scroll";
import { Cloud, Dombra, Rainbow, Sparkle, Star, Sun, Tulip } from "@/components/decor/Decor";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";

const themes: Record<GroupTheme, { card: string; blob: string; badge: string; ring: string; shape: string; dot: string }> = {
  gold: {
    card: "bg-gold-50",
    blob: "bg-gold-200",
    badge: "bg-gold-400 text-ink",
    ring: "ring-gold-200",
    shape: "rounded-[44px_44px_44px_14px]",
    dot: "bg-gold-400",
  },
  teal: {
    card: "bg-teal-50",
    blob: "bg-teal-200",
    badge: "bg-teal-600 text-white",
    ring: "ring-teal-200",
    shape: "rounded-[44px_14px_44px_44px]",
    dot: "bg-teal-500",
  },
  green: {
    card: "bg-green-50",
    blob: "bg-green-100",
    badge: "bg-green-600 text-white",
    ring: "ring-green-400/60",
    shape: "rounded-[14px_44px_44px_44px]",
    dot: "bg-green-400",
  },
};

/** Small unique illustration per group. */
function GroupArt({ decor, size }: { decor: GroupDecor; size: "lg" | "sm" }) {
  const big = size === "lg";
  if (decor === "sun")
    return (
      <span className="relative block h-full w-full">
        <Sun className="absolute inset-[8%] h-[84%] w-[84%] transition-transform duration-700 ease-[var(--ease-bounce)] group-hover:rotate-45" />
        {big ? <Cloud className="absolute -right-3 bottom-1 w-[55%] transition-transform duration-500 group-hover:translate-x-1" /> : null}
      </span>
    );
  if (decor === "tulip")
    return (
      <span className="relative block h-full w-full">
        <Rainbow className="absolute top-[6%] left-1/2 w-[86%] -translate-x-1/2" />
        <Tulip className="absolute bottom-[2%] left-1/2 h-[64%] -translate-x-1/2 origin-bottom transition-transform duration-500 ease-[var(--ease-bounce)] group-hover:-rotate-6" />
      </span>
    );
  return (
    <span className="relative block h-full w-full">
      <Dombra className="absolute top-[4%] left-1/2 h-[92%] -translate-x-1/2 rotate-[18deg] transition-transform duration-500 ease-[var(--ease-bounce)] group-hover:rotate-[6deg]" />
      <Star className="anim-twinkle absolute top-[8%] left-[10%] h-[26%] w-[26%]" />
      {big ? <Sparkle className="absolute right-[8%] bottom-[16%] h-[18%] w-[18%]" color="#2c7247" /> : null}
    </span>
  );
}

function useGroupText(group: Group) {
  const { t, lang } = useLanguage();
  const generic = t.groups.items[group.id];
  return {
    name: group.officialName ? group.officialName[lang] : generic.name,
    sub: group.officialName ? generic.name : null,
    text: generic.text,
    ages: group.ages[lang],
  };
}

function DesktopCard({ group, index }: { group: Group; index: number }) {
  const th = themes[group.theme];
  const { name, sub, text, ages } = useGroupText(group);
  return (
    <Reveal as="li" variant="up" delay={index * 110} className={cn("h-full", index === 1 && "lg:translate-y-6")}>
      <m.article
        whileHover={{ y: -8, rotate: index === 1 ? 0.6 : -0.6 }}
        whileTap={{ scale: 0.98 }}
        transition={{ type: "spring", stiffness: 300, damping: 18 }}
        className={cn("group relative flex h-full flex-col overflow-hidden p-6 ring-1 shadow-soft xl:p-7", th.card, th.ring, th.shape)}
      >
        <span aria-hidden="true" className={cn("absolute -top-10 -right-10 h-36 w-36 rounded-full opacity-70 transition-transform duration-700 group-hover:scale-110", th.blob)} />
        <div className="relative flex items-start justify-between gap-3">
          <span className="block h-24 w-24 xl:h-28 xl:w-28" aria-hidden="true">
            <GroupArt decor={group.decor} size="lg" />
          </span>
          <span className={cn("rounded-full px-3.5 py-1.5 font-display text-[0.95rem] font-extrabold whitespace-nowrap", th.badge)}>{ages}</span>
        </div>
        <h3 className="relative mt-4 font-display text-[1.5rem] leading-tight font-black text-ink">{name}</h3>
        {sub ? <p className="relative text-sm font-semibold text-ink-soft">{sub}</p> : null}
        <p className="relative mt-2 text-[1.02rem] leading-relaxed text-ink-soft">{text}</p>
        <span aria-hidden="true" className="relative mt-auto flex gap-1.5 pt-5">
          <span className={cn("h-2 w-8 rounded-full", th.dot)} />
          <span className={cn("h-2 w-2 rounded-full opacity-60", th.dot)} />
          <span className={cn("h-2 w-2 rounded-full opacity-35", th.dot)} />
        </span>
      </m.article>
    </Reveal>
  );
}

function MobileCard({ group, index }: { group: Group; index: number }) {
  const th = themes[group.theme];
  const { name, sub, text, ages } = useGroupText(group);
  const reversed = index % 2 === 1;
  return (
    <Reveal as="li" variant={reversed ? "right" : "left"} delay={index * 70}>
      <m.article
        whileTap={{ scale: 0.98 }}
        className={cn("group relative flex items-center gap-3.5 overflow-hidden p-3.5 pr-4 ring-1 sm:p-4", th.card, th.ring, th.shape, reversed && "flex-row-reverse text-right")}
      >
        <span aria-hidden="true" className={cn("relative grid h-[76px] w-[76px] shrink-0 place-items-center rounded-[26px] sm:h-[88px] sm:w-[88px]", th.blob)}>
          <span className="block h-[62px] w-[62px] sm:h-[72px] sm:w-[72px]">
            <GroupArt decor={group.decor} size="sm" />
          </span>
        </span>
        <div className="min-w-0 flex-1">
          <div className={cn("flex flex-wrap items-center gap-x-2 gap-y-1", reversed && "justify-end")}>
            <h3 className="font-display text-[1.18rem] leading-tight font-black text-ink">{name}</h3>
            <span className={cn("rounded-full px-2.5 py-0.5 font-display text-[0.8rem] font-extrabold whitespace-nowrap", th.badge)}>{ages}</span>
          </div>
          {sub ? <p className="text-[0.8rem] font-semibold text-ink-soft">{sub}</p> : null}
          <p className="mt-1 text-[0.92rem] leading-snug text-ink-soft">{text}</p>
        </div>
      </m.article>
    </Reveal>
  );
}

export function Groups() {
  const { t } = useLanguage();
  return (
    <Section
      id="groups"
      bg="#FFF8E7"
      decor={
        <>
          <div className="bg-dots absolute inset-0 opacity-70 [mask-image:radial-gradient(ellipse_at_center,black_20%,transparent_75%)]" />
          <Star className="anim-twinkle absolute top-14 left-[46%] hidden h-5 w-5 lg:block" />
          <Cloud className="anim-drift absolute right-[5%] bottom-10 hidden w-20 opacity-90 lg:block" />
        </>
      }
    >
      <SectionHeading id="groups" eyebrow={t.groups.eyebrow} title={t.groups.title} subtitle={t.groups.subtitle} mascot="girl" tone="gold" />

      <ul className="mt-8 hidden grid-cols-3 gap-6 pb-6 lg:grid xl:gap-8">
        {groups.map((g, i) => (
          <DesktopCard key={g.id} group={g} index={i} />
        ))}
      </ul>

      <ul className="mt-6 grid gap-3 sm:gap-4 md:mx-auto md:max-w-2xl lg:hidden">
        {groups.map((g, i) => (
          <MobileCard key={g.id} group={g} index={i} />
        ))}
      </ul>
    </Section>
  );
}
