"use client";

import dynamic from "next/dynamic";
import { AnimatePresence, motion, useInView } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { Check, FileCheck2, Headset, IndianRupee, LayoutGrid, Network, Smartphone, type LucideIcon } from "lucide-react";
import { heroJourney, heroJourneyDone } from "@/content/home";
import { useMediaQuery } from "@/lib/hooks";
import { cn, EASE_OUT_EXPO } from "@/lib/utils";

const CoreScene = dynamic(() => import("@/components/three/CoreScene"), { ssr: false });

const ICONS: Record<(typeof heroJourney)[number]["key"], LucideIcon> = {
  crm: Headset,
  layout: LayoutGrid,
  app: Smartphone,
  pay: IndianRupee,
  commission: Network,
  deed: FileCheck2,
};

const N = heroJourney.length;
const STEP_MS = 2600;
// Geometry in a 600 × 600 box: services sit on a ring around the Realex core.
const C = 300;
const R = 222;
const HUB = 92;
const round = (v: number) => Math.round(v * 100) / 100;
const NODES = heroJourney.map((_, i) => {
  const a = ((-90 + (360 / N) * i) * Math.PI) / 180;
  const x = round(C + R * Math.cos(a));
  const y = round(C + R * Math.sin(a));
  return { x, y, hx: round(C + HUB * Math.cos(a)), hy: round(C + HUB * Math.sin(a)) };
});

/**
 * Marami in one picture: a single plot sale moves from enquiry to sale deed,
 * lighting up each service in turn while every event flows into Realex-ERP.
 */
