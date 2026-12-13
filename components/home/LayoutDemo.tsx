"use client";

import { AnimatePresence, motion } from "motion/react";
import { useMemo, useRef, useState } from "react";
import { MousePointerClick } from "lucide-react";
import { KineticText } from "@/components/motion/KineticText";
import { Reveal } from "@/components/motion/Reveal";
import { cn, EASE_OUT_EXPO } from "@/lib/utils";
import { PLOT_LIGHT } from "@/lib/plots";

type Plot = { i: number; x: number; y: number; s: number; corner: boolean; area: number; face: string; no: string };

// Lifecycle order: available → booked → sold (fully paid) → registered.
const ST = PLOT_LIGHT;
const DUES = ["Open for booking", "₹4.2 L balance due", "Fully paid · deed pending", "Sale deed registered"];

function buildPlots(): Plot[] {
  let seed = 7;
  const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const rows: [string, number, string][] = [
    ["A", 40, "North"],
    ["A", 110, "South"],
    ["B", 216, "North"],
    ["B", 286, "South"],
  ];
  const xs: number[] = [];
  for (let i = 0; i < 6; i++) xs.push(10 + i * 44);
  for (let i = 0; i < 6; i++) xs.push(314 + i * 44);
  const out: Plot[] = [];
  let k = 0;
  rows.forEach(([blk, y, face], ri) =>
    xs.forEach((x, ci) => {
      const v = rnd();
      const s = v < 0.45 ? 0 : v < 0.7 ? 1 : v < 0.92 ? 2 : 3;
      const corner = ci === 0 || ci === 5 || ci === 6 || ci === 11;
      const area = corner ? 200 : [150, 167, 167, 183][Math.floor(rnd() * 4)];
      out.push({ i: k++, x, y, s, corner, area, face, no: `${blk}-${(ri % 2) * 12 + ci + 1}` });
    }),
  );
  return out;
}

const FILTERS = ["All", "Available", "Booked", "Sold", "Registered", "Corner", "East/West"] as const;

function Road({ y, h, label }: { y: number; h: number; label: string }) {
  return (
    <g>
      <rect x="0" y={y} width="640" height={h} fill="#E3F2F4" />
      <line x1="0" x2="640" y1={y + h / 2} y2={y + h / 2} stroke="#9DBDC3" strokeDasharray="8 8" />
      <text x="574" y={y + h / 2 + 4} fill="#4B6168" fontSize="11" textAnchor="end">
        {label}
      </text>
    </g>
  );
}

