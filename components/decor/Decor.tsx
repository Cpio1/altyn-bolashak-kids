import { useId } from "react";

/**
 * Small hand-made SVG decorations in the "modern qazaqi" style.
 * All are decorative (aria-hidden) and sized by the `className` prop.
 */
type P = { className?: string; style?: React.CSSProperties };

const base = { "aria-hidden": true, focusable: false } as const;

/** Қошқар мүйіз — ram-horn ornament (symmetrical double spiral). */
export function Koshkar({ className, style, color = "currentColor" }: P & { color?: string }) {
  return (
    <svg {...base} viewBox="0 0 64 40" className={className} style={style} fill="none">
      <g stroke={color} strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M32 38V20" />
        <path d="M32 22c-2-8-9-13-17-11-7 2-9 11-3 15 5 3 10-1 8-5-1.5-3-5-2.5-5.5 0" />
        <path d="M32 22c2-8 9-13 17-11 7 2 9 11 3 15-5 3-10-1-8-5 1.5-3 5-2.5 5.5 0" />
        <path d="M32 12V3" />
        <path d="M27 6.5 32 2.5l5 4" />
      </g>
    </svg>
  );
}

/** Horizontal ornament band built from repeating ram-horn motifs. */
export function OrnamentBand({ className, color = "currentColor" }: P & { color?: string }) {
  const id = `orn-${useId().replace(/:/g, "")}`;
  return (
    <svg {...base} className={className} preserveAspectRatio="xMidYMid slice" viewBox="0 0 240 20">
      <defs>
        <pattern id={id} width="40" height="20" patternUnits="userSpaceOnUse">
          <g fill="none" stroke={color} strokeWidth="2" strokeLinecap="round">
            <path d="M20 18v-7" />
            <path d="M20 12c-1-4-5-6-9-5-3.5 1-4 5.5-1 7 2.5 1.2 5-.5 4-2.5" />
            <path d="M20 12c1-4 5-6 9-5 3.5 1 4 5.5 1 7-2.5 1.2-5-.5-4-2.5" />
            <path d="M0 18h40" opacity=".5" />
            <circle cx="20" cy="4" r="1.6" fill={color} stroke="none" />
          </g>
        </pattern>
      </defs>
      <rect width="240" height="20" fill={`url(#${id})`} />
    </svg>
  );
}

/** Rosette-like шаңырақ star used as a medallion. */
export function Shanyrak({ className, style }: P) {
  return (
    <svg {...base} viewBox="0 0 48 48" className={className} style={style} fill="none">
      <circle cx="24" cy="24" r="21" stroke="currentColor" strokeWidth="2.5" />
      <circle cx="24" cy="24" r="7" stroke="currentColor" strokeWidth="2.5" />
      <g stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
        <path d="M24 3v14M24 31v14M3 24h14M31 24h14" />
        <path d="M9.2 9.2l9.9 9.9M28.9 28.9l9.9 9.9M38.8 9.2l-9.9 9.9M19.1 28.9l-9.9 9.9" />
      </g>
    </svg>
  );
}

export function Sun({ className, style }: P) {
  return (
    <svg {...base} viewBox="0 0 64 64" className={className} style={style}>
      <g stroke="#F4BE49" strokeWidth="4" strokeLinecap="round">
        <path d="M32 4v7M32 53v7M4 32h7M53 32h7M12.2 12.2l5 5M46.8 46.8l5 5M51.8 12.2l-5 5M17.2 46.8l-5 5" />
      </g>
      <circle cx="32" cy="32" r="15" fill="#F4BE49" />
      <circle cx="27" cy="26" r="6" fill="#FFE39A" opacity=".7" />
      <circle cx="26.5" cy="31" r="1.8" fill="#7A4A00" />
      <circle cx="37.5" cy="31" r="1.8" fill="#7A4A00" />
      <path d="M27 36.5c2.8 2.6 7.2 2.6 10 0" stroke="#7A4A00" strokeWidth="2" strokeLinecap="round" fill="none" />
    </svg>
  );
}

export function Cloud({ className, style }: P) {
  return (
    <svg {...base} viewBox="0 0 96 48" className={className} style={style}>
      <path
        d="M22 44h56a16 16 0 0 0 1-32 22 22 0 0 0-41-4 15 15 0 0 0-20 13A12 12 0 0 0 22 44Z"
        fill="#fff"
      />
      <path d="M30 44h48a16 16 0 0 0 12-6" stroke="#CDEBF0" strokeWidth="3" strokeLinecap="round" fill="none" />
    </svg>
  );
}

