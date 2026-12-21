"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, m } from "framer-motion";
import { Menu, Phone, X } from "lucide-react";
import { navItems, HOME_ID, type SectionId } from "@/config/navigation";
import { site, whatsappLink } from "@/config/site";
import { useLanguage } from "@/i18n/LanguageProvider";
import { useActiveSection } from "@/hooks/useActiveSection";
import { useScrollLock } from "@/hooks/useScrollLock";
import { cn, scrollToSection } from "@/lib/scroll";
import { WhatsAppIcon } from "@/components/icons/Brand";
import { LogoMark } from "@/components/ui/Logo";
import { OrnamentBand } from "@/components/decor/Decor";
import { LanguageSwitch } from "./LanguageSwitch";
import { navIcons, navTones } from "./navIcons";

function useScrolled() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return scrolled;
}

function HomeLink({ compact = false, onNavigate }: { compact?: boolean; onNavigate: (id: string) => void }) {
  const { t } = useLanguage();
  return (
    <a
      href="#home"
      aria-label={t.header.homeLabel}
      onClick={(e) => {
        e.preventDefault();
        onNavigate(HOME_ID);
      }}
      className="group flex min-h-11 min-w-0 items-center gap-2.5 rounded-2xl pr-2"
    >
      <LogoMark className={cn("transition-transform duration-500 ease-[var(--ease-bounce)] group-hover:-rotate-12 group-active:scale-90", compact ? "h-9 w-9 min-[390px]:h-10 min-[390px]:w-10" : "h-11 w-11")} />
      <span className={cn("min-w-0 flex-col leading-none", compact ? "flex" : "hidden xl:flex")}>
        <span
          className={cn(
            "font-display font-extrabold text-ink",
            compact ? "text-[0.98rem] leading-[1.05] max-[389px]:max-w-[5.5rem] min-[390px]:truncate min-[390px]:text-[1.06rem]" : "truncate text-[1.2rem]",
          )}
        >
          {site.name}
        </span>
        <span className={cn("truncate font-semibold text-teal-600", compact ? "mt-0.5 text-[0.72rem] max-[389px]:hidden" : "mt-1 text-[0.78rem]")}>{t.header.tagline}</span>
      </span>
    </a>
  );
}

/* ------------------------------------------------------------------ */

