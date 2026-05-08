"use client";

import { ArrowRight } from "lucide-react";

import { cn } from "@/lib/cn";

interface Props {
  replace: string;
  output: string;
  ok: boolean;
  error?: string;
  onReplaceChange: (value: string) => void;
}

export function SubstitutePanel({ replace, output, ok, error, onReplaceChange }: Props) {
  return (
    <section className="rounded-2xl border border-zinc-200 bg-white shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
      <header className="flex items-center justify-between border-b border-zinc-200 px-4 py-3 dark:border-zinc-800">
        <h2 className="text-sm font-semibold text-zinc-700 dark:text-zinc-200">
          Substitute
        </h2>
        <span className="text-xs text-zinc-500 dark:text-zinc-400">
          {ok ? "live preview" : "error"}
        </span>
      </header>

      <div className="space-y-3 p-4">
        <label className="block">
          <span className="mb-1 block text-xs font-medium text-zinc-500 dark:text-zinc-400">
            replacement (use $1, $2, $&lt;name&gt; for groups)
          </span>
          <input
            type="text"
            spellCheck={false}
            value={replace}
            onChange={(e) => onReplaceChange(e.target.value)}
            placeholder="$1-$2"
            className="w-full rounded-md border border-zinc-300 bg-transparent px-3 py-2 font-mono text-sm text-zinc-900 placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-amber-300 dark:border-zinc-700 dark:text-zinc-100 dark:focus:ring-amber-500/50"
          />
        </label>

        <div className="flex items-center gap-2 text-xs text-zinc-400 dark:text-zinc-500">
          <ArrowRight className="h-3.5 w-3.5" />
          <span>output</span>
        </div>

        <pre
          className={cn(
            "max-h-[200px] overflow-auto whitespace-pre-wrap break-words rounded-md border bg-zinc-50 p-3 font-mono text-sm dark:bg-zinc-950/50",
            ok
              ? "border-zinc-200 text-zinc-800 dark:border-zinc-800 dark:text-zinc-200"
              : "border-red-200 text-red-700 dark:border-red-900 dark:text-red-300",
          )}
        >
          {ok ? output || <span className="text-zinc-400">(empty)</span> : error}
        </pre>
      </div>
    </section>
  );
}