export function Star({ className, style, color = "#F4BE49" }: P & { color?: string }) {
  return (
    <svg {...base} viewBox="0 0 24 24" className={className} style={style}>
      <path
        d="M12 1.8c.6 0 1 .4 1.3 1l2.3 4.9 5.2.7c1.2.2 1.6 1.5.8 2.3l-3.8 3.7.9 5.2c.2 1.2-1 2-2 1.5L12 18.6l-4.7 2.5c-1 .5-2.2-.3-2-1.5l.9-5.2-3.8-3.7c-.8-.8-.4-2.1.8-2.3l5.2-.7 2.3-4.9c.3-.6.7-1 1.3-1Z"
        fill={color}
      />
    </svg>
  );
}

export function Sparkle({ className, style, color = "#F4BE49" }: P & { color?: string }) {
  return (
    <svg {...base} viewBox="0 0 24 24" className={className} style={style}>
      <path d="M12 0c.8 6.4 4.6 10.6 12 12-7.4 1.4-11.2 5.6-12 12-.8-6.4-4.6-10.6-12-12C7.4 10.6 11.2 6.4 12 0Z" fill={color} />
    </svg>
  );
}

export function Tulip({ className, style }: P) {
  return (
    <svg {...base} viewBox="0 0 40 64" className={className} style={style} fill="none">
      <path d="M20 30v32" stroke="#3E8E5E" strokeWidth="3.5" strokeLinecap="round" />
      <path d="M20 50c-6-1-11-6-12-13 6 1 11 5 12 13Z" fill="#91C9A3" />
      <path d="M20 46c6-1 10-5 11-11-5 1-10 4-11 11Z" fill="#6FB585" />
      <path d="M8 10c4 1 7 4 8 8l4-14 4 14c1-4 4-7 8-8 1 12-3 21-12 21S7 22 8 10Z" fill="#E8574F" />
      <path d="M20 4l-4 14c1 5 2.5 9 4 13 1.5-4 3-8 4-13L20 4Z" fill="#F47C6E" />
    </svg>
  );
}

export function Bird({ className, style }: P) {
  return (
    <svg {...base} viewBox="0 0 48 24" className={className} style={style} fill="none">
      <path d="M2 14c6-8 13-9 22 0 9-9 16-8 22 0" stroke="currentColor" strokeWidth="3.4" strokeLinecap="round" />
    </svg>
  );
}

export function Rainbow({ className, style }: P) {
  return (
    <svg {...base} viewBox="0 0 80 44" className={className} style={style} fill="none" strokeLinecap="round">
      <path d="M6 42a34 34 0 0 1 68 0" stroke="#E8574F" strokeWidth="6" />
      <path d="M13 42a27 27 0 0 1 54 0" stroke="#F4BE49" strokeWidth="6" />
      <path d="M20 42a20 20 0 0 1 40 0" stroke="#91C9A3" strokeWidth="6" />
      <path d="M27 42a13 13 0 0 1 26 0" stroke="#159A9C" strokeWidth="6" />
    </svg>
  );
}

/** Small stylized yurt (киіз үй). */
export function Yurt({ className, style }: P) {
  return (
    <svg {...base} viewBox="0 0 72 56" className={className} style={style}>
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
    </svg>
  );
}

/** Small dombra. */
export function Dombra({ className, style }: P) {
  return (
    <svg {...base} viewBox="0 0 32 80" className={className} style={style} fill="none">
      <path d="M14 2h4l1 6-1 1h-4l-1-1 1-6Z" fill="#8A5527" />
      <path d="M13.5 9h5v36h-5z" fill="#B7763A" />
      <path d="M16 44c8 0 13 6 13 15 0 11-6 19-13 19S3 70 3 59c0-9 5-15 13-15Z" fill="#D9954D" />
      <path d="M16 44c8 0 13 6 13 15 0 11-6 19-13 19" fill="#C27F3C" />
      <circle cx="16" cy="57" r="3.5" fill="#6B3E18" />
      <path d="M11 70h10" stroke="#6B3E18" strokeWidth="2.4" strokeLinecap="round" />
      <path d="M15 4v66M17 4v66" stroke="#FFF3D6" strokeWidth=".7" />
      <g fill="#F4BE49">
        <circle cx="16" cy="16" r="1.2" />
        <circle cx="16" cy="24" r="1.2" />
        <circle cx="16" cy="32" r="1.2" />
      </g>
    </svg>
  );
}

/** Soft wave used to join sections. */
export function Wave({ className, color }: { className?: string; color: string }) {
  return (
    <svg {...base} viewBox="0 0 1440 48" preserveAspectRatio="none" className={className}>
      <path d="M0 48V22c120-14 240-20 360-12s240 26 360 26 240-18 360-24 240 0 360 10v26H0Z" fill={color} />
    </svg>
  );
}
