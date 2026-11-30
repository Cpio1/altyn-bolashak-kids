"use client";

import { Clock, MapPin, Navigation, Phone, type LucideIcon } from "lucide-react";
import { m } from "framer-motion";
import { hoursLabel, site, whatsappLink } from "@/config/site";
import { useLanguage } from "@/i18n/LanguageProvider";
import { cn } from "@/lib/scroll";
import { InstagramIcon, WhatsAppIcon } from "@/components/icons/Brand";
import { Koshkar, OrnamentBand, Sparkle, Yurt } from "@/components/decor/Decor";
import { LogoMark } from "@/components/ui/Logo";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";

type Row = { key: string; Icon: LucideIcon | ((p: { className?: string }) => React.ReactElement); label: string; value: string; href?: string; tone: string; external?: boolean };

function useRows(): Row[] {
  const { t, lang } = useLanguage();
  const rows: Row[] = [
    { key: "phone", Icon: Phone, label: t.contacts.phone, value: site.phone.display, href: site.phone.href, tone: "bg-teal-100 text-teal-700" },
    { key: "hours", Icon: Clock, label: t.contacts.hours, value: hoursLabel, tone: "bg-gold-100 text-gold-600" },
    { key: "instagram", Icon: InstagramIcon, label: t.contacts.instagram, value: site.instagram.handle, href: site.instagram.href, tone: "bg-[#fde3e1] text-coral-600", external: true },
  ];
  if (site.address) rows.push({ key: "address", Icon: MapPin, label: t.contacts.address, value: site.address[lang], href: site.twoGisUrl ?? undefined, tone: "bg-green-100 text-green-600", external: true });
  return rows;
}

