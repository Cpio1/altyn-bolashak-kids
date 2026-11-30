import { cn } from "@/lib/scroll";

/** Logo mark: golden sun-шаңырақ inside a turquoise circle. */
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" aria-hidden="true" focusable="false" className={cn("shrink-0", className)}>
      <circle cx="24" cy="24" r="23" fill="#159A9C" />
      <circle cx="24" cy="24" r="19.5" fill="none" stroke="#F4BE49" strokeWidth="1.6" strokeDasharray="2.2 3.2" />
      <path d="M10 32c3-8 8-13 14-13s11 5 14 13H10Z" fill="#FFF8E7" />
      <path d="M10 32h28" stroke="#F4BE49" strokeWidth="2.6" strokeLinecap="round" />
      <path d="M21.5 32v-4.5a2.5 2.5 0 0 1 5 0V32" fill="#E8574F" />
      <circle cx="24" cy="13" r="4.2" fill="#F4BE49" />
      <g stroke="#F4BE49" strokeWidth="1.8" strokeLinecap="round">
        <path d="M24 5.6v1.6M16.8 9.2l1.1 1.1M31.2 9.2l-1.1 1.1M14.6 15.5h1.6M31.8 15.5h1.6" />
      </g>
      <path d="M15.5 26c2-3 5-4.5 8.5-4.5s6.5 1.5 8.5 4.5" stroke="#159A9C" strokeWidth="1.4" fill="none" strokeLinecap="round" />
    </svg>
  );
}
