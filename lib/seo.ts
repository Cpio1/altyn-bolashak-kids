import { site } from "@/config/site";

export const seo = {
  title: "«Алтын Болашақ» балабақшасы | Детский сад «Алтын Болашақ»",
  description:
    "«Алтын Болашақ» — детский сад для детей от 2 до 5 лет с казахским языком обучения, тремя возрастными группами и пятиразовым питанием.",
  descriptionKk:
    "«Алтын Болашақ» балабақшасы — 2–5 жастағы балаларға арналған, қазақ тілінде тәрбие беретін, үш жас тобы және бес мезгіл тамақтануы бар балабақша.",
};

/** Organization structured data — only confirmed facts (no address / legal data yet). */
export function organizationJsonLd() {
  const data: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "Preschool",
    name: "«Алтын Болашақ» балабақшасы",
    alternateName: ["Детский сад «Алтын Болашақ»", "Altyn Bolashak"],
    description: seo.description,
    telephone: "+77021359825",
    sameAs: [site.instagram.href],
    inLanguage: "kk",
    openingHoursSpecification: {
      "@type": "OpeningHoursSpecification",
      opens: site.hours.open,
      closes: site.hours.close,
    },
  };
  if (site.url) data.url = site.url;
  if (site.address) data.address = { "@type": "PostalAddress", streetAddress: site.address.ru, addressCountry: "KZ" };
  return data;
}
