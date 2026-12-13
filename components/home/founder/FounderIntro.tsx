"use client";

import Image from "next/image";
import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { CountUp } from "@/components/motion/CountUp";
import { KineticText } from "@/components/motion/KineticText";
import { Reveal } from "@/components/motion/Reveal";
import { site } from "@/content/site";
import { EASE_OUT_EXPO } from "@/lib/utils";

/** The founder feature, set like a magazine profile. */
export function FounderIntro() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const blockY = useTransform(scrollYProgress, [0, 1], [40, -40]);

  return (
    <div ref={ref} className="relative mx-auto max-w-[1320px] px-5 sm:px-8">
      <Reveal blur={false} y={10}>
        <p className="type-kicker flex items-baseline justify-between border-t border-white/15 pt-6 text-brand-200">
          <span>The founder</span>
          <span className="hidden text-fog sm:inline">A profile · 1991 to today</span>
        </p>
      </Reveal>

      <div className="mt-12 grid gap-14 lg:mt-16 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-20">
        <div>
          <KineticText
            as="h2"
            text="It started with ₹10,000 and one promise."
            className="max-w-[13ch] font-display text-[clamp(2.6rem,6vw,5.1rem)] leading-[0.98] font-medium tracking-[-0.025em] text-white"
          />
          <Reveal delay={0.15} blur={false}>
            <p className="type-lead mt-7 max-w-[34rem] text-brand-100">
              How {site.founder.name} turned a three-person start-up into the software behind more than 500 real estate companies.
            </p>
          </Reveal>

          <div className="type-story mt-10 max-w-[36rem] space-y-6 text-brand-50/80">
            <Reveal blur={false}>
              <p className="">
                Hyderabad, 1991. Three friends from NIIT pooled ₹10,000 each and started a software company called Exnora Infosys.
                Their first product was FINEX, an accounting package for small businesses.
              </p>
            </Reveal>
            <Reveal blur={false} delay={0.05}>
              <p>
                A year later, a real estate company came to them with needs no accounting software could handle — plots, agents,
                commissions, instalments. Shylender promised to build every one of them. He kept that promise, the software was
                named <span className="text-white">REALEX</span>, and that first client began sending others his way.
              </p>
            </Reveal>
          </div>

          <Reveal delay={0.1} blur={false}>
            <dl className="mt-12 grid max-w-[36rem] grid-cols-2 border-t border-white/15">
              <div className="border-r border-white/15 pt-5 pr-6">
                <dt className="text-[14px] text-fog">Starting capital, 1991</dt>
                <dd className="type-figure mt-2 text-[clamp(2rem,4vw,3rem)] text-white">
                  <CountUp to={30000} prefix="₹" />
                </dd>
              </div>
              <div className="pt-5 pl-6">
                <dt className="text-[14px] text-fog">Companies on Realex, 2026</dt>
                <dd className="type-figure mt-2 text-[clamp(2rem,4vw,3rem)] text-brand">
                  <CountUp to={500} suffix="+" />
                </dd>
              </div>
            </dl>
          </Reveal>
        </div>

        {/* Portrait */}
        <figure className="relative order-first mx-auto w-full max-w-[440px] lg:order-none lg:mt-24">
          <div className="relative">
          <motion.div aria-hidden className="absolute top-8 -right-4 -bottom-4 left-8 sm:-right-6 sm:-bottom-6" style={{ y: blockY }}>
            <motion.div
              className="h-full w-full origin-left bg-brand"
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true, margin: "0px 0px -15% 0px" }}
              transition={{ duration: 1.1, ease: EASE_OUT_EXPO }}
            />
          </motion.div>
          <motion.div
            className="relative aspect-[4/5] overflow-hidden bg-raised"
            initial={{ clipPath: "inset(0% 0% 100% 0%)" }}
            whileInView={{ clipPath: "inset(0% 0% 0% 0%)" }}
            viewport={{ once: true, margin: "0px 0px -15% 0px" }}
            transition={{ duration: 1.3, delay: 0.25, ease: EASE_OUT_EXPO }}
          >
            {/* no zoom or parallax on the photo itself, so it stays pin-sharp */}
            <Image
              src="/founder/founder-shylender-2022.jpg"
              alt={`${site.founder.name}, ${site.founder.title} of Marami Infotech Limited`}
              fill
              quality={90}
              sizes="(min-width: 1024px) 440px, 90vw"
              className="object-cover object-top"
            />
          </motion.div>
          </div>
          <figcaption className="relative mt-9 flex gap-3">
            <span aria-hidden className="mt-2 size-2 shrink-0 rounded-full bg-signal" />
            <span className="type-caption text-brand-50/70">
              <span className="text-white not-italic">{site.founder.name}</span>, {site.founder.title}. On the cover of Silicon India
              Startup City, October 2022.
            </span>
          </figcaption>
        </figure>
      </div>
    </div>
  );
}