function InfoRows({ compact }: { compact?: boolean }) {
  const rows = useRows();
  return (
    <ul className={cn("grid", compact ? "gap-2" : "gap-3")}>
      {rows.map(({ key, Icon, label, value, href, tone, external }, i) => {
        const inner = (
          <>
            <span className={cn("grid shrink-0 place-items-center rounded-2xl", tone, compact ? "h-11 w-11" : "h-12 w-12")}>
              <Icon className="h-5 w-5" aria-hidden="true" />
            </span>
            <span className="flex min-w-0 flex-col">
              <span className="text-[0.78rem] font-semibold text-ink-soft">{label}</span>
              <span className={cn("font-display font-extrabold break-words text-ink", compact ? "text-[1.02rem]" : "text-[1.12rem]")}>{value}</span>
            </span>
          </>
        );
        const cls = cn("flex min-h-14 items-center gap-3 rounded-[20px] bg-white p-2 pr-4 ring-1 ring-teal-100", href && "transition-transform hover:-translate-y-0.5 active:scale-[0.98]");
        return (
          <Reveal as="li" key={key} variant="left" delay={i * 70}>
            {href ? (
              <a href={href} className={cls} {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
                {inner}
              </a>
            ) : (
              <div className={cls}>{inner}</div>
            )}
          </Reveal>
        );
      })}
    </ul>
  );
}

function ActionLink({ href, external, Icon, children, className }: { href: string; external?: boolean; Icon: React.ReactNode; children: React.ReactNode; className: string }) {
  return (
    <m.a
      href={href}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      whileHover={{ y: -2 }}
      whileTap={{ y: 3, scaleX: 1.02, scaleY: 0.96 }}
      transition={{ type: "spring", stiffness: 520, damping: 22 }}
      className={cn("flex min-h-[3.25rem] items-center justify-center gap-2.5 rounded-2xl px-4 text-center font-display text-[1.04rem] font-extrabold", className)}
    >
      {Icon}
      {children}
    </m.a>
  );
}

function Actions() {
  const { t } = useLanguage();
  return (
    <div className="grid gap-2.5">
      <ActionLink href={site.phone.href} Icon={<Phone className="h-5 w-5" aria-hidden="true" />} className="bg-gold-400 text-ink shadow-[0_5px_0_0_#e6a92a]">
        {t.contacts.call}
      </ActionLink>
      <ActionLink href={whatsappLink(t.contacts.whatsappMessage)} external Icon={<WhatsAppIcon className="h-5 w-5" />} className="bg-whatsapp text-white shadow-[0_5px_0_0_#137a3f]">
        {t.contacts.whatsapp}
      </ActionLink>
      <ActionLink href={site.instagram.href} external Icon={<InstagramIcon className="h-5 w-5" />} className="bg-white text-ink shadow-[0_5px_0_0_#cfeeee] ring-2 ring-teal-100">
        {t.contacts.instagramBtn}
      </ActionLink>
      {site.twoGisUrl ? (
        <ActionLink href={site.twoGisUrl} external Icon={<Navigation className="h-5 w-5" aria-hidden="true" />} className="bg-white/90 text-teal-700 ring-2 ring-white">
          {t.contacts.twoGis}
        </ActionLink>
      ) : null}
    </div>
  );
}

function Card() {
  const { t } = useLanguage();
  return (
    <div className="relative overflow-hidden rounded-[36px_36px_36px_14px] bg-teal-600 p-5 text-white shadow-card sm:p-6 lg:p-7">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute -top-16 -right-16 h-48 w-48 rounded-full bg-teal-500/60" />
        <Koshkar className="absolute -bottom-3 -left-3 h-20 w-32 text-white/10" />
        <Sparkle className="anim-twinkle absolute top-5 right-6 h-5 w-5" color="#F4BE49" />
      </div>
      <div className="relative flex items-center gap-3">
        <LogoMark className="h-12 w-12 ring-2 ring-white/40 rounded-full" />
        <div className="min-w-0">
          <p className="font-display text-[1.15rem] leading-tight font-black sm:text-[1.25rem]">{t.contacts.orgName}</p>
          <p className="text-sm text-teal-50/90">{hoursLabel}</p>
        </div>
      </div>
      <OrnamentBand className="relative my-4 h-3.5 w-full text-gold-400/90" />
      <div className="relative">
        <Actions />
      </div>
    </div>
  );
}

function MapBlock() {
  const { t } = useLanguage();
  if (!site.mapEmbedUrl) return null;
  return (
    <Reveal className="mt-6 overflow-hidden rounded-[28px] ring-4 ring-white shadow-soft">
      <iframe title={t.contacts.mapTitle} src={site.mapEmbedUrl} loading="lazy" className="block h-[min(360px,50svh)] w-full border-0" referrerPolicy="no-referrer-when-downgrade" />
    </Reveal>
  );
}

export function Contacts() {
  const { t } = useLanguage();
  return (
    <Section
      id="contacts"
      bg="#EAF7F7"
      decor={
        <>
          <Yurt className="absolute right-[4%] bottom-6 hidden w-16 opacity-90 xl:block" />
          <div className="bg-dots absolute inset-x-0 top-0 h-48 opacity-60 [mask-image:linear-gradient(to_bottom,black,transparent)]" />
        </>
      }
    >
      {/* Desktop */}
      <div className="hidden grid-cols-[minmax(0,1fr)_minmax(0,0.9fr)] items-center gap-12 lg:grid xl:gap-16">
        <div className="min-w-0">
          <SectionHeading id="contacts" eyebrow={t.contacts.eyebrow} title={t.contacts.title} subtitle={t.contacts.subtitle} mascot="girl" />
          <div className="mt-6 max-w-md">
            <InfoRows />
          </div>
        </div>
        <Reveal variant="right" className="w-full max-w-[460px] justify-self-end">
          <Card />
        </Reveal>
      </div>

      {/* Mobile / tablet */}
      <div className="lg:hidden">
        <SectionHeading id="contacts-m" eyebrow={t.contacts.eyebrow} title={t.contacts.title} subtitle={t.contacts.subtitle} mascot="girl" />
        <div className="mt-5 grid gap-5 md:grid-cols-2 md:items-start">
          <InfoRows compact />
          <Reveal>
            <Card />
          </Reveal>
        </div>
      </div>

      <MapBlock />
    </Section>
  );
}
