/** Current fixed-header height, read from the CSS variable (differs on mobile / desktop). */
export function getHeaderHeight(): number {
  if (typeof window === "undefined") return 64;
  const v = parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--header-h"));
  return Number.isFinite(v) ? v : 64;
}

export function prefersReducedMotion(): boolean {
  return typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/**
 * Scrolls so the section starts exactly below the fixed header.
 * Works after the mobile menu releases its scroll lock.
 */
export function scrollToSection(id: string) {
  const behavior: ScrollBehavior = prefersReducedMotion() ? "auto" : "smooth";
  if (id === "home") {
    window.scrollTo({ top: 0, behavior });
  } else {
    const el = document.getElementById(id);
    if (!el) return;
    const top = el.getBoundingClientRect().top + window.scrollY - getHeaderHeight();
    window.scrollTo({ top: Math.max(0, Math.round(top)), behavior });
  }
  const url = id === "home" ? window.location.pathname + window.location.search : `#${id}`;
  window.history.replaceState(null, "", url);
}

export function cn(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(" ");
}
