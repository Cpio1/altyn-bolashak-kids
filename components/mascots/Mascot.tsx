import { cn } from "@/lib/scroll";

type Props = {
  variant: "boy" | "girl";
  className?: string;
  /** Waving arm (secondary action). */
  wave?: boolean;
};

const SKIN = "#F6D2B4";
const SKIN_SHADE = "#EDBF9C";
const CHEEK = "#F49C97";
const EYE = "#2B2422";

function Face() {
  return (
    <g>
      <ellipse cx="49.5" cy="56" rx="3.3" ry="4" fill={EYE} />
      <ellipse cx="70.5" cy="56" rx="3.3" ry="4" fill={EYE} />
      <circle cx="50.7" cy="54.6" r="1.2" fill="#fff" />
      <circle cx="71.7" cy="54.6" r="1.2" fill="#fff" />
      <ellipse cx="44" cy="64" rx="4.6" ry="3" fill={CHEEK} opacity=".55" />
      <ellipse cx="76" cy="64" rx="4.6" ry="3" fill={CHEEK} opacity=".55" />
      <path d="M54.5 65.5c3 3.4 8 3.4 11 0" stroke="#9C4A3A" strokeWidth="2.4" strokeLinecap="round" fill="none" />
    </g>
  );
}

function Girl({ wave }: { wave?: boolean }) {
  return (
    <>
      {/* braids (behind) */}
      <g fill="#3B2A25">
        <path d="M33 54c-4 10-4 24 0 36h7c-2-12-2-24 1-34Z" />
        <path d="M87 54c4 10 4 24 0 36h-7c2-12 2-24-1-34Z" />
      </g>
      <g fill="#F4BE49">
        <rect x="31.5" y="88" width="10" height="4" rx="2" />
        <rect x="78.5" y="88" width="10" height="4" rx="2" />
      </g>
      <g stroke="#E8574F" strokeWidth="2.4" strokeLinecap="round">
        <path d="M34 93l-1.5 6M37 93v6.5M40 93l1.5 6M80 93l-1.5 6M83 93v6.5M86 93l1.5 6" />
      </g>

      {/* boots */}
      <rect x="45" y="139" width="12" height="12" rx="4" fill="#B8382F" />
      <rect x="63" y="139" width="12" height="12" rx="4" fill="#B8382F" />

      {/* left arm */}
      <path d="M47 90c-6 6-9 14-10 22" stroke="#159A9C" strokeWidth="9" strokeLinecap="round" fill="none" />
      <circle cx="37" cy="115" r="5" fill={SKIN} />

      {/* dress */}
      <path d="M47 84c8-3 18-3 26 0l13 54c-17 5-35 5-52 0L47 84Z" fill="#159A9C" />
      <path d="M36 132c16 5 32 5 48 0" stroke="#F4BE49" strokeWidth="4.5" strokeLinecap="round" fill="none" />
      <g fill="#FFF8E7">
        <circle cx="46" cy="125" r="1.6" />
        <circle cx="60" cy="127" r="1.6" />
        <circle cx="74" cy="125" r="1.6" />
      </g>
      {/* камзол */}
      <path d="M47 84c8-3 18-3 26 0l3 24c-11 3-21 3-32 0l3-24Z" fill="#E8574F" />
      <path d="M44 108c11 3 21 3 32 0" stroke="#F4BE49" strokeWidth="3" strokeLinecap="round" fill="none" />
      <path d="M60 85v22" stroke="#F4BE49" strokeWidth="2" />
      <g fill="none" stroke="#F4BE49" strokeWidth="1.8" strokeLinecap="round">
        <path d="M52 99c-1-3-4-4-6-2.5-1.5 1.5 0 3.5 1.6 2.6" />
        <path d="M68 99c1-3 4-4 6-2.5 1.5 1.5 0 3.5-1.6 2.6" />
      </g>

      {/* neck */}
      <rect x="55" y="76" width="10" height="9" rx="3" fill={SKIN_SHADE} />

      {/* right arm (waving) */}
      <g className={wave ? "mascot-wave" : undefined} style={{ transformOrigin: "73px 89px" }}>
        <path d="M73 89c6-3 11-9 14-17" stroke="#159A9C" strokeWidth="9" strokeLinecap="round" fill="none" />
        <circle cx="88" cy="68" r="5.2" fill={SKIN} />
      </g>

      {/* head */}
      <circle cx="60" cy="52" r="27" fill={SKIN} />
      <path d="M33 51c0-15 12-26 27-26s27 11 27 26c-8-7-17-10-27-10s-19 3-27 10Z" fill="#3B2A25" />
      <path d="M60 41c-3 4-8 6-13 6" stroke="#2A1D19" strokeWidth="1.6" strokeLinecap="round" fill="none" opacity=".6" />
      <Face />

      {/* тақия with үкі feathers */}
      <path d="M41 33c3-11 11-17 19-17s16 6 19 17c-12-4-26-4-38 0Z" fill="#E8574F" />
      <path d="M41 33c12-4 26-4 38 0" stroke="#F4BE49" strokeWidth="3.6" strokeLinecap="round" fill="none" />
      <path d="M53 25l3-3 3 3-3 3zM61 25l3-3 3 3-3 3z" fill="#F4BE49" />
      <g fill="#fff" stroke="#D9E8EA" strokeWidth="1">
        <ellipse cx="60" cy="12" rx="4.5" ry="6" />
        <ellipse cx="55" cy="10" rx="3.4" ry="5" transform="rotate(-25 55 10)" />
        <ellipse cx="65" cy="10" rx="3.4" ry="5" transform="rotate(25 65 10)" />
      </g>
    </>
  );
}

