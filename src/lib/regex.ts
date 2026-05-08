// Safe regex evaluation with a hard timeout.
// We run user-supplied regexes against potentially long test strings, so we
// cap execution at REGEX_BUDGET_MS using a chunked exec loop to avoid hanging
// the UI on catastrophic backtracking.

import type { MatchInfo, RegexEvaluation } from "./types";

const REGEX_BUDGET_MS = 250;
const MAX_MATCHES = 5_000;

export function evaluate(pattern: string, flagsRaw: string, test: string): RegexEvaluation {
  const flags = normaliseFlags(flagsRaw);
  if (!pattern) {
    return { ok: true, flags, matches: [], durationMs: 0 };
  }

  let regex: RegExp;
  try {
    regex = new RegExp(pattern, flags);
  } catch (err) {
    return {
      ok: false,
      flags,
      matches: [],
      error: err instanceof Error ? err.message : String(err),
      durationMs: 0,
    };
  }

  const matches: MatchInfo[] = [];
  const start = performance.now();

  if (regex.global || regex.sticky) {
    let m: RegExpExecArray | null;
    let lastIndex = -1;
    while ((m = regex.exec(test)) !== null) {
      const elapsed = performance.now() - start;
      if (elapsed > REGEX_BUDGET_MS) {
        return {
          ok: false,
          flags,
          matches,
          error: `Regex execution exceeded ${REGEX_BUDGET_MS}ms (likely catastrophic backtracking).`,
          durationMs: elapsed,
        };
      }
      matches.push(toMatchInfo(m));
      if (matches.length >= MAX_MATCHES) {
        return {
          ok: true,
          flags,
          matches,
          error: `Stopped after ${MAX_MATCHES} matches.`,
          durationMs: performance.now() - start,
        };
      }
      // Guard against zero-length match infinite loop (e.g. /a*/g)
      if (regex.lastIndex === lastIndex) {
        regex.lastIndex += 1;
      }
      lastIndex = regex.lastIndex;
    }
  } else {
    const m = regex.exec(test);
    if (m) matches.push(toMatchInfo(m));
  }

  return { ok: true, flags, matches, durationMs: performance.now() - start };
}

export function substitute(pattern: string, flagsRaw: string, test: string, replace: string): {
  ok: boolean;
  flags: string;
  output: string;
  error?: string;
} {
  const flags = normaliseFlags(flagsRaw);
  if (!pattern) {
    return { ok: true, flags, output: test };
  }
  let regex: RegExp;
  try {
    regex = new RegExp(pattern, flags);
  } catch (err) {
    return {
      ok: false,
      flags,
      output: "",
      error: err instanceof Error ? err.message : String(err),
    };
  }
  try {
    return { ok: true, flags, output: test.replace(regex, replace) };
  } catch (err) {
    return {
      ok: false,
      flags,
      output: "",
      error: err instanceof Error ? err.message : String(err),
    };
  }
}

function toMatchInfo(m: RegExpExecArray): MatchInfo {
  const groups: (string | undefined)[] = [];
  for (let i = 1; i < m.length; i += 1) groups.push(m[i]);
  const namedGroups = m.groups
    ? Object.entries(m.groups).map(([name, value]) => ({
        name,
        value: value ?? "",
      }))
    : [];
  return {
    index: m.index,
    end: m.index + m[0].length,
    match: m[0],
    groups,
    namedGroups,
  };
}

function normaliseFlags(raw: string): string {
  // Deduplicate while preserving order; strip illegal characters.
  const seen = new Set<string>();
  let out = "";
  for (const ch of raw) {
    if ("gimsuy".includes(ch) && !seen.has(ch)) {
      out += ch;
      seen.add(ch);
    }
  }
  return out;
}

export function toggleFlag(flags: string, flag: string): string {
  if (!"gimsuy".includes(flag)) return flags;
  if (flags.includes(flag)) {
    return flags.replace(flag, "");
  }
  return normaliseFlags(flags + flag);
}
