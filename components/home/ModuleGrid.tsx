"use client";

import { motion } from "motion/react";
import { useState } from "react";
import {
  ArrowRight,
  Boxes,
  BriefcaseBusiness,
  Building2,
  ChevronDown,
  ContactRound,
  HardHat,
  Headset,
  IdCard,
  KeyRound,
  Landmark,
  LandPlot,
  LayoutGrid,
  ShieldCheck,
  Signature,
  Smartphone,
  type LucideIcon,
} from "lucide-react";
import { modules } from "@/content/home";
import { cn, EASE_OUT_EXPO } from "@/lib/utils";

const ICONS: Record<(typeof modules)[number]["key"], LucideIcon> = {
  sales: Building2,
  finance: Landmark,
  layout: LayoutGrid,
  crm: ContactRound,
  telemarketing: Headset,
  estates: LandPlot,
  hr: IdCard,
  cheque: Signature,
  property: KeyRound,
  construction: HardHat,
  material: Boxes,
  asset: BriefcaseBusiness,
  admin: ShieldCheck,
  mobile: Smartphone,
};

const PHONE_PREVIEW = 6;

/** Every Realex-ERP module as a calm, scannable grid (hairline cells, one icon style). */
export function ModuleGrid() {
  const [expanded, setExpanded] = useState(false);

  return (
    <div className="mt-20 md:mt-24">
      <div className="flex flex-wrap items-end justify-between gap-4 border-t border-white/10 pt-8">
        <div>
          <p className="type-kicker text-brand-200">All modules</p>
          <h3 className="type-h3 mt-2 text-white">Everything Realex-ERP covers, at a glance.</h3>
        </div>
        <p className="text-[14px] text-fog">
          <span className="font-semibold text-white tabular-nums">{modules.length}</span> modules, one database
        </p>
      </div>

      <motion.ul
        className="mt-8 grid grid-cols-1 gap-px overflow-hidden rounded-[20px] bg-white/[0.08] ring-1 ring-white/[0.08] sm:grid-cols-2 lg:grid-cols-4"
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "0px 0px -12% 0px" }}
        variants={{ show: { transition: { staggerChildren: 0.045 } } }}
      >
        {modules.map((m, i) => {
          const Icon = ICONS[m.key];
          return (
            <motion.li
              key={m.key}
              variants={{
                hidden: { opacity: 0, y: 18 },
                show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE_OUT_EXPO } },
              }}
              className={cn(
                "group relative flex gap-4 bg-deep p-5 transition-colors duration-300 hover:bg-[#08303a] sm:flex-col sm:gap-0 sm:p-6",
                !expanded && i >= PHONE_PREVIEW && "max-sm:hidden",
              )}
            >
              <span className="grid size-10 shrink-0 place-items-center rounded-[10px] border border-brand/25 bg-brand/10 text-brand-200 transition-[background-color,border-color,color,transform] duration-300 group-hover:-translate-y-0.5 group-hover:border-transparent group-hover:bg-action group-hover:text-white">
                <Icon className="size-[18px]" strokeWidth={1.75} aria-hidden />
              </span>
              <span className="min-w-0 sm:mt-5">
                <span className="block text-[15.5px] leading-snug font-semibold text-white">{m.name}</span>
                <span className="mt-1.5 block text-[13.5px] leading-relaxed text-fog">{m.body}</span>
              </span>
            </motion.li>
          );
        })}

        {/* closing cell: fills the last row and points to a conversation */}
        <motion.li
          variants={{
            hidden: { opacity: 0, y: 18 },
            show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE_OUT_EXPO } },
          }}
          className={cn(
            "relative flex flex-col justify-between gap-5 bg-[#07313b] p-6 sm:col-span-2 sm:p-7",
            !expanded && "max-sm:hidden",
          )}
        >
          <span>
            <span className="block text-[17px] leading-snug font-semibold text-white">Something your business does differently?</span>
            <span className="mt-2 block max-w-md text-[14px] leading-relaxed text-brand-50/70">
              Realex itself began in 1992 as a build for one client&apos;s exact needs. Tell us how you work and we&apos;ll show you how
              it fits.
            </span>
          </span>
          <a
            href="#contact"
            className="group/cta inline-flex w-fit items-center gap-2 rounded-xl bg-action px-4 py-2.5 text-[14.5px] font-semibold text-white transition-colors hover:bg-action-hover"
          >
            Talk to our team
            <ArrowRight className="size-4 transition-transform duration-300 group-hover/cta:translate-x-0.5" aria-hidden />
          </a>
        </motion.li>
      </motion.ul>

      {/* phones: show six, expand to all */}
      {!expanded && (
        <button
          type="button"
          onClick={() => setExpanded(true)}
          className="mt-3 flex min-h-12 w-full items-center justify-center gap-2 rounded-2xl border border-white/10 text-[14.5px] font-medium text-white sm:hidden"
        >
          Show all {modules.length} modules
          <ChevronDown className="size-4" aria-hidden />
        </button>
      )}
    </div>
  );
}
