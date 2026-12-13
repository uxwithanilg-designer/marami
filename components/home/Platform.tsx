"use client";

import { motion } from "motion/react";
import { CircleCheck } from "lucide-react";
import type { ReactNode } from "react";
import { suites } from "@/content/home";
import { SectionHead } from "@/components/ui/SectionHead";
import { Reveal } from "@/components/motion/Reveal";
import { Spotlight } from "@/components/motion/Spotlight";
import { cn, EASE_OUT_EXPO, mulberry32 } from "@/lib/utils";
import { PLOT_DARK } from "@/lib/plots";
import { ModuleGrid } from "@/components/home/ModuleGrid";

const view = { once: true, margin: "0px 0px -10% 0px" } as const;

/* ---------- mini visuals ---------- */
function PipelineVisual() {
  const stages = [
    { k: "Enquiries", v: 248 },
    { k: "Site visits", v: 96 },
    { k: "Bookings", v: 41 },
    { k: "Registered", v: 23 },
  ];
  return (
    <div className="mt-6 grid gap-x-8 gap-y-3 sm:grid-cols-[minmax(0,1fr)_auto]">
      <ul className="space-y-2.5">
        {stages.map((s, i) => (
          <li key={s.k} className="grid grid-cols-[6.5rem_minmax(0,1fr)_2.5rem] items-center gap-3 text-[12.5px]">
            <span className="text-brand-50/75">{s.k}</span>
            <span className="h-7 overflow-hidden rounded-md bg-white/[0.04] ring-1 ring-white/[0.06]">
              <motion.span
                className="block h-full rounded-md bg-brand"
                style={{ opacity: 0.35 + i * 0.21 }}
                initial={{ width: 0 }}
                whileInView={{ width: `${Math.max(10, (s.v / 248) * 100)}%` }}
                viewport={view}
                transition={{ delay: 0.15 + i * 0.12, duration: 1.1, ease: EASE_OUT_EXPO }}
              />
            </span>
            <span className="text-right font-semibold text-white tabular-nums">{s.v}</span>
          </li>
        ))}
      </ul>
      <div className="flex items-end gap-6 border-t border-white/10 pt-3 sm:flex-col sm:items-start sm:justify-end sm:gap-1 sm:border-t-0 sm:border-l sm:pt-0 sm:pl-6">
        <p className="type-figure text-[2rem] text-white">9.3%</p>
        <p className="max-w-[9rem] text-[12px] leading-snug text-fog">of enquiries reached registration this month</p>
      </div>
    </div>
  );
}

const GRID = (() => {
  const rnd = mulberry32(9);
  return Array.from({ length: 42 }, (_, i) => {
    const v = rnd();
    return { i, s: v < 0.55 ? 0 : v < 0.75 ? 1 : v < 0.9 ? 2 : 3, d: rnd() * 6, dur: 4 + rnd() * 5 };
  });
})();

function LayoutVisual() {
  return (
    <div className="relative mt-6 flex-1">
      <div className="grid grid-cols-6 gap-1.5 rounded-2xl bg-white/[0.03] p-3 ring-1 ring-white/10">
        {GRID.map((p) => (
          <span
            key={p.i}
            className={cn("aspect-[4/5] rounded-[5px] border", p.i >= 18 && p.i < 24 && "mt-3")}
            style={{
              borderColor: PLOT_DARK[p.s].stroke,
              background: PLOT_DARK[p.s].fill,
              animation: p.s === 0 ? `plot-blink ${p.dur}s ease-in-out ${p.d}s infinite` : undefined,
            }}
          />
        ))}
      </div>
      <div className="mt-4 flex flex-wrap gap-x-4 gap-y-1.5 text-[11px] text-fog">
        {PLOT_DARK.map((st) => (
          <span key={st.label} className="flex items-center gap-1.5">
            <span className="size-2.5 rounded-[3px] border" style={{ background: st.fill, borderColor: st.stroke }} />
            {st.label}
          </span>
        ))}
      </div>
      <div className="glass-dark mt-4 rounded-2xl p-3.5">
        <p className="tabular-nums text-[12px] font-semibold text-white">Plot B-12 · 183 sq.yd</p>
        <p className="mt-0.5 text-[11px] text-fog">East facing · Booked · ₹4.2 L due</p>
      </div>
    </div>
  );
}

