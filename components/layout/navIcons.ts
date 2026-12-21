import { FileText, Heart, HeartHandshake, Images, Phone, Puzzle, Users, Utensils, type LucideIcon } from "lucide-react";
import type { SectionId } from "@/config/navigation";

export const navIcons: Record<SectionId, LucideIcon> = {
  about: Heart,
  groups: Users,
  clubs: Puzzle,
  nutrition: Utensils,
  gallery: Images,
  parents: HeartHandshake,
  documents: FileText,
  contacts: Phone,
};

export const navTones: Record<SectionId, string> = {
  about: "bg-coral/12 text-coral-600",
  groups: "bg-gold-100 text-gold-600",
  clubs: "bg-green-100 text-green-600",
  nutrition: "bg-green-100 text-green-600",
  gallery: "bg-teal-100 text-teal-700",
  parents: "bg-coral/12 text-coral-600",
  documents: "bg-gold-100 text-gold-600",
  contacts: "bg-teal-100 text-teal-700",
};
