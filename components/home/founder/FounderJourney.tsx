"use client";

import Image from "next/image";
import { motion, useMotionValueEvent, useScroll, useTransform } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { Award, Globe, Rocket, Sprout } from "lucide-react";
import { founderChapters } from "@/content/home";
import { cn, EASE_OUT_EXPO } from "@/lib/utils";

type Chapter = (typeof founderChapters)[number];

/* ---------- chapter visuals ---------- */
function MoneyVisual() {
  return (
    <div className="relative flex h-full items-center justify-center">
      {[0, 1, 2].map((i) => (
        <motion.div
          key={i}
          className="absolute flex h-32 w-52 flex-col justify-between rounded-2xl bg-gradient-to-br from-brand-800 to-raised p-4 ring-1 ring-brand-200/25 shadow-[0_30px_50px_-25px_rgb(0_0_0/0.8)] sm:h-36 sm:w-60"
          initial={{ opacity: 0, y: 40, rotate: 0 }}
          whileInView={{ opacity: 1, y: (1 - i) * -18, rotate: (i - 1) * 9, x: (i - 1) * 34 }}
          viewport={{ once: true, margin: "-10%" }}
          transition={{ delay: 0.15 + i * 0.15, duration: 0.9, ease: EASE_OUT_EXPO }}
        >
          <span className="text-[12px] text-brand-200/80">Partner {["one", "two", "three"][i]}</span>
          <span className="tabular-nums text-2xl font-semibold text-white">₹10,000</span>
          <span className="text-[12px] text-fog">Exnora Infosys, 1991</span>
        </motion.div>
      ))}
    </div>
  );
}

function RealexVisual() {
  const lines = ["$ realex --init", "  ✓ plots & ventures", "  ✓ agents & commissions", "  ✓ instalments & receipts", "  ✓ purchase order received", "  REALEX v1.0 — shipped 1992"];
  return (
    <div className="flex h-full items-center justify-center">
      <div className="w-full max-w-sm overflow-hidden rounded-xl bg-[#020c0f] ring-1 ring-brand-200/20">
        <div className="flex items-center gap-1.5 border-b border-white/10 px-4 py-2.5">
          <span className="size-2 rounded-full bg-white/20" />
          <span className="size-2 rounded-full bg-white/20" />
          <span className="size-2 rounded-full bg-white/20" />
          <span className="ml-2 tabular-nums text-[10px] text-fog">DOS · 640K</span>
        </div>
        <div className="space-y-1 p-4 tabular-nums text-[12px] sm:text-[13px]">
          {lines.map((l, i) => (
            <motion.p
              key={l}
              className={cn(i === 0 ? "text-white" : i === lines.length - 1 ? "pt-2 font-semibold text-brand-200" : "text-brand-200/85")}
              initial={{ opacity: 0, x: -8 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-10%" }}
              transition={{ delay: 0.2 + i * 0.28, duration: 0.4 }}
            >
              {l}
            </motion.p>
          ))}
          <span className="inline-block h-4 w-2 animate-pulse bg-brand align-middle" />
        </div>
      </div>
    </div>
  );
}

function CompanyVisual() {
  return (
    <div className="flex h-full flex-col items-center justify-center gap-5">
      <motion.div
        className="rounded-3xl bg-white px-6 py-5 shadow-[0_30px_60px_-30px_rgb(0_184_212/0.6)]"
        initial={{ opacity: 0, scale: 0.85, rotateX: 30 }}
        whileInView={{ opacity: 1, scale: 1, rotateX: 0 }}
        viewport={{ once: true, margin: "-10%" }}
        transition={{ duration: 1, ease: EASE_OUT_EXPO }}
      >
        <Image src="/brand/marami-logo@2x.png" alt="Marami Infotech Limited logo" width={452} height={134} className="h-auto w-56" />
      </motion.div>
      <p className="type-caption max-w-xs text-center text-brand-50/70">A company handed over in trust, with its infrastructure and its name.</p>
    </div>
  );
}

function ImageVisual({ src, alt, w, h, caption }: { src: string; alt: string; w: number; h: number; caption: string }) {
  return (
    <div className="flex h-full flex-col items-center justify-center gap-3">
      <motion.div
        className="relative overflow-hidden rounded-2xl bg-white p-1.5 shadow-[0_30px_60px_-30px_rgb(0_0_0/0.8)] ring-1 ring-white/20"
        initial={{ opacity: 0, y: 30, rotate: -3 }}
        whileInView={{ opacity: 1, y: 0, rotate: 0 }}
        viewport={{ once: true, margin: "-10%" }}
        transition={{ duration: 1, ease: EASE_OUT_EXPO }}
      >
        <Image src={src} alt={alt} width={w} height={h} className="h-auto max-h-[38vh] w-auto rounded-xl object-contain" sizes="(min-width: 768px) 30vw, 80vw" />
      </motion.div>
      <p className="type-caption text-brand-50/70">{caption}</p>
    </div>
  );
}

function AwardVisual() {
  return (
    <div className="relative flex h-full items-center justify-center">
      <motion.figure
        className="relative h-[230px] w-auto md:h-[42vh] md:max-h-[400px] md:min-h-[260px]"
        style={{ aspectRatio: "900 / 1182" }}
        initial={{ opacity: 0, scale: 0.92 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, margin: "-10%" }}
        transition={{ duration: 1, ease: EASE_OUT_EXPO }}
      >
        <div className="absolute inset-0 overflow-hidden rounded-xl ring-1 ring-white/20">
          <Image
            src="/awards/et-award-stage.jpg"
            alt="Shylender Tadishetty receiving the ET Excellence Telangana 2026 award on stage"
            fill
            sizes="(min-width: 768px) 320px, 180px"
            className="object-cover"
          />
        </div>
        <motion.figcaption
          className="glass-dark absolute -bottom-4 left-1/2 flex -translate-x-1/2 items-center gap-2 rounded-full bg-abyss/60 px-3.5 py-2 text-[12px] font-semibold whitespace-nowrap text-white"
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5, duration: 0.7, ease: EASE_OUT_EXPO }}
        >
          <Award className="size-4 text-brand-300" aria-hidden /> ET Excellence<span className="hidden md:inline"> Telangana</span> 2026
        </motion.figcaption>
      </motion.figure>
    </div>
  );
}