function FinanceVisual() {
  return (
    <div className="mt-6">
      <svg viewBox="0 0 260 90" className="h-24 w-full" aria-hidden>
        <defs>
          <linearGradient id="fin-fill" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0" stopColor="#00B8D4" stopOpacity="0.45" />
            <stop offset="1" stopColor="#00B8D4" stopOpacity="0" />
          </linearGradient>
        </defs>
        <motion.path
          d="M0 70 C30 64 40 52 70 54 S110 34 140 38 S190 18 220 22 S250 10 260 8 L260 90 L0 90Z"
          fill="url(#fin-fill)"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={view}
          transition={{ delay: 0.6, duration: 1 }}
        />
        <motion.path
          d="M0 70 C30 64 40 52 70 54 S110 34 140 38 S190 18 220 22 S250 10 260 8"
          fill="none"
          stroke="#4FD6EA"
          strokeWidth="2.5"
          strokeLinecap="round"
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={view}
          transition={{ duration: 1.6, ease: EASE_OUT_EXPO }}
        />
      </svg>
      <div className="mt-3 flex flex-wrap gap-2">
        {["Ledgers", "TDS", "Cost centres", "Bank reco"].map((t) => (
          <span key={t} className="flex items-center gap-1 rounded-full bg-white/5 px-2.5 py-1 text-[11px] text-brand-100 ring-1 ring-white/10">
            <CircleCheck className="size-3 text-brand-300" aria-hidden />
            {t}
          </span>
        ))}
      </div>
    </div>
  );
}

function ProjectsVisual() {
  const rows = [
    { k: "Land documents", v: 100 },
    { k: "Layout approval", v: 78 },
    { k: "Construction", v: 54 },
  ];
  return (
    <div className="mt-6 space-y-3.5">
      {rows.map((r, i) => (
        <div key={r.k}>
          <div className="flex justify-between text-[12px]">
            <span className="text-brand-50/80">{r.k}</span>
            <span className="tabular-nums text-fog">{r.v}%</span>
          </div>
          <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-white/[0.06]">
            <motion.span
              className="block h-full rounded-full bg-gradient-to-r from-brand-700 via-brand to-brand-200"
              initial={{ width: 0 }}
              whileInView={{ width: `${r.v}%` }}
              viewport={view}
              transition={{ delay: 0.2 + i * 0.15, duration: 1.2, ease: EASE_OUT_EXPO }}
            />
          </div>
        </div>
      ))}
    </div>
  );
}

