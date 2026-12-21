"use client";

import { useId, useState, type KeyboardEvent } from "react";
import {
  Ban,
  CalendarCheck,
  Candy,
  ChevronDown,
  Clock,
  Footprints,
  Gem,
  Info,
  Lightbulb,
  MessageCircleHeart,
  Moon,
  Pill,
  Puzzle,
  Rabbit,
  Scissors,
  Shirt,
  Smartphone,
  Stethoscope,
  Sun,
  Turtle,
  type LucideIcon,
} from "lucide-react";
import { useLanguage } from "@/i18n/LanguageProvider";
import type { Dictionary } from "@/i18n/kk";
import { cn } from "@/lib/scroll";
import { Cloud, Koshkar, Sparkle, Star, Tulip, Yurt } from "@/components/decor/Decor";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";

/* ------------------------------------------------------------------ */
/* Tones & helpers                                                     */
/* ------------------------------------------------------------------ */

type Tone = "teal" | "coral" | "gold" | "green";

const tones: Record<Tone, { soft: string; chip: string; solid: string; ring: string; press: string; text: string }> = {
  teal: {
    soft: "bg-teal-50",
    chip: "bg-teal-100 text-teal-700",
    solid: "bg-teal-500 text-white",
    ring: "ring-teal-200",
    press: "shadow-[0_5px_0_0_#a6dfe0]",
    text: "text-teal-600",
  },
  coral: {
    soft: "bg-[#fdeeed]",
    chip: "bg-[#fbdcd9] text-coral-600",
    solid: "bg-coral text-white",
    ring: "ring-[#f6c9c5]",
    press: "shadow-[0_5px_0_0_#f6c9c5]",
    text: "text-coral-600",
  },
  gold: {
    soft: "bg-gold-50",
    chip: "bg-gold-100 text-gold-600",
    solid: "bg-gold-400 text-ink",
    ring: "ring-gold-200",
    press: "shadow-[0_5px_0_0_#fadf9a]",
    text: "text-gold-600",
  },
  green: {
    soft: "bg-green-50",
    chip: "bg-green-100 text-green-600",
    solid: "bg-green-600 text-white",
    ring: "ring-green-400/50",
    press: "shadow-[0_5px_0_0_#91c9a3]",
    text: "text-green-600",
  },
};

/** Roving focus for tabs / radio groups: arrows, Home, End (WAI-ARIA pattern). */
function onRovingKey<T extends string>(e: KeyboardEvent, ids: readonly T[], current: T, select: (id: T) => void, domId: (id: T) => string, vertical = false) {
  const i = ids.indexOf(current);
  const n = ids.length;
  let next: number;
  switch (e.key) {
    case "ArrowRight":
      next = (i + 1) % n;
      break;
    case "ArrowLeft":
      next = (i - 1 + n) % n;
      break;
    case "ArrowDown":
      if (!vertical) return;
      next = (i + 1) % n;
      break;
    case "ArrowUp":
      if (!vertical) return;
      next = (i - 1 + n) % n;
      break;
    case "Home":
      next = 0;
      break;
    case "End":
      next = n - 1;
      break;
    default:
      return;
  }
  e.preventDefault();
  select(ids[next]);
  document.getElementById(domId(ids[next]))?.focus();
}

/** Organic "drop / pebble" shapes — used sparingly so the text stays easy to read. */
const blob = "rounded-[46%_54%_42%_58%/52%_40%_60%_48%]";
const blobAlt = "rounded-[58%_42%_55%_45%/45%_55%_45%_55%]";
const drop = "rounded-[50%_50%_50%_14%]";

/* ------------------------------------------------------------------ */
/* Illustration: parent and child holding hands                        */
/* ------------------------------------------------------------------ */

