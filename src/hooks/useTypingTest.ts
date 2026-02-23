"use client";

import { useCallback, useRef, useMemo, useEffect } from "react";
import { useSyncExternalStore } from "react";

// ─── Types ──────────────────────────────────────────
export type TestStatus = "idle" | "running" | "finished";

export interface WpmSnapshot {
  time: number; // seconds elapsed
  wpm: number;
  raw: number;
}

export interface TypingState {
  /** Index of the current character the user should type next */
  cursor: number;
  /** Map of character index → whether it was typed correctly */
  charStatus: Map<number, boolean>;
  /** Current WPM */
  wpm: number;
  /** Raw WPM (including errors) */
  rawWpm: number;
  /** Accuracy 0–100 */
  accuracy: number;
  /** Seconds remaining */
  timeLeft: number;
  /** Test status */
  status: TestStatus;
  /** Error count */
  errors: number;
  /** Correct count */
  correct: number;
  /** Total keystrokes */
  totalKeystrokes: number;
  /** WPM history for chart */
  wpmHistory: WpmSnapshot[];
  /** Duration setting */
  duration: number;
}

// ─── External store for zero-lag keystrokes ─────────
// We use a mutable ref + external store pattern so React
// doesn't re-render on every keystroke. Only the typing
// overlay subscribes to char-level changes.

type Listener = () => void;

function createTypingStore(sourceCode: string, duration: number) {
  let state: TypingState = {
    cursor: 0,
    charStatus: new Map(),
    wpm: 0,
    rawWpm: 0,
    accuracy: 100,
    timeLeft: duration,
    status: "idle",
    errors: 0,
    correct: 0,
    totalKeystrokes: 0,
    wpmHistory: [],
    duration,
  };

  const listeners = new Set<Listener>();
  let timerInterval: ReturnType<typeof setInterval> | null = null;
  let startTime: number | null = null;

  function notify() {
    // create shallow copy so useSyncExternalStore sees a new reference
    state = { ...state };
    listeners.forEach((l) => l());
  }

  function getSnapshot(): TypingState {
    return state;
  }

  function subscribe(listener: Listener) {
    listeners.add(listener);
    return () => listeners.delete(listener);
  }

  function calcWpm() {
    if (!startTime) return;
    const elapsed = (Date.now() - startTime) / 1000 / 60; // minutes
    if (elapsed <= 0) return;

    const correctChars = state.correct;
    const totalChars = state.totalKeystrokes;

    // Standard: 1 word = 5 characters
    state.wpm = Math.round(correctChars / 5 / elapsed);
    state.rawWpm = Math.round(totalChars / 5 / elapsed);
    state.accuracy =
      totalChars > 0 ? Math.round((correctChars / totalChars) * 100) : 100;
  }

  function startTimer() {
    if (timerInterval) return;
    startTime = Date.now();
    state.status = "running";

    timerInterval = setInterval(() => {
      const elapsed = Math.floor((Date.now() - startTime!) / 1000);
      state.timeLeft = Math.max(0, duration - elapsed);

      calcWpm();

      // Record WPM snapshot every second
      const sec = duration - state.timeLeft;
      if (sec > 0) {
        state.wpmHistory = [
          ...state.wpmHistory,
          { time: sec, wpm: state.wpm, raw: state.rawWpm },
        ];
      }

      if (state.timeLeft <= 0) {
        finish();
        return;
      }

      notify();
    }, 1000);

    notify();
  }

  function finish() {
    if (timerInterval) {
      clearInterval(timerInterval);
      timerInterval = null;
    }
    calcWpm();
    state.status = "finished";
    notify();
  }

  function handleKey(key: string) {
    if (state.status === "finished") return;
    if (state.cursor >= sourceCode.length) {
      finish();
      return;
    }

    // Start timer on first key
    if (state.status === "idle") {
      startTimer();
    }

    const expected = sourceCode[state.cursor];

    if (key === "Tab") {
      // handle tab as spaces — count how many spaces start the next line segment
      // We absorb Tab as matching upcoming spaces
      // Find how many spaces follow from cursor
      let spacesToConsume = 0;
      let idx = state.cursor;
      while (idx < sourceCode.length && sourceCode[idx] === " ") {
        spacesToConsume++;
        idx++;
        if (spacesToConsume >= 4) break; // max 1 tab = 4 spaces
      }
      if (spacesToConsume > 0) {
        for (let i = 0; i < spacesToConsume; i++) {
          state.charStatus.set(state.cursor + i, true);
          state.correct++;
          state.totalKeystrokes++;
        }
        state.cursor += spacesToConsume;
      }
      notify();
      return;
    }

    if (key === "Enter") {
      if (expected === "\n") {
        state.charStatus.set(state.cursor, true);
        state.cursor++;
        state.correct++;
        state.totalKeystrokes++;

        // Auto-consume leading whitespace on the new line
        while (
          state.cursor < sourceCode.length &&
          sourceCode[state.cursor] === " "
        ) {
          state.charStatus.set(state.cursor, true);
          state.cursor++;
          state.correct++;
          state.totalKeystrokes++;
        }
        notify();
        return;
      }
    }

    // Regular character
    if (key.length === 1) {
      state.totalKeystrokes++;

      if (key === expected) {
        state.charStatus.set(state.cursor, true);
        state.correct++;
        state.cursor++;
      } else {
        state.charStatus.set(state.cursor, false);
        state.errors++;
        state.cursor++;
      }

      // Check if snippet completed
      if (state.cursor >= sourceCode.length) {
        finish();
      }

      notify();
    }
  }

  function reset(newCode?: string, newDuration?: number) {
    if (timerInterval) {
      clearInterval(timerInterval);
      timerInterval = null;
    }
    startTime = null;
    const dur = newDuration ?? duration;
    state = {
      cursor: 0,
      charStatus: new Map(),
      wpm: 0,
      rawWpm: 0,
      accuracy: 100,
      timeLeft: dur,
      status: "idle",
      errors: 0,
      correct: 0,
      totalKeystrokes: 0,
      wpmHistory: [],
      duration: dur,
    };
    if (newCode !== undefined) {
      sourceCode = newCode;
    }
    if (newDuration !== undefined) {
      duration = newDuration;
    }
    notify();
  }

  function destroy() {
    if (timerInterval) {
      clearInterval(timerInterval);
      timerInterval = null;
    }
    listeners.clear();
  }

  return {
    getSnapshot,
    subscribe,
    handleKey,
    reset,
    destroy,
  };
}

