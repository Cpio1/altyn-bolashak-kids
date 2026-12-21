import { clubs, gallery } from "./content";

export type SectionId =
  | "about"
  | "groups"
  | "clubs"
  | "nutrition"
  | "gallery"
  | "parents"
  | "documents"
  | "contacts";

/** Разделы, которые реально отображаются (пустые скрываются). */
export const sectionVisibility: Record<SectionId, boolean> = {
  about: true,
  groups: true,
  clubs: clubs.length > 0,
  nutrition: true,
  gallery: gallery.length > 0,
  parents: true,
  documents: true,
  contacts: true,
};

const order: SectionId[] = ["about", "groups", "clubs", "nutrition", "gallery", "parents", "documents", "contacts"];

/** Пункты меню. «Басты бет» не нужен — главная открывается по логотипу. */
export const navItems: SectionId[] = order.filter((id) => sectionVisibility[id]);

export const HOME_ID = "home";
