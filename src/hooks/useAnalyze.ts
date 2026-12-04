"use client";

import { useCallback, useRef, useState } from "react";
import { analyzeTexts } from "@/lib/api/client";
import { ApiClientError, type AnalysisStatus } from "@/lib/api/types";
import type { LcsResult } from "@/lib/lcs";

interface AnalyzeState {
  status: AnalysisStatus;
  result: LcsResult | null;
  error: string | null;
}

const initialState: AnalyzeState = {
  status: "idle",
  result: null,
  error: null,
};

export function useAnalyze() {
  const [state, setState] = useState<AnalyzeState>(initialState);
  const inFlight = useRef(false);

  const analyze = useCallback(async (firstText: string, secondText: string) => {
    if (inFlight.current) {
      return;
    }

    inFlight.current = true;
    setState({ status: "loading", result: null, error: null });

    try {
      const result = await analyzeTexts(firstText, secondText);
      setState({ status: "success", result, error: null });
    } catch (error) {
      const message =
        error instanceof ApiClientError || error instanceof Error
          ? error.message
          : "Something went wrong while analyzing your input.";

      setState({ status: "error", result: null, error: message });
    } finally {
      inFlight.current = false;
    }
  }, []);

  const reset = useCallback(() => {
    if (inFlight.current) {
      return;
    }

    setState(initialState);
  }, []);

  return {
    ...state,
    isSubmitting: state.status === "loading",
    analyze,
    reset,
  };
}
