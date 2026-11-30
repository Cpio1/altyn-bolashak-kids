import type { GalleryCategory, DocumentKind } from "@/config/content";
import type { SectionId } from "@/config/navigation";

export const kk = {
  langName: "Қазақша",
  langShort: "KZ",

  meta: {
    skip: "Негізгі мазмұнға өту",
  },

  nav: {
    about: "Біз туралы",
    groups: "Топтар",
    clubs: "Үйірмелер",
    nutrition: "Тамақтану",
    gallery: "Галерея",
    documents: "Құжаттар",
    contacts: "Байланыс",
  } satisfies Record<SectionId, string>,

  header: {
    homeLabel: "«Алтын Болашақ» балабақшасы — басты бет",
    tagline: "балабақшасы",
    contact: "Байланысу",
    whatsapp: "WhatsApp-қа жазу",
    openMenu: "Мәзірді ашу",
    closeMenu: "Мәзірді жабу",
    menuTitle: "Бөлімдер",
    switchLang: "Тілді таңдау",
    call: "Қоңырау",
  },

  hero: {
    eyebrow: "Балабақша",
    title: "Алтын Болашақ",
    subtitle: "Бақытты балалық шақ — жарқын болашақтың бастауы!",
    description: "Балаңыздың өсіп, дамып, жаңа білім алуына арналған жылы әрі мейірімді орта.",
    stats: {
      ages: "2–5 жас",
      groups: "3 топ",
      meals: "5 мезгіл тамақтану",
      hours: "06:30–18:30",
    },
    statsHint: {
      ages: "балалар жасы",
      groups: "жас ерекшелігіне қарай",
      meals: "күн сайын",
      hours: "жұмыс уақыты",
    },
    contact: "Байланысу",
    whatsapp: "WhatsApp",
    illustrationLabel: "Балабақшаның безендірілген суреті",
  },

  about: {
    eyebrow: "Танысайық",
    title: "Біз туралы",
    lead: "«Алтын Болашақ» балабақшасы — балалардың өсіп, дамуына және қоршаған ортаны танып-білуіне арналған орта.",
    body: "Балабақшада 2 жастан 5 жасқа дейінгі балаларға қазақ тілінде тәрбие мен білім беріледі. Балалар жас ерекшеліктеріне сәйкес үш топқа бөлінеді.",
    goalLabel: "Біздің мақсатымыз",
    goal: "Әр баланың балалық шағын қызықты әрі мазмұнды ету.",
    facts: {
      groups: { value: "3 топ", label: "жас ерекшелігіне қарай" },
      ages: { value: "2–5 жас", label: "балалар жасы" },
      language: { value: "Қазақ тілі", label: "тәрбие мен оқыту тілі" },
      meals: { value: "5 мезгіл", label: "тамақтану" },
      hours: { value: "06:30–18:30", label: "жұмыс уақыты" },
    },
  },

  groups: {
    eyebrow: "Жас ерекшелігіне қарай",
    title: "Топтар",
    subtitle: "Балалар жасына сәйкес үш топқа бөлінеді.",
    items: {
      junior: { name: "Кіші топ", text: "Алғашқы қадамдар мен жаңа ашылулар." },
      middle: { name: "Ортаңғы топ", text: "Ойын, таным және шығармашылық." },
      senior: { name: "Ересек топ", text: "Жаңа білім мен үлкен жетістіктерге қадам." },
    } as Record<string, { name: string; text: string }>,
  },

  clubs: {
    eyebrow: "Қосымша сабақтар",
    title: "Үйірмелер",
  },

  nutrition: {
    eyebrow: "Күнделікті тамақтану",
    title: "5 мезгіл тамақтану",
    description: "Балалардың күнделікті тамақтануы бес мезгіл ұйымдастырылады.",
    perDay: "мезгіл күніне",
    foods: {
      fruits: "Жемістер",
      porridge: "Ботқа",
      vegetables: "Көкөністер",
      dairy: "Сүт өнімдері",
      tableware: "Ыдыс-аяқ",
    },
    decorNote: "Суреттер безендіру үшін берілген.",
    openMenu: "Ас мәзірін ашу",
  },

  gallery: {
    eyebrow: "Біздің күнделікті өміріміз",
    title: "Галерея",
    showAll: "Барлық суреттер",
    showLess: "Жасыру",
    open: "Суретті үлкейту",
    close: "Жабу",
    prev: "Алдыңғы сурет",
    next: "Келесі сурет",
    counter: (i: number, n: number) => `${i} / ${n}`,
    categories: {
      building: "Ғимарат",
      playroom: "Ойын бөлмесі",
      group: "Топ",
      bedroom: "Жатын бөлме",
      lesson: "Сабақ",
      event: "Іс-шара",
      territory: "Аула",
    } satisfies Record<GalleryCategory, string>,
  },

  documents: {
    eyebrow: "Ресми ақпарат",
    title: "Құжаттар",
    open: "Ашу",
    kinds: {
      general: "Балабақша құжаттары",
      founding: "Құрылтай құжаттары",
      education: "Білім беру құжаттары",
      other: "Басқа материалдар",
    } satisfies Record<DocumentKind, string>,
    newTab: "жаңа бетте ашылады",
  },

  contacts: {
    eyebrow: "Біз әрқашан байланыстамыз",
    title: "Байланыс",
    orgName: "«Алтын Болашақ» балабақшасы",
    subtitle: "Сұрақтарыңыз болса, қоңырау шалыңыз немесе жазыңыз — біз қуана жауап береміз.",
    phone: "Телефон",
    hours: "Жұмыс уақыты",
    instagram: "Instagram",
    address: "Мекенжай",
    call: "Қоңырау шалу",
    whatsapp: "WhatsApp арқылы жазу",
    instagramBtn: "Instagram парақшасы",
    twoGis: "2GIS-те ашу",
    mapTitle: "Балабақша картада",
    whatsappMessage: "Сәлеметсіз бе! «Алтын Болашақ» балабақшасы туралы білгім келеді.",
  },

  footer: {
    rights: "Барлық құқықтар қорғалған.",
    tagline: "Бақытты балалық шақ — жарқын болашақтың бастауы!",
  },
};

export type Dictionary = typeof kk;
