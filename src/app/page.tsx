"use client";

import { useState, useCallback, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import TopBar from "@/components/TopBar";
import TypingArea from "@/components/TypingArea";
import LiveStats from "@/components/LiveStats";
import ResultSummary from "@/components/ResultSummary";
import { useTypingTest } from "@/hooks/useTypingTest";
import {
  type Language,
  getRandomSnippet,
  type CodeSnippet,
} from "@/data/snippets";

export default function Home() {
  const [language, setLanguage] = useState<Language>("javascript");
  const [duration, setDuration] = useState(60);
  const [snippet, setSnippet] = useState<CodeSnippet>(() =>
    getRandomSnippet("javascript")
  );

  const code = snippet.code;

  const {
    cursor,
    chars,
    wpm,
    rawWpm,
    accuracy,
    timeLeft,
    status,
    errors,
    correct,
    totalKeystrokes,
    wpmHistory,
    handleKey,
    reset,
  } = useTypingTest(code, duration);

  // Language change
  const handleLanguageChange = useCallback(
    (lang: Language) => {
      setLanguage(lang);
      const next = getRandomSnippet(lang);
      setSnippet(next);
      reset(next.code, duration);
    },
    [reset, duration]
  );

  // Duration change
  const handleDurationChange = useCallback(
    (dur: number) => {
      setDuration(dur);
      reset(code, dur);
    },
    [reset, code]
  );

  // Reset handler
  const handleReset = useCallback(() => {
    const next = getRandomSnippet(language);
    setSnippet(next);
    reset(next.code, duration);
  }, [language, duration, reset]);

  // Global Escape to reset
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        handleReset();
      }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [handleReset]);

  return (
    <div className="flex min-h-screen flex-col">
      {/* Top bar */}
      <div className="mx-auto w-full max-w-4xl px-6 pt-4">
        <TopBar
          language={language}
          duration={duration}
          onLanguageChange={handleLanguageChange}
          onDurationChange={handleDurationChange}
          onReset={handleReset}
          status={status}
        />
      </div>

      {/* Main content */}
      <main className="flex flex-1 flex-col items-center justify-center px-6 pb-12">
        <div className="w-full max-w-4xl">
          <AnimatePresence mode="wait">
            {status === "finished" ? (
              <motion.div
                key="result"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
              >
                <ResultSummary
                  wpm={wpm}
                  rawWpm={rawWpm}
                  accuracy={accuracy}
                  errors={errors}
                  correct={correct}
                  totalKeystrokes={totalKeystrokes}
                  duration={duration}
                  wpmHistory={wpmHistory}
                  onRestart={handleReset}
                />
              </motion.div>
            ) : (
              <motion.div
                key="test"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="space-y-4"
              >
                {/* Snippet info */}
                <div className="flex items-center justify-between px-1">
                  <span className="text-xs text-muted">
                    {snippet.label}
                  </span>
                  <span className="text-xs text-muted/50">
                    {code.length} chars
                  </span>
                </div>

                {/* Typing area */}
                <TypingArea
                  code={code}
                  language={language}
                  chars={chars}
                  cursor={cursor}
                  status={status}
                  onKey={handleKey}
                />

                {/* Live stats */}
                <LiveStats
                  wpm={wpm}
                  accuracy={accuracy}
                  timeLeft={timeLeft}
                  status={status}
                />
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </main>

      {/* Footer */}
      <footer className="pb-4 text-center">
        <p className="text-[11px] text-muted/40">
          <span className="text-muted/30">esc</span> reset &nbsp;·&nbsp;{" "}
          <span className="text-muted/30">tab</span> indent &nbsp;·&nbsp;{" "}
          <span className="text-muted/30">enter</span> newline
        </p>
      </footer>
    </div>
  );
}