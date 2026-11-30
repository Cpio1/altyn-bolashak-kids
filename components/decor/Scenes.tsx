import { useId } from "react";

/**
 * Illustrated placeholders shown instead of photos until real photos
 * of the kindergarten are added in config/content.ts.
 * They are clearly illustrations (not fake photos).
 */

export function HeroScene({ className, label }: { className?: string; label: string }) {
  const uid = useId().replace(/:/g, "");
  const sky = `sky-${uid}`;
  const hill = `hill-${uid}`;
  return (
    <svg viewBox="0 0 400 440" preserveAspectRatio="xMidYMid slice" role="img" aria-label={label} className={className}>
      <defs>
        <linearGradient id={sky} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#BFE9F0" />
          <stop offset=".65" stopColor="#E6F7F9" />
          <stop offset="1" stopColor="#FFF4D6" />
        </linearGradient>
        <linearGradient id={hill} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#A6D8B4" />
          <stop offset="1" stopColor="#7DBE92" />
        </linearGradient>
      </defs>
      <rect width="400" height="440" fill={`url(#${sky})`} />

      {/* sun with rays */}
      <g transform="translate(318 86)">
        <circle r="62" fill="#F4BE49" opacity=".18" />
        <circle r="44" fill="#F4BE49" opacity=".28" />
        <circle r="28" fill="#F4BE49" />
        <circle cx="-8" cy="-9" r="9" fill="#FFE39A" opacity=".8" />
      </g>

      {/* rainbow */}
      <g fill="none" strokeLinecap="round" opacity=".9" transform="translate(-30 150)">
        <path d="M20 160a110 110 0 0 1 220 0" stroke="#E8574F" strokeWidth="12" opacity=".55" />
        <path d="M34 160a96 96 0 0 1 192 0" stroke="#F4BE49" strokeWidth="12" opacity=".65" />
        <path d="M48 160a82 82 0 0 1 164 0" stroke="#91C9A3" strokeWidth="12" opacity=".75" />
        <path d="M62 160a68 68 0 0 1 136 0" stroke="#159A9C" strokeWidth="12" opacity=".5" />
      </g>

      {/* clouds */}
      <g fill="#fff">
        <path d="M60 104h70a16 16 0 0 0 0-32 24 24 0 0 0-44-6 16 16 0 0 0-26 14 12 12 0 0 0 0 24Z" />
        <path d="M228 150h56a12 12 0 0 0 0-24 18 18 0 0 0-33-5 12 12 0 0 0-23 10 10 10 0 0 0 0 19Z" opacity=".9" />
      </g>

      {/* birds */}
      <g fill="none" stroke="#234F53" strokeWidth="3" strokeLinecap="round" opacity=".55">
        <path d="M168 70c5-6 10-6 15 0 5-6 10-6 15 0" />
        <path d="M206 92c4-4.5 7.5-4.5 11 0 4-4.5 7.5-4.5 11 0" />
      </g>

      {/* mountains far */}
      <path d="M0 290l60-62 46 40 58-74 70 82 50-46 66 60 50-30v60H0Z" fill="#CFEDEF" />
      <path d="M164 194l20 24-10-2-10 10-8-8-10 4Z" fill="#fff" opacity=".8" />

      {/* hills */}
      <path d="M0 318c70-46 150-52 230-26s120 20 170-6v154H0Z" fill={`url(#${hill})`} />
      <path d="M0 372c90-30 180-30 260-6s110 10 140-6v80H0Z" fill="#91C9A3" />

      {/* yurt */}
      <g transform="translate(120 228) scale(2.2)">
        <ellipse cx="36" cy="56" rx="38" ry="4" fill="#234F53" opacity=".12" />
        <path d="M8 28h56v24a2 2 0 0 1-2 2H10a2 2 0 0 1-2-2V28Z" fill="#FFF8E7" />
        <path d="M8 28C14 14 24 6 36 6s22 8 28 22H8Z" fill="#159A9C" />
        <path d="M30 6.6a10 4 0 0 1 12 0L36 3l-6 3.6Z" fill="#F4BE49" />
        <path d="M8 34h56" stroke="#F4BE49" strokeWidth="4" />
        <g fill="#E8574F">
          <path d="M13 34l3 3 3-3-3-3zM25 34l3 3 3-3-3-3zM41 34l3 3 3-3-3-3zM53 34l3 3 3-3-3-3z" />
        </g>
        <path d="M29 54V43a7 7 0 0 1 14 0v11H29Z" fill="#E8574F" />
        <path d="M36 37v17" stroke="#B8382F" strokeWidth="1.6" />
        <path d="M18 18c5-5 11-8 18-8M54 18c-5-5-11-8-18-8" stroke="#fff" strokeOpacity=".45" strokeWidth="2" fill="none" strokeLinecap="round" />
      </g>

      {/* little tree */}
      <g transform="translate(318 262)">
        <rect x="-4" y="20" width="8" height="34" rx="3" fill="#8A5527" />
        <circle cy="10" r="26" fill="#6FB585" />
        <circle cx="-10" cy="2" r="10" fill="#91C9A3" />
        <circle cx="6" cy="-4" r="4" fill="#E8574F" />
        <circle cx="12" cy="14" r="4" fill="#E8574F" />
        <circle cx="-8" cy="20" r="4" fill="#E8574F" />
      </g>

      {/* tulips */}
      {[
        [40, 392, 1],
        [70, 404, 0.8],
        [340, 398, 0.9],
        [366, 384, 1],
      ].map(([x, y, s], i) => (
        <g key={i} transform={`translate(${x} ${y}) scale(${s})`}>
          <path d="M0 0v-26" stroke="#3E8E5E" strokeWidth="3" strokeLinecap="round" />
          <path d="M0-8c-5-1-9-5-10-10 5 1 9 4 10 10Z" fill="#6FB585" />
          <path d="M-9-40c3 1 5 3 6 6l3-10 3 10c1-3 3-5 6-6 1 9-2 15-9 15s-10-6-9-15Z" fill={i % 2 ? "#F4BE49" : "#E8574F"} />
        </g>
      ))}

      {/* ornament band at bottom */}
      <g fill="none" stroke="#F4BE49" strokeWidth="3" strokeLinecap="round" transform="translate(0 424)">
        <path d="M0 6h400" opacity=".7" />
      </g>
    </svg>
  );
}

