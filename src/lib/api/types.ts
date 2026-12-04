export interface AnalyzeRequest {
  firstText: string;
  secondText: string;
}

export type JsonPrimitive = string | number | boolean | null;
export type JsonValue = JsonPrimitive | JsonObject | JsonValue[];
export interface JsonObject {
  [key: string]: JsonValue;
}

export type AnalyzeResponse = JsonValue;

export type AnalysisStatus = "idle" | "loading" | "success" | "error";

export class ApiClientError extends Error {
  readonly status?: number;
  readonly details?: JsonValue;

  constructor(message: string, options?: { status?: number; details?: JsonValue }) {
    super(message);
    this.name = "ApiClientError";
    this.status = options?.status;
    this.details = options?.details;
  }
}
