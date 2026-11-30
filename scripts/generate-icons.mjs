// Generates favicon.svg, apple-touch-icon.png and og-image.png into /public.
// Run: node scripts/generate-icons.mjs
import sharp from "sharp";
import { writeFile } from "node:fs/promises";

const mark = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48">
<circle cx="24" cy="24" r="23" fill="#159A9C"/>
<circle cx="24" cy="24" r="19.5" fill="none" stroke="#F4BE49" stroke-width="1.6" stroke-dasharray="2.2 3.2"/>
<path d="M10 32c3-8 8-13 14-13s11 5 14 13H10Z" fill="#FFF8E7"/>
<path d="M10 32h28" stroke="#F4BE49" stroke-width="2.6" stroke-linecap="round"/>
<path d="M21.5 32v-4.5a2.5 2.5 0 0 1 5 0V32" fill="#E8574F"/>
<circle cx="24" cy="13" r="4.2" fill="#F4BE49"/>
<g stroke="#F4BE49" stroke-width="1.8" stroke-linecap="round"><path d="M24 5.6v1.6M16.8 9.2l1.1 1.1M31.2 9.2l-1.1 1.1M14.6 15.5h1.6M31.8 15.5h1.6"/></g>
<path d="M15.5 26c2-3 5-4.5 8.5-4.5s6.5 1.5 8.5 4.5" stroke="#159A9C" stroke-width="1.4" fill="none" stroke-linecap="round"/>
</svg>`;

await writeFile("public/favicon.svg", mark);

const apple = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 180 180"><rect width="180" height="180" fill="#FFF8E7"/><g transform="translate(18 18) scale(3)">${mark.replace(/<\/?svg[^>]*>/g, "")}</g></svg>`;
await sharp(Buffer.from(apple)).png().toFile("public/apple-touch-icon.png");

const horn = (x, y, s, c) => `<g transform="translate(${x} ${y}) scale(${s})" fill="none" stroke="${c}" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"><path d="M32 38V20"/><path d="M32 22c-2-8-9-13-17-11-7 2-9 11-3 15 5 3 10-1 8-5-1.5-3-5-2.5-5.5 0"/><path d="M32 22c2-8 9-13 17-11 7 2 9 11 3 15-5 3-10-1-8-5 1.5-3 5-2.5 5.5 0"/><path d="M32 12V3"/><path d="M27 6.5 32 2.5l5 4"/></g>`;

const og = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
<defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#D4F0F5"/><stop offset="1" stop-color="#FFF8E7"/></linearGradient></defs>
<rect width="1200" height="630" fill="url(#g)"/>
<circle cx="1060" cy="110" r="70" fill="#F4BE49"/>
<circle cx="1060" cy="110" r="110" fill="#F4BE49" opacity=".18"/>
<path d="M0 560c200-60 400-60 600-20s400 40 600-10v100H0Z" fill="#91C9A3"/>
<g transform="translate(90 120) scale(3.4)">${mark.replace(/<\/?svg[^>]*>/g, "")}</g>
<text x="90" y="370" font-family="Nunito, Arial Rounded MT Bold, Helvetica, Arial, sans-serif" font-weight="900" font-size="104" fill="#234F53">Алтын Болашақ</text>
<text x="92" y="440" font-family="Helvetica, Arial, sans-serif" font-weight="700" font-size="40" fill="#0E7E80">балабақшасы · детский сад</text>
<text x="92" y="500" font-family="Helvetica, Arial, sans-serif" font-size="32" fill="#3C6367">2–5 жас · 3 топ · 5 мезгіл тамақтану · 06:30–18:30</text>
${horn(980, 470, 2.2, "#F4BE49")}
</svg>`;
await sharp(Buffer.from(og)).png({ compressionLevel: 9 }).toFile("public/og-image.png");
console.log("icons generated");
