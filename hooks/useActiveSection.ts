"use client";

import { useEffect, useState } from "react";
import { getHeaderHeight } from "@/lib/scroll";

/** Highlights the section currently under the header (Intersection Observer). */
export function useActiveSection(ids: readonly string[]) {
  const [active, setActive] = useState<string | null>(null);
  const key = ids.join(",");

  useEffect(() => {
    const list = key.split(",").filter(Boolean);
    const visible = new Map<string, number>();
    let observer: IntersectionObserver | null = null;

    const build = () => {
      observer?.disconnect();
      const header = Math.round(getHeaderHeight());
      // A thin "reading line" just below the header.
      observer = new IntersectionObserver(
        (entries) => {
          for (const e of entries) {
            if (e.isIntersecting) visible.set(e.target.id, e.boundingClientRect.top);
            else visible.delete(e.target.id);
          }
          let current: string | null = null;
          for (const id of list) if (visible.has(id)) current = id;
          setActive(current);
        },
        { rootMargin: `-${header + 8}px 0px -60% 0px`, threshold: 0 },
      );
      for (const id of ["home", ...list]) {
        const el = document.getElementById(id);
        if (el) observer.observe(el);
      }
    };

    build();
    const mq = window.matchMedia("(min-width: 1024px)");
    mq.addEventListener("change", build);
    return () => {
      observer?.disconnect();
      mq.removeEventListener("change", build);
    };
  }, [key]);

  return active;
}
