"use client";

import { Monitor, Moon, Sun } from "lucide-react";

import { cn } from "@/lib/cn";
import type { ThemeMode } from "@/lib/types";

import { useTheme } from "./ThemeProvider";

const OPTIONS: { mode: ThemeMode; label: string; Icon: typeof Sun }[] = [
  { mode: "light", label: "Light", Icon: Sun },
  { mode: "dark", label: "Dark", Icon: Moon },
  { mode: "system", label: "System", Icon: Monitor },
];

export function ThemeToggle() {
  const { mode, setMode } = useTheme();
  return (
    <div className="inline-flex items-center gap-0.5 rounded-full border border-zinc-300 bg-white/70 p-0.5 text-xs shadow-sm backdrop-blur dark:border-zinc-700 dark:bg-zinc-900/70">
      {OPTIONS.map(({ mode: m, label, Icon }) => (
        <button
          key={m}
          type="button"
          onClick={() => setMode(m)}
          aria-label={`Switch to ${label} theme`}
          aria-pressed={mode === m}
          className={cn(
            "inline-flex h-7 w-7 items-center justify-center rounded-full transition",
            mode === m
              ? "bg-amber-500 text-zinc-950 shadow"
              : "text-zinc-500 hover:bg-zinc-100 hover:text-zinc-900 dark:hover:bg-zinc-800 dark:hover:text-zinc-100",
          )}
        >
          <Icon className="h-3.5 w-3.5" />
        </button>
      ))}
    </div>
  );
}
