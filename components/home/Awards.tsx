import Image from "next/image";
import { awards } from "@/content/home";
import { RevealGroup, RevealItem } from "@/components/motion/Reveal";
import { SectionHead } from "@/components/ui/SectionHead";
import { Tilt } from "@/components/motion/Tilt";

export function Awards() {
  return (
    <section id="awards" className="grain relative overflow-hidden bg-deep py-24 text-white md:py-32">
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="bg-grid-dark absolute inset-0 opacity-60" />
      </div>
      <div className="relative mx-auto max-w-[1320px] px-5 sm:px-8">
        <SectionHead
          tone="dark"
          kicker="Recognition"
          title="Recognised for software that lasts."
          lead="The Economic Times honoured Marami at ET Excellence Telangana 2026 for Excellence in Software Product Development. In 2020, CIO Insider named it among India’s most recommended real estate technology providers."
        />

        <RevealGroup className="no-scrollbar -mx-5 mt-14 flex snap-x snap-mandatory gap-5 overflow-x-auto px-5 pb-4 sm:-mx-8 sm:px-8 md:mx-0 md:grid md:grid-cols-4 md:overflow-visible md:px-0" stagger={0.1}>
          {awards.map((a, i) => (
            <RevealItem key={a.key} className={`w-[78%] shrink-0 snap-center sm:w-[46%] md:w-auto ${i === 0 ? "md:col-span-2 md:row-span-2" : i === 3 ? "md:col-span-2" : ""}`}>
              <Tilt max={6} className="group h-full">
                <figure className="relative flex h-full flex-col overflow-hidden rounded-[18px] bg-raised/70 p-3 ring-1 ring-white/10">
                  <div className={`relative overflow-hidden rounded-[12px] bg-white ${i === 0 ? "aspect-[4/5] md:aspect-auto md:flex-1" : i === 3 ? "aspect-[2/1]" : "aspect-[4/5]"}`}>
                    <Image
                      src={a.img}
                      alt={`${a.title} — ${a.note}`}
                      fill
                      sizes={i === 0 ? "(min-width: 768px) 50vw, 80vw" : "(min-width: 768px) 25vw, 80vw"}
                      className={a.key === "et-stage" ? "object-cover object-[50%_20%]" : "object-contain p-1"}
                    />
                    <span aria-hidden className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/40 to-transparent transition-transform duration-1000 group-hover:translate-x-full" />
                  </div>
                  <figcaption className="px-2 pt-4 pb-2">
                    <p className="font-display text-[1.15rem] font-semibold tracking-[-0.015em]">{a.title}</p>
                    <p className="mt-1 text-[15px] text-brand-50/65">{a.note}</p>
                    <p className="type-caption mt-2 text-fog">{a.by}</p>
                  </figcaption>
                </figure>
              </Tilt>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
