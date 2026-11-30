"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, m } from "framer-motion";
import { ChevronLeft, ChevronRight, Images, Maximize2, X } from "lucide-react";
import { gallery, type GalleryPhoto } from "@/config/content";
import { useLanguage } from "@/i18n/LanguageProvider";
import { useScrollLock } from "@/hooks/useScrollLock";
import { assetPath } from "@/lib/assets";
import { cn } from "@/lib/scroll";
import { Sparkle } from "@/components/decor/Decor";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";

const DESKTOP_LIMIT = 8;
const MOBILE_LIMIT = 6;

/*
 * Bento pattern: 8 photos fill exactly 4 columns × 3 rows.
 *   [A A B C]
 *   [A A D E]
 *   [F F G H]
 */
const bento = [
  "col-span-2 row-span-2 rounded-[36px_14px_36px_14px]",
  "rounded-[14px_32px_14px_14px]",
  "rounded-[50%_50%_20px_20px]",
  "rounded-[14px_14px_32px_14px]",
  "rounded-[32px_14px_14px_14px]",
  "col-span-2 rounded-[14px_36px_14px_36px]",
  "rounded-[24px]",
  "rounded-[14px_14px_14px_32px]",
];

function Thumb({ photo, index, onOpen, className, sizes }: { photo: GalleryPhoto; index: number; onOpen: (i: number, el: HTMLElement) => void; className?: string; sizes: string }) {
  const { t, lang } = useLanguage();
  const [failed, setFailed] = useState(false);
  if (failed) return null; // never show a broken image
  return (
    <button
      type="button"
      onClick={(e) => onOpen(index, e.currentTarget)}
      aria-label={`${t.gallery.open}: ${photo.alt[lang]}`}
      className={cn("group relative block h-full w-full overflow-hidden bg-teal-50 ring-1 ring-teal-100 focus-visible:ring-4 focus-visible:ring-gold-400", className)}
    >
      <Image
        src={assetPath(photo.src)}
        alt=""
        fill
        sizes={sizes}
        loading="lazy"
        onError={() => setFailed(true)}
        className="transition-transform duration-700 ease-[var(--ease-soft)] group-hover:scale-[1.06]"
        style={{ objectFit: "cover", objectPosition: photo.position ?? "center" }}
      />
      <span aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-ink/45 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
      <span aria-hidden="true" className="absolute right-2.5 bottom-2.5 grid h-9 w-9 scale-75 place-items-center rounded-full bg-white/95 text-teal-700 opacity-0 transition-all duration-300 group-hover:scale-100 group-hover:opacity-100">
        <Maximize2 className="h-4 w-4" />
      </span>
      {photo.category ? (
        <span aria-hidden="true" className="absolute bottom-2.5 left-2.5 rounded-full bg-white/90 px-2.5 py-0.5 text-[0.72rem] font-bold text-teal-700">
          {t.gallery.categories[photo.category]}
        </span>
      ) : null}
    </button>
  );
}

function ShowAll({ expanded, onToggle, total, className = "mt-6 flex justify-center" }: { expanded: boolean; onToggle: () => void; total: number; className?: string }) {
  const { t } = useLanguage();
  return (
    <div className={className}>
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={expanded}
        className="inline-flex min-h-12 items-center gap-2 rounded-2xl bg-white px-5 font-display font-extrabold text-teal-700 ring-2 ring-teal-100 shadow-[0_5px_0_0_#cfeeee] transition-transform active:translate-y-1 active:shadow-none"
      >
        <Images className="h-5 w-5" aria-hidden="true" />
        {expanded ? t.gallery.showLess : `${t.gallery.showAll} (${total})`}
      </button>
    </div>
  );
}

