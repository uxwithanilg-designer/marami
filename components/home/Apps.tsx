"use client";

import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { BadgeCheck, Check } from "lucide-react";
import { appFeatures, clientApps } from "@/content/home";
import { site } from "@/content/site";
import { KineticText } from "@/components/motion/KineticText";
import { Reveal } from "@/components/motion/Reveal";
import { PLOT_DARK } from "@/lib/plots";

function PlayIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden>
      <path d="M3.6 1.8 13.5 12l-9.9 10.2c-.4-.2-.6-.7-.6-1.2V3c0-.5.2-1 .6-1.2Z" />
      <path d="m16.9 8.6-3.4 3.4-9.9-10.2c.3-.2.8-.2 1.2 0l12.1 6.8Z" opacity="0.75" />
      <path d="m16.9 15.4-12.1 6.8c-.4.2-.9.2-1.2 0l9.9-10.2 3.4 3.4Z" opacity="0.55" />
      <path d="m20.4 13.4-3.5 2-3.4-3.4 3.4-3.4 3.5 2c1 .6 1 2.2 0 2.8Z" opacity="0.85" />
    </svg>
  );
}
function AppleIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden>
      <path d="M16.37 12.6c-.02-2.3 1.88-3.4 1.96-3.46-1.07-1.56-2.73-1.78-3.32-1.8-1.41-.14-2.76.83-3.48.83-.72 0-1.82-.81-3-.79-1.54.02-2.96.9-3.76 2.27-1.6 2.78-.41 6.9 1.15 9.16.76 1.1 1.67 2.34 2.86 2.3 1.15-.05 1.58-.74 2.97-.74 1.38 0 1.78.74 2.99.72 1.24-.02 2.02-1.12 2.77-2.23.88-1.28 1.24-2.52 1.26-2.59-.03-.01-2.4-.92-2.4-3.67ZM14.1 5.86c.63-.77 1.06-1.83.94-2.89-.91.04-2.02.61-2.67 1.37-.58.67-1.1 1.76-.96 2.8 1.02.08 2.06-.52 2.69-1.28Z" />
    </svg>
  );
}

function Phone({ children, className, label }: { children: React.ReactNode; className?: string; label: string }) {
  return (
    <div className={`relative w-[200px] rounded-[38px] bg-abyss p-2 shadow-[0_50px_80px_-30px_rgb(3_19_24/0.6)] ring-1 ring-black/10 sm:w-[230px] ${className ?? ""}`} aria-label={label} role="img">
      <div className="relative overflow-hidden rounded-[31px] bg-mist" style={{ aspectRatio: "9 / 19" }}>
        <span className="absolute top-2 left-1/2 z-10 h-5 w-20 -translate-x-1/2 rounded-full bg-abyss" />
        {children}
      </div>
    </div>
  );
}

