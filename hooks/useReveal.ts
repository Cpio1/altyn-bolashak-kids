"use client";

import { useEffect } from "react";

/**
 * Reveal-on-scroll without hiding content for no-JS users:
 * `.reveal` elements are only hidden when <html> has the `js` class
 * (set by an inline script). Each element animates once.
 */
export function useRevealObserver() {
  useEffect(() => {
    const root = document.documentElement;
    const reveal = (el: Element) => el.classList.add("is-in");

    if (!("IntersectionObserver" in window) || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      document.querySelectorAll(".reveal").forEach(reveal);
      return;
    }

    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            reveal(e.target);
            io.unobserve(e.target);
          }
        }
      },
      { rootMargin: "0px 0px -6% 0px", threshold: 0.01 },
    );

    const scan = (scope: ParentNode) => scope.querySelectorAll(".reveal:not(.is-in)").forEach((el) => io.observe(el));
    scan(document);

    // Content added later (e.g. "show all photos") is picked up too.
    const mo = new MutationObserver((records) => {
      for (const r of records)
        r.addedNodes.forEach((n) => {
          if (n instanceof Element) {
            if (n.matches(".reveal:not(.is-in)")) io.observe(n);
            scan(n);
          }
        });
    });
    mo.observe(document.body, { childList: true, subtree: true });

    // Elements above the current scroll position (e.g. after an anchor jump) are revealed instantly.
    root.classList.add("reveal-ready");
    return () => {
      io.disconnect();
      mo.disconnect();
    };
  }, []);
}
