"use client";

import Image from "next/image";
import { useState } from "react";
import type { Photo } from "@/config/content";
import { useLanguage } from "@/i18n/LanguageProvider";
import { assetPath } from "@/lib/assets";

type Props = {
  photo: Photo | null;
  /** Shown when there is no photo yet or it fails to load (never a broken image). */
  fallback: React.ReactNode;
  sizes: string;
  priority?: boolean;
  className?: string;
};

export function SectionPhoto({ photo, fallback, sizes, priority, className }: Props) {
  const { lang } = useLanguage();
  const [failed, setFailed] = useState(false);
  if (!photo || failed) return <>{fallback}</>;
  return (
    <Image
      src={assetPath(photo.src)}
      alt={photo.alt[lang]}
      fill
      sizes={sizes}
      priority={priority}
      loading={priority ? undefined : "lazy"}
      onError={() => setFailed(true)}
      className={className}
      style={{ objectFit: "cover", objectPosition: photo.position ?? "center" }}
    />
  );
}
