import { Koshkar } from "@/components/decor/Decor";
import { Mascot } from "@/components/mascots/Mascot";
import { cn } from "@/lib/scroll";

type Props = {
  id: string;
  eyebrow: string;
  title: string;
  subtitle?: string;
  mascot?: "boy" | "girl";
  align?: "left" | "center";
  tone?: "teal" | "gold" | "green";
  className?: string;
};

const toneClass = {
  teal: "text-teal-600",
  gold: "text-gold-600",
  green: "text-green-600",
};

/**
 * Section title with a small ornament. The mascot sits *beside* the title
 * and never exceeds the title block height, so it can't grow the section
 * or overlap content. On small phones it shrinks, on the tiniest it hides.
 */
export function SectionHeading({ id, eyebrow, title, subtitle, mascot, align = "left", tone = "teal", className }: Props) {
  const centered = align === "center";
  return (
    <div className={cn("flex items-end gap-3 sm:gap-5", centered && "justify-center text-center", className)}>
      <div className={cn("min-w-0", centered && "flex flex-col items-center")}>
        <p className={cn("reveal reveal-up flex items-center gap-2 text-sm font-bold sm:text-[0.95rem]", toneClass[tone], centered && "justify-center")}>
          <Koshkar className="h-4 w-6 shrink-0" />
          <span>{eyebrow}</span>
        </p>
        <h2 id={`${id}-title`} className="reveal reveal-up mt-1.5 font-display text-[clamp(1.75rem,1.2rem+2.4vw,2.75rem)] font-extrabold leading-[1.1] text-ink" style={{ ["--reveal-delay" as string]: "60ms" }}>
          {title}
        </h2>
        {subtitle ? (
          <p className="reveal reveal-up mt-2 max-w-xl text-[0.98rem] leading-relaxed text-ink-soft sm:text-base" style={{ ["--reveal-delay" as string]: "120ms" }}>
            {subtitle}
          </p>
        ) : null}
      </div>
      {mascot ? (
        <Mascot
          variant={mascot}
          className={cn("hidden h-[72px] w-auto shrink-0 min-[360px]:block sm:h-[88px] lg:h-[104px]", centered ? "" : "ml-auto")}
        />
      ) : null}
    </div>
  );
}
