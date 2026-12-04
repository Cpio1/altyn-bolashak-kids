"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, m } from "framer-motion";
import { ChevronLeft, ChevronRight, Maximize2, X } from "lucide-react";
import { gallery, type GalleryPhoto } from "@/config/content";
import { useLanguage } from "@/i18n/LanguageProvider";
import { useScrollLock } from "@/hooks/useScrollLock";
import { assetPath } from "@/lib/assets";
import { cn } from "@/lib/scroll";
import { Koshkar, Sparkle, Star } from "@/components/decor/Decor";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";

/* ------------------------------------------------------------------ */
/* Layouts                                                             */
/* ------------------------------------------------------------------ */

/**
 * A slot of the page grid: its span, its figured frame and the photo
 * orientation that fits it best (portraits go to tall slots, landscapes to
 * wide ones), so photos are cropped as little as possible.
 */
type Slot = { span: string; shape: string; prefer?: "portrait" | "landscape"; feature?: boolean };

const ARCH = "rounded-[999px_999px_22px_22px]"; // yurt-door arch
const LEAF_A = "rounded-[40px_12px_40px_12px]";
const LEAF_B = "rounded-[12px_40px_12px_40px]";
const CELLS = ["rounded-[12px_30px_12px_12px]", "rounded-[50%_50%_14px_14px]", "rounded-[12px_12px_30px_12px]", "rounded-[24px]"];

const D = {
  big: { span: "col-span-2 row-span-2", shape: LEAF_A, prefer: "landscape", feature: true },
  tall: { span: "row-span-2", shape: ARCH, prefer: "portrait", feature: true },
  wide: { span: "col-span-2", shape: LEAF_B, prefer: "landscape" },
  half: { span: "col-span-2 row-span-3", shape: LEAF_A, feature: true },
  full: { span: "col-span-4 row-span-3", shape: LEAF_A, feature: true },
} satisfies Record<string, Slot>;
const cell = (i: number): Slot => ({ span: "", shape: CELLS[i % CELLS.length] });

/** Desktop: 4 columns × 3 rows, every layout fills all 12 cells. */
const desktopLayouts: Record<number, Slot[]> = {
  1: [D.full],
  2: [D.half, { ...D.half, shape: LEAF_B }],
  3: [D.half, D.big, D.wide],
  4: [D.big, { ...D.big, shape: LEAF_B }, D.wide, { ...D.wide, shape: LEAF_A }],
  5: [D.tall, D.big, D.tall, D.wide, { ...D.wide, shape: LEAF_A }],
  6: [D.tall, D.big, cell(0), cell(2), D.wide, { ...D.wide, shape: LEAF_A }],
  7: [D.big, D.tall, cell(0), cell(2), D.wide, cell(1), cell(3)],
  8: [D.big, cell(0), cell(1), cell(2), cell(3), D.wide, cell(1), cell(0)],
};

/** Mobile / tablet: 2 columns × 2 rows. */
const M = {
  big: { span: "col-span-2 row-span-2", shape: "rounded-[32px_12px_32px_12px]", feature: true },
  tall: { span: "row-span-2", shape: ARCH, prefer: "portrait", feature: true },
} satisfies Record<string, Slot>;
const mobileLayouts: Record<number, Slot[]> = {
  1: [M.big],
  2: [M.tall, M.tall],
  3: [M.tall, cell(0), cell(2)],
  4: [cell(0), cell(1), cell(2), cell(3)],
};

type Tile = { photo: GalleryPhoto; slot: Slot; seq: number };
type Paged = { pages: Tile[][]; seq: GalleryPhoto[] };

const isPortrait = (p: GalleryPhoto) => p.height > p.width;

