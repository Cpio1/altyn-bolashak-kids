/**
 * Основная информация о детском саде.
 * Все поля, помеченные `null`, ещё не предоставлены — блоки,
 * которые от них зависят, автоматически скрываются на сайте.
 */
export const site = {
  name: "Алтын Болашақ",
  /** Основной домен сайта, например "https://altynbolashak.edu.kz". Нужен для sitemap и Open Graph. */
  url: "" as string,

  phone: {
    display: "+7 702 135 9825",
    href: "tel:+77021359825",
  },
  whatsapp: {
    number: "77021359825",
    href: "https://wa.me/77021359825",
  },
  instagram: {
    handle: "@altyn_bolashak2022",
    href: "https://www.instagram.com/altyn_bolashak2022/",
  },

  hours: { open: "06:30", close: "18:30" },
  ages: { from: 2, to: 5 },
  groupsCount: 3,
  mealsPerDay: 5,

  /** Адрес — будет предоставлен позже. Пример: { kk: "...", ru: "..." } */
  address: null as null | { kk: string; ru: string },
  /** Ссылка на карточку в 2GIS, например "https://2gis.kz/almaty/firm/..." */
  twoGisUrl: null as null | string,
  /** URL для встраиваемой карты (iframe src) — 2GIS или Яндекс.Карты. */
  mapEmbedUrl: null as null | string,
  /** Юридическое наименование — будет предоставлено позже. */
  legalName: null as null | { kk: string; ru: string },
} as const;

export const hoursLabel = `${site.hours.open}–${site.hours.close}`;

export function whatsappLink(message?: string) {
  if (!message) return site.whatsapp.href;
  return `${site.whatsapp.href}?text=${encodeURIComponent(message)}`;
}
