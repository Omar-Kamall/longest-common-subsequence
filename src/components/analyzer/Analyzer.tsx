"use client";

import { motion } from "framer-motion";
import {
  GitCompareArrows,
  RotateCcw,
  ScanSearch,
  Sparkles,
} from "lucide-react";
import { type FormEvent, useState } from "react";
import { useAnalyze } from "@/hooks/useAnalyze";
import { MAX_TEXT_LENGTH } from "@/lib/lcs";
import { easeOutExpo } from "@/lib/motion";
import {
  ErrorPanel,
  IdleHint,
  LoadingPanel,
  StatusStage,
} from "./StatusPanels";

export function Analyzer() {
  const [firstText, setFirstText] = useState("");
  const [secondText, setSecondText] = useState("");
  const { status, result, error, isSubmitting, analyze, reset } = useAnalyze();

  const canSubmit =
    Boolean(firstText.trim() && secondText.trim()) && !isSubmitting;

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!canSubmit) {
      return;
    }

    await analyze(firstText, secondText);
  }

  function onReset() {
    setFirstText("");
    setSecondText("");
    reset();
  }

  function retry() {
    void analyze(firstText, secondText);
  }

  return (
    <motion.section
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.35, ease: easeOutExpo }}
      className="mx-auto mt-10 w-full max-w-4xl"
    >
      <form
        onSubmit={onSubmit}
        className="rounded-3xl border border-white/10 bg-white/6 p-4 shadow-[0_20px_80px_-40px_rgba(56,189,248,0.55)] backdrop-blur-2xl sm:p-6"
      >
        <div className="grid gap-4 md:grid-cols-2">
          <TextInput
            id="first-text"
            label="First text"
            value={firstText}
            onChange={setFirstText}
            placeholder="Type or paste the first text here..."
            disabled={isSubmitting}
          />
          <TextInput
            id="second-text"
            label="Second text"
            value={secondText}
            onChange={setSecondText}
            placeholder="Type or paste the second text here..."
            disabled={isSubmitting}
          />
        </div>

        <p className="mt-3 text-xs leading-relaxed text-zinc-500">
          Maximum {MAX_TEXT_LENGTH.toLocaleString("en-US")} characters per text.
          Comparison is case- and whitespace-sensitive.
        </p>

        <div className="mt-5 flex flex-col gap-2 sm:flex-row">
          <motion.button
            type="button"
            onClick={onReset}
            disabled={
              isSubmitting || (!firstText && !secondText && status === "idle")
            }
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="inline-flex h-11 items-center justify-center gap-2 rounded-full border border-white/10 bg-white/5 px-5 text-sm font-medium text-zinc-200 transition hover:bg-white/10 disabled:cursor-not-allowed disabled:opacity-40"
          >
            <RotateCcw className="size-4" />
            Clear texts
          </motion.button>

          <motion.button
            type="submit"
            disabled={!canSubmit}
            whileHover={canSubmit ? { scale: 1.02 } : undefined}
            whileTap={canSubmit ? { scale: 0.98 } : undefined}
            className="inline-flex h-11 items-center justify-center gap-2 rounded-full bg-linear-to-l from-indigo-500 via-cyan-500 to-sky-400 px-6 text-sm font-semibold text-slate-950 shadow-[0_10px_40px_-16px_rgba(34,211,238,0.9)] transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-40"
          >
            {isSubmitting ? (
              <>
                <ScanSearch className="size-4 animate-pulse" />
                Analyzing...
              </>
            ) : (
              <>
                <GitCompareArrows className="size-4" />
                Compare texts
              </>
            )}
          </motion.button>
        </div>
      </form>

      <div className="mt-6 space-y-4">
        <StatusStage>
          {status === "loading" ? <LoadingPanel /> : null}
          {status === "error" && error ? (
            <ErrorPanel message={error} onRetry={retry} />
          ) : null}
          {status === "success" && result ? (
            <motion.section
              key="success"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.32, ease: easeOutExpo }}
              className="rounded-2xl border border-cyan-300/15 bg-white/5 p-5 backdrop-blur-xl sm:p-6"
              aria-live="polite"
            >
              <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
                <div className="flex-1">
                  <p className="text-sm font-medium text-zinc-300">
                    Similarity score
                  </p>
                  <p className="mt-1 text-4xl font-semibold tracking-tight text-white">
                    {result.similarity.toLocaleString("en-US", {
                      maximumFractionDigits: 1,
                    })}
                    %
                  </p>
                </div>
                <div className="min-w-0 flex-2">
                  <div className="mb-2 flex justify-between text-xs text-zinc-500">
                    <span>LCS similarity</span>
                    <span>
                      {result.length.toLocaleString("en-US")} shared characters
                    </span>
                  </div>
                  <div
                    className="h-2 overflow-hidden rounded-full bg-white/10"
                    role="meter"
                    aria-label="Similarity score"
                    aria-valuemin={0}
                    aria-valuemax={100}
                    aria-valuenow={result.similarity}
                  >
                    <div
                      className="h-full rounded-full bg-linear-to-l from-indigo-400 to-cyan-300 transition-[width]"
                      style={{ width: `${result.similarity}%` }}
                    />
                  </div>
                </div>
              </div>

              <div className="mt-5 border-t border-white/10 pt-4">
                <p className="text-xs font-medium text-zinc-400">
                  Longest common subsequence (in order)
                </p>
                <p className="mt-2 min-h-12 whitespace-pre-wrap wrap-break-words rounded-xl border border-white/10 bg-black/20 p-3 font-mono text-sm leading-relaxed text-cyan-100">
                  {result.subsequence || "No common characters found."}
                </p>
                <p className="mt-3 text-xs text-zinc-500">
                  First text length:{" "}
                  {result.firstLength.toLocaleString("en-US")} · Second text
                  length: {result.secondLength.toLocaleString("en-US")}
                </p>
              </div>
            </motion.section>
          ) : null}
          {status === "idle" ? <IdleHint /> : null}
        </StatusStage>

        <section className="rounded-2xl border border-white/10 bg-white/3 p-5 backdrop-blur-xl sm:p-6">
          <div className="mb-3 flex items-center gap-2 text-sm font-medium text-white">
            <Sparkles className="size-4 text-cyan-300" />
            How does the LCS algorithm work?
          </div>
          <p className="text-sm leading-7 text-zinc-400">
            When you submit the texts, the app sends them to its server
            endpoint. The server runs the Longest Common Subsequence (LCS)
            algorithm to find the longest sequence of characters that appears in
            both texts in the same order, even when they are not adjacent. It
            builds a dynamic-programming table: matching characters extend the
            previous diagonal value by one; otherwise, each cell takes the
            larger value from above or to the left. Tracing the table
            reconstructs the shared sequence, which the server returns to your
            browser.
          </p>
          <p className="mt-3 rounded-xl border border-white/10 bg-black/20 px-3 py-2 font-mono text-xs leading-relaxed text-cyan-100">
            Similarity = (2 × LCS length ÷ (first text length + second text
            length)) × 100
          </p>
          <p className="mt-3 text-xs leading-relaxed text-zinc-500">
            The algorithm compares characters in order and runs in O(n × m) time
            and space. Matching characters do not need to be adjacent.
          </p>
        </section>
      </div>
    </motion.section>
  );
}

function TextInput({
  id,
  label,
  value,
  onChange,
  placeholder,
  disabled,
}: {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder: string;
  disabled: boolean;
}) {
  const characterCount = Array.from(value).length;

  return (
    <div>
      <label
        htmlFor={id}
        className="mb-2 block text-sm font-medium text-zinc-200"
      >
        {label}
      </label>
      <textarea
        id={id}
        value={value}
        onChange={(event) =>
          onChange(
            Array.from(event.target.value).slice(0, MAX_TEXT_LENGTH).join(""),
          )
        }
        disabled={disabled}
        placeholder={placeholder}
        rows={6}
        dir="auto"
        className="min-h-37.5 w-full resize-y rounded-2xl border border-white/10 bg-black/30 px-4 py-3 text-sm leading-relaxed text-zinc-100 outline-none transition placeholder:text-zinc-500 focus:border-cyan-300/40 focus:ring-2 focus:ring-cyan-300/20 sm:text-base"
      />
      <p className="mt-2 text-xs text-zinc-500">
        {characterCount.toLocaleString("en-US")} /{" "}
        {MAX_TEXT_LENGTH.toLocaleString("en-US")} characters
      </p>
    </div>
  );
}
