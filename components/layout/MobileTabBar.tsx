"use client";

import { motion } from "motion/react";
import { useEffect, useState } from "react";
import { House, LayoutGrid, CalendarCheck, UserRound, Smartphone } from "lucide-react";
import { cn } from "@/lib/utils";

const tabs = [
  { id: "top", label: "Home", icon: House },
  { id: "platform", label: "Platform", icon: LayoutGrid },
  { id: "contact", label: "Demo", icon: CalendarCheck, primary: true },
  { id: "founder", label: "Founder", icon: UserRound },
  { id: "apps", label: "Apps", icon: Smartphone },
] as const;

/** App-style bottom navigation for phones. Highlights the section in view. */
export function MobileTabBar() {
  const [active, setActive] = useState("top");

  useEffect(() => {
    const ids = ["top", "concept", "platform", "layout", "founder", "apps", "awards", "why", "faq", "contact"];
    const map: Record<string, string> = { concept: "top", layout: "platform", awards: "founder", why: "apps", faq: "apps" };
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) setActive(map[e.target.id] ?? e.target.id);
        }
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, []);

  return (
    <nav
      aria-label="Quick navigation"
      className="pb-safe fixed inset-x-0 bottom-0 z-50 px-3 md:hidden"
    >
      <ul className="glass-dark mx-auto flex max-w-md items-end justify-between rounded-[22px] bg-abyss/90 px-2 py-1.5">
        {tabs.map((t) => {
          const isActive = active === t.id;
          const Icon = t.icon;
          if ("primary" in t) {
            return (
              <li key={t.id} className="-mt-6">
                <a
                  href={`#${t.id}`}
                  className="flex flex-col items-center gap-1 text-[10px] font-semibold text-brand-100"
                >
                  <span className="grid size-14 place-items-center rounded-2xl bg-action text-white shadow-[0_10px_30px_-8px_rgb(0_184_212/0.55)] ring-4 ring-abyss">
                    <Icon className="size-6" aria-hidden />
                  </span>
                  {t.label}
                </a>
              </li>
            );
          }
          return (
            <li key={t.id} className="flex-1">
              <a
                href={`#${t.id}`}
                aria-current={isActive ? "true" : undefined}
                className={cn(
                  "relative flex flex-col items-center gap-1 rounded-2xl px-2 py-2 text-[10px] font-medium transition-colors",
                  isActive ? "text-white" : "text-fog",
                )}
              >
                {isActive && (
                  <motion.span
                    layoutId="tab-pill"
                    className="absolute inset-0 rounded-2xl bg-white/10"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  />
                )}
                <Icon className={cn("relative size-[22px]", isActive && "text-brand")} aria-hidden />
                <span className="relative">{t.label}</span>
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
