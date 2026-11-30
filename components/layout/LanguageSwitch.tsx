"use client";

import { useLanguage, type Lang } from "@/i18n/LanguageProvider";
import { cn } from "@/lib/scroll";

const options: { value: Lang; label: string; full: string }[] = [
  { value: "kk", label: "KZ", full: "Қазақша" },
  { value: "ru", label: "RU", full: "Русский" },
];

/** KZ / RU segmented switch. Language changes only on user action. */
export function LanguageSwitch({ className }: { className?: string }) {
  const { lang, setLang, t } = useLanguage();
  return (
    <div
      role="group"
      aria-label={t.header.switchLang}
      className={cn("relative inline-flex h-11 shrink-0 items-center rounded-full bg-teal-50 ring-1 ring-teal-100", className)}
    >
      <span
        aria-hidden="true"
        className="absolute top-[3px] bottom-[3px] left-[3px] w-[calc(50%-3px)] rounded-full bg-gold-400 shadow-[0_2px_0_0_#e6a92a] transition-transform duration-300 ease-[var(--ease-bounce)]"
        style={{ transform: lang === "ru" ? "translateX(100%)" : "translateX(0)" }}
      />
      {options.map((o) => {
        const active = lang === o.value;
        return (
          <button
            key={o.value}
            type="button"
            lang={o.value}
            aria-pressed={active}
            aria-label={o.full}
            title={o.full}
            onClick={() => setLang(o.value)}
            className={cn(
              "relative z-10 grid h-11 w-11 place-items-center rounded-full font-display text-sm font-extrabold transition-colors active:scale-95",
              active ? "text-ink" : "text-teal-700 hover:text-ink",
            )}
          >
            {o.label}
          </button>
        );
      })}
    </div>
  );
}
