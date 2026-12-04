"use client";

import { m } from "framer-motion";
import { groups, type Group, type GroupDecor, type GroupTheme } from "@/config/content";
import { useLanguage } from "@/i18n/LanguageProvider";
import { cn } from "@/lib/scroll";
import { Cloud, Sparkle, Star } from "@/components/decor/Decor";
import { Chick, StarFriend, Swallow } from "@/components/decor/GroupFigures";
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

/** Small cartoon figurine per group, matching its name. */
function GroupArt({ decor, size }: { decor: GroupDecor; size: "lg" | "sm" }) {
  const big = size === "lg";
  if (decor === "chick")
    return (
      <span className="relative block h-full w-full">
        <span className="anim-bob absolute inset-[6%] block">
          <Chick className="h-full w-full origin-bottom transition-transform duration-500 ease-[var(--ease-bounce)] group-hover:-rotate-6" />
        </span>
        {big ? <Sparkle className="anim-twinkle absolute top-[2%] right-[2%] h-[16%] w-[16%]" color="#F4BE49" /> : null}
      </span>
    );
  if (decor === "star")
    return (
      <span className="relative block h-full w-full">
        <StarFriend className="absolute inset-[6%] h-[88%] w-[88%] transition-transform duration-700 ease-[var(--ease-bounce)] group-hover:rotate-[18deg]" />
        <Sparkle className="anim-twinkle absolute top-[4%] left-[4%] h-[18%] w-[18%]" color="#159A9C" />
        {big ? <Star className="anim-twinkle absolute right-[2%] bottom-[8%] h-[16%] w-[16%]" /> : null}
      </span>
    );
  return (
    <span className="relative block h-full w-full">
      {big ? <Cloud className="anim-drift absolute right-[-6%] bottom-[2%] w-[52%] opacity-90" /> : null}
      <Swallow className="absolute inset-[4%] h-[92%] w-[92%] transition-transform duration-500 ease-[var(--ease-bounce)] group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:-rotate-6" />
    </span>
  );
}

function useGroupText(group: Group) {
  const { t, lang } = useLanguage();
  const generic = t.groups.items[group.id];
  return {
    name: group.name,
    sub: generic.name,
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
          {sub ? <p className="hidden text-[0.8rem] font-semibold text-ink-soft sm:block">{sub}</p> : null}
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
