# «Алтын Болашақ» балабақшасы — сайт

Одностраничный сайт детского сада «Алтын Болашақ» в современном қазақи стиле.
Next.js (App Router) + TypeScript + Tailwind CSS v4 + Framer Motion + Lucide.
Собирается в **статическую папку `out/`**, которую можно разместить на любом хостинге
(в том числе казахстанском, с доменом `.edu.kz`). Сервер Node.js не нужен.

## Быстрый старт

```bash
npm install        # установка зависимостей (Node.js 20+)
npm run dev        # режим разработки → http://localhost:3000
npm run build      # production-сборка → папка out/
npm start          # локальный просмотр готовой папки out/
npm run typecheck  # проверка TypeScript
npm run lint       # ESLint
```

## Где менять данные

| Что | Файл |
|---|---|
| Телефон, WhatsApp, Instagram, режим работы, **адрес, 2GIS, карта, домен** | `config/site.ts` |
| Группы (и официальные названия групп), **фото Hero / «О нас»**, **галерея**, **документы**, **кружки**, **меню питания** | `config/content.ts` |
| Пункты меню (формируются автоматически) | `config/navigation.ts` |
| Все тексты на казахском / русском | `i18n/kk.ts`, `i18n/ru.ts` |

Пустые разделы **скрываются автоматически вместе с пунктом меню**:
галерея — пока `gallery` пуст, кружки — пока `clubs` пуст.
Раздел «Құжаттар / Документы» виден всегда. Адрес, кнопка 2GIS и карта появятся,
как только будут заполнены `address`, `twoGisUrl`, `mapEmbedUrl`.

### Добавить фотографии

1. Положите оригиналы в `assets-src/gallery/` (или `assets-src/hero/`, `assets-src/about/`).
2. Выполните `npm run images` — фото будут сжаты в WebP и сохранены в `public/images/...`
   (для галереи дополнительно создаётся лёгкое превью `-thumb.webp`),
   а в консоли появятся готовые строки с размерами для `config/content.ts`.
3. Вставьте строки в массив `gallery` (или в `sectionPhotos.hero/about`) и заполните `alt` на двух языках.

Пока фото Hero / «О нас» не заданы, показываются **иллюстрации** (а не выдуманные фотографии).
Если файл фото не найдётся, вместо «битой» картинки останется иллюстрация (в галерее — карточка просто не покажется).

### Подключить документы

```ts
// config/content.ts
export const documentsFolderUrl: string | null = "https://drive.google.com/drive/folders/...";
// или "https://cloud.mail.ru/public/..."
```

Папка открывается в новой вкладке. Пока ссылка равна `null`, раздел
«Құжаттар / Документы» виден, а кнопка «Қарау / Посмотреть» неактивна.

### Домен, sitemap и Open Graph

Основной домен задаётся переменной `NEXT_PUBLIC_SITE_URL` (для GitHub Pages — в `deploy.yml`).
Когда она указана, при сборке автоматически появляются `sitemap.xml`, ссылка на него в `robots.txt`,
canonical и картинка для соцсетей (`public/og-image.png`).
Иконки и OG-картинку можно перегенерировать: `node scripts/generate-icons.mjs`.

## Публикация на GitHub Pages (автоматически)

Workflow `.github/workflows/deploy.yml` собирает и публикует сайт при каждом push в `main`,
а также вручную (Actions → «Deploy to GitHub Pages» → Run workflow).

**Один раз** в репозитории: Settings → Pages → Build and deployment → Source: **GitHub Actions**.

Адрес: https://altyn-bolashak.edu.kz/

Сайт открывается от корня домена, поэтому в workflow заданы пустой `NEXT_PUBLIC_BASE_PATH`
и `NEXT_PUBLIC_SITE_URL: https://altyn-bolashak.edu.kz`. Если в сборку попадёт старый префикс
`/altyn-bolashak-kids`, шаг «Verify export» остановит публикацию.

Домен указан в Settings → Pages → Custom domain. При публикации через GitHub Actions
файл `CNAME` в репозитории не нужен: GitHub его не использует.

При смене домена измените его в Settings → Pages и `NEXT_PUBLIC_SITE_URL` в `deploy.yml`.

Node.js: проект требует ≥ 20.9 (Next.js 16); в CI используется версия из `.nvmrc` (22 LTS).

## Публикация на обычном хостинге

1. `npm run build`
2. Загрузите **содержимое** папки `out/` в корень сайта (`public_html`, `www`, `htdocs` и т. п.) по FTP / в файловом менеджере хостинга.
3. Готово — сайт работает на любом статическом хостинге (Apache, Nginx, cPanel, PS.kz, Hoster.kz и т. д.).

Если сайт размещается не в корне домена, а в подпапке (например `https://example.kz/sad/`):

```bash
NEXT_PUBLIC_BASE_PATH=/sad npm run build
```

## Что важно знать

- **Язык:** по умолчанию казахский. Язык меняется только кнопкой KZ / RU, сохраняется в `localStorage`,
  атрибут `lang` у `<html>` обновляется. Автоопределения по браузеру/геолокации нет.
- **Только светлая тема:** `color-scheme: only light`, Tailwind `dark:` отключён — авто-затемнение
  Chrome/Android не меняет цвета сайта.
- **Шрифты:** Nunito (заголовки) и Noto Sans (текст) подключены локально (`@fontsource`),
  с полной поддержкой казахских букв Ә Ғ Қ Ң Ө Ұ Ү Һ І. Автоматический `uppercase` не используется.
- **Якорная навигация** учитывает разную высоту шапки (`--header-h`: 60px на мобильных, 72px на десктопе).
- **Анимации** только на `transform`/`opacity`, проигрываются один раз, учитывают `prefers-reduced-motion`;
  без JavaScript весь контент остаётся видимым.
- Мобильная и десктопная вёрстка разделены: `DesktopHeader`/`MobileHeader`, `DesktopHero`/`MobileHero`,
  `DesktopGallery`/`MobileGallery` и отдельные композиции в остальных секциях (переключение на `lg` = 1024px).

## Структура

```
app/            layout (SEO, JSON-LD), page, robots, sitemap, globals.css
components/
  layout/       Header (desktop + mobile), Footer, LanguageSwitch, Providers
  sections/     Hero, About, Groups, Clubs, Nutrition, Gallery (+Lightbox), Documents, Contacts
  decor/        SVG-орнаменты (қошқар мүйіз), юрта, домбра, солнце, облака, тюльпаны, иллюстрации
  mascots/      Маскоты — мальчик и девочка в казахских костюмах (SVG)
  ui/           Section, SectionHeading, Reveal, Buttons, SectionPhoto, Logo
config/         site.ts, content.ts, navigation.ts
i18n/           kk.ts, ru.ts, LanguageProvider
hooks/ lib/     scroll lock, active section, reveal, утилиты
public/         images/{hero,about,groups,gallery,nutrition,mascots}, decorations, documents, favicon.svg
scripts/        optimize-images.mjs, generate-icons.mjs
```