function ScreenLayout() {
  return (
    <div className="h-full bg-gradient-to-b from-deepteal to-abyss px-3 pt-10 text-white">
      <p className="text-[9px] opacity-70">Sri Sai Township</p>
      <p className="text-[13px] font-semibold">Digital layout</p>
      <div className="mt-3 grid grid-cols-5 gap-1">
        {Array.from({ length: 35 }, (_, i) => {
          const s = i % 7 === 2 ? 1 : i % 9 === 4 ? 2 : i % 13 === 6 ? 3 : 0;
          return (
            <span
              key={i}
              className="aspect-[4/5] rounded-[3px] border"
              style={{ borderColor: PLOT_DARK[s].stroke, background: PLOT_DARK[s].fill }}
            />
          );
        })}
      </div>
      <div className="mt-3 rounded-xl bg-white/10 p-2.5">
        <p className="tabular-nums text-[10px] font-semibold">Plot A-14 · 200 sq.yd</p>
        <p className="text-[9px] text-brand-100/70">East · Available</p>
        <span className="mt-2 block rounded-lg bg-action py-1.5 text-center text-[10px] font-semibold text-white">Request booking</span>
      </div>
    </div>
  );
}
function ScreenCollections() {
  return (
    <div className="h-full px-3 pt-10">
      <p className="text-[9px] text-muted">Today</p>
      <p className="text-[13px] font-semibold">Day collections</p>
      <div className="mt-3 rounded-2xl bg-abyss p-3 text-white">
        <p className="text-[9px] text-fog">Collected</p>
        <p className="tabular-nums text-lg font-semibold">₹3,20,000</p>
        <div className="mt-2 flex h-10 items-end gap-1">
          {[40, 65, 50, 80, 70, 95].map((h, i) => (
            <span key={i} className="flex-1 rounded-sm bg-brand" style={{ height: `${h}%` }} />
          ))}
        </div>
      </div>
      <ul className="mt-3 space-y-1.5">
        {["Receipt #2041", "Receipt #2042", "Receipt #2043", "Receipt #2044"].map((r, i) => (
          <li key={r} className="flex items-center justify-between rounded-xl bg-white px-2.5 py-2 text-[10px]">
            <span className="font-medium">{r}</span>
            <span className="tabular-nums text-brand-700">₹{[40, 75, 1, 25][i]},000</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
function ScreenCommission() {
  return (
    <div className="h-full px-3 pt-10">
      <p className="text-[9px] text-muted">Associate</p>
      <p className="text-[13px] font-semibold">My commissions</p>
      <div className="mt-3 rounded-2xl bg-deepteal p-3 text-white">
        <p className="text-[9px] font-medium opacity-70">This month</p>
        <p className="tabular-nums text-lg font-bold">₹42,300</p>
        <p className="text-[9px] font-medium opacity-70">Team + individual · TDS applied</p>
      </div>
      <ul className="mt-3 space-y-1.5">
        {["Plot B-03", "Plot A-17", "Plot C-08"].map((p, i) => (
          <li key={p} className="flex items-center gap-2 rounded-xl bg-white px-2.5 py-2 text-[10px]">
            <BadgeCheck className="size-3.5 text-brand-600" aria-hidden />
            <span className="flex-1 font-medium">{p}</span>
            <span className="tabular-nums">₹{[18, 14, 10][i]},{["200", "600", "500"][i]}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Apps() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "center center"] });
  const leftX = useTransform(scrollYProgress, [0, 1], [90, 0]);
  const rightX = useTransform(scrollYProgress, [0, 1], [-90, 0]);
  const leftR = useTransform(scrollYProgress, [0, 1], [0, -16]);
  const rightR = useTransform(scrollYProgress, [0, 1], [0, 16]);
  const centerY = useTransform(scrollYProgress, [0, 1], [60, -10]);

  return (
    <section id="apps" className="relative overflow-hidden bg-white py-24 md:py-32">
            <div className="relative mx-auto grid max-w-[1320px] gap-16 px-5 sm:px-8 lg:grid-cols-2 lg:items-center">
        <div>
          <Reveal blur={false} y={10}>
            <p className="type-kicker border-t border-ink/15 pt-6 text-brand-700">Mobile apps</p>
          </Reveal>
          <KineticText text="Your company, in every associate’s pocket." className="type-h2 mt-5 max-w-[15ch]" />
          <Reveal delay={0.1}>
            <p className="type-lead mt-5 max-w-lg text-muted">
              Associates, employees and customers get Realex on Android and iPhone — in your company’s own name and colours.
              <strong className="font-semibold text-ink"> 50+ developers</strong> already run their own branded app.
            </p>
          </Reveal>
          <Reveal delay={0.2}>
            <ul className="mt-8 grid grid-cols-2 gap-x-4 gap-y-3">
              {appFeatures.map((f) => (
                <li key={f} className="flex items-center gap-2 text-[15px] font-medium">
                  <span className="grid size-5 shrink-0 place-items-center rounded-full bg-brand-50 text-brand-700">
                    <Check className="size-3" aria-hidden />
                  </span>
                  {f}
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={0.3}>
            <div className="mt-9 flex flex-wrap gap-3">
              <a href={site.apps.play} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 rounded-2xl bg-abyss px-5 py-3 text-white transition-transform hover:-translate-y-0.5">
                <PlayIcon className="size-6" />
                <span>
                  <span className="block text-[12px] text-fog">See our apps on</span>
                  <span className="block text-[15px] leading-tight font-semibold">Google Play</span>
                </span>
              </a>
              <a href={site.apps.ios} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 rounded-2xl bg-abyss px-5 py-3 text-white transition-transform hover:-translate-y-0.5">
                <AppleIcon className="size-6" />
                <span>
                  <span className="block text-[12px] text-fog">See our apps on</span>
                  <span className="block text-[15px] leading-tight font-semibold">App Store</span>
                </span>
              </a>
            </div>
          </Reveal>
        </div>

        <div ref={ref} className="relative flex h-[520px] items-center justify-center [perspective:1400px] sm:h-[600px]">
          <motion.div className="absolute" style={{ x: leftX, rotate: leftR, translateX: "-62%", y: 30 }}>
            <Phone label="Associate app: collections screen">
              <ScreenCollections />
            </Phone>
          </motion.div>
          <motion.div className="absolute" style={{ x: rightX, rotate: rightR, translateX: "62%", y: 30 }}>
            <Phone label="Associate app: commissions screen">
              <ScreenCommission />
            </Phone>
          </motion.div>
          <motion.div className="relative z-10" style={{ y: centerY }}>
            <Phone label="Associate app: digital layout screen" className="scale-105">
              <ScreenLayout />
            </Phone>
          </motion.div>
        </div>
      </div>

      {/* branded client apps */}
      <div className="relative mt-20">
        <p className="text-center text-[15px] text-muted">A few of the branded apps we build and publish for clients</p>
        <div className="mt-6 flex overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_10%,#000_90%,transparent)]" style={{ ["--marquee-duration" as string]: "55s" }}>
          {[0, 1].map((k) => (
            <ul key={k} aria-hidden={k === 1} className="animate-marquee flex shrink-0 gap-3 pr-3">
              {clientApps.map((a) => (
                <li key={a} className="flex items-center gap-2.5 rounded-2xl border border-line bg-white py-2 pr-4 pl-2 whitespace-nowrap">
                  <span className="grid size-8 place-items-center rounded-lg bg-deepteal font-display text-[12px] font-semibold text-white">
                    {a
                      .split(" ")
                      .slice(0, 2)
                      .map((w) => w[0])
                      .join("")}
                  </span>
                  <span className="text-[15px] font-medium">{a}</span>
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </section>
  );
}
