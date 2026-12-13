import Image from "next/image";
import { clientLogos } from "@/content/home";

function Row({ logos, reverse = false, duration = "60s" }: { logos: string[]; reverse?: boolean; duration?: string }) {
  const list = (
    <ul className={`flex shrink-0 items-center gap-4 pr-4 ${reverse ? "animate-marquee-reverse" : "animate-marquee"} group-hover:[animation-play-state:paused]`}>
      {logos.map((src) => (
        <li key={src} className="relative h-16 w-36 shrink-0 overflow-hidden rounded-2xl bg-white shadow-[0_8px_24px_-12px_rgb(0_0_0/0.6)] sm:h-20 sm:w-44">
          <Image src={src} alt="" fill sizes="176px" className="object-contain p-2.5" />
        </li>
      ))}
    </ul>
  );
  return (
    <div className="group flex overflow-hidden" style={{ ["--marquee-duration" as string]: duration }}>
      {list}
      <div aria-hidden className="flex">
        {list}
      </div>
    </div>
  );
}

export function TrustMarquee() {
  const a = clientLogos.slice(0, 21);
  const b = clientLogos.slice(21);
  return (
    <section aria-label="Real estate companies that use Realex-ERP" className="relative overflow-x-clip bg-abyss pt-6 pb-20 text-white">
      <div className="mx-auto flex max-w-[1320px] items-center gap-4 px-5 sm:px-8">
        <span className="h-px flex-1 bg-gradient-to-r from-transparent to-brand-200/25" />
        <p className="text-center text-[15px] text-fog">
          Used every day by more than <span className="font-semibold text-white">500 real estate companies</span>
        </p>
        <span className="h-px flex-1 bg-gradient-to-l from-transparent to-brand-200/25" />
      </div>
      <div className="mt-9 space-y-4 [mask-image:linear-gradient(90deg,transparent,#000_10%,#000_90%,transparent)]">
        <Row logos={a} duration="70s" />
        <Row logos={b} reverse duration="64s" />
      </div>
    </section>
  );
}
