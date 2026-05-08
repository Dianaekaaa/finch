"use client";

import { Bookmark, Save, Trash2 } from "lucide-react";
import { useState } from "react";

import { cn } from "@/lib/cn";
import { SAMPLES } from "@/lib/samples";
import type { SamplePattern, SavedPattern } from "@/lib/types";

interface Props {
  patterns: SavedPattern[];
  onSaveCurrent: (name: string) => void;
  onLoad: (id: string) => void;
  onDelete: (id: string) => void;
  onLoadSample: (id: string) => void;
}

export function LibraryPanel({ patterns, onSaveCurrent, onLoad, onDelete, onLoadSample }: Props) {
  const [name, setName] = useState("");
  const [tab, setTab] = useState<"saved" | "samples">(patterns.length > 0 ? "saved" : "samples");

  return (
    <section className="rounded-2xl border border-zinc-200 bg-white shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
      <header className="flex items-center justify-between border-b border-zinc-200 px-4 py-3 dark:border-zinc-800">
        <h2 className="flex items-center gap-2 text-sm font-semibold text-zinc-700 dark:text-zinc-200">
          <Bookmark className="h-4 w-4" /> Library
        </h2>
        <div className="inline-flex items-center gap-0.5 rounded-full border border-zinc-300 bg-zinc-50 p-0.5 text-xs dark:border-zinc-700 dark:bg-zinc-950/40">
          {(["saved", "samples"] as const).map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => setTab(t)}
              className={cn(
                "rounded-full px-2.5 py-1 capitalize transition",
                tab === t
                  ? "bg-amber-500 text-zinc-950 shadow"
                  : "text-zinc-500 hover:text-zinc-800 dark:text-zinc-400 dark:hover:text-zinc-100",
              )}
            >
              {t === "saved" ? `Saved (${patterns.length})` : "Samples"}
            </button>
          ))}
        </div>
      </header>

      {tab === "saved" ? (
        <div className="space-y-2 p-4">
          <form
            className="flex items-center gap-2"
            onSubmit={(e) => {
              e.preventDefault();
              onSaveCurrent(name);
              setName("");
            }}
          >
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="name this pattern..."
              className="min-w-0 flex-1 rounded-md border border-zinc-300 bg-transparent px-3 py-2 text-sm text-zinc-900 placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-amber-300 dark:border-zinc-700 dark:text-zinc-100 dark:focus:ring-amber-500/50"
            />
            <button
              type="submit"
              className="inline-flex items-center gap-1 rounded-md border border-amber-500 bg-amber-500 px-3 py-2 text-sm font-medium text-zinc-950 shadow-sm hover:bg-amber-400"
            >
              <Save className="h-4 w-4" /> Save
            </button>
          </form>

          {patterns.length === 0 ? (
            <p className="rounded-md border border-dashed border-zinc-300 px-3 py-6 text-center text-xs text-zinc-500 dark:border-zinc-700 dark:text-zinc-400">
              Patterns you save will live here in your browser. Nothing leaves your device.
            </p>
          ) : (
            <ul className="divide-y divide-zinc-100 dark:divide-zinc-800">
              {patterns.map((p) => (
                <li key={p.id} className="flex items-center gap-2 py-2">
                  <button
                    type="button"
                    onClick={() => onLoad(p.id)}
                    className="min-w-0 flex-1 text-left"
                  >
                    <div className="truncate text-sm font-medium text-zinc-800 dark:text-zinc-100">
                      {p.name}
                    </div>
                    <div className="truncate font-mono text-xs text-zinc-500 dark:text-zinc-400">
                      /{p.pattern}/{p.flags}
                    </div>
                  </button>
                  <button
                    type="button"
                    onClick={() => onDelete(p.id)}
                    aria-label={`Delete ${p.name}`}
                    className="rounded-md p-2 text-zinc-400 hover:bg-zinc-100 hover:text-red-600 dark:hover:bg-zinc-800"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      ) : (
        <ul className="divide-y divide-zinc-100 dark:divide-zinc-800">
          {SAMPLES.map((s: SamplePattern) => (
            <li key={s.id}>
              <button
                type="button"
                onClick={() => onLoadSample(s.id)}
                className="w-full px-4 py-3 text-left transition hover:bg-amber-50/60 dark:hover:bg-amber-400/5"
              >
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium text-zinc-800 dark:text-zinc-100">
                    {s.name}
                  </span>
                  <span className="rounded-full border border-zinc-300 px-1.5 py-0.5 text-[10px] uppercase tracking-wide text-zinc-500 dark:border-zinc-700 dark:text-zinc-400">
                    {s.category}
                  </span>
                </div>
                <p className="mt-1 line-clamp-1 text-xs text-zinc-500 dark:text-zinc-400">
                  {s.description}
                </p>
                <p className="mt-1 truncate font-mono text-[11px] text-zinc-500 dark:text-zinc-500">
                  /{s.pattern}/{s.flags}
                </p>
              </button>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
