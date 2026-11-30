/** Decorative food illustrations (not the actual menu). */
type P = { className?: string };
const base = { "aria-hidden": true, focusable: false, viewBox: "0 0 64 64" } as const;

export function Fruits({ className }: P) {
  return (
    <svg {...base} className={className}>
      <path d="M40 22c7 0 12 6 12 14 0 10-6 18-12 18-2 0-3-1-5-1s-3 1-5 1c-6 0-12-8-12-18 0-8 5-14 12-14 2 0 3.5 1 5 1s3-1 5-1Z" fill="#E8574F" />
      <path d="M26 28c-2 2-3 5-3 8" stroke="#fff" strokeOpacity=".55" strokeWidth="3" strokeLinecap="round" fill="none" />
      <path d="M35 23c0-5 1-9 4-12" stroke="#8A5527" strokeWidth="3" strokeLinecap="round" fill="none" />
      <path d="M38 14c4-4 9-4 12-2-3 4-8 5-12 2Z" fill="#6FB585" />
      <path d="M14 40c-4 0-7 4-7 9s3 9 8 9c3 0 5-2 6-4-3-1-5-5-5-9 0-2 .5-3.5 1.5-4.7A6 6 0 0 0 14 40Z" fill="#F4BE49" />
    </svg>
  );
}

export function Porridge({ className }: P) {
  return (
    <svg {...base} className={className}>
      <g stroke="#9DCFD6" strokeWidth="3" strokeLinecap="round" fill="none">
        <path d="M24 8c-3 3 3 5 0 9M32 6c-3 3 3 5 0 9M40 8c-3 3 3 5 0 9" />
      </g>
      <path d="M8 30h48c0 14-10 24-24 24S8 44 8 30Z" fill="#159A9C" />
      <path d="M8 30h48" stroke="#0E7E80" strokeWidth="3" strokeLinecap="round" />
      <ellipse cx="32" cy="29" rx="22" ry="5" fill="#FFF1CC" />
      <circle cx="26" cy="28" r="2" fill="#E8574F" />
      <circle cx="35" cy="27" r="2" fill="#E8574F" />
      <circle cx="41" cy="29.5" r="1.6" fill="#8A5527" />
      <path d="M14 38c1 5 4 9 8 11" stroke="#fff" strokeOpacity=".4" strokeWidth="3" strokeLinecap="round" fill="none" />
      <g stroke="#F4BE49" strokeWidth="2" fill="none" strokeLinecap="round">
        <path d="M27 44c-1-3-4-3.5-5.5-2-1 1.2.4 3 1.6 2.2M37 44c1-3 4-3.5 5.5-2 1 1.2-.4 3-1.6 2.2M32 46v-5" />
      </g>
    </svg>
  );
}

export function Vegetables({ className }: P) {
  return (
    <svg {...base} className={className}>
      <path d="M44 14c6 0 9 4 9 9 4 1 6 4 6 8 0 5-4 8-9 8H38c-5 0-8-3-8-8 0-4 3-7 6-8 0-5 3-9 8-9Z" fill="#6FB585" />
      <circle cx="40" cy="22" r="3" fill="#91C9A3" />
      <circle cx="50" cy="27" r="3" fill="#91C9A3" />
      <path d="M42 39v14M46 39v14" stroke="#3E8E5E" strokeWidth="4" strokeLinecap="round" />
      <path d="M22 22c3-1 6 1 7 4L18 58c-1 3-5 3-6 0L10 34c0-4 5-9 12-12Z" fill="#F08A3C" transform="rotate(-12 20 40)" />
      <path d="M14 34l6 2M13 42l5 1.5M14 50l4 1" stroke="#C9661F" strokeWidth="2" strokeLinecap="round" transform="rotate(-12 20 40)" />
      <path d="M23 21c-1-5 1-10 4-12M25 22c2-4 6-6 10-6M22 22c-3-3-4-7-3-11" stroke="#3E8E5E" strokeWidth="3" strokeLinecap="round" fill="none" />
    </svg>
  );
}

export function Dairy({ className }: P) {
  return (
    <svg {...base} className={className}>
      <path d="M18 10h16v6l5 8v30a3 3 0 0 1-3 3H16a3 3 0 0 1-3-3V24l5-8v-6Z" fill="#fff" stroke="#159A9C" strokeWidth="3" strokeLinejoin="round" />
      <path d="M13 34h26v14H13z" fill="#DDF4F8" />
      <path d="M17 10h18" stroke="#159A9C" strokeWidth="4" strokeLinecap="round" />
      <path d="M20 41c2-2 4-2 6 0s4 2 6 0" stroke="#159A9C" strokeWidth="2" fill="none" strokeLinecap="round" />
      <path d="M38 44l18-8v14l-18 6Z" fill="#F4BE49" />
      <path d="M38 44l12-12 6 4-18 8Z" fill="#FAD57C" />
      <circle cx="45" cy="47" r="2" fill="#E6A92A" />
      <circle cx="51" cy="44" r="1.6" fill="#E6A92A" />
    </svg>
  );
}

export function Tableware({ className }: P) {
  return (
    <svg {...base} className={className}>
      <circle cx="32" cy="34" r="20" fill="#fff" stroke="#F4BE49" strokeWidth="3" />
      <circle cx="32" cy="34" r="12" fill="#FFF8E7" stroke="#F4BE49" strokeWidth="2" strokeDasharray="3 3" />
      <path d="M6 12v12a4 4 0 0 0 4 4v26M10 12v10M14 12v12a4 4 0 0 1-4 4" stroke="#234F53" strokeWidth="2.6" strokeLinecap="round" fill="none" />
      <path d="M56 54V12c-5 2-7 8-7 14s2 8 7 8" stroke="#234F53" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      <path d="M27 34c2.5 3 7.5 3 10 0" stroke="#E8574F" strokeWidth="2.4" strokeLinecap="round" fill="none" />
      <circle cx="28" cy="30" r="1.4" fill="#234F53" />
      <circle cx="36" cy="30" r="1.4" fill="#234F53" />
    </svg>
  );
}
