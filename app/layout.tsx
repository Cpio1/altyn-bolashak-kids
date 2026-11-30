import type { Metadata, Viewport } from "next";
import "@fontsource-variable/nunito/wght.css";
import "@fontsource-variable/noto-sans/wght.css";
import "./globals.css";
import { site } from "@/config/site";
import { assetPath } from "@/lib/assets";
import { organizationJsonLd, seo } from "@/lib/seo";
import { LANG_STORAGE_KEY } from "@/i18n/config";
import { Providers } from "@/components/layout/Providers";

export const metadata: Metadata = {
  // Absolute URLs: site.url may contain a sub-path (GitHub Pages project site).
  ...(site.url ? { metadataBase: new URL(`${site.url}/`), alternates: { canonical: `${site.url}/` } } : {}),
  title: seo.title,
  description: seo.description,
  applicationName: "Алтын Болашақ",
  keywords: ["Алтын Болашақ", "балабақша", "детский сад", "қазақ тілі", "казахский язык", "2–5 жас", "детский сад 2-5 лет"],
  icons: { icon: [{ url: assetPath("/favicon.svg"), type: "image/svg+xml" }], apple: assetPath("/apple-touch-icon.png") },
  openGraph: {
    type: "website",
    locale: "kk_KZ",
    alternateLocale: ["ru_KZ"],
    siteName: "«Алтын Болашақ» балабақшасы",
    title: seo.title,
    description: seo.description,
    // Absolute OG image URLs need the real domain: set `url` in config/site.ts.
    ...(site.url ? { url: `${site.url}/`, images: [{ url: `${site.url}/og-image.png`, width: 1200, height: 630, alt: "«Алтын Болашақ» балабақшасы" }] } : {}),
  },
  twitter: {
    card: "summary_large_image",
    title: seo.title,
    description: seo.description,
    ...(site.url ? { images: [`${site.url}/og-image.png`] } : {}),
  },
  robots: { index: true, follow: true },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#FFF8E7",
};

/**
 * Runs before paint: marks JS as available (for reveal animations) and
 * restores a *manually chosen* language. No browser/geo auto-detection.
 */
const bootScript = `(function(){var d=document.documentElement;d.classList.add('js');try{var l=localStorage.getItem('${LANG_STORAGE_KEY}');if(l==='ru'){d.lang='ru';d.classList.add('lang-pending');setTimeout(function(){d.classList.remove('lang-pending')},1500)}}catch(e){}})();`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="kk" suppressHydrationWarning style={{ colorScheme: "only light" }}>
      <head>
        {/* "only light" opts out of browser auto-dark (Chrome / Android / Samsung Internet). */}
        <meta name="color-scheme" content="only light" />
        <script dangerouslySetInnerHTML={{ __html: bootScript }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd()) }} />
      </head>
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
