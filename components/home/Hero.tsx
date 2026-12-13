import Image from "next/image";
import { Fragment, type CSSProperties } from "react";
import { ArrowRight, Play } from "lucide-react";
import { Magnetic } from "@/components/motion/Magnetic";
import { ServiceEngine } from "@/components/home/ServiceEngine";

const headline = ["The", "operating", "system", "for", "real", "estate", "companies."];

const d = (s: number) => ({ "--d": `${s}s` }) as CSSProperties;

export function Hero() {
  return (
    <section id="top" className="grain relative isolate overflow-hidden bg-abyss text-white">
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="aurora" />
        <div className="bg-grid-dark absolute inset-0" />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-abyss" />
      </div>

      <div className="relative z-10 mx-auto grid min-h-[100svh] w-full max-w-[1320px] items-center gap-12 px-5 pt-28 pb-20 sm:px-8 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.1fr)] lg:gap-10 lg:pt-32 lg:pb-24">
        {/* Copy */}
        <div className="max-w-[600px]">
          <p className="fade-up flex items-center gap-2.5 text-[14px] font-medium text-brand-100/80" style={d(0)}>
            <span className="animate-ping-dot size-2 rounded-full bg-signal" />
            Realex-ERP by Marami Infotech · since 1992
          </p>

          <h1 className="type-hero mt-5 max-w-[15ch] text-white">
            {headline.map((h, i) => (
              <Fragment key={i}>
                <span className="inline-block overflow-hidden pb-[0.08em] align-top">
                  <span className="rise inline-block" style={d(0.1 + i * 0.06)}>
                    {h}
                  </span>
                </span>{" "}
              </Fragment>
            ))}
          </h1>

          <p className="type-lead fade-up mt-6 max-w-[33rem] text-brand-50/75" style={d(0.6)}>
            Realex-ERP connects your sales team, associates, collections, accounts and registrations on one live system, so a
            plot sale moves from first enquiry to sale deed without anything being typed twice.
          </p>

          <div className="fade-up mt-8 flex flex-wrap items-center gap-3" style={d(0.75)}>
            <Magnetic>
              <a
                href="#contact"
                className="group inline-flex h-13 items-center gap-3 rounded-xl bg-action pr-1.5 pl-5 text-[15px] font-semibold text-white transition-colors hover:bg-action-hover"
              >
                Book a free demo
                <span className="grid size-10 place-items-center rounded-lg bg-white/15 transition-transform duration-500 ease-out-expo group-hover:translate-x-0.5">
                  <ArrowRight className="size-4" aria-hidden />
                </span>
              </a>
            </Magnetic>
            <a
              href="#concept"
              className="group inline-flex h-13 items-center gap-3 rounded-xl border border-white/15 pr-5 pl-1.5 text-[15px] font-medium text-white transition-colors hover:border-white/35 hover:bg-white/[0.04]"
            >
              <span className="grid size-10 place-items-center rounded-lg bg-white/10 transition-colors group-hover:bg-white/15">
                <Play className="size-3.5 fill-current" aria-hidden />
              </span>
              How Marami works
            </a>
          </div>

          <div className="fade-up mt-10 flex items-center gap-4 border-t border-white/10 pt-6" style={d(0.9)}>
            <div className="flex -space-x-2.5">
              {[3, 7, 12, 21].map((n) => (
                <span key={n} className="relative size-9 overflow-hidden rounded-full bg-white ring-2 ring-abyss">
                  <Image src={`/clients/${n}.jpg`} alt="" fill sizes="36px" className="object-contain p-1" />
                </span>
              ))}
            </div>
            <p className="text-[13.5px] leading-snug text-fog">
              Trusted by <span className="font-semibold text-white">500+ real estate companies</span>
              <br className="hidden sm:block" /> across Telangana &amp; Andhra Pradesh
            </p>
          </div>
        </div>

        {/* Marami service engine */}
        <div className="fade-up" style={d(0.45)}>
          <ServiceEngine />
        </div>
      </div>

      {/* scroll cue */}
      <div className="fade-up absolute bottom-7 left-1/2 hidden -translate-x-1/2 lg:block" style={d(1.3)} aria-hidden>
        <span className="relative block h-10 w-px overflow-hidden bg-white/15">
          <span className="animate-scroll-cue absolute inset-x-0 top-0 h-1/2 bg-brand" />
        </span>
      </div>
    </section>
  );
}
