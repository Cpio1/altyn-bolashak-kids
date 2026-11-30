"use client";

import { LazyMotion, MotionConfig, domAnimation } from "framer-motion";
import { LanguageProvider } from "@/i18n/LanguageProvider";
import { useRevealObserver } from "@/hooks/useReveal";

function RevealRoot() {
  useRevealObserver();
  return null;
}

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <LanguageProvider>
      {/* `domAnimation` keeps the motion bundle small; `reducedMotion="user"` honours OS settings. */}
      <LazyMotion features={domAnimation} strict>
        <MotionConfig reducedMotion="user">
          <RevealRoot />
          {children}
        </MotionConfig>
      </LazyMotion>
    </LanguageProvider>
  );
}
