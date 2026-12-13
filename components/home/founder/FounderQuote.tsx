"use client";

import Image from "next/image";
import { motion, useScroll, useTransform, type MotionValue } from "motion/react";
import { useRef } from "react";
import { site } from "@/content/site";

// VERIFY wording with Marami: paraphrased from the 2020 CIO Insider interview.
const QUOTE =
  "I have never looked back. My first real estate customer from 1992 is still with us, and every client who trusts us is the reason Marami exists.";

function Word({ word, range, progress }: { word: string; range: [number, number]; progress: MotionValue<number> }) {
  const opacity = useTransform(progress, range, [0.14, 1]);
  return (
    <motion.span style={{ opacity }} className="inline-block">
      {word}&nbsp;
    </motion.span>
  );
}

export function FounderQuote() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.85", "end 0.45"] });
  const words = QUOTE.split(" ");
  const markScale = useTransform(scrollYProgress, [0, 0.4], [0.6, 1]);

  return (
    <figure ref={ref} className="relative mx-auto max-w-5xl px-5 sm:px-8">
      <motion.span
        aria-hidden
        style={{ scale: markScale }}
        className="block font-display text-[clamp(6rem,13vw,9rem)] leading-[0.6] text-brand"
      >
        “
      </motion.span>
      <blockquote className="type-quote mt-2 text-white">
        <p className="sr-only">{QUOTE}</p>
        <span aria-hidden>
          {words.map((w, i) => (
            <Word key={i} word={w} progress={scrollYProgress} range={[i / words.length, (i + 1) / words.length]} />
          ))}
        </span>
      </blockquote>
      <figcaption className="mt-10 flex items-center gap-4">
        <span className="relative size-14 overflow-hidden rounded-full ring-2 ring-brand/60">
          <Image src="/founder/founder-shylender-2022.jpg" alt="" fill sizes="56px" className="object-cover object-top" />
        </span>
        <span>
          <span className="block text-[15px] font-semibold text-white">{site.founder.name}</span>
          <span className="block text-[14px] text-fog">{site.founder.title}</span>
        </span>
      </figcaption>
    </figure>
  );
}
