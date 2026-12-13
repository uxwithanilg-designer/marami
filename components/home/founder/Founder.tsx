import { FounderIntro } from "./FounderIntro";
import { FounderQuote } from "./FounderQuote";
import { FounderJourney } from "./FounderJourney";
import { FounderValues } from "./FounderValues";

export function Founder() {
  return (
    <section id="founder" aria-label="Founder's story" className="grain relative overflow-x-clip bg-abyss pt-24 text-white md:pt-36">
      <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute top-20 -right-40 h-[600px] w-[600px] rounded-full bg-brand/10 blur-[140px]" />
        <div className="absolute top-[40%] -left-40 h-[500px] w-[500px] rounded-full bg-deepteal/40 blur-[140px]" />
      </div>
      <div className="relative">
        <FounderIntro />
        <div className="py-28 md:py-40">
          <FounderQuote />
        </div>
        <FounderJourney />
        <div className="py-24 md:py-36">
          <FounderValues />
        </div>
      </div>
    </section>
  );
}
