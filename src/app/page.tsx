"use client";

import { Cheatsheet } from "@/components/Cheatsheet";
import { LibraryPanel } from "@/components/LibraryPanel";
import { MatchTable } from "@/components/MatchTable";
import { PatternInput } from "@/components/PatternInput";
import { SubstitutePanel } from "@/components/SubstitutePanel";
import { TestArea } from "@/components/TestArea";
import { TopBar } from "@/components/TopBar";
import { useFinch } from "@/hooks/useFinch";

const DEFAULT_SAMPLE_ID = "sample-named-groups";

export default function HomePage() {
  const finch = useFinch();
  const {
    state,
    evaluation,
    substituteResult,
    setPattern,
    setFlags,
    setTest,
    setReplace,
    patterns,
    saveCurrent,
    loadPattern,
    deletePattern,
    loadSample,
    resetAll,
  } = finch;

  return (
    <div className="min-h-screen">
      <TopBar />

      <main className="mx-auto grid max-w-7xl gap-4 px-4 py-6 lg:grid-cols-[1fr_360px]">
        <div className="space-y-4">
          <PatternInput
            pattern={state.pattern}
            flags={state.flags}
            error={evaluation.ok ? undefined : evaluation.error}
            onPatternChange={setPattern}
            onFlagsChange={setFlags}
            onLoadSample={() => loadSample(DEFAULT_SAMPLE_ID)}
            onClear={resetAll}
          />

          <TestArea
            test={state.test}
            matches={evaluation.matches}
            hasError={!evaluation.ok}
            onChange={setTest}
          />

          <div className="grid gap-4 lg:grid-cols-2">
            <MatchTable evaluation={evaluation} />
            <SubstitutePanel
              replace={state.replace}
              output={substituteResult.output}
              ok={substituteResult.ok}
              error={substituteResult.error}
              onReplaceChange={setReplace}
            />
          </div>

          <Cheatsheet />
        </div>

        <aside className="space-y-4">
          <LibraryPanel
            patterns={patterns}
            onSaveCurrent={saveCurrent}
            onLoad={loadPattern}
            onDelete={deletePattern}
            onLoadSample={loadSample}
          />
          <Footer />
        </aside>
      </main>
    </div>
  );
}

function Footer() {
  return (
    <footer className="rounded-2xl border border-zinc-200 bg-white p-4 text-xs text-zinc-500 shadow-sm dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400">
      <p className="font-medium text-zinc-700 dark:text-zinc-200">
        Privacy-first.
      </p>
      <p className="mt-1">
        finch runs entirely in your browser. Patterns, test text, and saved
        snippets stay in <code className="font-mono">localStorage</code> on this
        device. No backend, no telemetry.
      </p>
    </footer>
  );
}