/** Splits photos into evenly sized pages and fits each photo to the best slot. */
function paginate(photos: GalleryPhoto[], perPage: number, layouts: Record<number, Slot[]>): Paged {
  const count = Math.max(1, Math.ceil(photos.length / perPage));
  const base = Math.floor(photos.length / count);
  const extra = photos.length % count;
  const pages: Tile[][] = [];
  const seq: GalleryPhoto[] = [];
  let from = 0;
  for (let p = 0; p < count; p++) {
    const size = base + (p < extra ? 1 : 0);
    const pool = photos.slice(from, from + size);
    from += size;
    const slots = layouts[size];
    const placed: (GalleryPhoto | undefined)[] = new Array(slots.length);
    const pick = (k: number, want: (ph: GalleryPhoto) => boolean) => {
      const j = pool.findIndex(want);
      if (j >= 0) placed[k] = pool.splice(j, 1)[0];
    };
    slots.forEach((s, k) => s.prefer === "portrait" && pick(k, isPortrait));
    slots.forEach((s, k) => s.prefer === "landscape" && pick(k, (ph) => !isPortrait(ph)));
    slots.forEach((_, k) => {
      if (!placed[k]) placed[k] = pool.shift();
    });
    pages.push(
      slots.map((slot, k) => {
        const photo = placed[k] as GalleryPhoto;
        seq.push(photo);
        return { photo, slot, seq: seq.length - 1 };
      }),
    );
  }
  return { pages, seq };
}

const desktop = paginate(gallery, 8, desktopLayouts);
const mobile = paginate(gallery, 4, mobileLayouts);
type Mode = "d" | "m";
const byMode: Record<Mode, Paged> = { d: desktop, m: mobile };
const pageOf = (mode: Mode, seq: number) => byMode[mode].pages.findIndex((pg) => pg.some((tl) => tl.seq === seq));

/** Warms the browser cache so page flips and lightbox swipes never flash. */
function preload(urls: string[]) {
  for (const u of urls) {
    const img = new window.Image();
    img.decoding = "async";
    img.src = assetPath(u);
  }
}

/* ------------------------------------------------------------------ */
/* Tiles & pager                                                       */
/* ------------------------------------------------------------------ */

function Thumb({ tile, mode, onOpen, sizes }: { tile: Tile; mode: Mode; onOpen: (mode: Mode, seq: number, el: HTMLElement) => void; sizes: string }) {
  const { t, lang } = useLanguage();
  const [failed, setFailed] = useState(false);
  const { photo, slot } = tile;
  return (
    <button
      type="button"
      data-gallery={`${mode}-${tile.seq}`}
      onClick={(e) => onOpen(mode, tile.seq, e.currentTarget)}
      aria-label={`${t.gallery.open}: ${photo.alt[lang]}`}
      className={cn(
        "group relative block h-full w-full bg-white p-[5px] shadow-soft ring-1 ring-teal-100 transition-[box-shadow,transform] duration-300 hover:ring-2 hover:ring-gold-400 focus-visible:ring-4 focus-visible:ring-gold-400 active:scale-[0.98]",
        slot.shape,
      )}
    >
      <span className="relative block h-full w-full overflow-hidden rounded-[inherit] bg-teal-50">
        {failed ? null : (
          <Image
            src={assetPath(photo.thumb ?? photo.src)}
            alt=""
            fill
            sizes={sizes}
            loading="lazy"
            onError={() => setFailed(true)}
            className="transition-transform duration-700 ease-[var(--ease-soft)] group-hover:scale-[1.06]"
            style={{ objectFit: "cover", objectPosition: photo.position ?? "center" }}
          />
        )}
        {/* stitched felt (киіз) edge */}
        <span aria-hidden="true" className="pointer-events-none absolute inset-[5px] rounded-[inherit] border-[1.5px] border-dashed border-white/75" />
        <span aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-ink/45 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
        <span aria-hidden="true" className="absolute right-3 bottom-3 grid h-9 w-9 scale-75 place-items-center rounded-full bg-white/95 text-teal-700 opacity-0 transition-all duration-300 group-hover:scale-100 group-hover:opacity-100">
          <Maximize2 className="h-4 w-4" />
        </span>
        {photo.category ? (
          <span aria-hidden="true" className="absolute bottom-3 left-3 max-w-[calc(100%-1.5rem)] truncate rounded-full bg-white/90 px-2.5 py-0.5 text-[0.72rem] font-bold text-teal-700">
            {t.gallery.categories[photo.category]}
          </span>
        ) : null}
      </span>
      {slot.feature ? (
        <span aria-hidden="true" className="absolute -top-2.5 left-1/2 grid h-5 -translate-x-1/2 place-items-center rounded-full bg-white px-2 shadow-[0_2px_6px_-2px_rgb(35_79_83/0.35)]">
          <Koshkar className="h-3 w-5 text-gold-500" />
        </span>
      ) : null}
    </button>
  );
}