export function LayoutDemo() {
  const plots = useMemo(() => buildPlots(), []);
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>("All");
  const [hover, setHover] = useState<number | null>(null);
  const [selected, setSelected] = useState<number>(13);
  const wrap = useRef<HTMLDivElement>(null);
  const [tip, setTip] = useState<{ x: number; y: number } | null>(null);

  const match = (p: Plot) => {
    switch (filter) {
      case "All":
        return true;
      case "Corner":
        return p.corner;
      case "East/West":
        return p.i % 12 === 0 || p.i % 12 === 11;
      default:
        return ST[p.s].label === filter;
    }
  };

  const counts = ST.map((_, s) => plots.filter((p) => p.s === s).length);
  const active = plots[hover ?? selected];

  const place = (p: Plot) => {
    const svg = wrap.current?.querySelector("svg");
    if (!svg || !wrap.current) return;
    const r = svg.getBoundingClientRect();
    const w = wrap.current.getBoundingClientRect();
    const sx = r.width / 640;
    setTip({ x: r.left - w.left + (p.x + 20) * sx, y: r.top - w.top + p.y * sx });
  };

  return (
    <section id="layout" className="relative overflow-hidden bg-white py-24 md:py-32">
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
        <div className="grid grid-cols-[minmax(0,1fr)] gap-12 lg:grid-cols-[minmax(0,0.78fr)_minmax(0,1.22fr)] lg:items-center lg:gap-14">
          <div>
            <Reveal blur={false} y={10}>
              <p className="type-kicker border-t border-ink/15 pt-6 text-brand-700">Digital layout — try it</p>
            </Reveal>
            <KineticText text="Your whole venture, live on one map." className="type-h2 mt-5 max-w-[16ch]" />
            <Reveal delay={0.1}>
              <p className="type-lead mt-5 max-w-md text-muted">
                Every plot shows its status at a glance and links to its booking, payments and documents. Associates share vacant plots with
                customers in seconds — straight from the app.
              </p>
            </Reveal>
            <Reveal delay={0.2}>
              <div className="mt-10 grid grid-cols-2 gap-x-6 gap-y-6 sm:grid-cols-4 lg:grid-cols-2">
                {ST.map((s, i) => (
                  <div key={s.label} className="border-t border-line pt-3">
                    <span className="type-figure block text-[2.1rem]">{counts[i]}</span>
                    <span className="mt-1.5 flex items-center gap-2 text-[14px] text-muted">
                      <span className="size-3 shrink-0 rounded-[4px] border" style={{ background: s.fill, borderColor: s.stroke }} />
                      {s.label}
                    </span>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>

          <Reveal delay={0.1}>
            <div className="rounded-[22px] bg-mist p-4 ring-1 ring-line sm:p-6">
              <div className="no-scrollbar -mx-1 flex gap-2 overflow-x-auto px-1 pb-1" role="group" aria-label="Filter plots">
                {FILTERS.map((f) => (
                  <button
                    key={f}
                    type="button"
                    aria-pressed={filter === f}
                    onClick={() => setFilter(f)}
                    className={cn(
                      "min-h-11 shrink-0 rounded-full px-4 text-[14px] font-medium whitespace-nowrap ring-1 transition-colors",
                      filter === f ? "bg-abyss text-white ring-abyss" : "bg-white text-ink ring-line hover:ring-ink/30",
                    )}
                  >
                    {f}
                  </button>
                ))}
              </div>

              <div ref={wrap} className="relative mt-4" onPointerLeave={() => setHover(null)}>
                <svg viewBox="0 0 640 400" className="h-auto w-full" role="img" aria-label="Interactive venture layout with 48 plots, roads and a park">
                  <Road y={4} h={32} label="40' road" />
                  <Road y={180} h={32} label="33' road" />
                  <Road y={356} h={32} label="33' road" />
                  <rect x="276" y="36" width="34" height="320" fill="#E3F2F4" />
                  <rect x="584" y="40" width="50" height="312" rx="10" fill="#E3F2F4" stroke="#9DBDC3" strokeDasharray="4 4" />
                  <text x="609" y="200" fill="#4B6168" fontSize="12" textAnchor="middle" transform="rotate(-90 609 200)">
                    Park
                  </text>
                  {plots.map((p) => {
                    const on = match(p);
                    const st = ST[p.s];
                    const isActive = (hover ?? selected) === p.i;
                    return (
                      <motion.g
                        key={p.i}
                        initial={{ opacity: 0, y: 10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: (p.i % 12) * 0.025 + Math.floor(p.i / 12) * 0.08, duration: 0.6, ease: EASE_OUT_EXPO }}
                      >
                        <rect
                          x={p.x}
                          y={p.y}
                          width="40"
                          height="66"
                          rx="4"
                          fill={st.fill}
                          fillOpacity={on ? 1 : 0.18}
                          stroke={isActive ? "#031318" : st.stroke}
                          strokeWidth={isActive ? 2.5 : 1}
                          strokeOpacity={on ? 1 : 0.3}
                          tabIndex={0}
                          role="button"
                          aria-label={`Plot ${p.no}, ${st.label}, ${p.area} square yards, ${p.face} facing`}
                          className="cursor-pointer outline-none transition-[fill-opacity,stroke-opacity] duration-300"
                          onPointerEnter={(e) => {
                            if (e.pointerType === "mouse") {
                              setHover(p.i);
                              place(p);
                            }
                          }}
                          onFocus={() => {
                            setHover(p.i);
                            place(p);
                          }}
                          onBlur={() => setHover(null)}
                          onClick={() => {
                            setSelected(p.i);
                            place(p);
                          }}
                        />
                        <text
                          x={p.x + 20}
                          y={p.y + 37}
                          fill={on ? st.text : "#4B6168"}
                          fillOpacity={on ? 1 : 0.35}
                          fontSize="9.5"
                          fontWeight={500}
                          textAnchor="middle"
                          pointerEvents="none"
                        >
                          {p.no}
                        </text>
                      </motion.g>
                    );
                  })}
                </svg>

                {/* desktop tooltip */}
                <AnimatePresence>
                  {hover !== null && tip && (
                    <motion.div
                      key="tip"
                      className="pointer-events-none absolute z-10 hidden w-52 -translate-x-1/2 -translate-y-full rounded-2xl bg-abyss px-4 py-3 text-white shadow-xl md:block"
                      style={{ left: tip.x, top: tip.y - 10 }}
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.2 }}
                    >
                      <PlotCard p={plots[hover]} dark />
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* details card (tap on phones) */}
              <div className="mt-4 flex items-center gap-4 rounded-2xl bg-white p-4 md:hidden">
                <PlotCard p={active} />
              </div>
              <p className="mt-4 hidden items-center gap-2 text-[13px] text-muted md:flex">
                <MousePointerClick className="size-4" aria-hidden /> Hover over a plot to see its details. Sample data.
              </p>
              <p className="mt-3 text-center text-[13px] text-muted md:hidden">Tap any plot · sample data</p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function PlotCard({ p, dark = false }: { p: Plot; dark?: boolean }) {
  const st = ST[p.s];
  return (
    <div className="w-full">
      <div className="flex items-center justify-between">
        <span className="tabular-nums text-[15px] font-semibold">Plot {p.no}</span>
        <span
          className="rounded-full px-2 py-0.5 text-[11px] font-semibold"
          style={
            p.s === 0
              ? { background: dark ? "rgb(255 255 255 / 0.12)" : "#f2f8f9", color: dark ? "#ffffff" : "#4b6168" }
              : { background: st.fill, color: st.text }
          }
        >
          {st.label}
        </span>
      </div>
      <p className={cn("mt-1 text-[12px]", dark ? "text-fog" : "text-muted")}>
        {p.area} sq.yd · {p.face} facing{p.corner ? " · Corner" : ""}
      </p>
      <p className={cn("mt-0.5 tabular-nums text-[12px]", dark ? "text-brand-200" : "text-brand-700")}>{DUES[p.s]}</p>
    </div>
  );
}
