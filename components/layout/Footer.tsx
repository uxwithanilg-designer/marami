"use client";

import Image from "next/image";
import { motion, useScroll, useTransform } from "motion/react";
import { useRef, useSyncExternalStore } from "react";
import { ArrowUp, ArrowUpRight } from "lucide-react";
import { site } from "@/content/site";
import { EASE_OUT_EXPO } from "@/lib/utils";

const noop = () => () => {};
function useYear() {
  return useSyncExternalStore(
    noop,
    () => new Date().getFullYear(),
    () => 2026,
  );
}

const icons = {
  facebook: (
    <path d="M13.5 21v-7.5h2.5l.4-3h-2.9V8.6c0-.9.3-1.5 1.5-1.5h1.5V4.4c-.3 0-1.2-.1-2.2-.1-2.2 0-3.7 1.3-3.7 3.8v2.3H8v3h2.6V21h2.9Z" />
  ),
  x: <path d="M17.5 3h3.1l-6.8 7.7 8 10.3h-6.2l-4.9-6.3L5 21H1.9l7.2-8.3L1.4 3h6.4l4.4 5.8L17.5 3Zm-1.1 16.2h1.7L7.1 4.7H5.3l11.1 14.5Z" />,
  instagram: (
    <path d="M12 7.3a4.7 4.7 0 1 0 0 9.4 4.7 4.7 0 0 0 0-9.4Zm0 7.7a3 3 0 1 1 0-6 3 3 0 0 1 0 6Zm6-7.9a1.1 1.1 0 1 1-2.2 0 1.1 1.1 0 0 1 2.2 0ZM21 8.1c-.1-1.5-.4-2.8-1.5-3.9S17 2.8 15.5 2.7c-1.5-.1-6-.1-7.5 0-1.5.1-2.8.4-3.9 1.5S2.8 6.6 2.7 8.1c-.1 1.5-.1 6 0 7.5.1 1.5.4 2.8 1.5 3.9s2.4 1.4 3.9 1.5c1.5.1 6 .1 7.5 0 1.5-.1 2.8-.4 3.9-1.5s1.4-2.4 1.5-3.9c.1-1.5.1-6 0-7.5Zm-2 9.3a3 3 0 0 1-1.7 1.7c-1.2.5-4 .4-5.3.4s-4.1.1-5.3-.4a3 3 0 0 1-1.7-1.7c-.5-1.2-.4-4-.4-5.3s-.1-4.1.4-5.3A3 3 0 0 1 6.7 5c1.2-.5 4-.4 5.3-.4s4.1-.1 5.3.4A3 3 0 0 1 19 6.7c.5 1.2.4 4 .4 5.3s.1 4.1-.4 5.3Z" />
  ),
  linkedin: (
    <path d="M6.9 21H3.2V9h3.7v12ZM5 7.4a2.1 2.1 0 1 1 0-4.3 2.1 2.1 0 0 1 0 4.3ZM21 21h-3.7v-5.8c0-1.4 0-3.2-1.9-3.2-2 0-2.3 1.5-2.3 3.1V21H9.4V9h3.5v1.6h.1c.5-.9 1.7-1.9 3.5-1.9 3.7 0 4.4 2.4 4.4 5.6V21Z" />
  ),
};

const columns = [
  {
    title: "Realex-ERP",
    links: [
      { label: "How it works", href: "#concept" },
      { label: "Modules", href: "#platform" },
      { label: "Digital layout", href: "#layout" },
      { label: "Mobile apps", href: "#apps" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "Our founder", href: "#founder" },
      { label: "Recognition", href: "#awards" },
      { label: "Why Marami", href: "#why" },
      { label: "Questions", href: "#faq" },
    ],
  },
];

const WORD = "Marami".split("");

const rise = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: EASE_OUT_EXPO } },
};

/**
 * Light footer so the logo sits on white exactly as designed. It ends with
 * the logo's own lettering ("Marami / InfoTech Limited", Saira in logo teal)
 * set large, with each letter rising into place.
 */
