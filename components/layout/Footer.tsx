"use client";

import { Phone } from "lucide-react";
import { useSyncExternalStore } from "react";
import { site } from "@/config/site";
import { useLanguage } from "@/i18n/LanguageProvider";
import { scrollToSection } from "@/lib/scroll";
import { InstagramIcon, WhatsAppIcon } from "@/components/icons/Brand";
import { OrnamentBand } from "@/components/decor/Decor";
import { LogoMark } from "@/components/ui/Logo";

const BUILD_YEAR = new Date().getFullYear();
const noop = () => () => {};

export function Footer() {
  const { t } = useLanguage();
  // Current year on the client, build year during static export.
  const year = useSyncExternalStore(noop, () => new Date().getFullYear(), () => BUILD_YEAR);

  const links = [
    { href: site.phone.href, label: site.phone.display, Icon: <Phone className="h-4 w-4" aria-hidden="true" />, external: false },
    { href: site.whatsapp.href, label: "WhatsApp", Icon: <WhatsAppIcon className="h-4 w-4" />, external: true },
    { href: site.instagram.href, label: site.instagram.handle, Icon: <InstagramIcon className="h-4 w-4" />, external: true },
  ];

  return (
    <footer className="relative bg-ink text-cream">
      <OrnamentBand className="absolute inset-x-0 top-0 h-4 w-full text-gold-400/70" />
      <div className="container-page flex flex-col gap-5 pt-9 pb-[max(1.5rem,env(safe-area-inset-bottom))] lg:flex-row lg:items-center lg:justify-between lg:pt-10">
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            scrollToSection("home");
          }}
          className="flex min-h-11 w-fit items-center gap-3"
          aria-label={t.header.homeLabel}
        >
          <LogoMark className="h-11 w-11" />
          <span className="flex flex-col leading-tight">
            <span className="font-display text-[1.15rem] font-black">{site.name}</span>
            <span className="text-[0.82rem] text-cream/75">{t.footer.tagline}</span>
          </span>
        </a>

        <ul className="flex flex-wrap gap-2">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                {...(l.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                className="inline-flex min-h-11 items-center gap-2 rounded-full bg-white/8 px-4 text-[0.92rem] font-semibold text-cream ring-1 ring-white/12 transition-colors hover:bg-white/15"
              >
                {l.Icon}
                {l.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
      <div className="container-page border-t border-white/10 py-4 text-[0.82rem] text-cream/70">
        <p>
          © <span suppressHydrationWarning>{year}</span> {t.contacts.orgName}. {t.footer.rights}
        </p>
      </div>
    </footer>
  );
}