function OpsVisual() {
  return (
    <div className="mt-6">
      <div className="flex items-center">
        {["#0e5767", "#00809a", "#075b6a", "#007488", "#0b4a56"].map((c, i) => (
          <span key={c} className="-ml-2 grid size-10 place-items-center rounded-full text-[12px] font-semibold text-white ring-2 ring-raised first:ml-0" style={{ background: c }}>
            {["SK", "RV", "AM", "PL", "NR"][i]}
          </span>
        ))}
        <span className="-ml-2 grid size-10 place-items-center rounded-full bg-white/10 text-[11px] text-white ring-2 ring-raised">+81</span>
      </div>
      <div className="mt-4 space-y-2">
        {[
          { k: "Salaries processed", on: true },
          { k: "Menu-level permissions", on: true },
          { k: "Data locked till 31 Mar", on: true },
        ].map((r, i) => (
          <motion.div
            key={r.k}
            className="flex items-center justify-between rounded-xl bg-white/[0.04] px-3 py-2 text-[12px] text-brand-50/85 ring-1 ring-white/10"
            initial={{ opacity: 0, x: -10 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={view}
            transition={{ delay: 0.15 + i * 0.12, duration: 0.6, ease: EASE_OUT_EXPO }}
          >
            {r.k}
            <span className="relative h-4 w-7 rounded-full bg-action">
              <span className="absolute top-0.5 right-0.5 size-3 rounded-full bg-white" />
            </span>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

function MobileVisual() {
  return (
    <div className="relative mt-6 flex items-end gap-4">
      <div className="relative h-40 w-24 shrink-0 rounded-[22px] border-[5px] border-abyss bg-gradient-to-b from-brand-900 to-raised shadow-[0_20px_40px_-15px_rgb(0_0_0/0.7)]">
        <span className="absolute top-1.5 left-1/2 h-1.5 w-8 -translate-x-1/2 rounded-full bg-abyss" />
        <div className="absolute inset-x-2 top-6 grid grid-cols-3 gap-1">
          {Array.from({ length: 12 }, (_, i) => (
            <span
              key={i}
              className="aspect-square rounded-[3px] border"
              style={{ background: PLOT_DARK[i % 4 === 1 ? 2 : i % 5 === 2 ? 3 : 0].fill, borderColor: PLOT_DARK[i % 4 === 1 ? 2 : i % 5 === 2 ? 3 : 0].stroke }}
            />
          ))}
        </div>
      </div>
      <div className="flex-1 space-y-2">
        {[
          { t: "New booking request", m: "Plot C-08 · Associate Ravi" },
          { t: "Day collection", m: "₹3,20,000 · 14 receipts" },
          { t: "Commission statement", m: "March · ready to share" },
        ].map((n, i) => (
          <motion.div
            key={n.t}
            className="glass-dark rounded-xl px-3 py-2"
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={view}
            transition={{ delay: 0.25 + i * 0.15, duration: 0.6, ease: EASE_OUT_EXPO }}
          >
            <p className="text-[12px] font-semibold text-white">{n.t}</p>
            <p className="text-[11px] text-fog">{n.m}</p>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

const cardMeta: Record<string, { visual: () => ReactNode; span: string }> = {
  sales: { visual: PipelineVisual, span: "md:col-span-2" },
  layout: { visual: LayoutVisual, span: "md:row-span-2" },
  finance: { visual: FinanceVisual, span: "" },
  land: { visual: ProjectsVisual, span: "" },
  ops: { visual: OpsVisual, span: "" },
  mobile: { visual: MobileVisual, span: "md:col-span-2" },
};

export function Platform() {
  return (
    <section id="platform" className="grain relative overflow-hidden bg-deep py-24 text-white md:py-32">
      <div aria-hidden className="pointer-events-none absolute inset-0">
                <div className="bg-grid-dark absolute inset-0 opacity-70" />
      </div>
      <div className="relative mx-auto max-w-[1320px] px-5 sm:px-8">
        <SectionHead
          tone="dark"
          kicker="The platform"
          title="Fourteen modules, one live platform."
          lead="Sales, land, finance and people work on the same data, so nothing is entered twice and every report is current."
        />

        <div className="no-scrollbar -mx-5 mt-12 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-4 sm:-mx-8 sm:px-8 md:mx-0 md:grid md:grid-cols-3 md:overflow-visible md:px-0 md:pb-0">
          {suites.map((s, i) => {
            const meta = cardMeta[s.key];
            const Visual = meta.visual;
            return (
              <Reveal key={s.key} delay={(i % 3) * 0.08} className={cn("w-[86%] shrink-0 snap-center sm:w-[62%] md:w-auto", meta.span)}>
                <Spotlight className="h-full rounded-[20px] bg-raised/70 p-6 ring-1 ring-white/10 sm:p-7">
                  <div className="relative z-10 flex h-full flex-col">
                    <h3 className="type-h3">{s.title}</h3>
                    <p className="mt-2 text-[15px] leading-relaxed text-brand-50/65">{s.body}</p>
                    <Visual />
                    <ul className="mt-auto flex flex-wrap gap-1.5 pt-6">
                      {s.modules.map((m) => (
                        <li key={m} className="rounded-full bg-white/5 px-2.5 py-1 text-[12px] text-brand-100/80 ring-1 ring-white/10">
                          {m}
                        </li>
                      ))}
                    </ul>
                  </div>
                </Spotlight>
              </Reveal>
            );
          })}
        </div>

        <ModuleGrid />
      </div>
    </section>
  );
}
