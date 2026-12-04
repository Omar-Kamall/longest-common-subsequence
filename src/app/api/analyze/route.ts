import { findLongestCommonSubsequence, MAX_TEXT_LENGTH } from "@/lib/lcs";
import type { AnalyzeRequest } from "@/lib/api/types";

function isAnalyzeRequest(value: unknown): value is AnalyzeRequest {
  if (!value || typeof value !== "object" || Array.isArray(value)) {
    return false;
  }

  const record = value as Record<string, unknown>;
  return typeof record.firstText === "string" && typeof record.secondText === "string";
}

export async function POST(request: Request) {
  let body: unknown;

  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "Request body must be valid JSON." }, { status: 400 });
  }

  if (!isAnalyzeRequest(body)) {
    return Response.json(
      { error: "Request must include firstText and secondText strings." },
      { status: 400 },
    );
  }

  if (!body.firstText.trim() || !body.secondText.trim()) {
    return Response.json({ error: "Both texts are required." }, { status: 400 });
  }

  if (
    Array.from(body.firstText).length > MAX_TEXT_LENGTH ||
    Array.from(body.secondText).length > MAX_TEXT_LENGTH
  ) {
    return Response.json(
      { error: `Each text must be ${MAX_TEXT_LENGTH.toLocaleString("en-US")} characters or fewer.` },
      { status: 413 },
    );
  }

  return Response.json(findLongestCommonSubsequence(body.firstText, body.secondText));
}
