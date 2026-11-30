"use client";

import { useEffect } from "react";

let locks = 0;

/** Locks background scroll while `active` (mobile menu, lightbox). */
export function useScrollLock(active: boolean) {
  useEffect(() => {
    if (!active) return;
    const root = document.documentElement;
    const body = document.body;
    if (locks === 0) {
      const scrollbar = window.innerWidth - root.clientWidth;
      root.style.overflow = "hidden";
      body.style.overflow = "hidden";
      if (scrollbar > 0) body.style.paddingRight = `${scrollbar}px`;
      root.style.setProperty("--scrollbar-comp", `${scrollbar}px`);
    }
    locks += 1;
    return () => {
      locks -= 1;
      if (locks === 0) {
        root.style.overflow = "";
        body.style.overflow = "";
        body.style.paddingRight = "";
        root.style.setProperty("--scrollbar-comp", "0px");
      }
    };
  }, [active]);
}
