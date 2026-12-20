/**
 * Наполняемый контент: группы, фотографии, документы, кружки, меню.
 * Чтобы добавить данные — просто заполните массивы ниже.
 * Пустые разделы (галерея, кружки) автоматически скрываются
 * вместе с пунктом меню. Раздел документов виден всегда.
 */

export type Localized = { kk: string; ru: string };

/* ------------------------------------------------------------------ */
/* Группы                                                              */
/* ------------------------------------------------------------------ */

export type GroupTheme = "gold" | "teal" | "green";
export type GroupDecor = "chick" | "star" | "swallow";

export type Group = {
  id: string;
  /** Название группы — одинаковое на обоих языках (не переводится). */
  name: string;
  ages: Localized;
  theme: GroupTheme;
  decor: GroupDecor;
};

export const groups: Group[] = [
  { id: "junior", name: "Балапан", ages: { kk: "2–3 жас", ru: "2–3 года" }, theme: "gold", decor: "chick" },
  { id: "middle", name: "Жұлдыз", ages: { kk: "3–4 жас", ru: "3–4 года" }, theme: "teal", decor: "star" },
  { id: "senior", name: "Қарлығаш", ages: { kk: "4–5 жас", ru: "4–5 лет" }, theme: "green", decor: "swallow" },
];

/* ------------------------------------------------------------------ */
/* Изображения разделов                                                */
/* ------------------------------------------------------------------ */

export type Photo = {
  /** Путь от папки public, например "/images/hero/building.webp" */
  src: string;
  /** Облегчённое превью для сетки галереи (полное фото открывается в просмотре). */
  thumb?: string;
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
  hero: {
    src: "/images/hero/main-page.webp",
    width: 900,
    height: 1600,
    alt: { kk: "«Алтын Болашақ» балабақшасының ғимараты", ru: "Здание детского сада «Алтын Болашақ»" },
    position: "50% 52%",
  },
  about: {
    src: "/images/gallery/main-page2.webp",
    thumb: "/images/gallery/main-page2-thumb.webp",
    width: 900,
    height: 1600,
    alt: { kk: "Балабақшаның кіреберісі", ru: "Вход в детский сад" },
    position: "50% 22%",
  },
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
 * Реальные фотографии детского сада. Оригиналы лежат в assets-src/gallery/,
 * команда `npm run images` создаёт из них WebP и превью "-thumb" в public/images/gallery/.
 */
export const gallery: GalleryPhoto[] = [
  {
    src: "/images/gallery/main-page2.webp",
    thumb: "/images/gallery/main-page2-thumb.webp",
    width: 900,
    height: 1600,
    category: "territory",
    alt: { kk: "Балабақшаның кіреберісі", ru: "Вход в детский сад" },
  },
  {
    src: "/images/gallery/image2.webp",
    thumb: "/images/gallery/image2-thumb.webp",
    width: 1600,
    height: 900,
    category: "group",
    alt: { kk: "Топ бөлмесі", ru: "Групповая комната" },
  },
  {
    src: "/images/gallery/image3.webp",
    thumb: "/images/gallery/image3-thumb.webp",
    width: 1600,
    height: 900,
    category: "group",
    alt: { kk: "Топ бөлмесі", ru: "Групповая комната" },
  },
  {
    src: "/images/gallery/image1.webp",
    thumb: "/images/gallery/image1-thumb.webp",
    width: 900,
    height: 1599,
    category: "playroom",
    alt: { kk: "Ойыншықтар сөресі", ru: "Стеллаж с игрушками" },
  },
  {
    src: "/images/gallery/image7.webp",
    thumb: "/images/gallery/image7-thumb.webp",
    width: 1600,
    height: 900,
    category: "bedroom",
    alt: { kk: "Жатын бөлме", ru: "Спальня" },
  },
  {
    src: "/images/gallery/image9.webp",
    thumb: "/images/gallery/image9-thumb.webp",
    width: 900,
    height: 1599,
    alt: { kk: "Дидактикалық ойындар мен оқу құралдары", ru: "Дидактические игры и учебные пособия" },
  },
  {
    src: "/images/gallery/image11.webp",
    thumb: "/images/gallery/image11-thumb.webp",
    width: 1600,
    height: 900,
    category: "bedroom",
    alt: { kk: "Жатын бөлме", ru: "Спальня" },
  },
  {
    src: "/images/gallery/image8.webp",
    thumb: "/images/gallery/image8-thumb.webp",
    width: 900,
    height: 1599,
    category: "bedroom",
    alt: { kk: "Жатын бөлме", ru: "Спальня" },
  },
  {
    src: "/images/gallery/image5.webp",
    thumb: "/images/gallery/image5-thumb.webp",
    width: 1600,
    height: 900,
    alt: { kk: "Балалар үстелдері мен шкафтар", ru: "Детские столики и шкафы" },
  },
  {
    src: "/images/gallery/image122.webp",
    thumb: "/images/gallery/image122-thumb.webp",
    width: 1600,
    height: 900,
    alt: { kk: "Сүлгі ілгіштері", ru: "Вешалка для полотенец" },
  },
  {
    src: "/images/gallery/image6.webp",
    thumb: "/images/gallery/image6-thumb.webp",
    width: 1600,
    height: 900,
    alt: { kk: "Медициналық кабинет", ru: "Медицинский кабинет" },
  },
  {
    src: "/images/gallery/image10.webp",
    thumb: "/images/gallery/image10-thumb.webp",
    width: 900,
    height: 1599,
    alt: { kk: "Қол жуғыш", ru: "Умывальник" },
  },
  {
    src: "/images/gallery/image13.webp",
    thumb: "/images/gallery/image13-thumb.webp",
    width: 900,
    height: 1599,
    alt: { kk: "Медициналық шкаф", ru: "Медицинский шкаф" },
  },
  {
    src: "/images/gallery/image4.webp",
    thumb: "/images/gallery/image4-thumb.webp",
    width: 900,
    height: 1599,
    alt: { kk: "Бой өлшегіш", ru: "Ростомер" },
  },
];

/* ------------------------------------------------------------------ */
/* Документы                                                           */
/* ------------------------------------------------------------------ */

/**
 * Ссылка на общую папку с документами: Google Drive или Облако Mail.ru.
 * Пример: "https://drive.google.com/drive/folders/..." или "https://cloud.mail.ru/public/...".
 * Пока ссылка не указана (null), раздел «Құжаттар / Документы» виден,
 * а кнопка «Қарау / Посмотреть» неактивна.
 */
export const documentsFolderUrl: string | null =
  "https://drive.google.com/drive/folders/1FBlLKMzK1vdRko1Le5U6xOgcxFXIAb2h?usp=sharing";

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
