"use client";

import type { JsonValue } from "@/lib/api/types";
import { isPlainObject } from "@/lib/format";

function Primitive({ value }: { value: string | number | boolean | null }) {
  if (value === null) {
    return <span className="text-zinc-500">null</span>;
  }

  if (typeof value === "boolean") {
    return <span className="text-amber-300">{String(value)}</span>;
  }

  if (typeof value === "number") {
    return <span className="font-mono text-cyan-300">{value}</span>;
  }

  return <span className="whitespace-pre-wrap text-zinc-100">{value}</span>;
}

export function JsonViewer({ value, depth = 0 }: { value: JsonValue; depth?: number }) {
  if (value === null || typeof value !== "object") {
    return <Primitive value={value} />;
  }

  if (Array.isArray(value)) {
    if (value.length === 0) {
      return <span className="text-zinc-500">[]</span>;
    }

    return (
      <ul className="space-y-2">
        {value.map((item, index) => (
          <li
            key={`${depth}-${index}`}
            className="rounded-xl border border-white/10 bg-black/20 px-3 py-2"
          >
            <p className="mb-1 text-[11px] uppercase tracking-[0.16em] text-zinc-500">
              Item {index + 1}
            </p>
            <JsonViewer value={item} depth={depth + 1} />
          </li>
        ))}
      </ul>
    );
  }

  if (isPlainObject(value)) {
    const entries = Object.entries(value);

    if (entries.length === 0) {
      return <span className="text-zinc-500">{"{}"}</span>;
    }

    return (
      <dl className="space-y-3">
        {entries.map(([key, nested]) => (
          <div key={`${depth}-${key}`} className="min-w-0">
            <dt className="mb-1 text-[11px] font-medium uppercase tracking-[0.16em] text-zinc-500">
              {key.replace(/[_-]+/g, " ")}
            </dt>
            <dd className="text-sm leading-relaxed text-zinc-200">
              <JsonViewer value={nested} depth={depth + 1} />
            </dd>
          </div>
        ))}
      </dl>
    );
  }

  return <Primitive value={String(value)} />;
}