export function Footer() {
  const year = useYear();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end end"] });
  const wordY = useTransform(scrollYProgress, [0.35, 1], [70, 0]);

  return (
    <footer ref={ref} className="relative overflow-hidden bg-white pb-28 text-ink md:pb-10">
      {/* top rule draws in */}
      <motion.div
        aria-hidden
        className="absolute inset-x-0 top-0 h-px origin-left bg-logo/40"
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.4, ease: EASE_OUT_EXPO }}
      />
      <div aria-hidden className="bg-grid-light pointer-events-none absolute inset-x-0 top-0 h-[420px] opacity-60" />

      <motion.div
        className="relative mx-auto grid max-w-[1320px] gap-12 px-5 pt-16 sm:px-8 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] md:pt-20"
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "0px 0px -10% 0px" }}
        variants={{ show: { transition: { staggerChildren: 0.09 } } }}
      >
        <motion.div variants={rise}>
          <Image src="/brand/marami-logo@2x.png" alt="Marami Infotech Limited" width={452} height={134} className="h-12 w-auto" />
          <p className="mt-6 max-w-sm text-[15px] leading-relaxed text-muted">
            Marami Infotech Limited makes Realex-ERP, the software behind more than 500 real estate companies. Secunderabad, since
            1992.
          </p>
          <ul className="mt-6 flex gap-2">
            {(Object.keys(icons) as (keyof typeof icons)[]).map((k) => (
              <li key={k}>
                <a
                  href={site.socials[k]}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Marami on ${k === "x" ? "X" : k[0].toUpperCase() + k.slice(1)}`}
                  className="grid size-11 place-items-center rounded-xl border border-line text-muted transition-[background-color,border-color,color,transform] duration-300 hover:-translate-y-0.5 hover:border-transparent hover:bg-action hover:text-white"
                >
                  <svg viewBox="0 0 24 24" className="size-[18px]" fill="currentColor" aria-hidden>
                    {icons[k]}
                  </svg>
                </a>
              </li>
            ))}
          </ul>
        </motion.div>

        <div className="grid grid-cols-2 gap-8 sm:grid-cols-3">
          {columns.map((c) => (
            <motion.nav key={c.title} aria-label={c.title} variants={rise}>
              <p className="text-[14px] font-semibold text-ink">{c.title}</p>
              <ul className="mt-4 space-y-3">
                {c.links.map((l) => (
                  <li key={l.href}>
                    <a href={l.href} className="group relative inline-block text-[15px] text-muted transition-colors hover:text-ink">
                      {l.label}
                      <span className="absolute inset-x-0 -bottom-0.5 h-px origin-left scale-x-0 bg-action transition-transform duration-500 ease-out-expo group-hover:scale-x-100" />
                    </a>
                  </li>
                ))}
              </ul>
            </motion.nav>
          ))}
          <motion.div className="col-span-2 sm:col-span-1" variants={rise}>
            <p className="text-[14px] font-semibold text-ink">Contact</p>
            <ul className="mt-4 space-y-3 text-[15px] text-muted tabular-nums">
              <li>
                <a href={site.phone.href} className="transition-colors hover:text-ink">
                  {site.phone.display}
                </a>
              </li>
              <li>
                <a href={site.office.href} className="transition-colors hover:text-ink">
                  {site.office.display}
                </a>
              </li>
              <li>
                <a href={`mailto:${site.email}`} className="transition-colors hover:text-ink">
                  {site.email}
                </a>
              </li>
              <li>
                <a
                  href={site.mapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-medium text-action transition-colors hover:text-action-hover"
                >
                  Find us on Maps <ArrowUpRight className="size-3.5" aria-hidden />
                </a>
              </li>
            </ul>
          </motion.div>
        </div>
      </motion.div>

      {/* the logo's lettering, large */}
      <motion.div aria-hidden className="relative mx-auto mt-16 max-w-[1320px] px-5 select-none sm:px-8 md:mt-24" style={{ y: wordY }}>
        <motion.div
          className="w-fit text-logo"
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.5 }}
          variants={{ show: { transition: { staggerChildren: 0.07 } } }}
        >
          <p className="type-logo flex text-[clamp(4.6rem,23.6vw,20.8rem)] leading-[0.82]">
            {WORD.map((ch, i) => (
              <span key={i} className="inline-block overflow-hidden pb-[0.04em]">
                <motion.span
                  className="inline-block transition-[translate] duration-500 ease-out-expo hover:-translate-y-[0.08em]"
                  variants={{
                    hidden: { y: "105%" },
                    show: { y: "0%", transition: { duration: 1.1, ease: EASE_OUT_EXPO } },
                  }}
                >
                  {ch}
                </motion.span>
              </span>
            ))}
          </p>
          <motion.p
            className="type-logo mt-[0.12em] text-[clamp(2.02rem,10.38vw,9.15rem)] leading-none font-semibold tracking-[0.004em]"
            variants={{
              hidden: { opacity: 0, x: 30 },
              show: { opacity: 1, x: 0, transition: { duration: 1, delay: 0.35, ease: EASE_OUT_EXPO } },
            }}
          >
            InfoTech Limited
          </motion.p>
        </motion.div>
      </motion.div>

      <div className="relative mx-auto mt-12 flex max-w-[1320px] flex-col gap-3 border-t border-line px-5 pt-6 text-[13px] text-muted sm:flex-row sm:items-center sm:justify-between sm:px-8 md:pr-28 2xl:pr-8">
        <p>© {year} Marami Infotech Limited. All rights reserved.</p>
        <div className="flex items-center gap-5">
          <p>Made in Hyderabad</p>
          <a
            href="#top"
            className="group inline-flex items-center gap-2 rounded-full border border-line py-1.5 pr-1.5 pl-3.5 font-medium text-ink transition-colors hover:border-logo/40"
          >
            Back to top
            <span className="grid size-7 place-items-center overflow-hidden rounded-full bg-action text-white">
              <ArrowUp className="size-3.5 transition-transform duration-500 ease-out-expo group-hover:-translate-y-0.5" aria-hidden />
            </span>
          </a>
        </div>
      </div>
    </footer>
  );
}
