import type { Dictionary } from "./kk";

export const ru: Dictionary = {
  langName: "Русский",
  langShort: "RU",

  meta: {
    skip: "Перейти к основному содержанию",
  },

  nav: {
    about: "О нас",
    groups: "Группы",
    clubs: "Кружки",
    nutrition: "Питание",
    gallery: "Галерея",
    documents: "Документы",
    contacts: "Контакты",
  },

  header: {
    homeLabel: "Детский сад «Алтын Болашақ» — главная",
    tagline: "детский сад",
    contact: "Связаться",
    whatsapp: "Написать в WhatsApp",
    openMenu: "Открыть меню",
    closeMenu: "Закрыть меню",
    menuTitle: "Разделы",
    switchLang: "Выбор языка",
    call: "Позвонить",
  },

  hero: {
    eyebrow: "Детский сад",
    title: "Алтын Болашақ",
    subtitle: "Счастливое детство — начало светлого будущего!",
    description: "Тёплая и дружелюбная атмосфера для роста, развития и новых открытий вашего ребёнка.",
    stats: {
      ages: "2–5 лет",
      groups: "3 группы",
      meals: "5-разовое питание",
      hours: "06:30–18:30",
    },
    statsHint: {
      ages: "возраст детей",
      groups: "по возрасту",
      meals: "каждый день",
      hours: "режим работы",
    },
    contact: "Связаться",
    whatsapp: "WhatsApp",
    illustrationLabel: "Декоративная иллюстрация детского сада",
  },

  about: {
    eyebrow: "Давайте знакомиться",
    title: "О нас",
    lead: "«Алтын Болашақ» — детский сад, в котором дети растут, развиваются и знакомятся с окружающим миром.",
    body: "В детском саду воспитываются дети от 2 до 5 лет. Обучение и воспитание проводятся на казахском языке. Дети распределяются по трём возрастным группам.",
    goalLabel: "Наша цель",
    goal: "Сделать детство каждого ребёнка интересным и наполненным новыми открытиями.",
    facts: {
      groups: { value: "3 группы", label: "по возрасту детей" },
      ages: { value: "2–5 лет", label: "возраст детей" },
      language: { value: "Казахский язык", label: "язык обучения" },
      meals: { value: "5-разовое", label: "питание" },
      hours: { value: "06:30–18:30", label: "режим работы" },
    },
  },

  groups: {
    eyebrow: "По возрасту детей",
    title: "Группы",
    subtitle: "Дети распределяются по трём возрастным группам.",
    items: {
      junior: { name: "Младшая группа", text: "Первые шаги и новые открытия." },
      middle: { name: "Средняя группа", text: "Игры, познание и творчество." },
      senior: { name: "Старшая группа", text: "Шаг к новым знаниям и большим достижениям." },
    },
  },

  clubs: {
    eyebrow: "Дополнительные занятия",
    title: "Кружки",
  },

  nutrition: {
    eyebrow: "Ежедневное питание",
    title: "Пятиразовое питание",
    description: "Ежедневное питание детей организовано пять раз в день.",
    perDay: "раз в день",
    foods: {
      fruits: "Фрукты",
      porridge: "Каша",
      vegetables: "Овощи",
      dairy: "Молочные продукты",
      tableware: "Посуда",
    },
    decorNote: "Изображения носят декоративный характер.",
    openMenu: "Открыть меню",
  },

  gallery: {
    eyebrow: "Наша жизнь",
    title: "Галерея",
    prevPage: "Предыдущие фото",
    nextPage: "Следующие фото",
    page: (i: number, n: number) => `Страница ${i} из ${n}`,
    toPage: (i: number) => `Страница ${i}`,
    open: "Увеличить фото",
    close: "Закрыть",
    prev: "Предыдущее фото",
    next: "Следующее фото",
    counter: (i: number, n: number) => `${i} из ${n}`,
    categories: {
      building: "Здание",
      playroom: "Игровая",
      group: "Группа",
      bedroom: "Спальня",
      lesson: "Занятие",
      event: "Праздник",
      territory: "Территория",
    },
  },

  documents: {
    eyebrow: "Официальная информация",
    title: "Документы",
    open: "Посмотреть",
    newTab: "откроется в новой вкладке",
  },

  contacts: {
    eyebrow: "Всегда на связи",
    title: "Контакты",
    orgName: "Детский сад «Алтын Болашақ»",
    subtitle: "Остались вопросы? Позвоните или напишите нам — мы с радостью ответим.",
    phone: "Телефон",
    hours: "Режим работы",
    instagram: "Instagram",
    address: "Адрес",
    call: "Позвонить",
    whatsapp: "Написать в WhatsApp",
    instagramBtn: "Страница Instagram",
    twoGis: "Открыть в 2GIS",
    mapTitle: "Детский сад на карте",
    whatsappMessage: "Здравствуйте! Хочу узнать подробнее о детском саде «Алтын Болашақ».",
  },

  footer: {
    rights: "Все права защищены.",
    tagline: "Счастливое детство — начало светлого будущего!",
  },
};