function DesktopHeader({ active, onNavigate }: { active: string | null; onNavigate: (id: string) => void }) {
  const { t } = useLanguage();
  return (
    <div className="hidden h-full lg:block">
      <div className="container-page flex h-full items-center gap-4">
        <HomeLink onNavigate={onNavigate} />

        <nav aria-label="Main" className="mx-auto">
          <ul className="flex items-center gap-0 xl:gap-0.5">
            {navItems.map((id) => {
              const isActive = active === id;
              return (
                <li key={id}>
                  <a
                    href={`#${id}`}
                    aria-current={isActive ? "location" : undefined}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(id);
                    }}
                    className={cn(
                      "relative flex h-11 items-center rounded-full px-2 font-display text-[0.9rem] font-bold whitespace-nowrap transition-colors xl:px-2.5 xl:text-[0.97rem]",
                      isActive ? "bg-teal-50 text-teal-700" : "text-ink hover:bg-white hover:text-teal-700",
                    )}
                  >
                    {t.nav[id]}
                    <span
                      aria-hidden="true"
                      className={cn(
                        "absolute bottom-1 left-1/2 h-1 w-5 -translate-x-1/2 rounded-full bg-gold-400 transition-transform duration-300 ease-[var(--ease-bounce)]",
                        isActive ? "scale-x-100" : "scale-x-0",
                      )}
                    />
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-2.5">
          <LanguageSwitch />
          <a
            href={whatsappLink(t.contacts.whatsappMessage)}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={t.header.whatsapp}
            className={cn(
              "group inline-flex h-11 items-center gap-2 rounded-full bg-teal-600 pr-4 pl-3 font-display text-[0.95rem] font-extrabold text-white transition-all duration-200",
              "shadow-[0_4px_0_0_#0a6466] hover:-translate-y-0.5 hover:shadow-[0_6px_0_0_#0a6466] active:translate-y-0.5 active:shadow-[0_1px_0_0_#0a6466]",
            )}
          >
            <WhatsAppIcon className="h-5 w-5 transition-transform group-hover:rotate-12" />
            <span className="hidden xl:inline">{t.header.contact}</span>
            <span className="xl:hidden">WhatsApp</span>
          </a>
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */

function MobileHeader({ active, onNavigate }: { active: string | null; onNavigate: (id: string) => void }) {
  const { t } = useLanguage();
  const [open, setOpen] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  useScrollLock(open);

  const close = useCallback((restoreFocus = true) => {
    setOpen(false);
    if (restoreFocus) buttonRef.current?.focus({ preventScroll: true });
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    const mq = window.matchMedia("(min-width: 1024px)");
    const onMq = () => mq.matches && close(false);
    window.addEventListener("keydown", onKey);
    mq.addEventListener("change", onMq);
    const first = panelRef.current?.querySelector<HTMLElement>("a,button");
    first?.focus({ preventScroll: true });
    return () => {
      window.removeEventListener("keydown", onKey);
      mq.removeEventListener("change", onMq);
    };
  }, [open, close]);

  const go = (id: string) => {
    setOpen(false);
    // Wait until the scroll lock is released, then scroll precisely.
    window.setTimeout(() => onNavigate(id), 20);
  };

  return (
    <div className="h-full lg:hidden">
      <div className="container-page flex h-full items-center gap-2">
        <div className="min-w-0 flex-1">
          <HomeLink compact onNavigate={go} />
        </div>
        <LanguageSwitch />
        <button
          ref={buttonRef}
          type="button"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? t.header.closeMenu : t.header.openMenu}
          onClick={() => setOpen((v) => !v)}
          className={cn(
            "relative grid h-11 w-11 shrink-0 place-items-center rounded-2xl transition-colors active:scale-90",
            open ? "bg-ink text-white" : "bg-gold-400 text-ink shadow-[0_3px_0_0_#e6a92a]",
          )}
        >
          <AnimatePresence initial={false} mode="popLayout">
            <m.span
              key={open ? "x" : "menu"}
              initial={{ rotate: -90, scale: 0.5, opacity: 0 }}
              animate={{ rotate: 0, scale: 1, opacity: 1 }}
              exit={{ rotate: 90, scale: 0.5, opacity: 0 }}
              transition={{ type: "spring", stiffness: 500, damping: 26 }}
              className="grid place-items-center"
            >
              {open ? <X className="h-6 w-6" strokeWidth={2.6} /> : <Menu className="h-6 w-6" strokeWidth={2.6} />}
            </m.span>
          </AnimatePresence>
        </button>
      </div>

      <AnimatePresence>
        {open ? (
          <>
            <m.div
              key="backdrop"
              aria-hidden="true"
              className="fixed inset-x-0 bottom-0 top-[var(--header-h)] z-40 bg-ink/35 backdrop-blur-[2px]"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              onClick={() => close(false)}
            />
            <m.div
              key="panel"
              id="mobile-menu"
              ref={panelRef}
              role="dialog"
              aria-modal="true"
              aria-label={t.header.menuTitle}
              className="fixed inset-x-2 top-[calc(var(--header-h)+6px)] z-50 max-h-[calc(100dvh-var(--header-h)-14px)] origin-top overflow-y-auto overscroll-contain rounded-[28px] bg-white p-3 shadow-[0_24px_60px_-20px_rgb(35_79_83/0.55)] sm:inset-x-auto sm:right-4 sm:w-[380px]"
              initial={{ opacity: 0, y: -14, scaleY: 0.94 }}
              animate={{ opacity: 1, y: 0, scaleY: 1 }}
              exit={{ opacity: 0, y: -10, scaleY: 0.96, transition: { duration: 0.18 } }}
              transition={{ type: "spring", stiffness: 420, damping: 32 }}
            >
              <p className="px-3 pt-1 pb-2 text-sm font-bold text-teal-600">{t.header.menuTitle}</p>
              <ul className="grid gap-1">
                {navItems.map((id: SectionId, i) => {
                  const Icon = navIcons[id];
                  const isActive = active === id;
                  return (
                    <m.li
                      key={id}
                      initial={{ opacity: 0, x: -12 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.04 + i * 0.035, type: "spring", stiffness: 400, damping: 30 }}
                    >
                      <a
                        href={`#${id}`}
                        aria-current={isActive ? "location" : undefined}
                        onClick={(e) => {
                          e.preventDefault();
                          go(id);
                        }}
                        className={cn(
                          "flex min-h-14 items-center gap-3 rounded-2xl px-3 font-display text-[1.08rem] font-bold transition-colors active:scale-[0.98]",
                          isActive ? "bg-teal-50 text-teal-700" : "text-ink hover:bg-cream",
                        )}
                      >
                        <span className={cn("grid h-10 w-10 shrink-0 place-items-center rounded-xl", navTones[id])}>
                          <Icon className="h-5 w-5" strokeWidth={2.3} aria-hidden="true" />
                        </span>
                        <span className="flex-1">{t.nav[id]}</span>
                        {isActive ? <span aria-hidden="true" className="h-2.5 w-2.5 rounded-full bg-gold-400" /> : null}
                      </a>
                    </m.li>
                  );
                })}
              </ul>

              <OrnamentBand className="my-3 h-3 w-full text-gold-400" />

              <div className="grid grid-cols-2 gap-2">
                <a
                  href={site.phone.href}
                  className="flex min-h-13 items-center justify-center gap-2 rounded-2xl bg-teal-50 px-3 font-display font-extrabold text-teal-700 active:scale-95"
                >
                  <Phone className="h-5 w-5" aria-hidden="true" />
                  {t.header.call}
                </a>
                <a
                  href={whatsappLink(t.contacts.whatsappMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex min-h-13 items-center justify-center gap-2 rounded-2xl bg-whatsapp px-3 font-display font-extrabold text-white active:scale-95"
                >
                  <WhatsAppIcon className="h-5 w-5" />
                  WhatsApp
                </a>
              </div>
            </m.div>
          </>
        ) : null}
      </AnimatePresence>
    </div>
  );
}

/* ------------------------------------------------------------------ */

export function Header() {
  const active = useActiveSection(navItems);
  const scrolled = useScrolled();
  const onNavigate = useCallback((id: string) => scrollToSection(id), []);

  return (
    <header className="fixed inset-x-0 top-0 z-50 h-[var(--header-h)] pr-[var(--scrollbar-comp)]">
      {/* Blur lives on a separate layer: backdrop-filter on <header> itself would trap the
          fixed-position mobile menu backdrop inside the header box. */}
      <div
        aria-hidden="true"
        className={cn(
          "absolute inset-0 -z-10 transition-[background-color,box-shadow] duration-300",
          scrolled ? "bg-cream/92 shadow-[0_6px_24px_-14px_rgb(35_79_83/0.35)] backdrop-blur-md" : "bg-cream/70 backdrop-blur-sm",
        )}
      />
      <DesktopHeader active={active} onNavigate={onNavigate} />
      <MobileHeader active={active} onNavigate={onNavigate} />
    </header>
  );
}
