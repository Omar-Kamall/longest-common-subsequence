"use client";

import { motion } from "framer-motion";
import { Hexagon } from "lucide-react";
import { easeOutExpo } from "@/lib/motion";

export function SiteHeader() {
  return (
    <motion.header
      initial={{ opacity: 0, y: -12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: easeOutExpo }}
      className="mx-auto flex w-full max-w-6xl items-center justify-between px-4 py-5 sm:px-6"
    >
      <div className="flex items-center gap-2.5">
        <span className="flex size-9 items-center justify-center rounded-xl border border-white/10 bg-white/5 backdrop-blur-md">
          <Hexagon className="size-4 text-cyan-300" />
        </span>
        <span className="text-sm font-semibold tracking-wide text-white">Text Similarity</span>
      </div>
      <p className="hidden text-xs text-zinc-500 sm:block">Analysis · LCS</p>
    </motion.header>
  );
}
