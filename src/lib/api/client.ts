import axios, { AxiosError } from "axios";
import type { LcsResult } from "@/lib/lcs";
import { ApiClientError, type AnalyzeRequest, type JsonValue } from "./types";

const http = axios.create({
  timeout: 60_000,
  headers: {
    "Content-Type": "application/json",
    Accept: "application/json, text/plain, */*",
  },
});

function extractErrorMessage(data: unknown, fallback: string): string {
  if (typeof data === "string" && data.trim()) {
    return data;
  }

  if (data && typeof data === "object") {
    const record = data as Record<string, unknown>;
    for (const key of ["message", "error", "detail", "title"]) {
      const value = record[key];
      if (typeof value === "string" && value.trim()) {
        return value;
      }
    }
  }

  return fallback;
}

function toJsonValue(data: unknown): JsonValue {
  if (data === undefined) {
    return null;
  }

  try {
    return JSON.parse(JSON.stringify(data)) as JsonValue;
  } catch {
    return String(data);
  }
}

function fromAxiosError(error: AxiosError): ApiClientError {
  if (error.code === "ECONNABORTED") {
    return new ApiClientError("The request timed out. Please try again.");
  }

  if (!error.response) {
    return new ApiClientError(
      "Unable to reach the app's analysis endpoint. Check your network connection and try again.",
    );
  }

  const status = error.response.status;
  const details = toJsonValue(error.response.data);
  const fallback = `The analysis endpoint returned an error (${status}).`;

  return new ApiClientError(extractErrorMessage(error.response.data, fallback), {
    status,
    details,
  });
}

export async function analyzeTexts(firstText: string, secondText: string): Promise<LcsResult> {
  const payload: AnalyzeRequest = { firstText, secondText };
  try {
    const response = await http.post<unknown>("/api/analyze", payload);
    if (!isLcsResult(response.data)) {
      throw new ApiClientError("The analysis endpoint returned an invalid response.");
    }

    return response.data;
  } catch (error) {
    if (error instanceof ApiClientError) {
      throw error;
    }

    if (axios.isAxiosError(error)) {
      throw fromAxiosError(error);
    }

    if (error instanceof Error) {
      throw new ApiClientError(error.message);
    }

    throw new ApiClientError("Something went wrong while analyzing your input.");
  }
}

function isLcsResult(value: unknown): value is LcsResult {
  if (!value || typeof value !== "object" || Array.isArray(value)) {
    return false;
  }

  const result = value as Record<string, unknown>;
  return (
    typeof result.subsequence === "string" &&
    Number.isInteger(result.length) &&
    typeof result.length === "number" &&
    result.length >= 0 &&
    typeof result.similarity === "number" &&
    Number.isFinite(result.similarity) &&
    result.similarity >= 0 &&
    result.similarity <= 100 &&
    Number.isInteger(result.firstLength) &&
    typeof result.firstLength === "number" &&
    result.firstLength >= 0 &&
    Number.isInteger(result.secondLength) &&
    typeof result.secondLength === "number" &&
    result.secondLength >= 0
  );
}
