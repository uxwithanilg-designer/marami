"use client";

import { AnimatePresence, motion, useInView } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { BadgeCheck, Bell, CalendarCheck, Check, IndianRupee, MapPin, PhoneCall, TrendingUp } from "lucide-react";
import { conceptSteps } from "@/content/home";
import { SectionHead } from "@/components/ui/SectionHead";
import { Reveal } from "@/components/motion/Reveal";
import { cn, EASE_OUT_EXPO, mulberry32 } from "@/lib/utils";
import { PLOT_LIGHT } from "@/lib/plots";

const audiences = ["Open-plot developers", "Villa & apartment builders", "Real estate groups", "Associate & marketing networks"];

/* ---------------- Visual 1: launch a venture ---------------- */
const LAUNCH_PLOTS = (() => {
  const rnd = mulberry32(21);
  return Array.from({ length: 40 }, (_, i) => {
    const v = rnd();
    return { i, s: v < 0.6 ? 0 : v < 0.8 ? 1 : v < 0.92 ? 2 : 3 };
  });
})();
// Plots that get booked live while the visual is on screen.
const LIVE_ORDER = [2, 27, 16, 33, 8, 21];

function LaunchVisual() {
  const [live, setLive] = useState(0);
  useEffect(() => {
    const id = window.setInterval(() => setLive((n) => (n + 1) % (LIVE_ORDER.length + 1)), 1500);
    return () => window.clearInterval(id);
  }, []);
  const bookedNow = new Set(LIVE_ORDER.slice(0, live));
  const counts = [0, 0, 0, 0];
  LAUNCH_PLOTS.forEach((p) => counts[p.s === 0 && bookedNow.has(p.i) ? 1 : p.s]++);
  return (
    <div className="relative h-full w-full">
      <div className="absolute inset-0 overflow-hidden rounded-[22px] border border-line bg-white shadow-[0_40px_80px_-40px_rgb(3_19_24/0.35)]">
        <div className="flex items-center gap-2.5 border-b border-line px-5 py-3.5">
          <span className="grid size-6 place-items-center rounded-md bg-deepteal text-[11px] font-bold text-white">R</span>
          <span className="text-[12.5px] font-medium text-ink">Realex · Digital layout</span>
          <span className="ml-auto flex items-center gap-1.5 rounded-full border border-line px-2.5 py-1 text-[11px] font-medium text-muted">
            <span className="animate-ping-dot size-1.5 rounded-full bg-signal" /> Live
          </span>
        </div>
        <div className="p-5 sm:p-6">
          <div className="flex items-end justify-between">
            <div>
              <p className="text-[12px] text-muted">Venture</p>
              <p className="text-lg font-semibold tracking-tight">Sri Sai Township · Phase 2</p>
            </div>
            <p className="hidden items-center gap-1 text-[12px] text-muted sm:flex">
              <MapPin className="size-3.5" aria-hidden /> Shadnagar
            </p>
          </div>
          <div className="mt-5 grid grid-cols-10 gap-1.5">
            {LAUNCH_PLOTS.map((p) => (
              <motion.div
                key={p.i}
                className={cn(
                  "relative aspect-[4/5] rounded-[5px] border transition-colors duration-700",
                  p.i % 10 === 4 && "mr-2 sm:mr-3",
                  p.i >= 20 && p.i < 30 && "mt-2",
                )}
                style={{
                  borderColor: PLOT_LIGHT[p.s === 0 && bookedNow.has(p.i) ? 1 : p.s].stroke,
                  background: PLOT_LIGHT[p.s === 0 && bookedNow.has(p.i) ? 1 : p.s].fill,
                }}
                initial={{ opacity: 0, scale: 0.4, y: 12 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ delay: 0.15 + (p.i % 10) * 0.035 + Math.floor(p.i / 10) * 0.09, duration: 0.6, ease: EASE_OUT_EXPO }}
              >
                {p.i === 13 && (
                  <motion.span
                    className="absolute -inset-1 rounded-[7px] border-2 border-action"
                    animate={{ opacity: [0, 1, 1, 0] }}
                    transition={{ duration: 3.2, repeat: Infinity, times: [0, 0.15, 0.8, 1], delay: 1.4 }}
                  />
                )}
              </motion.div>
            ))}
          </div>
          <ul className="mt-5 flex flex-wrap gap-x-4 gap-y-2 text-[12px] text-muted">
            {PLOT_LIGHT.map((st, i) => (
              <li key={st.label} className="flex items-center gap-1.5">
                <span className="size-2.5 rounded-[3px] border" style={{ background: st.fill, borderColor: st.stroke }} />
                {st.label}
                <span className="font-semibold text-ink tabular-nums">{counts[i]}</span>
              </li>
            ))}
          </ul>
          <div className="mt-4 flex flex-wrap gap-2 border-t border-line pt-4">
            {["Plot A-14", "200 sq.yd", "East facing", "₹6,400 / sq.yd"].map((t, i) => (
              <motion.span
                key={t}
                className="rounded-lg bg-mist px-2.5 py-1.5 text-[11.5px] font-medium text-ink tabular-nums"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.1 + i * 0.1, duration: 0.6, ease: EASE_OUT_EXPO }}
              >
                {t}
              </motion.span>
            ))}
          </div>
        </div>
      </div>
      <motion.div
        className="glass-light absolute -right-3 -bottom-5 flex items-center gap-3 rounded-2xl px-4 py-3 sm:-right-6"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.5, duration: 0.7, ease: EASE_OUT_EXPO }}
      >
        <span className="grid size-9 place-items-center rounded-xl bg-brand-50 text-brand-700">
          <Check className="size-4" aria-hidden />
        </span>
        <span>
          <span className="block text-[13px] font-semibold">Layout published</span>
          <span className="block text-[11px] text-muted">Visible to 120 associates</span>
        </span>
      </motion.div>
    </div>
  );
}