/** Calm "about us" illustration: open book, rainbow, stars, playful blocks. */
export function AboutScene({ className, label }: { className?: string; label: string }) {
  const uid = useId().replace(/:/g, "");
  const bg = `about-bg-${uid}`;
  return (
    <svg viewBox="0 0 400 400" preserveAspectRatio="xMidYMid slice" role="img" aria-label={label} className={className}>
      <defs>
        <linearGradient id={bg} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#FFF1CC" />
          <stop offset="1" stopColor="#DDF4F8" />
        </linearGradient>
      </defs>
      <rect width="400" height="400" fill={`url(#${bg})`} />
      <circle cx="200" cy="210" r="150" fill="#fff" opacity=".55" />

      {/* rainbow */}
      <g fill="none" strokeLinecap="round" transform="translate(80 70)">
        <path d="M0 120a120 120 0 0 1 240 0" stroke="#E8574F" strokeWidth="16" />
        <path d="M20 120a100 100 0 0 1 200 0" stroke="#F4BE49" strokeWidth="16" />
        <path d="M40 120a80 80 0 0 1 160 0" stroke="#91C9A3" strokeWidth="16" />
        <path d="M60 120a60 60 0 0 1 120 0" stroke="#159A9C" strokeWidth="16" />
      </g>
      {/* clouds at rainbow ends */}
      <g fill="#fff">
        <path d="M52 206h68a15 15 0 0 0 0-30 22 22 0 0 0-41-5 15 15 0 0 0-27 13 11 11 0 0 0 0 22Z" />
        <path d="M282 206h68a15 15 0 0 0 0-30 22 22 0 0 0-41-5 15 15 0 0 0-27 13 11 11 0 0 0 0 22Z" />
      </g>

      {/* open book */}
      <g transform="translate(110 236)">
        <path d="M90 22C64 4 28 2 0 10v86c28-8 64-6 90 12Z" fill="#fff" stroke="#234F53" strokeWidth="4" strokeLinejoin="round" />
        <path d="M90 22c26-18 62-20 90-12v86c-28-8-64-6-90 12Z" fill="#fff" stroke="#234F53" strokeWidth="4" strokeLinejoin="round" />
        <path d="M90 22v86" stroke="#234F53" strokeWidth="4" />
        <g stroke="#159A9C" strokeWidth="4" strokeLinecap="round" opacity=".7">
          <path d="M18 32c18-4 38-3 56 4M18 50c18-4 38-3 56 4M18 68c18-4 38-3 56 4" />
        </g>
        <g fill="none" stroke="#F4BE49" strokeWidth="4" strokeLinecap="round">
          <path d="M135 70V54" />
          <path d="M135 56c-3-8-10-11-15-8-4 3-2 9 2.5 8" />
          <path d="M135 56c3-8 10-11 15-8 4 3 2 9-2.5 8" />
        </g>
      </g>

      {/* blocks */}
      <g transform="translate(36 290)">
        <rect width="46" height="46" rx="8" fill="#F4BE49" />
        <text x="23" y="33" textAnchor="middle" fontFamily="Nunito Variable, Nunito, sans-serif" fontWeight="900" fontSize="28" fill="#234F53">Ә</text>
        <rect x="14" y="-44" width="40" height="40" rx="8" fill="#159A9C" transform="rotate(-8 34 -24)" />
        <text x="34" y="-14" textAnchor="middle" fontFamily="Nunito Variable, Nunito, sans-serif" fontWeight="900" fontSize="24" fill="#fff" transform="rotate(-8 34 -24)">Қ</text>
      </g>
      <g transform="translate(318 298)">
        <rect width="46" height="46" rx="8" fill="#E8574F" transform="rotate(6 23 23)" />
        <text x="23" y="33" textAnchor="middle" fontFamily="Nunito Variable, Nunito, sans-serif" fontWeight="900" fontSize="28" fill="#fff" transform="rotate(6 23 23)">Ө</text>
      </g>

      {/* stars */}
      <g fill="#F4BE49">
        <path d="M200 26l4 9 10 1-7.5 6.5 2.5 9.5-9-5-9 5 2.5-9.5L186 36l10-1Z" />
        <path d="M60 60l3 6 7 1-5 4.5 1.5 6.5-6.5-3.5-6.5 3.5 1.5-6.5-5-4.5 7-1Z" opacity=".8" />
        <path d="M340 70l3 6 7 1-5 4.5 1.5 6.5-6.5-3.5-6.5 3.5 1.5-6.5-5-4.5 7-1Z" opacity=".8" />
      </g>
    </svg>
  );
}
