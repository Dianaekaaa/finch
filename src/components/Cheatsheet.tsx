"use client";

import { BookOpen, ChevronDown } from "lucide-react";
import { useState } from "react";

import { cn } from "@/lib/cn";

interface Row {
  syntax: string;
  meaning: string;
}

interface Section {
  title: string;
  rows: Row[];
}

const SECTIONS: Section[] = [
  {
    title: "Character classes",
    rows: [
      { syntax: ".", meaning: "Any character except newline (s flag includes newline)" },
      { syntax: String.raw`\d \D`, meaning: "Digit / non-digit" },
      { syntax: String.raw`\w \W`, meaning: "Word char / non-word char" },
      { syntax: String.raw`\s \S`, meaning: "Whitespace / non-whitespace" },
      { syntax: "[abc]", meaning: "Any of a, b, c" },
      { syntax: "[^abc]", meaning: "None of a, b, c" },
      { syntax: "[a-z0-9]", meaning: "Range a-z or 0-9" },
    ],
  },
  {
    title: "Anchors & boundaries",
    rows: [
      { syntax: "^", meaning: "Start of input (or line with m flag)" },
      { syntax: "$", meaning: "End of input (or line with m flag)" },
      { syntax: String.raw`\b \B`, meaning: "Word boundary / non-boundary" },
    ],
  },
  {
    title: "Quantifiers",
    rows: [
      { syntax: "*", meaning: "0 or more (greedy)" },
      { syntax: "+", meaning: "1 or more (greedy)" },
      { syntax: "?", meaning: "0 or 1 (also makes a quantifier lazy: *?, +?)" },
      { syntax: "{n}", meaning: "Exactly n" },
      { syntax: "{n,}", meaning: "n or more" },
      { syntax: "{n,m}", meaning: "Between n and m" },
    ],
  },
  {
    title: "Groups",
    rows: [
      { syntax: "(...)", meaning: "Capturing group" },
      { syntax: "(?:...)", meaning: "Non-capturing group" },
      { syntax: "(?<name>...)", meaning: "Named capturing group" },
      { syntax: "(?=...)", meaning: "Positive lookahead" },
      { syntax: "(?!...)", meaning: "Negative lookahead" },
      { syntax: "(?<=...)", meaning: "Positive lookbehind" },
      { syntax: "(?<!...)", meaning: "Negative lookbehind" },
    ],
  },
  {
    title: "Replacement (in substitute mode)",
    rows: [
      { syntax: "$&", meaning: "The whole match" },
      { syntax: "$1, $2, …", meaning: "Numbered capture groups" },
      { syntax: "$<name>", meaning: "Named capture group" },
      { syntax: "$$", meaning: "Literal $" },
    ],
  },
];

export function Cheatsheet() {
  const [open, setOpen] = useState(false);
  return (
    <section className="rounded-2xl border border-zinc-200 bg-white shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="flex w-full items-center justify-between px-4 py-3 text-left"
        aria-expanded={open}
      >
        <span className="flex items-center gap-2 text-sm font-semibold text-zinc-700 dark:text-zinc-200">
          <BookOpen className="h-4 w-4" /> Cheatsheet
        </span>
        <ChevronDown
          className={cn(
            "h-4 w-4 text-zinc-400 transition-transform",
            open && "rotate-180",
          )}
        />
      </button>
      {open && (
        <div className="grid gap-4 border-t border-zinc-200 px-4 py-4 sm:grid-cols-2 dark:border-zinc-800">
          {SECTIONS.map((section) => (
            <div key={section.title}>
              <h3 className="text-xs font-semibold uppercase tracking-wide text-zinc-500 dark:text-zinc-400">
                {section.title}
              </h3>
              <dl className="mt-2 space-y-1.5 text-sm">
                {section.rows.map((row) => (
                  <div key={row.syntax} className="flex items-baseline gap-3">
                    <dt className="w-24 shrink-0 font-mono text-amber-700 dark:text-amber-400">
                      {row.syntax}
                    </dt>
                    <dd className="text-zinc-600 dark:text-zinc-300">{row.meaning}</dd>
                  </div>
                ))}
              </dl>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
