"use client";

import { useEffect, useMemo, useRef } from "react";

import { cn } from "@/lib/cn";
import type { MatchInfo } from "@/lib/types";

interface Props {
  test: string;
  matches: MatchInfo[];
  hasError: boolean;
  onChange: (value: string) => void;
}

const HIGHLIGHT_COLORS = [
  "bg-amber-300/60 dark:bg-amber-400/40",
  "bg-emerald-300/60 dark:bg-emerald-400/40",
  "bg-sky-300/60 dark:bg-sky-400/40",
  "bg-rose-300/60 dark:bg-rose-400/40",
  "bg-violet-300/60 dark:bg-violet-400/40",
];

/**
 * The test area uses a textarea on top of an absolutely-positioned <div>
 * holding the highlighted version of the same text. Because both layers share
 * the exact same font-family, font-size, line-height, padding and width,
 * the highlight spans line up perfectly with the textarea characters.
 */
export function TestArea({ test, matches, hasError, onChange }: Props) {
  const textRef = useRef<HTMLTextAreaElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);

  // Keep overlay scroll position in sync with textarea.
  useEffect(() => {
    const ta = textRef.current;
    const ov = overlayRef.current;
    if (!ta || !ov) return;
    const sync = () => {
      ov.scrollTop = ta.scrollTop;
      ov.scrollLeft = ta.scrollLeft;
    };
    ta.addEventListener("scroll", sync);
    return () => ta.removeEventListener("scroll", sync);
  }, []);

  const segments = useMemo(() => buildSegments(test, matches), [test, matches]);

  return (
    <section className="rounded-2xl border border-zinc-200 bg-white shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
      <header className="flex items-center justify-between border-b border-zinc-200 px-4 py-3 dark:border-zinc-800">
        <h2 className="text-sm font-semibold text-zinc-700 dark:text-zinc-200">
          Test text
        </h2>
        <span className="text-xs text-zinc-500 dark:text-zinc-400">
          {hasError
            ? "regex error"
            : `${matches.length} match${matches.length === 1 ? "" : "es"}`}
        </span>
      </header>

      <div className="relative">
        <div
          ref={overlayRef}
          aria-hidden
          className="pointer-events-none absolute inset-0 overflow-auto whitespace-pre-wrap break-words p-4 font-mono text-sm leading-relaxed text-transparent"
        >
          {segments.map((seg, i) =>
            seg.matchIndex === null ? (
              <span key={i}>{seg.text}</span>
            ) : (
              <span
                key={i}
                className={cn(
                  "rounded-sm px-px text-transparent",
                  HIGHLIGHT_COLORS[seg.matchIndex % HIGHLIGHT_COLORS.length],
                )}
              >
                {seg.text}
              </span>
            ),
          )}
          {/* Trailing newline guard so the last empty line is selectable */}
          {"\n"}
        </div>

        <textarea
          ref={textRef}
          value={test}
          onChange={(e) => onChange(e.target.value)}
          spellCheck={false}
          placeholder="Paste or type the text you want to test against..."
          className="relative h-[280px] w-full resize-none overflow-auto whitespace-pre-wrap break-words bg-transparent p-4 font-mono text-sm leading-relaxed text-zinc-900 placeholder:text-zinc-400 focus:outline-none dark:text-zinc-100 dark:caret-zinc-100"
        />
      </div>
    </section>
  );
}

interface Segment {
  text: string;
  matchIndex: number | null;
}

function buildSegments(text: string, matches: MatchInfo[]): Segment[] {
  if (!matches.length) return [{ text, matchIndex: null }];
  const sorted = [...matches].sort((a, b) => a.index - b.index);
  const segments: Segment[] = [];
  let cursor = 0;
  sorted.forEach((m, i) => {
    if (m.index < cursor) return; // overlapping, skip
    if (m.index > cursor) {
      segments.push({ text: text.slice(cursor, m.index), matchIndex: null });
    }
    segments.push({ text: text.slice(m.index, m.end), matchIndex: i });
    cursor = m.end;
  });
  if (cursor < text.length) {
    segments.push({ text: text.slice(cursor), matchIndex: null });
  }
  return segments;
}
