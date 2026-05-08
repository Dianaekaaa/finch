"use client";

import { useCallback, useEffect, useMemo, useState } from "react";

import { evaluate, substitute } from "@/lib/regex";
import { findSample } from "@/lib/samples";
import {
  loadPatterns,
  loadState,
  newPatternId,
  savePatterns,
  saveState,
} from "@/lib/storage";
import type { FinchState, RegexEvaluation, SavedPattern } from "@/lib/types";
import { INITIAL_STATE } from "@/lib/types";

export interface UseFinchResult {
  hydrated: boolean;
  state: FinchState;
  setPattern: (value: string) => void;
  setFlags: (value: string) => void;
  setTest: (value: string) => void;
  setReplace: (value: string) => void;
  setSubstituteMode: (value: boolean) => void;
  evaluation: RegexEvaluation;
  substituteResult: { ok: boolean; output: string; error?: string };
  patterns: SavedPattern[];
  saveCurrent: (name: string) => SavedPattern;
  loadPattern: (id: string) => void;
  deletePattern: (id: string) => void;
  loadSample: (id: string) => void;
  resetAll: () => void;
}

export function useFinch(): UseFinchResult {
  const [hydrated, setHydrated] = useState(false);
  const [state, setState] = useState<FinchState>(INITIAL_STATE);
  const [patterns, setPatterns] = useState<SavedPattern[]>([]);

  // Hydrate from localStorage on mount.
  useEffect(() => {
    // Intentional setState-in-effect: localStorage is only available client-side,
    // so we have to defer hydration to the first effect tick to avoid SSR hydration
    // mismatches. There is no external system to subscribe to here.
    /* eslint-disable react-hooks/set-state-in-effect */
    setState(loadState());
    setPatterns(loadPatterns());
    setHydrated(true);
    /* eslint-enable react-hooks/set-state-in-effect */
  }, []);

  // Persist state on every change once hydrated.
  useEffect(() => {
    if (hydrated) saveState(state);
  }, [state, hydrated]);

  useEffect(() => {
    if (hydrated) savePatterns(patterns);
  }, [patterns, hydrated]);

  const evaluation = useMemo(
    () => evaluate(state.pattern, state.flags, state.test),
    [state.pattern, state.flags, state.test],
  );

  const substituteResult = useMemo(
    () => substitute(state.pattern, state.flags, state.test, state.replace),
    [state.pattern, state.flags, state.test, state.replace],
  );

  const setPattern = useCallback((pattern: string) => {
    setState((s) => ({ ...s, pattern }));
  }, []);

  const setFlags = useCallback((flags: string) => {
    setState((s) => ({ ...s, flags }));
  }, []);

  const setTest = useCallback((test: string) => {
    setState((s) => ({ ...s, test }));
  }, []);

  const setReplace = useCallback((replace: string) => {
    setState((s) => ({ ...s, replace }));
  }, []);

  const setSubstituteMode = useCallback((substituteMode: boolean) => {
    setState((s) => ({ ...s, substituteMode }));
  }, []);

  const saveCurrent = useCallback(
    (name: string): SavedPattern => {
      const next: SavedPattern = {
        id: newPatternId(),
        name: name.trim() || `pattern ${patterns.length + 1}`,
        pattern: state.pattern,
        flags: state.flags,
        test: state.test,
        replace: state.replace || undefined,
        updatedAt: Date.now(),
      };
      setPatterns((prev) => [next, ...prev]);
      return next;
    },
    [patterns.length, state.flags, state.pattern, state.replace, state.test],
  );

  const loadPattern = useCallback(
    (id: string) => {
      const found = patterns.find((p) => p.id === id);
      if (!found) return;
      setState({
        pattern: found.pattern,
        flags: found.flags,
        test: found.test,
        replace: found.replace ?? "",
        substituteMode: !!found.replace,
      });
    },
    [patterns],
  );

  const deletePattern = useCallback((id: string) => {
    setPatterns((prev) => prev.filter((p) => p.id !== id));
  }, []);

  const loadSample = useCallback((id: string) => {
    const sample = findSample(id);
    if (!sample) return;
    setState({
      pattern: sample.pattern,
      flags: sample.flags,
      test: sample.test,
      replace: sample.replace ?? "",
      substituteMode: !!sample.replace,
    });
  }, []);

  const resetAll = useCallback(() => {
    setState(INITIAL_STATE);
  }, []);

  return {
    hydrated,
    state,
    setPattern,
    setFlags,
    setTest,
    setReplace,
    setSubstituteMode,
    evaluation,
    substituteResult,
    patterns,
    saveCurrent,
    loadPattern,
    deletePattern,
    loadSample,
    resetAll,
  };
}
