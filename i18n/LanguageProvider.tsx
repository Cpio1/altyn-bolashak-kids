"use client";

import { createContext, useCallback, useContext, useLayoutEffect, useMemo, useRef, useSyncExternalStore } from "react";
import { kk, type Dictionary } from "./kk";
import { ru } from "./ru";

import { DEFAULT_LANG, LANG_STORAGE_KEY, type Lang } from "./config";
export type { Lang };

const dictionaries: Record<Lang, Dictionary> = { kk, ru };

/* --- Tiny external store over localStorage (no auto-detection!) --- */
const listeners = new Set<() => void>();

function readStoredLang(): Lang {
  try {
    const v = window.localStorage.getItem(LANG_STORAGE_KEY);
    return v === "ru" || v === "kk" ? v : DEFAULT_LANG;
  } catch {
    return DEFAULT_LANG;
  }
}

let memoryLang: Lang | null = null;
function getSnapshot(): Lang {
  if (memoryLang === null) memoryLang = readStoredLang();
  return memoryLang;
}
const getServerSnapshot = (): Lang => DEFAULT_LANG;

function subscribe(cb: () => void) {
  listeners.add(cb);
  const onStorage = (e: StorageEvent) => {
    if (e.key === LANG_STORAGE_KEY) {
      memoryLang = readStoredLang();
      cb();
    }
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(cb);
    window.removeEventListener("storage", onStorage);
  };
}

function writeLang(lang: Lang) {
  memoryLang = lang;
  try {
    window.localStorage.setItem(LANG_STORAGE_KEY, lang);
  } catch {
    /* private mode — keep in memory only */
  }
  listeners.forEach((l) => l());
}

/* --- Context --- */
type Ctx = { lang: Lang; t: Dictionary; setLang: (l: Lang) => void };
const LanguageContext = createContext<Ctx | null>(null);

/** Finds the element that is currently at the top of the viewport (below the header). */
function findScrollAnchor(): { el: Element; top: number } | null {
  const header = parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--header-h")) || 64;
  const sections = document.querySelectorAll("[data-anchor]");
  let best: { el: Element; top: number } | null = null;
  for (const el of sections) {
    const top = el.getBoundingClientRect().top - header;
    if (top <= 1) best = { el, top };
    else break;
  }
  return best;
}

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const lang = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const anchorRef = useRef<{ el: Element; top: number } | null>(null);

  const setLang = useCallback((next: Lang) => {
    if (next === getSnapshot()) return;
    // Remember what the user is looking at, so the page doesn't jump when texts change length.
    anchorRef.current = window.scrollY > 0 ? findScrollAnchor() : null;
    writeLang(next);
  }, []);

  useLayoutEffect(() => {
    const root = document.documentElement;
    root.lang = lang;
    root.classList.remove("lang-pending");

    const anchor = anchorRef.current;
    anchorRef.current = null;
    if (anchor && anchor.el.isConnected) {
      const header = parseFloat(getComputedStyle(root).getPropertyValue("--header-h")) || 64;
      const drift = anchor.el.getBoundingClientRect().top - header - anchor.top;
      if (Math.abs(drift) > 1) window.scrollTo({ top: window.scrollY + drift, behavior: "instant" });
    }
  }, [lang]);

  const value = useMemo<Ctx>(() => ({ lang, t: dictionaries[lang], setLang }), [lang, setLang]);
  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error("useLanguage must be used inside <LanguageProvider>");
  return ctx;
}

/** Pick a localized value from config objects like `{ kk, ru }`. */
export function pick<T>(value: { kk: T; ru: T }, lang: Lang): T {
  return value[lang];
}