function Pager({ page, total, onPage, className }: { page: number; total: number; onPage: (p: number) => void; className?: string }) {
  const { t } = useLanguage();
  const btn =
    "grid h-11 w-11 shrink-0 place-items-center rounded-full bg-white text-teal-700 ring-2 ring-teal-100 shadow-[0_4px_0_0_#cfeeee] transition-transform active:translate-y-1 active:shadow-none disabled:cursor-not-allowed disabled:opacity-40 disabled:active:translate-y-0";
  return (
    <div className={cn("flex items-center gap-1.5", className)}>
      <button type="button" className={btn} onClick={() => onPage(page - 1)} disabled={page === 0} aria-label={t.gallery.prevPage}>
        <ChevronLeft className="h-5 w-5" aria-hidden="true" />
      </button>
      <ul className="flex items-center">
        {Array.from({ length: total }, (_, i) => (
          <li key={i}>
            <button
              type="button"
              onClick={() => onPage(i)}
              aria-label={t.gallery.toPage(i + 1)}
              aria-current={i === page ? "page" : undefined}
              className="grid h-11 w-7 place-items-center"
            >
              <span
                aria-hidden="true"
                className={cn(
                  "block transition-all duration-300 ease-[var(--ease-bounce)]",
                  i === page ? "h-2.5 w-5 rounded-full bg-gold-400" : "h-2 w-2 rotate-45 rounded-[2px] bg-teal-200",
                )}
              />
            </button>
          </li>
        ))}
      </ul>
      <button type="button" className={btn} onClick={() => onPage(page + 1)} disabled={page === total - 1} aria-label={t.gallery.nextPage}>
        <ChevronRight className="h-5 w-5" aria-hidden="true" />
      </button>
      <span className="sr-only" aria-live="polite">
        {t.gallery.page(page + 1, total)}
      </span>
    </div>
  );
}

const pageMotion = {
  enter: (dir: number) => ({ opacity: 0, x: dir * 28 }),
  center: { opacity: 1, x: 0 },
  exit: (dir: number) => ({ opacity: 0, x: dir * -28 }),
};

function PageGrid({ mode, page, dir, onOpen, className, sizes }: { mode: Mode; page: number; dir: number; onOpen: (mode: Mode, seq: number, el: HTMLElement) => void; className: string; sizes: string }) {
  return (
    <AnimatePresence mode="wait" initial={false} custom={dir}>
      <m.ul
        key={page}
        custom={dir}
        variants={pageMotion}
        initial="enter"
        animate="center"
        exit="exit"
        transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
        className={className}
      >
        {byMode[mode].pages[page].map((tile) => (
          <li key={tile.photo.src} className={cn("min-h-0 min-w-0", tile.slot.span)}>
            <Thumb tile={tile} mode={mode} onOpen={onOpen} sizes={sizes} />
          </li>
        ))}
      </m.ul>
    </AnimatePresence>
  );
}

/* ------------------------------------------------------------------ */
/* Lightbox                                                            */
/* ------------------------------------------------------------------ */

function Lightbox({ photos, index, onClose, onIndex }: { photos: GalleryPhoto[]; index: number; onClose: () => void; onIndex: (i: number) => void }) {
  const { t, lang } = useLanguage();
  const total = photos.length;
  const photo = photos[index];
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

  // Neighbours are fetched in advance → swiping never shows an empty frame.
  useEffect(() => {
    if (total > 1) preload([photos[(index + 1) % total].src, photos[(index - 1 + total) % total].src]);
  }, [index, photos, total]);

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

      <div className="relative flex min-h-0 flex-1 items-center justify-center overflow-hidden px-2 sm:px-16">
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

/* ------------------------------------------------------------------ */

const noopSubscribe = () => () => {};

/** Horizontal swipe on the mobile grid flips pages. */
function useSwipe(onSwipe: (d: number) => void) {
  const start = useRef<{ x: number; y: number } | null>(null);
  return {
    onTouchStart: (e: React.TouchEvent) => {
      start.current = { x: e.touches[0].clientX, y: e.touches[0].clientY };
    },
    onTouchEnd: (e: React.TouchEvent) => {
      const s = start.current;
      start.current = null;
      if (!s) return;
      const dx = e.changedTouches[0].clientX - s.x;
      const dy = e.changedTouches[0].clientY - s.y;
      if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.3) onSwipe(dx < 0 ? 1 : -1);
    },
  };
}