function DesktopGallery({ onOpen, expanded }: { onOpen: (i: number, el: HTMLElement) => void; expanded: boolean }) {
  const items = expanded ? gallery : gallery.slice(0, DESKTOP_LIMIT);
  const few = gallery.length < 5;
  return (
    <div className="hidden lg:block">
      <ul
        className={cn(
          "mt-6 grid gap-3 xl:gap-4",
          few
            ? "grid-cols-2 auto-rows-[clamp(180px,calc((100svh-var(--header-h)-18rem)/1.4),280px)] xl:grid-cols-4"
            : // three rows that fit the screen together with the title
              "grid-flow-dense grid-cols-4 auto-rows-[clamp(120px,min(14vw,calc((100svh-var(--header-h)-18.75rem)/3)),210px)]",
        )}
      >
        {items.map((p, i) => (
          <Reveal as="li" key={p.src} variant="pop" delay={(i % DESKTOP_LIMIT) * 50} className={cn("min-h-0", !few && bento[i % bento.length].split(" ").filter((c) => c.includes("span")).join(" "))}>
            <Thumb photo={p} index={i} onOpen={onOpen} sizes="(min-width: 1280px) 600px, 50vw" className={few ? "rounded-[28px]" : bento[i % bento.length].split(" ").filter((c) => !c.includes("span")).join(" ")} />
          </Reveal>
        ))}
      </ul>
    </div>
  );
}

function MobileGallery({ onOpen }: { onOpen: (i: number, el: HTMLElement) => void }) {
  const [expanded, setExpanded] = useState(false);
  const items = expanded ? gallery : gallery.slice(0, MOBILE_LIMIT);
  return (
    <div className="lg:hidden">
      <ul className="mt-6 grid grid-cols-2 gap-2.5 sm:grid-cols-3 sm:gap-3">
        {items.map((p, i) => {
          const wide = i % 5 === 0 && !(gallery.length === 1);
          return (
            <Reveal as="li" key={p.src} variant="pop" delay={(i % MOBILE_LIMIT) * 40} className={cn("min-w-0", wide ? "col-span-2 aspect-[16/10]" : "aspect-square", wide && "sm:col-span-2")}>
              <Thumb photo={p} index={i} onOpen={onOpen} sizes="(min-width: 640px) 50vw, 100vw" className={wide ? "rounded-[24px_24px_24px_8px]" : i % 2 ? "rounded-[8px_24px_24px_24px]" : "rounded-[24px]"} />
            </Reveal>
          );
        })}
      </ul>
      {gallery.length > MOBILE_LIMIT ? <ShowAll expanded={expanded} onToggle={() => setExpanded((v) => !v)} total={gallery.length} /> : null}
    </div>
  );
}

/* ------------------------------------------------------------------ */