// ─── React Hook ─────────────────────────────────────
export function useTypingTest(sourceCode: string, duration: number) {
  const storeRef = useRef<ReturnType<typeof createTypingStore> | null>(null);
  const codeRef = useRef(sourceCode);
  const durationRef = useRef(duration);

  // Create store lazily
  if (!storeRef.current) {
    storeRef.current = createTypingStore(sourceCode, duration);
    codeRef.current = sourceCode;
    durationRef.current = duration;
  }

  // Reset when code or duration changes — must be in an effect
  // to avoid calling setState (via notify) during render.
  useEffect(() => {
    if (
      codeRef.current !== sourceCode ||
      durationRef.current !== duration
    ) {
      codeRef.current = sourceCode;
      durationRef.current = duration;
      storeRef.current!.reset(sourceCode, duration);
    }
  }, [sourceCode, duration]);

  const store = storeRef.current;

  const state = useSyncExternalStore(
    store.subscribe,
    store.getSnapshot,
    store.getSnapshot
  );

  const handleKey = useCallback(
    (key: string) => {
      store.handleKey(key);
    },
    [store]
  );

  const reset = useCallback(
    (newCode?: string, newDuration?: number) => {
      store.reset(newCode, newDuration);
    },
    [store]
  );

  // Memoize the chars array to avoid re-creating on every render
  const chars = useMemo(() => {
    return sourceCode.split("").map((ch, i) => ({
      char: ch,
      status:
        i < state.cursor
          ? state.charStatus.get(i) === true
            ? ("correct" as const)
            : ("incorrect" as const)
          : i === state.cursor
            ? ("current" as const)
            : ("pending" as const),
    }));
  }, [sourceCode, state.cursor, state.charStatus]);

  return {
    ...state,
    chars,
    handleKey,
    reset,
  };
}
