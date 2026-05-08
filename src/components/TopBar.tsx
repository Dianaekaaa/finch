"use client";

import { Github } from "lucide-react";
import Link from "next/link";

import { ThemeToggle } from "./ThemeToggle";

export function TopBar() {
  return (
    <header className="sticky top-0 z-10 border-b border-zinc-200 bg-white/80 backdrop-blur dark:border-zinc-800 dark:bg-zinc-950/80">
      <div className="mx-auto flex h-14 max-w-7xl items-center justify-between px-4">
        <Link href="/" className="group flex items-center gap-2">
          <FinchMark />
          <div>
            <span className="font-semibold tracking-tight text-zinc-900 dark:text-zinc-100">
              finch
            </span>
            <span className="ml-2 hidden text-xs text-zinc-500 sm:inline dark:text-zinc-400">
              regex tester · privacy-first · in-browser
            </span>
          </div>
        </Link>
        <div className="flex items-center gap-2">
          <a
            href="https://github.com/Dianaekaaa/finch"
            target="_blank"
            rel="noreferrer"
            className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-zinc-300 bg-white text-zinc-600 shadow-sm transition hover:bg-zinc-50 hover:text-zinc-900 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:bg-zinc-800 dark:hover:text-zinc-100"
            aria-label="GitHub"
          >
            <Github className="h-4 w-4" />
          </a>
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}

function FinchMark() {
  return (
    <span
      aria-hidden
      className="inline-flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-amber-400 via-orange-400 to-rose-400 font-mono text-[15px] font-bold text-zinc-950 shadow-sm"
    >
      /·/
    </span>
  );
}
