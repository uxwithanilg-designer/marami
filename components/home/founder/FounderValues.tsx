"use client";

import { motion } from "motion/react";
import { founderPrinciples } from "@/content/home";
import { KineticText } from "@/components/motion/KineticText";
import { Reveal, RevealGroup, RevealItem } from "@/components/motion/Reveal";
import { Spotlight } from "@/components/motion/Spotlight";

const PRODUCTS = ["FINEX", "COUREX", "PAYEX", "COOPEX", "BOOKEX", "FUNDEX", "WATEX"];
const PRODUCT_NOTE: Record<string, string> = {
  FINEX: "Accounting",
  COUREX: "Courier",
  PAYEX: "Payroll",
  COOPEX: "Co-operatives",
  BOOKEX: "Book distribution",
  FUNDEX: "Private finance",
  WATEX: "Packaged water",
};

function ProductOrbit() {
  return (
    <div className="relative mx-auto aspect-square w-[82%] max-w-[420px] sm:w-full">
      <div aria-hidden className="absolute inset-[6%] rounded-full border border-brand-200/15" />
      <div aria-hidden className="absolute inset-[22%] rounded-full border border-dashed border-brand-200/15" />
            {/* centre */}
      <div className="absolute inset-[34%] grid place-items-center rounded-full bg-action text-center shadow-[0_0_0_10px_rgb(0_184_212/0.08)]">
        <div>
          <p className="font-display text-[clamp(1.1rem,2.6vw,1.45rem)] font-semibold tracking-tight text-white">REALEX</p>
          <p className="text-[12px] font-medium text-white/75">since 1992</p>
        </div>
      </div>
      {/* orbiting products */}
      <div className="animate-spin-slow absolute inset-[6%] [animation-duration:40s]">
        {PRODUCTS.map((p, i) => {
          const a = (i / PRODUCTS.length) * Math.PI * 2;
          const x = 50 + Math.cos(a) * 50;
          const y = 50 + Math.sin(a) * 50;
          return (
            <span key={p} className="absolute -translate-x-1/2 -translate-y-1/2" style={{ left: `${x}%`, top: `${y}%` }}>
              <span className="animate-spin-slow block [animation-direction:reverse] [animation-duration:40s]">
                <span className="flex flex-col items-center rounded-xl bg-raised px-3 py-2 ring-1 ring-white/12">
                  <span className="font-display text-[13px] font-semibold text-white">{p}</span>
                  <span className="text-[11px] text-fog">{PRODUCT_NOTE[p]}</span>
                </span>
              </span>
            </span>
          );
        })}
      </div>
      <motion.span
        aria-hidden
        className="absolute top-[6%] left-1/2 size-2.5 -translate-x-1/2 rounded-full bg-brand-300"
        animate={{ opacity: [0.4, 1, 0.4] }}
        transition={{ duration: 2, repeat: Infinity }}
      />
    </div>
  );
}

export function FounderValues() {
  return (
    <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
      <div className="grid gap-14 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
        <div>
          <Reveal>
            <p className="type-kicker border-t border-white/15 pt-6 text-brand-200">What Marami is built on</p>
          </Reveal>
          <KineticText
            text="Build exactly what the customer needs."
            className="type-h2 mt-5 max-w-[15ch] text-white"
          />
          <RevealGroup className="mt-12 grid gap-x-8 gap-y-8 sm:grid-cols-2" stagger={0.1}>
            {founderPrinciples.map((p) => (
              <RevealItem key={p.title} className="h-full">
                <Spotlight className="h-full border-t border-white/15 pt-5 pr-2 transition-colors duration-500">
                  <div className="relative z-10">
                    <h3 className="font-display text-[1.2rem] font-semibold tracking-[-0.015em] text-white">{p.title}</h3>
                    <p className="mt-2 text-[15px] leading-relaxed text-brand-50/65">{p.body}</p>
                  </div>
                </Spotlight>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
        <Reveal delay={0.2}>
          <ProductOrbit />
          <p className="type-caption mx-auto mt-8 max-w-sm text-center text-brand-50/70">
            Eight products since 1991, plus custom software for schools, hotels, pharma distributors, ad agencies and cab operators.
            One idea behind all of them.
          </p>
        </Reveal>
      </div>
    </div>
  );
}