export function Gallery() {
  const { t } = useLanguage();
  const [pages, setPages] = useState<Record<Mode, number>>({ d: 0, m: 0 });
  const [dirs, setDirs] = useState<Record<Mode, number>>({ d: 1, m: 1 });
  const [open, setOpen] = useState<{ mode: Mode; index: number } | null>(null);
  const mounted = useSyncExternalStore(noopSubscribe, () => true, () => false);
  const sentinel = useRef<HTMLDivElement>(null);

  const flip = useCallback(
    (mode: Mode, next: number) => {
      const target = Math.min(Math.max(next, 0), byMode[mode].pages.length - 1);
      if (target === pages[mode]) return;
      setDirs((d) => ({ ...d, [mode]: target > pages[mode] ? 1 : -1 }));
      setPages((cur) => ({ ...cur, [mode]: target }));
    },
    [pages],
  );
  const swipe = useSwipe((d) => flip("m", pages.m + d));

  // Fetch every preview shortly before the gallery scrolls into view.
  useEffect(() => {
    const el = sentinel.current;
    if (!el || gallery.length === 0) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        io.disconnect();
        preload(gallery.map((p) => p.thumb ?? p.src));
      },
      { rootMargin: "600px 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const onOpen = useCallback((mode: Mode, index: number) => setOpen({ mode, index }), []);
  const onClose = useCallback(() => {
    if (!open) return;
    const { mode, index } = open;
    setOpen(null);
    // Show the page with the last viewed photo and return focus to it.
    flip(mode, pageOf(mode, index));
    requestAnimationFrame(() =>
      requestAnimationFrame(() => {
        const el = document.querySelector<HTMLElement>(`[data-gallery="${mode}-${index}"]`);
        el?.focus({ preventScroll: true });
      }),
    );
  }, [open, flip]);

  if (gallery.length === 0) return null;

  const dTotal = desktop.pages.length;
  const mTotal = mobile.pages.length;

  return (
    <Section
      id="gallery"
      bg="#FFFFFF"
      decor={
        <>
          <Sparkle className="anim-twinkle absolute top-14 right-[6%] h-5 w-5" color="#F4BE49" />
          <Star className="anim-twinkle absolute top-24 left-[44%] hidden h-4 w-4 lg:block" color="#159A9C" />
        </>
      }
    >
      <div ref={sentinel} className="flex items-end justify-between gap-4">
        <SectionHeading id="gallery" eyebrow={t.gallery.eyebrow} title={t.gallery.title} tone="teal" />
        {dTotal > 1 ? <Pager className="hidden shrink-0 lg:flex" page={pages.d} total={dTotal} onPage={(p) => flip("d", p)} /> : null}
      </div>

      <Reveal variant="up" delay={80}>
        {/* Desktop: 4 × 3 figured bento, rows sized so title + grid fit under the header */}
        <div className="mt-6 hidden lg:block">
          <PageGrid
            mode="d"
            page={pages.d}
            dir={dirs.d}
            onOpen={onOpen}
            sizes="(min-width: 1280px) 600px, 50vw"
            className="grid grid-flow-dense grid-cols-4 grid-rows-[repeat(3,clamp(120px,min(14vw,calc((100svh-var(--header-h)-18.75rem)/3)),210px))] gap-3 xl:gap-4"
          />
        </div>

        {/* Mobile / tablet: 2 × 2 pages, swipe or use the pager */}
        <div className="mt-5 lg:hidden" {...swipe}>
          <PageGrid
            mode="m"
            page={pages.m}
            dir={dirs.m}
            onOpen={onOpen}
            sizes="(min-width: 640px) 340px, 50vw"
            className="mx-auto grid max-w-2xl touch-pan-y grid-cols-2 grid-rows-[repeat(2,max(104px,min(calc((min(100vw-2*var(--page-x),42rem)-10px)/2),calc((100svh-var(--header-h)-17rem)/2))))] gap-2.5"
          />
          {mTotal > 1 ? <Pager className="mt-4 justify-center" page={pages.m} total={mTotal} onPage={(p) => flip("m", p)} /> : null}
        </div>
      </Reveal>

      {mounted
        ? createPortal(
            <AnimatePresence>
              {open !== null ? (
                <Lightbox key="lightbox" photos={byMode[open.mode].seq} index={open.index} onClose={onClose} onIndex={(i) => setOpen((o) => (o ? { ...o, index: i } : o))} />
              ) : null}
            </AnimatePresence>,
            document.body,
          )
        : null}
    </Section>
  );
}
