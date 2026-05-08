"use client";

import { Sparkles, Trash2 } from "lucide-react";

import { cn } from "@/lib/cn";
import { toggleFlag } from "@/lib/regex";
import { ALL_FLAGS, FLAG_DOCS } from "@/lib/types";

interface Props {
  pattern: string;
  flags: string;
  error: string | undefined;
  onPatternChange: (value: string) => void;
  onFlagsChange: (value: string) => void;
  onLoadSample: () => void;
  onClear: () => void;
}

export function PatternInput({
  pattern,
  flags,
  error,
  onPatternChange,
  onFlagsChange,
  onLoadSample,
  onClear,
}: Props) {
  return (
    <section className="rounded-2xl border border-zinc-200 bg-white p-4 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
      <header className="flex items-center justify-between gap-2">
        <h2 className="text-sm font-semibold text-zinc-700 dark:text-zinc-200">
          Pattern
        </h2>
        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={onLoadSample}
            className="inline-flex items-center gap-1 rounded-md border border-zinc-300 bg-white px-2 py-1 text-xs font-medium text-zinc-700 shadow-sm hover:bg-zinc-50 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:bg-zinc-800"
          >
            <Sparkles className="h-3.5 w-3.5" /> Sample
          </button>
          <button
            type="button"
            onClick={onClear}
            className="inline-flex items-center gap-1 rounded-md border border-zinc-300 bg-white px-2 py-1 text-xs font-medium text-zinc-700 shadow-sm hover:bg-zinc-50 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:bg-zinc-800"
          >
            <Trash2 className="h-3.5 w-3.5" /> Clear
          </button>
        </div>
      </header>

      <div className="mt-3 flex items-stretch gap-2 font-mono text-sm">
        <span className="flex select-none items-center text-zinc-400 dark:text-zinc-500">
          /
        </span>
        <input
          type="text"
          spellCheck={false}
          value={pattern}
          onChange={(e) => onPatternChange(e.target.value)}
          placeholder={String.raw`(?<word>\w+)`}
          className={cn(
            "min-w-0 flex-1 rounded-md border bg-transparent px-3 py-2 text-zinc-900 placeholder:text-zinc-400 focus:outline-none focus:ring-2 dark:text-zinc-100",
            error
              ? "border-red-400 focus:ring-red-300 dark:border-red-500 dark:focus:ring-red-500/50"
              : "border-zinc-300 focus:ring-amber-300 dark:border-zinc-700 dark:focus:ring-amber-500/50",
          )}
        />
        <span className="flex select-none items-center text-zinc-400 dark:text-zinc-500">
          /
        </span>
        <input
          type="text"
          spellCheck={false}
          value={flags}
          onChange={(e) => onFlagsChange(e.target.value)}
          placeholder="gimsuy"
          aria-label="Regex flags"
          className="w-20 rounded-md border border-zinc-300 bg-transparent px-2 py-2 text-zinc-900 placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-amber-300 dark:border-zinc-700 dark:text-zinc-100 dark:focus:ring-amber-500/50"
        />
      </div>

      <div className="mt-3 flex flex-wrap gap-1.5">
        {ALL_FLAGS.map((f) => {
          const doc = FLAG_DOCS.find((d) => d.flag === f);
          const active = flags.includes(f);
          return (
            <button
              key={f}
              type="button"
              onClick={() => onFlagsChange(toggleFlag(flags, f))}
              title={doc ? `${doc.name}: ${doc.blurb}` : f}
              aria-pressed={active}
              className={cn(
                "inline-flex h-7 items-center gap-1 rounded-full border px-2 text-xs font-mono transition",
                active
                  ? "border-amber-500 bg-amber-500/15 text-amber-700 dark:text-amber-300"
                  : "border-zinc-300 text-zinc-500 hover:border-zinc-400 hover:text-zinc-700 dark:border-zinc-700 dark:text-zinc-400 dark:hover:text-zinc-200",
              )}
            >
              <span className="font-semibold">/{f}</span>
              {doc && <span className="font-sans normal-case">{doc.name}</span>}
            </button>
          );
        })}
      </div>

      {error && (
        <p className="mt-3 rounded-md border border-red-200 bg-red-50 px-3 py-2 font-mono text-xs text-red-700 dark:border-red-900 dark:bg-red-950/40 dark:text-red-300">
          {error}
        </p>
      )}
    </section>
  );
}
