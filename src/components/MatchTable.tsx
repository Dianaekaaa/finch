"use client";

import { useMemo, useState } from "react";

import { cn } from "@/lib/cn";
import type { RegexEvaluation } from "@/lib/types";

interface Props {
  evaluation: RegexEvaluation;
}

export function MatchTable({ evaluation }: Props) {
  const [expanded, setExpanded] = useState<number | null>(0);
  const totalGroups = useMemo(() => {
    let max = 0;
    for (const m of evaluation.matches) {
      if (m.groups.length > max) max = m.groups.length;
    }
    return max;
  }, [evaluation.matches]);

  return (
    <section className="rounded-2xl border border-zinc-200 bg-white shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
      <header className="flex items-center justify-between border-b border-zinc-200 px-4 py-3 dark:border-zinc-800">
        <h2 className="text-sm font-semibold text-zinc-700 dark:text-zinc-200">
          Matches
        </h2>
        <span className="text-xs text-zinc-500 dark:text-zinc-400">
          {evaluation.ok
            ? `${evaluation.matches.length} match${evaluation.matches.length === 1 ? "" : "es"} · ${evaluation.durationMs.toFixed(1)}ms`
            : evaluation.error}
        </span>
      </header>

      {evaluation.matches.length === 0 ? (
        <p className="px-4 py-6 text-center text-sm text-zinc-500 dark:text-zinc-400">
          No matches yet — type a pattern and some test text.
        </p>
      ) : (
        <div className="max-h-[420px] overflow-auto">
          <table className="w-full text-left text-sm">
            <thead className="sticky top-0 bg-zinc-50 text-xs uppercase tracking-wide text-zinc-500 dark:bg-zinc-900/95 dark:text-zinc-400">
              <tr>
                <th className="px-4 py-2 font-semibold">#</th>
                <th className="px-4 py-2 font-semibold">match</th>
                <th className="px-4 py-2 font-semibold">range</th>
                <th className="px-4 py-2 font-semibold">groups</th>
              </tr>
            </thead>
            <tbody>
              {evaluation.matches.map((m, i) => {
                const open = expanded === i;
                return (
                  <>
                    <tr
                      key={`row-${i}`}
                      onClick={() => setExpanded(open ? null : i)}
                      className={cn(
                        "cursor-pointer border-t border-zinc-100 hover:bg-zinc-50 dark:border-zinc-800 dark:hover:bg-zinc-800/40",
                        open && "bg-amber-50/60 dark:bg-amber-400/5",
                      )}
                    >
                      <td className="px-4 py-2 font-mono text-xs text-zinc-500 dark:text-zinc-400">
                        {i + 1}
                      </td>
                      <td className="px-4 py-2 font-mono text-zinc-900 dark:text-zinc-100">
                        <span className="rounded bg-amber-300/30 px-1 dark:bg-amber-400/20">
                          {truncate(m.match, 80)}
                        </span>
                      </td>
                      <td className="px-4 py-2 font-mono text-xs text-zinc-500 dark:text-zinc-400">
                        {m.index}–{m.end}
                      </td>
                      <td className="px-4 py-2 font-mono text-xs text-zinc-500 dark:text-zinc-400">
                        {m.groups.length === 0 && m.namedGroups.length === 0
                          ? "—"
                          : `${m.groups.length}${m.namedGroups.length ? ` (+${m.namedGroups.length} named)` : ""}`}
                      </td>
                    </tr>
                    {open && (m.groups.length > 0 || m.namedGroups.length > 0) && (
                      <tr key={`detail-${i}`} className="bg-zinc-50/60 dark:bg-zinc-900/60">
                        <td colSpan={4} className="px-4 py-3">
                          <ul className="space-y-1 font-mono text-xs">
                            {m.groups.map((g, gi) => (
                              <li key={`g-${gi}`} className="flex items-baseline gap-3">
                                <span className="w-20 shrink-0 text-zinc-400">${gi + 1}</span>
                                <span className={cn("flex-1", g === undefined && "italic text-zinc-400")}>
                                  {g === undefined ? "(undefined)" : truncate(g, 200)}
                                </span>
                              </li>
                            ))}
                            {m.namedGroups.map((ng) => (
                              <li key={`ng-${ng.name}`} className="flex items-baseline gap-3">
                                <span className="w-20 shrink-0 text-amber-700 dark:text-amber-400">
                                  ?&lt;{ng.name}&gt;
                                </span>
                                <span className="flex-1">{truncate(ng.value, 200)}</span>
                              </li>
                            ))}
                          </ul>
                        </td>
                      </tr>
                    )}
                  </>
                );
              })}
            </tbody>
          </table>
          {totalGroups > 0 && (
            <div className="px-4 py-2 text-xs text-zinc-500 dark:text-zinc-400">
              tip: click a row to expand capture groups
            </div>
          )}
        </div>
      )}
    </section>
  );
}

function truncate(s: string, max: number): string {
  if (s.length <= max) return s;
  return s.slice(0, max) + "…";
}
