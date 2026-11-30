/**
 * Наполняемый контент: группы, фотографии, документы, кружки, меню.
 * Чтобы добавить данные — просто заполните массивы ниже.
 * Пустые разделы (галерея, документы, кружки) автоматически
 * скрываются вместе с пунктом меню.
 */

export type Localized = { kk: string; ru: string };

/* ------------------------------------------------------------------ */
/* Группы                                                              */
/* ------------------------------------------------------------------ */

export type GroupTheme = "gold" | "teal" | "green";
export type GroupDecor = "sun" | "tulip" | "dombra";

export type Group = {
  id: string;
  /** Официальное название группы (например «Балапан») — пока не предоставлено. */
  officialName?: Localized;
  ages: Localized;
  theme: GroupTheme;
  decor: GroupDecor;
};

export const groups: Group[] = [
  { id: "junior", ages: { kk: "2–3 жас", ru: "2–3 года" }, theme: "gold", decor: "sun" },
  { id: "middle", ages: { kk: "3–4 жас", ru: "3–4 года" }, theme: "teal", decor: "tulip" },
  { id: "senior", ages: { kk: "4–5 жас", ru: "4–5 лет" }, theme: "green", decor: "dombra" },
];

/* ------------------------------------------------------------------ */
/* Изображения разделов                                                */
/* ------------------------------------------------------------------ */

export type Photo = {
  /** Путь от папки public, например "/images/hero/building.webp" */
  src: string;
  width: number;
  height: number;
  alt: Localized;
  /** CSS object-position, чтобы не обрезать важные части фото. */
  position?: string;
};

/**
 * Реальные фотографии для главного экрана и раздела «О нас».
 * Пока фото нет — показывается аккуратная иллюстрация-заглушка.
 * Пример:
 * hero: { src: "/images/hero/building.webp", width: 1600, height: 1200,
 *         alt: { kk: "Балабақша ғимараты", ru: "Здание детского сада" } }
 */
export const sectionPhotos: { hero: Photo | null; about: Photo | null } = {
  hero: null,
  about: null,
};

/* ------------------------------------------------------------------ */
/* Галерея                                                             */
/* ------------------------------------------------------------------ */

export type GalleryCategory =
  | "building"
  | "playroom"
  | "group"
  | "bedroom"
  | "lesson"
  | "event"
  | "territory";

export type GalleryPhoto = Photo & { category?: GalleryCategory };

/**
 * Реальные фотографии детского сада (положите файлы в public/images/gallery/).
 * Пример:
 * { src: "/images/gallery/playroom-1.webp", width: 1200, height: 900,
 *   category: "playroom",
 *   alt: { kk: "Ойын бөлмесі", ru: "Игровая комната" } },
 */
export const gallery: GalleryPhoto[] = [];

/* ------------------------------------------------------------------ */
/* Документы                                                           */
/* ------------------------------------------------------------------ */

export type DocumentKind = "general" | "founding" | "education" | "other";

export type SiteDocument = {
  id: string;
  kind: DocumentKind;
  title: Localized;
  description?: Localized;
  /** Google Drive, Облако Mail.ru, другое хранилище или "/documents/file.pdf" */
  href: string;
};

/**
 * Пример:
 * { id: "charter", kind: "founding",
 *   title: { kk: "Жарғы", ru: "Устав" },
 *   href: "https://drive.google.com/..." },
 */
export const documents: SiteDocument[] = [];

/* ------------------------------------------------------------------ */
/* Кружки (раздел скрыт, пока список пуст)                             */
/* ------------------------------------------------------------------ */

export type Club = { id: string; title: Localized; description?: Localized };

export const clubs: Club[] = [];

/* ------------------------------------------------------------------ */
/* Меню питания (необязательно)                                        */
/* ------------------------------------------------------------------ */

export type Meal = { id: string; title: Localized; time?: string; description?: Localized };

/**
 * Настоящий режим питания — заполните, когда он будет предоставлен.
 * Также можно указать ссылку на файл меню (PDF / Google Drive).
 */
export const nutrition: { meals: Meal[]; menuHref: string | null } = {
  meals: [],
  menuHref: null,
};
