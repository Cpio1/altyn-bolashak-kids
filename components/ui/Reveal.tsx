import { cn } from "@/lib/scroll";

type Props = {
  as?: "div" | "li" | "article" | "section" | "p";
  className?: string;
  delay?: number;
  variant?: "up" | "left" | "right" | "pop";
  children: React.ReactNode;
} & React.HTMLAttributes<HTMLElement>;

/**
 * One-time reveal on scroll (CSS-driven, transform + opacity only).
 * Content stays visible if JavaScript is disabled.
 */
export function Reveal({ as: Tag = "div", className, delay = 0, variant = "up", children, style, ...rest }: Props) {
  return (
    <Tag
      className={cn("reveal", `reveal-${variant}`, className)}
      style={{ ...style, ["--reveal-delay" as string]: `${delay}ms` }}
      {...rest}
    >
      {children}
    </Tag>
  );
}
