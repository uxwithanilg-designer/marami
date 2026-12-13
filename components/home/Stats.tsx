import { stats } from "@/content/home";
import { CountUp } from "@/components/motion/CountUp";
import { Reveal, RevealGroup, RevealItem } from "@/components/motion/Reveal";

/** Full-bleed deep-teal band (the logo's second colour) with white figures. */
export function Stats() {
  return (
    <section aria-label="Marami in numbers" className="relative overflow-hidden bg-deepteal text-white">
      <div aria-hidden className="bg-grid-dark pointer-events-none absolute inset-0 opacity-60" />
      <div className="relative mx-auto max-w-[1320px] px-5 py-16 sm:px-8 md:py-24">
        <Reveal blur={false} y={12}>
          <p className="type-h3 max-w-[30ch] text-white">
            Three decades of building one thing well: software that runs real estate companies.
          </p>
        </Reveal>
        <RevealGroup className="mt-12 grid grid-cols-2 gap-x-6 gap-y-10 border-t border-white/15 pt-10 md:grid-cols-5" stagger={0.08}>
          {stats.map((s, i) => (
            <RevealItem key={s.label} y={16} className={i === stats.length - 1 ? "col-span-2 md:col-span-1" : undefined}>
              <CountUp to={s.value} prefix={s.prefix} suffix={s.suffix} className="type-figure block text-[clamp(2.6rem,4.8vw,3.9rem)] text-white" />
              <p className="mt-3 max-w-[16rem] text-[14.5px] leading-snug text-white/75">{s.label}</p>
            </RevealItem>
          ))}
        </RevealGroup>
        <p className="mt-10 text-[13px] text-white/55">Market share figure as reported in CIO Insider, 2020.</p>
      </div>
    </section>
  );
}