/* ---------------- Visual 2: team sells from the app ---------------- */
const VACANT = [
  { no: "A-14", area: "200 sq.yd", face: "East" },
  { no: "A-17", area: "167 sq.yd", face: "North" },
  { no: "B-03", area: "183 sq.yd", face: "East" },
  { no: "B-09", area: "150 sq.yd", face: "West" },
];

function SellVisual() {
  const [booked, setBooked] = useState(false);
  useEffect(() => {
    const id = window.setInterval(() => setBooked((b) => !b), 2600);
    return () => window.clearInterval(id);
  }, []);
  return (
    <div className="relative grid h-full w-full place-items-center">
      <motion.div
        className="glass-light absolute top-6 -left-2 z-10 flex max-w-[220px] items-center gap-3 rounded-2xl px-3.5 py-3 sm:left-0"
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.5, duration: 0.7, ease: EASE_OUT_EXPO }}
      >
        <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-brand-50 text-brand-700">
          <PhoneCall className="size-4" aria-hidden />
        </span>
        <span className="min-w-0">
          <span className="block text-[12px] font-semibold">Telecaller follow-up</span>
          <span className="block truncate text-[11px] text-muted">Site visit fixed · Sun 11:00 AM</span>
        </span>
      </motion.div>

      <motion.div
        className="relative w-[250px] rounded-[42px] bg-abyss p-2.5 shadow-[0_50px_90px_-30px_rgb(3_19_24/0.55)] sm:w-[270px]"
        initial={{ opacity: 0, y: 40, rotate: -4 }}
        animate={{ opacity: 1, y: 0, rotate: 0 }}
        transition={{ duration: 0.9, ease: EASE_OUT_EXPO }}
      >
        <div className="overflow-hidden rounded-[34px] bg-mist">
          <div className="flex items-center justify-between bg-deepteal px-5 pt-4 pb-5 text-white">
            <span className="tabular-nums text-[10px] opacity-70">9:41</span>
            <span className="h-5 w-16 rounded-full bg-abyss" />
            <span className="tabular-nums text-[10px] opacity-70">5G</span>
          </div>
          <div className="-mt-2 rounded-t-[22px] bg-mist px-4 pt-4 pb-5">
            <p className="text-[11px] text-muted">Associate app</p>
            <p className="text-[15px] font-semibold">Vacant plots</p>
            <ul className="mt-3 space-y-2">
              {VACANT.map((p, i) => {
                const isTarget = i === 0;
                const state = isTarget && booked;
                return (
                  <li key={p.no} className={cn("flex items-center gap-3 rounded-2xl bg-white px-3 py-2.5 transition-shadow", isTarget && "shadow-[0_0_0_2px_rgb(0_184_212/0.6)]")}>
                    <span
                      className="size-8 shrink-0 rounded-lg border-[1.5px] transition-colors duration-500"
                      style={{ background: PLOT_LIGHT[state ? 1 : 0].fill, borderColor: PLOT_LIGHT[state ? 1 : 0].stroke }}
                    />
                    <span className="min-w-0 flex-1">
                      <span className="block tabular-nums text-[12px] font-semibold">Plot {p.no}</span>
                      <span className="block text-[10px] text-muted">
                        {p.area} · {p.face}
                      </span>
                    </span>
                    {isTarget ? (
                      <motion.span
                        key={state ? "b" : "a"}
                        initial={{ scale: 0.7, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        className={cn("rounded-full px-2.5 py-1 text-[10px] font-semibold", state ? "bg-brand-50 text-brand-800" : "bg-action text-white")}
                      >
                        {state ? "Booked" : "Book"}
                      </motion.span>
                    ) : (
                      <span className="text-[10px] text-brand-700">View</span>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </motion.div>

      <AnimatePresence>
        {booked && (
          <motion.div
            key="approved"
            className="glass-light absolute right-0 bottom-8 z-10 flex items-center gap-3 rounded-2xl px-3.5 py-3 sm:-right-4"
            initial={{ opacity: 0, y: 16, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.97 }}
            transition={{ duration: 0.5, ease: EASE_OUT_EXPO }}
          >
            <span className="grid size-9 place-items-center rounded-xl bg-brand-50 text-brand-700">
              <Bell className="size-4" aria-hidden />
            </span>
            <span>
              <span className="block text-[12px] font-semibold">Booking approved</span>
              <span className="block text-[11px] text-muted">Plot A-14 · token ₹1,00,000</span>
            </span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/* ---------------- Visual 3: Realex runs the rest ---------------- */
const FLOW = ["Booking", "Payment", "Commission", "Accounts", "Report"];
const BARS = [38, 52, 46, 70, 62, 84, 96];

function RunVisual() {
  return (
    <div className="relative h-full w-full">
      <div className="absolute inset-0 overflow-hidden rounded-[22px] bg-abyss p-5 text-white shadow-[0_40px_80px_-40px_rgb(3_19_24/0.6)] sm:p-6">
        <div className="bg-grid-dark absolute inset-0 opacity-60" aria-hidden />
        <div className="relative">
          <div className="flex items-center justify-between">
            <p className="text-[13px] font-semibold">Today, across 6 ventures</p>
            <span className="flex items-center gap-1.5 tabular-nums text-[10px] text-brand-200">
              <span className="animate-ping-dot size-1.5 rounded-full bg-signal" /> Live
            </span>
          </div>
          <div className="mt-4 grid grid-cols-3 gap-2.5">
            {[
              { icon: IndianRupee, k: "Collections", v: "₹18.4 L" },
              { icon: TrendingUp, k: "Commissions", v: "₹2.1 L" },
              { icon: BadgeCheck, k: "Registrations", v: "6" },
            ].map((t, i) => (
              <motion.div
                key={t.k}
                className="glass-dark rounded-2xl p-3"
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 + i * 0.1, duration: 0.7, ease: EASE_OUT_EXPO }}
              >
                <t.icon className="size-4 text-brand" aria-hidden />
                <p className="mt-2 text-[10px] text-fog">{t.k}</p>
                <p className="tabular-nums text-[15px] font-semibold sm:text-base">{t.v}</p>
              </motion.div>
            ))}
          </div>
          <div className="glass-dark mt-3 rounded-2xl p-4">
            <div className="flex items-center justify-between text-[11px] text-fog">
              <span>Weekly collections</span>
              <span className="font-medium text-brand-200">+18%</span>
            </div>
            <div className="mt-3 flex h-24 items-end gap-2">
              {BARS.map((h, i) => (
                <motion.span
                  key={i}
                  className="flex-1 origin-bottom rounded-t-md bg-gradient-to-t from-brand-800 to-brand"
                  style={{ height: `${h}%` }}
                  initial={{ scaleY: 0 }}
                  animate={{ scaleY: 1 }}
                  transition={{ delay: 0.4 + i * 0.07, duration: 0.8, ease: EASE_OUT_EXPO }}
                />
              ))}
            </div>
          </div>
          <div className="mt-4">
            <div className="relative flex items-center justify-between">
              <span className="absolute inset-x-3 top-1/2 h-px -translate-y-1/2 bg-brand-200/25" />
              <motion.span
                className="absolute top-1/2 left-3 size-2 -translate-y-1/2 rounded-full bg-white shadow-[0_0_12px_#00b8d4]"
                animate={{ left: ["3%", "95%"] }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
              />
              {FLOW.map((f) => (
                <span key={f} className="relative rounded-full bg-raised px-2 py-1 text-[9px] font-medium text-brand-100 ring-1 ring-brand-200/20 sm:px-2.5 sm:text-[10px]">
                  {f}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
      <motion.div
        className="glass-light absolute -bottom-5 -left-3 flex items-center gap-3 rounded-2xl px-4 py-3 text-ink sm:-left-6"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.1, duration: 0.7, ease: EASE_OUT_EXPO }}
      >
        <span className="grid size-9 place-items-center rounded-xl bg-brand-50 text-brand-700">
          <CalendarCheck className="size-4" aria-hidden />
        </span>
        <span>
          <span className="block text-[13px] font-semibold">Bank reconciled</span>
          <span className="block text-[11px] text-muted">42 cheques auto-matched</span>
        </span>
      </motion.div>
    </div>
  );
}

const visuals = [LaunchVisual, SellVisual, RunVisual];

function Step({ index, onActive, active }: { index: number; onActive: (i: number) => void; active: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { margin: "-45% 0px -45% 0px" });
  useEffect(() => {
    if (inView) onActive(index);
  }, [inView, index, onActive]);
  const step = conceptSteps[index];
  const Visual = visuals[index];
  return (
    <div ref={ref} className="flex min-h-0 flex-col justify-center py-10 md:min-h-[78vh] md:py-0">
      <div className={cn("transition-opacity duration-700 md:opacity-30", active && "md:opacity-100")}>
        <p className="type-kicker text-brand-700">{["First", "Then", "And after that"][index]}</p>
        <h3 className="type-h2 mt-3 max-w-[15ch] !text-[clamp(1.75rem,3vw,2.5rem)]">{step.title}</h3>
        <p className="type-body mt-4 max-w-md text-muted">{step.body}</p>
        <ul className="mt-6 flex flex-wrap gap-2">
          {step.points.map((p) => (
            <li key={p} className="flex items-center gap-1.5 rounded-full border border-line bg-white px-3 py-1.5 text-[14px] font-medium">
              <Check className="size-3.5 text-brand-700" aria-hidden />
              {p}
            </li>
          ))}
        </ul>
      </div>
      {/* inline visual on phones */}
      <div className="mt-10 h-[400px] px-3 md:hidden">
        <Reveal className="h-full">
          <Visual />
        </Reveal>
      </div>
    </div>
  );
}

export function Concept() {
  const [active, setActive] = useState(0);
  const ActiveVisual = visuals[active];

  return (
    <section id="concept" className="relative overflow-clip bg-white pt-20 pb-24 md:pt-28 md:pb-32">
            <div className="relative mx-auto max-w-[1320px] px-5 sm:px-8">
        <SectionHead
          kicker="Marami in one minute"
          title="From first enquiry to final sale deed, on one screen."
          lead={
            <>
              Marami Infotech builds <strong className="font-semibold text-ink">Realex-ERP</strong>, software made only for real estate
              companies. It replaces registers, spreadsheets and scattered tools with one connected system. This is how it works.
            </>
          }
        />
        <Reveal delay={0.2} blur={false}>
          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 md:pl-[calc(12rem+3rem)] lg:pl-[calc(14rem+3rem)]">
            <span className="text-[14px] text-muted">Made for</span>
            <ul className="flex flex-wrap gap-2" aria-label="Who it's for">
              {audiences.map((a) => (
                <li key={a} className="rounded-full border border-line px-3.5 py-1.5 text-[14px] font-medium text-deepteal">
                  {a}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>

        <div className="mt-12 grid gap-10 md:mt-6 md:grid-cols-[1fr_1.05fr] md:gap-16">
          <div>
            {conceptSteps.map((s, i) => (
              <Step key={s.key} index={i} active={active === i} onActive={setActive} />
            ))}
          </div>
          <div className="relative hidden md:block">
            <div className="sticky top-[14vh] h-[72vh]">
              {/* progress rail */}
              <div className="absolute top-1/2 -left-8 flex -translate-y-1/2 flex-col gap-2">
                {visuals.map((_, i) => (
                  <span key={i} className={cn("w-1 rounded-full transition-all duration-500", active === i ? "h-10 bg-action" : "h-4 bg-line")} />
                ))}
              </div>
              <div className="relative h-full py-8">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={active}
                    className="h-full"
                    initial={{ opacity: 0, y: 30, scale: 0.97 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -24, scale: 0.98 }}
                    transition={{ duration: 0.6, ease: EASE_OUT_EXPO }}
                  >
                    <ActiveVisual />
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