function Boy({ wave }: { wave?: boolean }) {
  return (
    <>
      {/* legs + boots */}
      <rect x="48" y="124" width="10" height="18" rx="3" fill="#234F53" />
      <rect x="62" y="124" width="10" height="18" rx="3" fill="#234F53" />
      <path d="M45 140h13v8a3 3 0 0 1-3 3h-8a4 4 0 0 1-4-4 7 7 0 0 1 2-7Z" fill="#8A5527" />
      <path d="M75 140H62v8a3 3 0 0 0 3 3h8a4 4 0 0 0 4-4 7 7 0 0 0-2-7Z" fill="#8A5527" />

      {/* left arm */}
      <path d="M46 90c-5 6-8 13-9 21" stroke="#1F7F8F" strokeWidth="9.5" strokeLinecap="round" fill="none" />
      <path d="M37.5 108.5l-1 4" stroke="#F4BE49" strokeWidth="9.5" strokeLinecap="butt" />
      <circle cx="36.5" cy="116" r="5" fill={SKIN} />

      {/* шапан */}
      <path d="M46 84c9-3 19-3 28 0l8 44c-14 4-30 4-44 0l8-44Z" fill="#1F7F8F" />
      <path d="M54 83l6 16 6-16" fill="#FFF8E7" />
      <path d="M54 83l5 45M66 83l-5 45" stroke="#F4BE49" strokeWidth="3" strokeLinecap="round" />
      <path d="M38.5 124.5c14 4 29 4 43 0" stroke="#F4BE49" strokeWidth="3.6" strokeLinecap="round" fill="none" />
      <rect x="42" y="103" width="36" height="6" rx="3" fill="#E8574F" />
      <rect x="56.5" y="102" width="7" height="8" rx="2" fill="#F4BE49" />
      <g fill="none" stroke="#F4BE49" strokeWidth="1.6" strokeLinecap="round">
        <path d="M49 117c-1-3-4-3.6-5.5-2-1.2 1.4.2 3.2 1.6 2.3" />
        <path d="M71 117c1-3 4-3.6 5.5-2 1.2 1.4-.2 3.2-1.6 2.3" />
      </g>

      {/* neck */}
      <rect x="55" y="76" width="10" height="9" rx="3" fill={SKIN_SHADE} />

      {/* right arm (waving) */}
      <g className={wave ? "mascot-wave" : undefined} style={{ transformOrigin: "74px 89px" }}>
        <path d="M74 89c6-3 11-9 14-17" stroke="#1F7F8F" strokeWidth="9.5" strokeLinecap="round" fill="none" />
        <path d="M85.5 75.5l1.6-3.6" stroke="#F4BE49" strokeWidth="9.5" />
        <circle cx="89" cy="68" r="5.2" fill={SKIN} />
      </g>

      {/* ears + head */}
      <circle cx="33.5" cy="56" r="5" fill={SKIN_SHADE} />
      <circle cx="86.5" cy="56" r="5" fill={SKIN_SHADE} />
      <circle cx="60" cy="52" r="27" fill={SKIN} />
      <path d="M34 48c1-13 12-22 26-22s25 9 26 22c-5-5-11-7-17-7l-4 4-3-4c-9 0-18 2-28 7Z" fill="#2E211C" />
      <Face />

      {/* тақия */}
      <path d="M38 37c1-14 10-23 22-23s21 9 22 23c-14-5-30-5-44 0Z" fill="#234F53" />
      <path d="M38 37c14-5 30-5 44 0" stroke="#F4BE49" strokeWidth="3.6" strokeLinecap="round" fill="none" />
      <g fill="none" stroke="#F4BE49" strokeWidth="1.8" strokeLinecap="round">
        <path d="M60 30v-6" />
        <path d="M60 25c-1.5-3.5-5-4.5-7-2.6-1.6 1.6-.2 4 1.8 3" />
        <path d="M60 25c1.5-3.5 5-4.5 7-2.6 1.6 1.6.2 4-1.8 3" />
      </g>
      <circle cx="60" cy="14" r="2.6" fill="#E8574F" />
    </>
  );
}

/**
 * Cute mascot kid in a modern Kazakh national costume.
 * Pure inline SVG → transparent background, never "pops in" after load.
 */
export function Mascot({ variant, className, wave = true }: Props) {
  return (
    <svg
      viewBox="0 0 120 160"
      role="presentation"
      aria-hidden="true"
      focusable="false"
      className={cn("mascot pointer-events-none select-none", className)}
    >
      <ellipse cx="60" cy="153" rx="27" ry="4" fill="#234F53" opacity=".12" />
      {variant === "girl" ? <Girl wave={wave} /> : <Boy wave={wave} />}
    </svg>
  );
}
