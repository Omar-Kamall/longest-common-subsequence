"use client";

import { motion, type Variants } from "framer-motion";
import { Sparkles } from "lucide-react";
import { easeOutExpo } from "@/lib/motion";

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 18 },
  show: (delay: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, delay, ease: easeOutExpo },
  }),
};

export function Hero() {
  return (
    <section className="mx-auto max-w-3xl text-center">
      <motion.div
        custom={0.05}
        variants={fadeUp}
        initial="hidden"
        animate="show"
        className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-medium tracking-wide text-zinc-300 backdrop-blur-md"
      >
        <Sparkles className="size-3.5 text-cyan-300" />
        LONGEST COMMON SUBSEQUENCE · LCS
      </motion.div>

      <motion.h1
        custom={0.16}
        variants={fadeUp}
        initial="hidden"
        animate="show"
        className="font-display text-4xl leading-[1.1] tracking-tight text-white sm:text-5xl lg:text-6xl"
      >
        Discover the similarity between
        <span className="bg-linear-to-r from-indigo-300 via-cyan-200 to-fuchsia-300 bg-clip-text text-transparent">
          {" "}
          two texts
        </span>
      </motion.h1>

      <motion.p
        custom={0.28}
        variants={fadeUp}
        initial="hidden"
        animate="show"
        className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-zinc-400 sm:text-lg"
      >
        Compare two texts with the Longest Common Subsequence (LCS) algorithm to find their shared
        characters in order and calculate a similarity score using dynamic programming.
      </motion.p>
    </section>
  );
}