function NextVisual() {
  const items = [
    { icon: Globe, t: "Pan-India" },
    { icon: Rocket, t: "Start-up support" },
    { icon: Sprout, t: "New products" },
  ];
  return (
    <div className="relative flex h-full items-center justify-center">
      {[0, 1, 2].map((i) => (
        <span
          key={i}
          aria-hidden
          className="absolute rounded-full border border-brand/30"
          style={{ width: 120 + i * 90, height: 120 + i * 90, animation: `pulse-ring 3.6s ease-out ${i * 1.2}s infinite` }}
        />
      ))}
      <span className="relative grid size-24 place-items-center rounded-full bg-action font-display text-[15px] font-semibold text-white">
        What’s next
      </span>
      {items.map((it, i) => (
        <motion.span
          key={it.t}
          className="glass-dark absolute flex items-center gap-2 rounded-full px-3 py-2 text-[12px] font-medium whitespace-nowrap text-white"
          style={{ top: ["12%", "46%", "78%"][i], left: ["8%", "66%", "14%"][i] }}
          initial={{ opacity: 0, scale: 0.7 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 + i * 0.15, duration: 0.7, ease: EASE_OUT_EXPO }}
        >
          <it.icon className="size-4 text-brand" aria-hidden />
          {it.t}
        </motion.span>
      ))}
    </div>
  );
}

function Visual({ c }: { c: Chapter }) {
  switch (c.visual) {
    case "money":
      return <MoneyVisual />;
    case "realex":
      return <RealexVisual />;
    case "company":
      return <CompanyVisual />;
    case "cio":
      return <ImageVisual src="/awards/cio-insider-2020.jpg" alt="CIO Insider 2020 recognition for Marami Infotech" w={1000} h={500} caption="CIO Insider · 2020" />;
    case "award":
      return <AwardVisual />;
    default:
      return <NextVisual />;
  }
}

function ChapterBody({ c, index }: { c: Chapter; index: number }) {
  return (
    <div className="relative">
      <span className="type-figure block font-display text-[clamp(3.2rem,6vw,5rem)] font-semibold text-brand-300" data-index={index}>
        {c.year}
      </span>
      <h3 className="type-h3 mt-4 max-w-[18ch] !text-[clamp(1.5rem,2.6vw,2.2rem)] text-white">{c.title}</h3>
      <p className="type-story mt-4 max-w-md !text-[1.1rem] text-brand-50/75">{c.body}</p>
    </div>
  );
}

