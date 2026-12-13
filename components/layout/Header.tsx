"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useMotionValueEvent, useScroll } from "motion/react";
import { useState } from "react";
import { ArrowUpRight, Phone } from "lucide-react";
import { navLinks, site } from "@/content/site";
import { Magnetic } from "@/components/motion/Magnetic";
import { cn } from "@/lib/utils";

export function Header() {
  const { scrollY } = useScroll();
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useMotionValueEvent(scrollY, "change", (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    setScrolled(y > 24);
    if (y > 640 && y > prev + 4) setHidden(true);
    else if (y < prev - 4) setHidden(false);
  });

  return (
    <motion.header
      className="fixed inset-x-0 top-0 z-50 px-3 pt-[max(10px,env(safe-area-inset-top))] sm:px-5 sm:pt-4"
      animate={{ y: hidden ? -110 : 0 }}
      transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
    >
      <div
        className={cn(
          "glass-light mx-auto flex max-w-[1320px] items-center gap-3 rounded-2xl py-2 pr-2 pl-2 transition-[box-shadow,background-color] duration-500 sm:gap-6 sm:rounded-[20px]",
          scrolled && "bg-white/90",
        )}
      >
        <Link href="#top" aria-label="Marami Infotech Limited — home" className="shrink-0 rounded-xl bg-white px-2 py-1.5">
          <Image
            src="/brand/marami-logo@2x.png"
            alt="Marami Infotech Limited"
            width={452}
            height={134}
            className="h-8 w-auto sm:h-9"
            loading="eager"
          />
        </Link>

        <nav aria-label="Primary" className="hidden flex-1 justify-center lg:flex">
          <ul className="flex items-center gap-1">
            {navLinks.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  className="group relative rounded-full px-4 py-2 text-[15px] font-medium text-ink/75 transition-colors hover:text-ink"
                >
                  {l.label}
                  <span className="absolute inset-x-4 bottom-1 h-px origin-left scale-x-0 bg-brand transition-transform duration-500 ease-out-expo group-hover:scale-x-100" />
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="ml-auto flex items-center gap-2">
          <a
            href={site.phone.href}
            className="hidden items-center gap-2 rounded-full px-3 py-2 text-[14px] font-medium text-ink/70 tabular-nums transition-colors hover:text-brand-700 md:flex"
          >
            <Phone className="size-4" aria-hidden />
            {site.phone.display}
          </a>
          <a
            href={site.phone.href}
            aria-label={`Call Marami on ${site.phone.display}`}
            className="grid size-11 place-items-center rounded-xl bg-mist text-deepteal md:hidden"
          >
            <Phone className="size-[18px]" aria-hidden />
          </a>
          <Magnetic className="hidden sm:block">
            <a
              href="#contact"
              className="group relative inline-flex items-center gap-2 overflow-hidden rounded-xl bg-abyss px-5 py-3 text-[14px] font-semibold text-white"
            >
              Book a demo
              <ArrowUpRight className="size-4 text-brand transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden />
            </a>
          </Magnetic>
        </div>
      </div>
    </motion.header>
  );
}