export function ServiceEngine() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.25 });
  const reduce = useMediaQuery("(prefers-reduced-motion: reduce)");
  const [tick, setTick] = useState(0);
  const [hover, setHover] = useState<number | null>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (!inView || reduce || hover !== null) return;
    const id = setInterval(() => setTick((t) => t + 1), STEP_MS);
    return () => clearInterval(id);
  }, [inView, reduce, hover]);

  const step = hover ?? (reduce ? N : tick % (N + 1));
  const cycle = Math.floor(tick / (N + 1));
  const done = step >= N;
  const current = done ? null : heroJourney[step];
  const event = current ?? heroJourneyDone;

  return (
    <div className="relative mx-auto w-full max-w-[620px]">
      <div ref={ref} className="relative aspect-square w-full">
        {/* wiring */}
        <svg viewBox="0 0 600 600" className="absolute inset-0 size-full overflow-visible" aria-hidden>
          <defs>
            <radialGradient id="eng-floor" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#00b8d4" stopOpacity="0.16" />
              <stop offset="70%" stopColor="#00b8d4" stopOpacity="0.03" />
              <stop offset="100%" stopColor="#00b8d4" stopOpacity="0" />
            </radialGradient>
          </defs>
          <circle cx={C} cy={C} r={292} fill="url(#eng-floor)" />
          <g className="animate-spin-slow" style={{ transformOrigin: "300px 300px" }}>
            <circle cx={C} cy={C} r={268} fill="none" stroke="rgb(142 230 243 / 0.12)" strokeWidth={1} strokeDasharray="1 9" />
          </g>
          <circle cx={C} cy={C} r={R} fill="none" stroke="rgb(142 230 243 / 0.14)" strokeWidth={1.5} />

          {/* the sale's progress around the ring */}
          <motion.circle
            key={`arc-${cycle}`}
            cx={C}
            cy={C}
            r={R}
            fill="none"
            stroke="#00b8d4"
            strokeWidth={2.5}
            strokeLinecap="round"
            transform={`rotate(-90 ${C} ${C})`}
            initial={{ pathLength: 0 }}
            animate={{ pathLength: step / N }}
            transition={{ duration: 1.1, ease: EASE_OUT_EXPO }}
          />

          {NODES.map((p, i) => (
            <line
              key={i}
              x1={p.x}
              y1={p.y}
              x2={p.hx}
              y2={p.hy}
              stroke={i < step ? "rgb(0 184 212 / 0.45)" : "rgb(142 230 243 / 0.12)"}
              strokeWidth={1.25}
              strokeDasharray={i < step ? undefined : "3 5"}
              style={{ transition: "stroke 600ms" }}
            />
          ))}

          {/* data packets into the core */}
          {(done ? NODES : current ? [NODES[step]] : []).map((p, i) => (
            <motion.circle
              key={`pk-${tick}-${hover}-${i}`}
              r={4.5}
              fill="#ffffff"
              initial={{ cx: p.x, cy: p.y, opacity: 0 }}
              animate={{ cx: p.hx, cy: p.hy, opacity: [0, 1, 1, 0] }}
              transition={{ duration: 0.95, delay: 0.35, ease: "easeInOut" }}
            />
          ))}
        </svg>

        {/* Realex core (3D) */}
        <div className="absolute top-1/2 left-1/2 size-[46%] -translate-x-1/2 -translate-y-1/2">
          <div
            aria-hidden
            className={cn(
              "absolute inset-[22%] rounded-full bg-brand/20 blur-2xl transition-opacity duration-1000",
              ready ? "opacity-0" : "opacity-100",
            )}
          />
          <div className={cn("absolute inset-0 transition-opacity duration-1000", ready ? "opacity-100" : "opacity-0")}>
            <CoreScene animate={!reduce} active={inView} pulse={tick} onReady={() => setReady(true)} />
          </div>
          <div className="pointer-events-none absolute inset-x-0 bottom-[2%] flex flex-col items-center">
            <span className="rounded-full border border-brand/30 bg-abyss/80 px-3 py-1 text-[12px] font-semibold text-white sm:text-[13px]">
              Realex-ERP
            </span>
          </div>
        </div>

        {/* services */}
        {heroJourney.map((n, i) => {
          const Icon = ICONS[n.key];
          const state = i < step ? "done" : i === step ? "active" : "idle";
          const p = NODES[i];
          return (
            <button
              key={n.key}
              type="button"
              onMouseEnter={() => setHover(i)}
              onMouseLeave={() => setHover(null)}
              onFocus={() => setHover(i)}
              onBlur={() => setHover(null)}
              aria-label={`${n.service}: ${n.idle}`}
              className="group absolute w-[25%] -translate-x-1/2 -translate-y-1/2 text-left outline-none sm:w-auto"
              style={{ left: `${p.x / 6}%`, top: `${p.y / 6}%` }}
            >
              <span
                className={cn(
                  "flex flex-col items-center gap-1.5 rounded-2xl whitespace-nowrap transition-[background-color,border-color,box-shadow] duration-500 sm:flex-row sm:gap-2.5 sm:border sm:p-1.5 sm:pr-3.5",
                  state === "active"
                    ? "sm:border-brand/60 sm:bg-[#07313b] sm:shadow-[0_0_0_5px_rgb(0_184_212/0.1),0_18px_40px_-18px_rgb(0_0_0/0.8)]"
                    : state === "done"
                      ? "sm:border-brand/20 sm:bg-deep/90"
                      : "sm:border-white/[0.08] sm:bg-deep/80",
                  "group-focus-visible:ring-2 group-focus-visible:ring-brand-300",
                )}
              >
                <span
                  className={cn(
                    "relative grid size-11 shrink-0 place-items-center rounded-xl border transition-colors duration-500 sm:size-9 sm:rounded-[10px]",
                    state === "active"
                      ? "border-transparent bg-action text-white"
                      : state === "done"
                        ? "border-brand/25 bg-brand/10 text-brand-200"
                        : "border-white/10 bg-deep text-fog",
                  )}
                >
                  <AnimatePresence initial={false} mode="popLayout">
                    <motion.span
                      key={state === "done" ? "check" : "icon"}
                      initial={{ scale: 0.4, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      exit={{ scale: 0.4, opacity: 0 }}
                      transition={{ duration: 0.35, ease: EASE_OUT_EXPO }}
                      className="grid place-items-center"
                    >
                      {state === "done" ? <Check className="size-4" strokeWidth={2.5} /> : <Icon className="size-[18px] sm:size-4" />}
                    </motion.span>
                  </AnimatePresence>
                  {state === "active" && (
                    <span
                      aria-hidden
                      className="absolute -inset-1 rounded-[14px] border border-brand/60"
                      style={{ animation: "pulse-ring 1.6s ease-out infinite" }}
                    />
                  )}
                </span>
                <span className="min-w-0 text-center sm:text-left">
                  <span
                    className={cn(
                      "block text-[11.5px] leading-tight font-semibold transition-colors duration-500 sm:text-[13.5px]",
                      state === "idle" ? "text-brand-50/70" : "text-white",
                    )}
                  >
                    {n.service}
                  </span>
                  <span className="mt-0.5 hidden text-[11.5px] leading-tight text-fog xl:block">{n.idle}</span>
                </span>
              </span>
            </button>
          );
        })}
      </div>

      {/* live event line */}
      <div className="relative mx-auto -mt-1 flex max-w-[440px] items-center gap-3 rounded-2xl border border-white/10 bg-deep/80 px-4 py-3 sm:-mt-3">
        <span className="relative flex size-2 shrink-0">
          <span className="animate-ping-dot size-2 rounded-full bg-signal" />
        </span>
        <div aria-live="polite" className="relative min-h-[2.6rem] min-w-0 flex-1 overflow-hidden">
          <AnimatePresence initial={false} mode="popLayout">
            <motion.div
              key={`${cycle}-${step}`}
              initial={{ y: 18, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -18, opacity: 0 }}
              transition={{ duration: 0.5, ease: EASE_OUT_EXPO }}
            >
              <p className="truncate text-[14px] font-semibold text-white">{event.title}</p>
              <p className="truncate text-[12.5px] text-fog">{event.meta}</p>
            </motion.div>
          </AnimatePresence>
        </div>
        <span className="shrink-0 rounded-full bg-white/[0.06] px-2.5 py-1 text-[11.5px] font-medium text-brand-100 tabular-nums">
          {done ? "Closed" : `${step + 1} of ${N}`}
        </span>
      </div>
      <p className="mt-3 text-center text-[12px] text-fog/70">Sample data · select a service to see its step</p>
    </div>
  );
}
