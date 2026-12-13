"use client";

import { motion } from "motion/react";
import { onboarding, reasons } from "@/content/home";
import { RevealGroup, RevealItem } from "@/components/motion/Reveal";
import { SectionHead } from "@/components/ui/SectionHead";
import { EASE_OUT_EXPO } from "@/lib/utils";

export function WhyMarami() {
  return (
    <section id="why" className="relative bg-white py-24 md:py-32">
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
        <SectionHead
          kicker="Why Marami"
          title="Why developers stay with us for decades."
          lead="Most of our clients came through another client’s recommendation. These are the reasons they give."
        />

        <RevealGroup className="mt-14 grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-3" stagger={0.07}>
          {reasons.map((r) => (
            <RevealItem key={r.title} y={20} className="border-t border-ink/15 pt-5">
              <h3 className="font-display text-[1.3rem] font-semibold tracking-[-0.018em]">{r.title}</h3>
              <p className="mt-2 text-[16px] leading-relaxed text-muted">{r.body}</p>
            </RevealItem>
          ))}
        </RevealGroup>

        {/* getting started */}
        <div className="mt-24 rounded-[22px] bg-mist p-6 ring-1 ring-line sm:p-10">
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <h3 className="type-h3 max-w-[20ch]">Getting started is a conversation, not a project.</h3>
            <p className="max-w-xs text-[15px] text-muted">From the first call to going live, one team stays with you.</p>
          </div>
          <ol className="relative mt-10 grid gap-8 md:grid-cols-4 md:gap-6">
            <svg aria-hidden className="absolute top-[7px] left-0 hidden h-2 w-full md:block" preserveAspectRatio="none" viewBox="0 0 100 2">
              <motion.line
                x1="0"
                y1="1"
                x2="100"
                y2="1"
                stroke="#00B8D4"
                strokeWidth="2"
                vectorEffect="non-scaling-stroke"
                initial={{ pathLength: 0 }}
                whileInView={{ pathLength: 1 }}
                viewport={{ once: true, margin: "0px 0px -20% 0px" }}
                transition={{ duration: 1.6, ease: EASE_OUT_EXPO }}
              />
            </svg>
            {onboarding.map((o, i) => (
              <motion.li
                key={o.title}
                className="relative pl-8 md:pt-9 md:pl-0"
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "0px 0px -20% 0px" }}
                transition={{ delay: 0.25 + i * 0.22, duration: 0.7, ease: EASE_OUT_EXPO }}
              >
                <span aria-hidden className="absolute top-1 left-0 size-4 rounded-full border-[3px] border-brand bg-white md:top-0" />
                {i < onboarding.length - 1 && <span aria-hidden className="absolute top-6 bottom-[-2rem] left-[7px] w-0.5 bg-brand/40 md:hidden" />}
                <p className="font-display text-[1.15rem] font-semibold tracking-[-0.015em]">{o.title}</p>
                <p className="mt-1.5 text-[15px] leading-relaxed text-muted">{o.body}</p>
              </motion.li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
