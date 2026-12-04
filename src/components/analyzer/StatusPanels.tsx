"use client";

import { AnimatePresence, motion } from "framer-motion";
import { AlertCircle, CheckCircle2, Copy, RotateCcw } from "lucide-react";
import { type ReactNode, useState } from "react";
import type { AnalyzeResponse } from "@/lib/api/types";
import { asDisplayText } from "@/lib/format";
import { easeOutExpo } from "@/lib/motion";
import { JsonViewer } from "./JsonViewer";

const panelTransition = {
  initial: { opacity: 0, y: 12 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -8 },
  transition: { duration: 0.32, ease: easeOutExpo },
};

export function LoadingPanel() {
  return (
    <motion.div
      key="loading"
      {...panelTransition}
      className="rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur-xl sm:p-6"
      role="status"
      aria-live="polite"
    >
      <div className="mb-5 flex items-center gap-3">
        <span className="relative flex size-10 items-center justify-center">
          <motion.span
            className="absolute inset-0 rounded-full border-2 border-cyan-300/20 border-t-cyan-300"
            animate={{ rotate: 360 }}
            transition={{ duration: 0.9, repeat: Infinity, ease: "linear" }}
          />
          <span className="size-2 rounded-full bg-cyan-300" />
        </span>
        <div>
          <p className="text-sm font-medium text-white">Analyzing your texts...</p>
          <p className="text-xs text-zinc-400">The server is running the LCS algorithm</p>
        </div>
      </div>

      <div className="space-y-3" aria-hidden>
        {[100, 82, 64].map((width, index) => (
          <motion.div
            key={width}
            className="h-3 rounded-full bg-white/8"
            style={{ width: `${width}%` }}
            animate={{ opacity: [0.35, 0.8, 0.35] }}
            transition={{ duration: 1.4, delay: index * 0.12, repeat: Infinity }}
          />
        ))}
      </div>
    </motion.div>
  );
}

export function ErrorPanel({ message, onRetry }: { message: string; onRetry: () => void }) {
  return (
    <motion.div
      key="error"
      {...panelTransition}
      className="rounded-2xl border border-rose-400/20 bg-rose-500/10 p-5 backdrop-blur-xl sm:p-6"
      role="alert"
    >
      <div className="flex items-start gap-3">
        <AlertCircle className="mt-0.5 size-5 shrink-0 text-rose-300" />
        <div className="min-w-0">
          <p className="text-sm font-medium text-rose-100">Analysis failed</p>
          <p className="mt-1 text-sm leading-relaxed text-rose-100/80">{message}</p>
          <button
            type="button"
            onClick={onRetry}
            className="mt-4 inline-flex items-center gap-2 rounded-full border border-rose-200/20 bg-rose-400/10 px-3 py-1.5 text-xs font-medium text-rose-100 transition hover:bg-rose-400/20"
          >
            Try again
          </button>
        </div>
      </div>
    </motion.div>
  );
}

export function ResultPanel({ result }: { result: AnalyzeResponse }) {
  const [copied, setCopied] = useState(false);

  async function copyResult() {
    try {
      await navigator.clipboard.writeText(asDisplayText(result));
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      setCopied(false);
    }
  }

  return (
    <motion.div
      key="success"
      {...panelTransition}
      className="rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur-xl sm:p-6"
    >
      <div className="mb-4 flex items-center justify-between gap-3">
        <div className="flex items-center gap-2 text-sm font-medium text-white">
          <CheckCircle2 className="size-4 text-emerald-300" />
          Analysis result
        </div>
        <button
          type="button"
          onClick={copyResult}
          className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-black/20 px-2.5 py-1 text-xs text-zinc-300 transition hover:border-white/20 hover:text-white"
        >
          {copied ? <CheckCircle2 className="size-3.5" /> : <Copy className="size-3.5" />}
          {copied ? "Copied" : "Copy"}
        </button>
      </div>
      <div className="max-h-112 overflow-auto pr-1 text-sm">
        <JsonViewer value={result} />
      </div>
    </motion.div>
  );
}

export function IdleHint() {
  return (
    <motion.div
      key="idle"
      {...panelTransition}
      className="rounded-2xl border border-dashed border-white/10 bg-white/3 p-5 text-center backdrop-blur-xl sm:p-8"
    >
      <RotateCcw className="mx-auto mb-3 size-5 text-zinc-500" />
      <p className="text-sm text-zinc-400">
        The server’s LCS analysis result will appear here after you compare the texts.
      </p>
    </motion.div>
  );
}

export function StatusStage({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-47">
      <AnimatePresence mode="wait">{children}</AnimatePresence>
    </div>
  );
}
