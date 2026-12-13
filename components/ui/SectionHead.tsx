import type { ReactNode } from "react";
import { KineticText } from "@/components/motion/KineticText";
import { Reveal } from "@/components/motion/Reveal";
import { cn } from "@/lib/utils";

/**
 * Editorial section header: a hairline across the column, a plain-language
 * kicker on the left, the headline and lead on the right.
 */
export function SectionHead({
  kicker,
  title,
  lead,
  tone = "light",
  aside,
  className,
}: {
  kicker: string;
  title: string;
  lead?: ReactNode;
  tone?: "light" | "dark";
  aside?: ReactNode;
  className?: string;
}) {
  const dark = tone === "dark";
  return (
    <header
      className={cn(
        "grid gap-x-12 gap-y-5 border-t pt-6 md:grid-cols-[12rem_minmax(0,1fr)] lg:grid-cols-[14rem_minmax(0,1fr)]",
        dark ? "border-white/15" : "border-ink/15",
        className,
      )}
    >
      <Reveal blur={false} y={10}>
        <p className={cn("type-kicker", dark ? "text-brand-200" : "text-brand-700")}>{kicker}</p>
      </Reveal>
      <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end">
        <div>
          <KineticText text={title} className={cn("type-h2 max-w-[19ch]", dark ? "text-white" : "text-ink")} />
          {lead && (
            <Reveal delay={0.1} blur={false}>
              <p className={cn("type-lead mt-5 max-w-[36rem]", dark ? "text-brand-50/70" : "text-muted")}>{lead}</p>
            </Reveal>
          )}
        </div>
        {aside}
      </div>
    </header>
  );
}