function FamilyArt({ className }: { className?: string }) {
  return (
    <svg aria-hidden="true" focusable="false" viewBox="0 0 120 104" className={className} fill="none">
      <ellipse cx="62" cy="98" rx="46" ry="5" fill="#CFEEEE" />
      {/* parent */}
      <path d="M38 56c0-9 6-15 14-15s14 6 14 15v24H38z" fill="#159A9C" />
      <path d="M38 66h28" stroke="#F4BE49" strokeWidth="3" />
      <path d="M43 80v16M61 80v16" stroke="#234F53" strokeWidth="5" strokeLinecap="round" />
      <circle cx="52" cy="28" r="11" fill="#F6CDA6" />
      <path d="M41 27c0-8 5-13 11-13 7 0 12 5 11 13-3-4-8-6-13-5-4 0-7 2-9 5z" fill="#5B3A22" />
      <circle cx="48.5" cy="29" r="1.4" fill="#234F53" />
      <circle cx="55.5" cy="29" r="1.4" fill="#234F53" />
      <path d="M49 33.5c1.8 1.5 4.2 1.5 6 0" stroke="#234F53" strokeWidth="1.5" strokeLinecap="round" />
      {/* joined hands */}
      <path d="M64 58c6 4 10 8 14 10" stroke="#F6CDA6" strokeWidth="5" strokeLinecap="round" />
      {/* child */}
      <path d="M74 72c0-6 4-10 9-10s9 4 9 10v14H74z" fill="#F4BE49" />
      <path d="M78 86v9M88 86v9" stroke="#234F53" strokeWidth="4.5" strokeLinecap="round" />
      <circle cx="83" cy="52" r="8.5" fill="#F6CDA6" />
      <path d="M75 50c0-6 4-9 8-9 5 0 9 3 8 9-2-3-5-4-8-4-3 0-6 1-8 4z" fill="#3A2414" />
      <circle cx="80.3" cy="53" r="1.2" fill="#234F53" />
      <circle cx="85.7" cy="53" r="1.2" fill="#234F53" />
      <path d="M81 56.5c1.2 1 2.8 1 4 0" stroke="#234F53" strokeWidth="1.3" strokeLinecap="round" />
      {/* heart */}
      <path d="M96 22c-2.6-4.4-9-3-9 1.8 0 4 5 7 9 10 4-3 9-6 9-10 0-4.8-6.4-6.2-9-1.8z" fill="#E8574F" />
      <path d="M90.5 21.5c.8-1 2-1.4 3-1" stroke="#fff" strokeWidth="1.4" strokeLinecap="round" opacity=".7" />
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* Tabs                                                                */
/* ------------------------------------------------------------------ */

type TabId = keyof Dictionary["parents"]["tabs"];

const TABS: { id: TabId; Icon: LucideIcon; tone: Tone; shape: string }[] = [
  { id: "adaptation", Icon: Footprints, tone: "teal", shape: "rounded-[26px_26px_26px_10px] lg:rounded-[40px_40px_40px_14px]" },
  { id: "home", Icon: Ban, tone: "coral", shape: "rounded-[26px] lg:rounded-[40px]" },
  { id: "rules", Icon: Sun, tone: "gold", shape: "rounded-[26px_26px_10px_26px] lg:rounded-[40px_40px_14px_40px]" },
];
const TAB_IDS = TABS.map((x) => x.id);

function TabList({ uid, active, onSelect }: { uid: string; active: TabId; onSelect: (id: TabId) => void }) {
  const { t } = useLanguage();
  const tabDomId = (id: TabId) => `${uid}-tab-${id}`;
  return (
    <div role="tablist" aria-label={t.parents.tabsLabel} className="grid grid-cols-3 gap-2 pb-2 sm:gap-3 lg:gap-5">
      {TABS.map(({ id, Icon, tone, shape }) => {
        const on = id === active;
        const tn = tones[tone];
        const label = t.parents.tabs[id];
        return (
          <button
            key={id}
            id={tabDomId(id)}
            type="button"
            role="tab"
            aria-selected={on}
            aria-controls={`${uid}-panel`}
            tabIndex={on ? 0 : -1}
            onClick={() => onSelect(id)}
            onKeyDown={(e) => onRovingKey(e, TAB_IDS, active, onSelect, tabDomId)}
            className={cn(
              "group relative flex min-h-[84px] flex-col items-center justify-center gap-1.5 px-1.5 py-2.5 text-center ring-1 transition-[background-color,box-shadow,transform] duration-200 ease-[var(--ease-soft)] active:scale-[0.97]",
              "lg:min-h-[92px] lg:flex-row lg:justify-start lg:gap-4 lg:px-5 lg:py-3 lg:text-left",
              shape,
              on ? cn("-translate-y-0.5 bg-white", tn.ring, tn.press) : "bg-white/55 ring-white/0 hover:bg-white/85",
            )}
          >
            <span
              aria-hidden="true"
              className={cn(
                "grid h-10 w-10 shrink-0 place-items-center transition-[transform,background-color,color] duration-300 ease-[var(--ease-bounce)] lg:h-14 lg:w-14",
                blob,
                on ? cn(tn.solid, "scale-105 -rotate-6") : cn(tn.chip, "group-hover:-rotate-6"),
              )}
            >
              <Icon className="h-5 w-5 lg:h-7 lg:w-7" strokeWidth={2.3} />
            </span>
            <span className="min-w-0">
              <span className="block font-display text-[0.84rem] leading-tight font-extrabold text-ink min-[390px]:text-[0.92rem] sm:text-[1rem] lg:text-[1.1rem] xl:text-[1.16rem]">
                <span className="lg:hidden">{label.short}</span>
                <span className="hidden lg:inline">{label.label}</span>
              </span>
              <span className="mt-0.5 hidden text-[0.86rem] leading-snug text-ink-soft lg:block">{label.hint}</span>
            </span>
            {/* Active marker: a small golden ram-horn under the tab */}
            <Koshkar
              className={cn(
                "absolute -bottom-2.5 left-1/2 h-4 w-7 -translate-x-1/2 transition-[transform,opacity] duration-300 ease-[var(--ease-bounce)] lg:-bottom-3 lg:h-5 lg:w-8",
                tn.text,
                on ? "scale-100 opacity-100" : "scale-50 opacity-0",
              )}
            />
          </button>
        );
      })}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* 1. Adaptation                                                       */
/* ------------------------------------------------------------------ */

function TipRow({ uid, index, title, text, open, onToggle }: { uid: string; index: number; title: string; text: string; open: boolean; onToggle: () => void }) {
  const btnId = `${uid}-tip-${index}`;
  const regionId = `${uid}-tip-${index}-body`;
  return (
    <li className="anim-panel-item" style={{ ["--i" as string]: index }}>
      <h4 className="m-0 text-base">
        <button
          id={btnId}
          type="button"
          aria-expanded={open}
          aria-controls={regionId}
          onClick={onToggle}
          className="group flex min-h-12 w-full items-center gap-3 rounded-2xl py-2 text-left transition-colors hover:text-teal-700"
        >
          <span
            aria-hidden="true"
            className={cn(
              "grid h-9 w-9 shrink-0 place-items-center font-display text-[0.95rem] font-black transition-[background-color,color,transform] duration-250",
              blobAlt,
              open ? "rotate-6 bg-teal-500 text-white" : "bg-teal-50 text-teal-700 group-hover:bg-teal-100",
            )}
          >
            {index + 1}
          </span>
          <span className="flex-1 font-display text-[1.02rem] leading-snug font-extrabold text-ink">{title}</span>
          <ChevronDown aria-hidden="true" className={cn("h-5 w-5 shrink-0 text-teal-600 transition-transform duration-250", open && "rotate-180")} />
        </button>
      </h4>
      <div
        id={regionId}
        role="region"
        aria-labelledby={btnId}
        inert={!open}
        className={cn("grid transition-[grid-template-rows] duration-250 ease-[var(--ease-soft)]", open ? "grid-rows-[1fr]" : "grid-rows-[0fr]")}
      >
        <div className="min-h-0 overflow-hidden">
          <p className="pb-3 pl-12 text-[0.97rem] leading-relaxed text-ink-soft">{text}</p>
        </div>
      </div>
    </li>
  );
}

type PaceId = keyof Dictionary["parents"]["adaptation"]["paces"];
const PACES: { id: PaceId; Icon: LucideIcon; steps: number }[] = [
  { id: "fast", Icon: Rabbit, steps: 1 },
  { id: "gradual", Icon: Footprints, steps: 2 },
  { id: "long", Icon: Turtle, steps: 3 },
];
const PACE_IDS = PACES.map((p) => p.id);

function PacePicker({ uid }: { uid: string }) {
  const { t } = useLanguage();
  const a = t.parents.adaptation;
  const [pace, setPace] = useState<PaceId>("gradual");
  const paceDomId = (id: PaceId) => `${uid}-pace-${id}`;
  const index = PACE_IDS.indexOf(pace);
  const current = a.paces[pace];

  return (
    <div className="relative isolate overflow-hidden rounded-[32px_12px_32px_32px] bg-teal-50 p-4 ring-1 ring-teal-100 sm:p-5 lg:rounded-[48px_16px_48px_48px] lg:p-6">
      <div aria-hidden="true" className="bg-dots pointer-events-none absolute inset-0 -z-10 opacity-60 [mask-image:linear-gradient(to_bottom,black,transparent_55%)]" />
      <Cloud className="anim-drift pointer-events-none absolute -top-1 right-4 -z-10 w-16 opacity-90 lg:w-20" />

      <h3 id={`${uid}-pace-title`} className="pr-16 font-display text-[1.15rem] leading-tight font-black text-ink lg:text-[1.3rem]">
        {a.paceTitle}
      </h3>
      <p className="mt-1 text-[0.92rem] leading-snug text-ink-soft">{a.paceLead}</p>

      {/* Three stops on a winding path */}
      <div role="radiogroup" aria-labelledby={`${uid}-pace-title`} className="relative mt-4 grid grid-cols-3">
        <svg aria-hidden="true" viewBox="0 0 300 40" preserveAspectRatio="none" className="pointer-events-none absolute inset-x-[16%] top-1.5 h-10 w-[68%]">
          <path d="M0 20C40 2 70 2 100 20s60 18 100 0 70-18 100 0" stroke="#a6dfe0" strokeWidth="3" strokeDasharray="2 9" strokeLinecap="round" fill="none" vectorEffect="non-scaling-stroke" />
        </svg>
        {PACES.map(({ id, Icon, steps }) => {
          const on = id === pace;
          return (
            <button
              key={id}
              id={paceDomId(id)}
              type="button"
              role="radio"
              aria-checked={on}
              tabIndex={on ? 0 : -1}
              onClick={() => setPace(id)}
              onKeyDown={(e) => onRovingKey(e, PACE_IDS, pace, setPace, paceDomId, true)}
              className="group relative flex min-h-12 flex-col items-center gap-1.5 rounded-3xl px-1 pb-1"
            >
              <span
                aria-hidden="true"
                className={cn(
                  "grid h-[52px] w-[52px] place-items-center rounded-full ring-2 transition-[transform,background-color,color,box-shadow] duration-250 ease-[var(--ease-bounce)] lg:h-14 lg:w-14",
                  on ? "scale-110 bg-teal-500 text-white shadow-[0_6px_0_0_#0a6466] ring-white" : "bg-white text-teal-700 ring-teal-200 group-hover:-translate-y-0.5",
                )}
              >
                <Icon className="h-6 w-6" strokeWidth={2.2} />
              </span>
              <span className={cn("font-display text-[0.86rem] leading-tight font-extrabold transition-colors min-[390px]:text-[0.92rem]", on ? "text-teal-700" : "text-ink-soft")}>{a.paces[id].name}</span>
              <span aria-hidden="true" className="flex gap-1">
                {[1, 2, 3].map((s) => (
                  <span key={s} className={cn("h-1.5 rounded-full transition-colors", s <= steps ? "w-3" : "w-1.5", s <= steps ? (on ? "bg-gold-400" : "bg-teal-200") : "bg-white")} />
                ))}
              </span>
            </button>
          );
        })}
      </div>

      {/* Speech bubble with the chosen scenario */}
      <div className="relative mt-4 rounded-[26px] bg-white p-4 shadow-soft lg:rounded-[30px] lg:p-5" aria-live="polite">
        <span
          aria-hidden="true"
          className="absolute -top-2 h-5 w-5 -translate-x-1/2 rotate-45 rounded-[5px] bg-white transition-[left] duration-300 ease-[var(--ease-soft)]"
          style={{ left: `${(index * 2 + 1) * (100 / 6)}%` }}
        />
        <div key={pace} className="anim-panel-in relative">
          <p className="text-[0.97rem] leading-relaxed text-ink">
            <strong className="font-display font-black text-teal-700">{current.name}. </strong>
            {current.lead}
          </p>
          <p className="mt-3 flex items-center gap-1.5 font-display text-[0.92rem] font-extrabold text-gold-600">
            <Lightbulb className="h-4 w-4" aria-hidden="true" />
            {a.paceTipsTitle}
          </p>
          <ul className="mt-1.5 grid gap-1.5">
            {current.tips.map((tip, i) => (
              <li key={i} className="anim-panel-item flex gap-2.5 text-[0.95rem] leading-snug text-ink-soft" style={{ ["--i" as string]: i + 1 }}>
                <Sparkle className="mt-1 h-3.5 w-3.5 shrink-0" color="#F4BE49" />
                <span>{tip}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <p className="mt-3 flex gap-2 text-[0.88rem] leading-snug font-semibold text-teal-700">
        <Info className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
        <span>{a.paceNote}</span>
      </p>
    </div>
  );
}

function AdaptationPanel({ uid }: { uid: string }) {
  const { t } = useLanguage();
  const a = t.parents.adaptation;
  const [open, setOpen] = useState<number | null>(0);
  return (
    <div className="grid gap-4 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:items-start lg:gap-6">
      <div className="relative overflow-hidden rounded-[32px_32px_32px_12px] bg-white p-4 shadow-soft ring-1 ring-teal-100 sm:p-5 lg:rounded-[48px_48px_48px_16px] lg:p-6">
        <h3 className="flex items-center gap-2.5 pt-1 font-display text-[1.15rem] leading-tight font-black text-ink lg:text-[1.3rem]">
          <span aria-hidden="true" className={cn("grid h-9 w-9 shrink-0 place-items-center bg-gold-100 text-gold-600", blob)}>
            <MessageCircleHeart className="h-5 w-5" />
          </span>
          {a.tipsTitle}
        </h3>
        <ul className="mt-2 divide-y-2 divide-dashed divide-teal-100">
          {a.tips.map((tip, i) => (
            <TipRow key={i} uid={uid} index={i} title={tip.title} text={tip.text} open={open === i} onToggle={() => setOpen(open === i ? null : i)} />
          ))}
        </ul>
      </div>
      <PacePicker uid={uid} />
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* 2. What to leave at home                                            */
/* ------------------------------------------------------------------ */

type HomeItemId = keyof Dictionary["parents"]["home"]["items"];
const HOME_ITEMS: { id: HomeItemId; Icon: LucideIcon; tone: Tone }[] = [
  { id: "valuables", Icon: Gem, tone: "gold" },
  { id: "small", Icon: Puzzle, tone: "teal" },
  { id: "sharp", Icon: Scissors, tone: "coral" },
  { id: "medicine", Icon: Pill, tone: "green" },
  { id: "gadgets", Icon: Smartphone, tone: "teal" },
  { id: "food", Icon: Candy, tone: "gold" },
];

function HomePanel() {
  const { t } = useLanguage();
  const h = t.parents.home;
  return (
    <div className="grid gap-4 lg:grid-cols-[minmax(0,0.62fr)_minmax(0,2fr)] lg:items-start lg:gap-6">
      {/* Intro: a little yurt = "home" */}
      <div className="relative isolate flex items-center gap-4 overflow-hidden rounded-[32px_32px_32px_12px] bg-[#fdeeed] p-4 sm:p-5 lg:flex-col lg:items-start lg:rounded-[56px_56px_20px_56px] lg:p-6 lg:pb-8">
        <span aria-hidden="true" className="pointer-events-none absolute -right-8 -bottom-10 -z-10 h-32 w-32 rounded-full bg-white/50 lg:h-44 lg:w-44" />
        <span aria-hidden="true" className={cn("relative grid h-[76px] w-[76px] shrink-0 place-items-center bg-white sm:h-[88px] sm:w-[88px] lg:h-28 lg:w-28", blob)}>
          <Yurt className="w-[70%]" />
          <span className="absolute -top-1 -right-1 grid h-7 w-7 place-items-center rounded-full bg-coral text-white ring-[3px] ring-[#fdeeed] lg:h-8 lg:w-8">
            <Ban className="h-4 w-4" strokeWidth={2.6} />
          </span>
        </span>
        <div className="min-w-0">
          <h3 className="font-display text-[1.15rem] leading-tight font-black text-ink lg:text-[1.35rem]">{h.title}</h3>
          <p className="mt-1.5 text-[0.95rem] leading-snug text-ink-soft">{h.lead}</p>
          <Koshkar className="mt-3 hidden h-5 w-9 text-coral/70 lg:block" />
        </div>
      </div>

      <ul className="grid gap-1 rounded-[32px_12px_32px_32px] bg-white p-2.5 shadow-soft ring-1 ring-[#f6c9c5]/60 sm:grid-cols-2 sm:p-3 lg:grid-cols-3 lg:gap-2 lg:rounded-[48px_16px_48px_48px] lg:p-4">
        {HOME_ITEMS.map(({ id, Icon, tone }, i) => {
          const item = h.items[id];
          return (
            <li
              key={id}
              className="anim-panel-item group flex gap-3 rounded-[24px] p-2.5 transition-colors duration-200 hover:bg-cream lg:flex-col lg:gap-2.5 lg:p-3.5"
              style={{ ["--i" as string]: i }}
            >
              <span aria-hidden="true" className={cn("relative grid h-12 w-12 shrink-0 place-items-center transition-transform duration-300 ease-[var(--ease-bounce)] group-hover:-rotate-8 lg:h-14 lg:w-14", i % 2 ? blobAlt : blob, tones[tone].chip)}>
                <Icon className="h-6 w-6 lg:h-7 lg:w-7" strokeWidth={2.1} />
                <span className="absolute -right-1 -bottom-1 grid h-5 w-5 place-items-center rounded-full bg-white text-coral shadow-[0_2px_6px_-2px_rgb(35_79_83/0.4)]">
                  <Ban className="h-3.5 w-3.5" strokeWidth={2.8} />
                </span>
              </span>
              <span className="min-w-0">
                <span className="block font-display text-[1rem] leading-snug font-extrabold text-ink">{item.title}</span>
                <span className="mt-0.5 block text-[0.93rem] leading-snug text-ink-soft">{item.text}</span>
              </span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* 3. Daily rules                                                      */
/* ------------------------------------------------------------------ */

const RULE_ICONS: { Icon: LucideIcon; tone: Tone }[] = [
  { Icon: Clock, tone: "teal" },
  { Icon: Moon, tone: "gold" },
  { Icon: Shirt, tone: "green" },
  { Icon: Stethoscope, tone: "coral" },
  { Icon: MessageCircleHeart, tone: "teal" },
  { Icon: CalendarCheck, tone: "gold" },
];

function RulesPanel() {
  const { t } = useLanguage();
  const r = t.parents.rules;
  return (
    <div className="relative isolate overflow-hidden rounded-[32px_32px_12px_32px] bg-white p-4 shadow-soft ring-1 ring-gold-200 sm:p-5 lg:rounded-[56px_24px_56px_56px] lg:px-8 lg:py-6">
      <div aria-hidden="true" className="bg-dots-gold pointer-events-none absolute -top-6 -right-6 -z-10 h-40 w-56 [mask-image:radial-gradient(ellipse_at_top_right,black_20%,transparent_70%)]" />

      <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between lg:gap-8">
        <div className="min-w-0">
          <h3 className="font-display text-[1.15rem] leading-tight font-black text-ink lg:text-[1.35rem]">{r.title}</h3>
          <p className="mt-1 text-[0.95rem] leading-snug text-ink-soft">{r.lead}</p>
        </div>
        {/* "From morning to evening" day path */}
        <div aria-hidden="true" className="flex items-center gap-2 lg:w-[300px] lg:shrink-0">
          <span className="flex items-center gap-1.5 font-display text-[0.85rem] font-extrabold text-gold-600">
            <span className="grid h-8 w-8 place-items-center rounded-full bg-gold-100">
              <Sun className="h-4.5 w-4.5" />
            </span>
            {r.morning}
          </span>
          <svg viewBox="0 0 120 16" preserveAspectRatio="none" className="h-4 min-w-0 flex-1">
            <path d="M2 8c10-8 19-8 29 0s19 8 29 0 19-8 29 0 19 8 29 0" stroke="#fadf9a" strokeWidth="2.5" strokeDasharray="1 6" strokeLinecap="round" fill="none" vectorEffect="non-scaling-stroke" />
          </svg>
          <span className="flex items-center gap-1.5 font-display text-[0.85rem] font-extrabold text-teal-700">
            {r.evening}
            <span className="grid h-8 w-8 place-items-center rounded-full bg-teal-100">
              <Moon className="h-4 w-4" />
            </span>
          </span>
        </div>
      </div>

      {/* Mobile: a dashed thread joins the drops (::before) */}
      <ol className="relative mt-4 grid gap-3 before:absolute before:top-6 before:bottom-6 before:left-[25px] before:border-l-2 before:border-dashed before:border-gold-200 sm:grid-cols-2 sm:gap-x-6 sm:before:hidden lg:mt-5 lg:grid-cols-3 lg:gap-x-8 lg:gap-y-5">
        {r.items.map((rule, i) => {
          const { Icon, tone } = RULE_ICONS[i];
          return (
            <li key={i} className="anim-panel-item group relative flex gap-3.5" style={{ ["--i" as string]: i }}>
              <span
                aria-hidden="true"
                className={cn(
                  "relative grid h-[52px] w-[52px] shrink-0 place-items-center transition-transform duration-300 ease-[var(--ease-bounce)] group-hover:-translate-y-1 lg:h-14 lg:w-14",
                  drop,
                  tones[tone].chip,
                )}
              >
                <Icon className="h-6 w-6" strokeWidth={2.2} />
                <span className="absolute -top-1.5 -right-1.5 grid h-6 w-6 place-items-center rounded-full bg-white font-display text-[0.8rem] font-black text-ink shadow-[0_2px_6px_-2px_rgb(35_79_83/0.45)]">
                  {i + 1}
                </span>
              </span>
              <span className="min-w-0 pt-0.5">
                <span className="block font-display text-[1.02rem] leading-snug font-extrabold text-ink">{rule.title}</span>
                <span className="mt-0.5 block text-[0.93rem] leading-snug text-ink-soft">{rule.text}</span>
              </span>
            </li>
          );
        })}
      </ol>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Section                                                             */
/* ------------------------------------------------------------------ */

export function Parents() {
  const { t } = useLanguage();
  const uid = `parents-${useId().replace(/[^a-zA-Z0-9_-]/g, "")}`;
  const [active, setActive] = useState<TabId>("adaptation");

  return (
    <Section
      id="parents"
      bg="#EDF7F0"
      innerClassName="lg:pt-12 lg:pb-14"
      decor={
        <>
          <div className={cn("absolute -top-16 -right-20 h-64 w-64 bg-gold-100/70 lg:h-80 lg:w-80", blobAlt)} />
          <div className={cn("absolute bottom-6 -left-24 hidden h-64 w-64 bg-teal-100/60 lg:block", blob)} />
          <Cloud className="anim-drift absolute top-16 left-[38%] hidden w-20 opacity-90 lg:block" />
          <Sparkle className="anim-twinkle absolute top-12 right-[30%] h-5 w-5" color="#F4BE49" />
          <Star className="anim-twinkle absolute right-[3%] bottom-[38%] hidden h-4 w-4 lg:block" color="#159A9C" />
          <Tulip className="absolute bottom-2 left-[1.5%] hidden h-16 w-10 xl:block" />
        </>
      }
    >
      <div className="flex items-end gap-3">
        <SectionHeading id="parents" eyebrow={t.parents.eyebrow} title={t.parents.title} subtitle={t.parents.subtitle} tone="green" className="min-w-0 flex-1" />
        <Reveal variant="pop" delay={120} className="hidden shrink-0 min-[360px]:block">
          <FamilyArt className="h-[72px] w-auto sm:h-[88px] lg:h-[104px]" />
        </Reveal>
      </div>

      <Reveal variant="up" delay={100} className="mt-5 lg:mt-7">
        <TabList uid={uid} active={active} onSelect={setActive} />

        <div id={`${uid}-panel`} role="tabpanel" aria-labelledby={`${uid}-tab-${active}`} tabIndex={0} className="mt-3 rounded-[32px] lg:mt-4">
          <div key={active} className="anim-panel-in">
            {active === "adaptation" ? <AdaptationPanel uid={uid} /> : active === "home" ? <HomePanel /> : <RulesPanel />}
          </div>
        </div>

        <p className="mt-4 flex items-start gap-2 text-[0.86rem] leading-snug text-ink-soft italic lg:justify-center lg:text-center">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-green-600" aria-hidden="true" />
          <span>{t.parents.note}</span>
        </p>
      </Reveal>
    </Section>
  );
}
