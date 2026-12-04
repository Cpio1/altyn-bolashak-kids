/**
 * Cartoon figurines for the groups: Балапан (chick), Жұлдыз (star), Қарлығаш (swallow).
 * Brand palette + small golden ram-horn (қошқар мүйіз) accents. Decorative only.
 */
type P = { className?: string; style?: React.CSSProperties };

const base = { "aria-hidden": true, focusable: false } as const;

/** Tiny ram-horn ornament drawn around (0,0), about 16×10 units. */
function Horn({ x, y, s = 1, color = "#F4BE49", w = 2 }: { x: number; y: number; s?: number; color?: string; w?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} fill="none" stroke={color} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round">
      <path d="M0 5V0" />
      <path d="M0 1c-.6-2.6-3-4-5.4-3.4-2.2.6-2.6 3.4-.8 4.4 1.4.8 2.8-.3 2.2-1.4" />
      <path d="M0 1c.6-2.6 3-4 5.4-3.4 2.2.6 2.6 3.4.8 4.4-1.4.8-2.8-.3-2.2-1.4" />
    </g>
  );
}

/** Балапан — a round little chick in a tiny тақия cap. */
export function Chick({ className, style }: P) {
  return (
    <svg {...base} viewBox="0 0 80 80" className={className} style={style} fill="none">
      {/* feet */}
      <path d="M32 70v5m0 0-3.5 2.5M32 75l3.5 2.5M48 70v5m0 0-3.5 2.5M48 75l3.5 2.5" stroke="#E6A92A" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
      {/* body */}
      <ellipse cx="40" cy="49" rx="26" ry="24" fill="#F4BE49" />
      <ellipse cx="40" cy="55" rx="17" ry="14" fill="#FADF9A" />
      {/* wings */}
      <path d="M15 48c-6 2-8 8-5 12 4-1 8-4 9-9z" fill="#E6A92A" />
      <path d="M65 48c6 2 8 8 5 12-4-1-8-4-9-9z" fill="#E6A92A" />
      {/* тақия cap */}
      <path d="M24 30a16 9 0 0 1 32 0z" fill="#159A9C" />
      <path d="M24 30h32" stroke="#0A6466" strokeWidth="2.4" strokeLinecap="round" />
      <Horn x={40} y={24} s={0.75} w={2.2} />
      <circle cx="40" cy="18.5" r="2.6" fill="#E8574F" />
      {/* face */}
      <circle cx="31" cy="42" r="3.4" fill="#234F53" />
      <circle cx="49" cy="42" r="3.4" fill="#234F53" />
      <circle cx="32.2" cy="40.8" r="1.1" fill="#fff" />
      <circle cx="50.2" cy="40.8" r="1.1" fill="#fff" />
      <ellipse cx="25" cy="49" rx="3.6" ry="2.4" fill="#F47C6E" opacity=".55" />
      <ellipse cx="55" cy="49" rx="3.6" ry="2.4" fill="#F47C6E" opacity=".55" />
      <path d="M35 47.5 40 44l5 3.5-5 3.5z" fill="#E8574F" />
    </svg>
  );
}

/** Жұлдыз — a smiling golden star with a teal ram-horn on its forehead. */
export function StarFriend({ className, style }: P) {
  return (
    <svg {...base} viewBox="0 0 80 80" className={className} style={style} fill="none">
      <path
        d="M40 10 50 30.2 72.3 33.5 56.2 49.3 60 71.5 40 61 20 71.5 23.8 49.3 7.7 33.5 30 30.2Z"
        fill="#F4BE49"
        stroke="#F4BE49"
        strokeWidth="7"
        strokeLinejoin="round"
      />
      <path d="M40 16 48 32.4 66 35 53 47.7 56 65.6 40 57.2 24 65.6 27 47.7 14 35 32 32.4Z" fill="#FADF9A" opacity=".55" />
      <Horn x={40} y={31} s={0.8} color="#159A9C" w={2.4} />
      {/* face */}
      <circle cx="33" cy="44" r="3.2" fill="#234F53" />
      <circle cx="47" cy="44" r="3.2" fill="#234F53" />
      <circle cx="34.1" cy="42.9" r="1" fill="#fff" />
      <circle cx="48.1" cy="42.9" r="1" fill="#fff" />
      <path d="M35.5 50.5c2.6 2.6 6.4 2.6 9 0" stroke="#234F53" strokeWidth="2.4" strokeLinecap="round" />
      <ellipse cx="27.5" cy="50" rx="3.4" ry="2.2" fill="#E8574F" opacity=".45" />
      <ellipse cx="52.5" cy="50" rx="3.4" ry="2.2" fill="#E8574F" opacity=".45" />
    </svg>
  );
}

/** Қарлығаш — a cheerful swallow in flight with an ornamented wing. */
export function Swallow({ className, style }: P) {
  return (
    <svg {...base} viewBox="0 0 80 80" className={className} style={style} fill="none">
      {/* forked tail */}
      <path d="M22 46 4 40l9 8-9 8 18-4z" fill="#0A6466" />
      {/* back wing */}
      <path d="M38 38C34 24 40 12 52 6c-1 12-4 23-10 33z" fill="#0A6466" />
      {/* body */}
      <path d="M18 48c4-11 16-17 30-16 10 .6 17 5 20 11-3 9-14 15-27 15-10 0-18-4-23-10z" fill="#0E7E80" />
      {/* white belly */}
      <path d="M26 52c6 4 14 5 22 3 7-2 13-6 16-11-3 11-14 16-25 16-6 0-11-3-13-8z" fill="#FFFFFF" />
      {/* red throat */}
      <path d="M58 44c3 0 6 .5 9 1-1 4-4 6-8 6-2 0-3-1.5-3-3.5S56.5 44 58 44z" fill="#E8574F" />
      {/* beak */}
      <path d="M67 41.5 75 43l-8 2.5z" fill="#E6A92A" />
      {/* eye + cheek */}
      <circle cx="60" cy="39" r="3" fill="#234F53" />
      <circle cx="61" cy="38" r="1" fill="#fff" />
      {/* front wing with golden ornament */}
      <path d="M30 42C22 30 26 16 38 8c3 13 4 24 2 35z" fill="#159A9C" />
      <path d="M32 38c-3-8-1-17 5-24" stroke="#A6DFE0" strokeWidth="1.6" strokeLinecap="round" />
      <Horn x={35} y={30} s={0.62} w={2.4} />
    </svg>
  );
}
