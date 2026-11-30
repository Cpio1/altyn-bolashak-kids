import { Wave } from "@/components/decor/Decor";
import { cn } from "@/lib/scroll";

type Props = {
  id: string;
  /** Background color — also used for the soft wave on top. */
  bg: string;
  className?: string;
  innerClassName?: string;
  children: React.ReactNode;
  decor?: React.ReactNode;
};

/**
 * A page section: its own soft wavy top edge (drawn over the previous
 * section, so it adds no height), header-aware anchor, compact paddings.
 */
export function Section({ id, bg, className, innerClassName, children, decor }: Props) {
  return (
    <section id={id} data-anchor aria-labelledby={`${id}-title`} className={cn("relative isolate", className)} style={{ backgroundColor: bg }}>
      <Wave className="pointer-events-none absolute inset-x-0 bottom-[calc(100%-1px)] h-5 w-full sm:h-7 lg:h-9" color={bg} />
      {decor ? (
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
          {decor}
        </div>
      ) : null}
      <div className={cn("container-page py-[clamp(2.75rem,6vw,5rem)]", innerClassName)}>{children}</div>
    </section>
  );
}
