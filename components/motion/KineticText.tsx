"use client";

import { motion } from "motion/react";
import { Fragment } from "react";
import { EASE_OUT_EXPO } from "@/lib/utils";

type Props = {
  text: string;
  as?: "h1" | "h2" | "h3" | "p";
  className?: string;
  delay?: number;
  stagger?: number;
};

const tags = { h1: motion.h1, h2: motion.h2, h3: motion.h3, p: motion.p };

/** Headline that rises in word by word when scrolled into view. One colour, one weight. */
export function KineticText({ text, as = "h2", className, delay = 0, stagger = 0.04 }: Props) {
  const Tag = tags[as];
  const words = text.split(" ").filter(Boolean);
  return (
    <Tag
      className={className}
      aria-label={text}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "0px 0px -12% 0px" }}
      variants={{ hidden: {}, show: { transition: { staggerChildren: stagger, delayChildren: delay } } }}
    >
      {words.map((w, i) => (
        <Fragment key={i}>
          <span aria-hidden className="inline-block overflow-hidden pb-[0.12em] align-top">
            <motion.span
              className="inline-block"
              variants={{
                hidden: { y: "105%" },
                show: { y: "0%", transition: { duration: 0.85, ease: EASE_OUT_EXPO } },
              }}
            >
              {w}
            </motion.span>
          </span>
          {i < words.length - 1 ? " " : null}
        </Fragment>
      ))}
    </Tag>
  );
}
