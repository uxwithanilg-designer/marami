"use client";

import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { Plus } from "lucide-react";
import { faqs } from "@/content/home";
import { site } from "@/content/site";
import { KineticText } from "@/components/motion/KineticText";
import { Reveal } from "@/components/motion/Reveal";
import { WhatsAppIcon } from "@/components/layout/WhatsAppFab";
import { cn, EASE_OUT_EXPO } from "@/lib/utils";

export function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section id="faq" className="relative bg-white pb-24 md:pb-32">
      <div className="mx-auto grid max-w-[1320px] gap-12 px-5 sm:px-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-20">
        <div>
          <Reveal blur={false} y={10}>
            <p className="type-kicker border-t border-ink/15 pt-6 text-brand-700">Questions</p>
          </Reveal>
          <KineticText text="What people ask us first." className="type-h2 mt-5 max-w-[12ch]" />
          <Reveal delay={0.1} blur={false}>
            <div className="mt-10 rounded-[20px] bg-abyss p-6 text-white">
              <p className="font-display text-[1.2rem] font-semibold">Still have a question?</p>
              <p className="mt-1.5 text-[15px] text-fog">Message our Secunderabad team on WhatsApp, or send us an email.</p>
              <div className="mt-5 flex flex-wrap gap-2">
                <a
                  href={site.whatsapp.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-action px-4 text-[15px] font-semibold text-white transition-colors hover:bg-action-hover"
                >
                  <WhatsAppIcon className="size-5" /> WhatsApp us
                </a>
                <a href={`mailto:${site.email}`} className="inline-flex min-h-11 items-center rounded-xl border border-white/20 px-4 text-[15px] font-medium">
                  {site.email}
                </a>
              </div>
            </div>
          </Reveal>
        </div>

        <ul className="border-b border-ink/15 lg:mt-6">
          {faqs.map((f, i) => {
            const isOpen = open === i;
            return (
              <li key={f.q} className="border-t border-ink/15">
                <h3>
                  <button
                    type="button"
                    id={`faq-q-${i}`}
                    aria-expanded={isOpen}
                    aria-controls={`faq-a-${i}`}
                    onClick={() => setOpen(isOpen ? null : i)}
                    className="flex min-h-16 w-full items-center justify-between gap-6 py-5 text-left font-display text-[clamp(1.1rem,1.6vw,1.3rem)] font-semibold tracking-[-0.015em]"
                  >
                    {f.q}
                    <span className={cn("grid size-9 shrink-0 place-items-center rounded-full border border-ink/15 transition-[transform,background-color] duration-500 ease-out-expo", isOpen && "rotate-45 border-brand bg-brand")}>
                      <Plus className="size-4" aria-hidden />
                    </span>
                  </button>
                </h3>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={`faq-a-${i}`}
                      role="region"
                      aria-labelledby={`faq-q-${i}`}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.5, ease: EASE_OUT_EXPO }}
                      className="overflow-hidden"
                    >
                      <p className="max-w-[40rem] pb-6 text-[16px] leading-relaxed text-muted">{f.a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