/* ---------- desktop: pinned horizontal journey ---------- */
function HorizontalJourney() {
  const target = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const [distance, setDistance] = useState(0);
  const [activeIdx, setActiveIdx] = useState(0);
  const { scrollYProgress } = useScroll({ target, offset: ["start start", "end end"] });
  const x = useTransform(scrollYProgress, (v) => -v * distance);
  const n = founderChapters.length;

  useMotionValueEvent(scrollYProgress, "change", (v) => {
    setActiveIdx(Math.min(n - 1, Math.round(v * (n - 1))));
  });

  useEffect(() => {
    const measure = () => {
      if (track.current) setDistance(Math.max(0, track.current.scrollWidth - window.innerWidth));
    };
    measure();
    const ro = new ResizeObserver(measure);
    if (track.current) ro.observe(track.current);
    window.addEventListener("resize", measure);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, []);

  return (
    <div ref={target} className="relative hidden md:block" style={{ height: `${n * 75 + 30}vh` }}>
      <div className="sticky top-0 flex h-screen flex-col justify-center overflow-hidden">
        {/* year rail */}
        <div className="mx-auto w-full max-w-[1320px] px-8">
          <div className="flex items-center justify-between">
            <p className="type-kicker text-brand-200">The journey, 1991 to today</p>
            <p className="text-[14px] text-fog tabular-nums">{founderChapters[activeIdx].year}</p>
          </div>
          <div className="relative mt-4 h-px bg-white/10">
            <motion.span className="absolute inset-y-0 left-0 w-full origin-left bg-brand" style={{ scaleX: scrollYProgress }} />
            <div className="absolute inset-x-0 -top-[5px] flex justify-between">
              {founderChapters.map((c, i) => (
                <span key={c.year} className="relative flex flex-col items-center">
                  <span className={cn("size-[11px] rounded-full border-2 transition-colors duration-500", i <= activeIdx ? "border-brand bg-brand" : "border-white/25 bg-abyss")} />
                  <span className={cn("mt-2 text-[13px] tabular-nums transition-colors", i === activeIdx ? "text-white" : "text-fog/70")}>{c.year}</span>
                </span>
              ))}
            </div>
          </div>
        </div>

        <motion.div ref={track} className="mt-16 flex w-max gap-8 pl-[max(2rem,calc((100vw-72rem)/2+2rem))] pr-[12vw]" style={{ x }}>
          {founderChapters.map((c, i) => (
            <article
              key={c.year}
              className={cn(
                "grid h-[58vh] max-h-[560px] min-h-[420px] w-[min(980px,78vw)] shrink-0 grid-cols-[1fr_1fr] items-center gap-10 rounded-[22px] bg-raised/60 p-10 ring-1 ring-white/10 transition-opacity duration-700 lg:p-12",
                i === activeIdx ? "opacity-100" : "opacity-45",
              )}
            >
              <ChapterBody c={c} index={i} />
              <div className="h-full">
                <Visual c={c} />
              </div>
            </article>
          ))}
        </motion.div>
      </div>
    </div>
  );
}

/* ---------- phones: vertical timeline ---------- */
function VerticalJourney() {
  const ref = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.7", "end 0.6"] });
  return (
    <div className="px-5 md:hidden">
      <p className="type-kicker border-t border-white/15 pt-6 text-brand-200">The journey, 1991 to today</p>
      <ol ref={ref} className="relative mt-8 space-y-6 pl-8">
        <span aria-hidden className="absolute top-2 bottom-2 left-[7px] w-px bg-white/10" />
        <motion.span aria-hidden className="absolute top-2 bottom-2 left-[7px] w-px origin-top bg-brand" style={{ scaleY: scrollYProgress }} />
        {founderChapters.map((c, i) => (
          <motion.li
            key={c.year}
            className="relative"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "0px 0px -12% 0px" }}
            transition={{ duration: 0.8, ease: EASE_OUT_EXPO }}
          >
            <span aria-hidden className="absolute top-6 -left-8 grid size-[15px] place-items-center rounded-full bg-abyss ring-2 ring-brand">
              <span className="size-[5px] rounded-full bg-brand" />
            </span>
            <div className="overflow-hidden rounded-[20px] bg-raised/70 p-6 ring-1 ring-white/10">
              <ChapterBody c={c} index={i} />
              <div className="mt-6 h-[260px]">
                <Visual c={c} />
              </div>
            </div>
          </motion.li>
        ))}
      </ol>
    </div>
  );
}

export function FounderJourney() {
  return (
    <>
      <HorizontalJourney />
      <VerticalJourney />
    </>
  );
}