function Lightbox({ index, onClose, onIndex }: { index: number; onClose: () => void; onIndex: (i: number) => void }) {
  const { t, lang } = useLanguage();
  const total = gallery.length;
  const photo = gallery[index];
  const [dir, setDir] = useState(0);
  const closeRef = useRef<HTMLButtonElement>(null);
  useScrollLock(true);

  const go = useCallback(
    (d: number) => {
      setDir(d);
      onIndex((index + d + total) % total);
    },
    [index, onIndex, total],
  );

  useEffect(() => {
    closeRef.current?.focus({ preventScroll: true });
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      else if (e.key === "ArrowRight") go(1);
      else if (e.key === "ArrowLeft") go(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [go, onClose]);

  // Swipe: plain touch events (reliable on iOS/Android), horizontal intent only.
  const touch = useRef<{ x: number; y: number; t: number } | null>(null);
  const onTouchStart = (e: React.TouchEvent) => {
    const p = e.touches[0];
    touch.current = { x: p.clientX, y: p.clientY, t: Date.now() };
  };
  const onTouchEnd = (e: React.TouchEvent) => {
    const start = touch.current;
    touch.current = null;
    if (!start || total < 2) return;
    const p = e.changedTouches[0];
    const dx = p.clientX - start.x;
    const dy = p.clientY - start.y;
    const fast = Date.now() - start.t < 250 && Math.abs(dx) > 30;
    if (Math.abs(dx) > Math.abs(dy) * 1.2 && (Math.abs(dx) > 50 || fast)) go(dx < 0 ? 1 : -1);
  };

  return (
    <m.div
      role="dialog"
      aria-modal="true"
      aria-label={photo.alt[lang]}
      className="fixed inset-0 z-[70] flex flex-col bg-[#0f2a2d]/92 backdrop-blur-sm"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
      onClick={onClose}
    >
      <div className="flex items-center justify-between gap-3 p-3 text-white sm:p-4" onClick={(e) => e.stopPropagation()}>
        <span className="rounded-full bg-white/12 px-3 py-1.5 font-display text-sm font-bold" aria-live="polite">
          {t.gallery.counter(index + 1, total)}
        </span>
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          aria-label={t.gallery.close}
          className="grid h-12 w-12 place-items-center rounded-full bg-white/12 transition-colors hover:bg-white/22 active:scale-90"
        >
          <X className="h-6 w-6" />
        </button>
      </div>

      <div className="relative flex min-h-0 flex-1 items-center justify-center px-2 sm:px-16">
        <AnimatePresence initial={false} custom={dir} mode="popLayout">
          <m.div
            key={photo.src}
            custom={dir}
            className="relative flex h-full w-full touch-pan-y items-center justify-center"
            initial={{ opacity: 0, x: dir * 80, scale: 0.96 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: dir * -80, scale: 0.96 }}
            transition={{ type: "spring", stiffness: 320, damping: 32 }}
            onTouchStart={onTouchStart}
            onTouchEnd={onTouchEnd}
          >
            <Image
              src={assetPath(photo.src)}
              alt={photo.alt[lang]}
              width={photo.width}
              height={photo.height}
              sizes="100vw"
              draggable={false}
              onClick={(e) => e.stopPropagation()}
              className="max-h-[calc(100dvh-140px)] w-auto max-w-full rounded-2xl object-contain shadow-2xl select-none"
            />
          </m.div>
        </AnimatePresence>

        {total > 1 ? (
          <>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                go(-1);
              }}
              aria-label={t.gallery.prev}
              className="absolute left-2 hidden h-12 w-12 place-items-center rounded-full bg-white/90 text-ink shadow-lg transition-transform hover:scale-105 active:scale-90 sm:grid"
            >
              <ChevronLeft className="h-6 w-6" />
            </button>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                go(1);
              }}
              aria-label={t.gallery.next}
              className="absolute right-2 hidden h-12 w-12 place-items-center rounded-full bg-white/90 text-ink shadow-lg transition-transform hover:scale-105 active:scale-90 sm:grid"
            >
              <ChevronRight className="h-6 w-6" />
            </button>
          </>
        ) : null}
      </div>

      <div className="flex items-center justify-center gap-3 p-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] text-center text-white/85" onClick={(e) => e.stopPropagation()}>
        {total > 1 ? (
          <button type="button" onClick={() => go(-1)} aria-label={t.gallery.prev} className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-white/12 active:scale-90 sm:hidden">
            <ChevronLeft className="h-6 w-6" />
          </button>
        ) : null}
        <p className="min-w-0 flex-1 text-sm sm:flex-none">{photo.alt[lang]}</p>
        {total > 1 ? (
          <button type="button" onClick={() => go(1)} aria-label={t.gallery.next} className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-white/12 active:scale-90 sm:hidden">
            <ChevronRight className="h-6 w-6" />
          </button>
        ) : null}
      </div>
    </m.div>
  );
}

const noopSubscribe = () => () => {};

export function Gallery() {
  const { t } = useLanguage();
  const [open, setOpen] = useState<number | null>(null);
  const opener = useRef<HTMLElement | null>(null);
  const [desktopExpanded, setDesktopExpanded] = useState(false);
  const mounted = useSyncExternalStore(noopSubscribe, () => true, () => false);

  const onOpen = useCallback((i: number, el: HTMLElement) => {
    opener.current = el;
    setOpen(i);
  }, []);
  const onClose = useCallback(() => {
    setOpen(null);
    opener.current?.focus({ preventScroll: true });
  }, []);

  if (gallery.length === 0) return null;

  return (
    <Section id="gallery" bg="#FFFFFF" decor={<Sparkle className="anim-twinkle absolute top-14 right-[6%] h-5 w-5" color="#F4BE49" />}>
      <div className="flex items-end justify-between gap-4">
        <SectionHeading id="gallery" eyebrow={t.gallery.eyebrow} title={t.gallery.title} tone="teal" />
        {gallery.length > DESKTOP_LIMIT ? (
          <ShowAll className="hidden shrink-0 lg:block" expanded={desktopExpanded} onToggle={() => setDesktopExpanded((v) => !v)} total={gallery.length} />
        ) : null}
      </div>
      <DesktopGallery onOpen={onOpen} expanded={desktopExpanded} />
      <MobileGallery onOpen={onOpen} />
      {mounted
        ? createPortal(
            <AnimatePresence>{open !== null ? <Lightbox key="lightbox" index={open} onClose={onClose} onIndex={setOpen} /> : null}</AnimatePresence>,
            document.body,
          )
        : null}
    </Section>
  );
}
