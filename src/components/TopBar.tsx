"use client";

import { memo, useState, useRef, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Code2, Timer, RotateCcw, ChevronDown } from "lucide-react";
import {
  type Language,
  languageConfigs,
  languageLabels,
} from "@/data/snippets";

interface TopBarProps {
  language: Language;
  duration: number;
  onLanguageChange: (lang: Language) => void;
  onDurationChange: (dur: number) => void;
  onReset: () => void;
  status: "idle" | "running" | "finished";
}

const durations = [30, 60, 120];

const TopBar = memo(function TopBar({
  language,
  duration,
  onLanguageChange,
  onDurationChange,
  onReset,
  status,
}: TopBarProps) {
  const [langOpen, setLangOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Close dropdown on outside click
  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target as Node)
      ) {
        setLangOpen(false);
      }
    }
    if (langOpen) {
      document.addEventListener("mousedown", handleClick);
      return () => document.removeEventListener("mousedown", handleClick);
    }
  }, [langOpen]);

  // Close on Escape
  useEffect(() => {
    function handleKey(e: KeyboardEvent) {
      if (e.key === "Escape" && langOpen) {
        e.stopPropagation();
        setLangOpen(false);
      }
    }
    if (langOpen) {
      document.addEventListener("keydown", handleKey, true);
      return () => document.removeEventListener("keydown", handleKey, true);
    }
  }, [langOpen]);

  const selectLanguage = useCallback(
    (lang: Language) => {
      onLanguageChange(lang);
      setLangOpen(false);
    },
    [onLanguageChange]
  );

  const disabled = status === "running";

  return (
    <motion.header
      initial={{ opacity: 0, y: -12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      className="flex items-center justify-between px-2 py-3"
    >
      {/* Logo */}
      <div className="flex items-center gap-2.5">
        <Code2 className="h-5 w-5 text-accent" />
        <span className="text-sm font-semibold tracking-tight text-foreground">
          SyntaxRun
        </span>
      </div>

      {/* Controls — centered */}
      <div className="flex items-center gap-1">
        {/* Language dropdown */}
        <div ref={dropdownRef} className="relative">
          <button
            onClick={() => !disabled && setLangOpen((o) => !o)}
            disabled={disabled}
            className={`flex items-center gap-2 rounded-lg bg-surface px-3 py-2 text-xs transition-colors ${
              disabled
                ? "cursor-not-allowed opacity-50"
                : "cursor-pointer hover:bg-surface-hover"
            } ${langOpen ? "bg-surface-hover" : ""}`}
          >
            <span className="flex h-5 w-5 items-center justify-center rounded bg-accent/15 text-[10px] font-bold text-accent">
              {languageConfigs.find((c) => c.id === language)?.icon}
            </span>
            <span className="text-foreground">
              {languageLabels[language]}
            </span>
            <ChevronDown
              className={`h-3 w-3 text-muted transition-transform ${
                langOpen ? "rotate-180" : ""
              }`}
            />
          </button>

          <AnimatePresence>
            {langOpen && (
              <motion.div
                initial={{ opacity: 0, y: -4, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -4, scale: 0.98 }}
                transition={{ duration: 0.15 }}
                className="absolute left-1/2 z-50 mt-2 w-[340px] -translate-x-1/2 rounded-xl border border-border bg-surface p-3 shadow-xl shadow-black/30"
              >
                <p className="mb-2.5 px-1 text-[10px] uppercase tracking-widest text-muted">
                  Choose Language
                </p>
                <div className="grid grid-cols-3 gap-1">
                  {languageConfigs.map((cfg) => {
                    const isActive = cfg.id === language;
                    return (
                      <button
                        key={cfg.id}
                        onClick={() => selectLanguage(cfg.id)}
                        className={`group relative flex cursor-pointer items-center gap-2 rounded-lg px-3 py-2.5 text-left text-xs transition-all ${
                          isActive
                            ? "bg-accent/10 text-foreground"
                            : "text-muted hover:bg-surface-hover hover:text-foreground"
                        }`}
                      >
                        <span
                          className={`flex h-5 w-5 shrink-0 items-center justify-center rounded text-[10px] font-bold transition-colors ${
                            isActive
                              ? "bg-accent/20 text-accent"
                              : "bg-border/50 text-muted group-hover:bg-accent/15 group-hover:text-accent"
                          }`}
                        >
                          {cfg.icon}
                        </span>
                        <span className="truncate">{cfg.label}</span>
                        {isActive && (
                          <motion.span
                            layoutId="lang-active-dot"
                            className="ml-auto h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                            transition={{
                              type: "spring",
                              stiffness: 500,
                              damping: 30,
                            }}
                          />
                        )}
                      </button>
                    );
                  })}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Divider */}
        <div className="mx-2 h-4 w-px bg-border" />

        {/* Timer selector */}
        <div className="flex items-center gap-0.5 rounded-lg bg-surface px-1 py-1">
          <Timer className="ml-1.5 h-3.5 w-3.5 text-muted" />
          {durations.map((dur) => (
            <button
              key={dur}
              onClick={() => onDurationChange(dur)}
              disabled={disabled}
              className={`relative rounded-md px-2.5 py-1.5 text-xs transition-colors ${
                duration === dur
                  ? "text-foreground"
                  : "text-muted hover:text-muted-foreground"
              } ${disabled ? "cursor-not-allowed opacity-50" : "cursor-pointer"}`}
            >
              {duration === dur && (
                <motion.span
                  layoutId="time-pill"
                  className="absolute inset-0 rounded-md bg-surface-hover"
                  transition={{ type: "spring", stiffness: 500, damping: 35 }}
                />
              )}
              <span className="relative z-10">{dur}s</span>
            </button>
          ))}
        </div>

        {/* Divider */}
        <div className="mx-2 h-4 w-px bg-border" />

        {/* Reset */}
        <button
          onClick={onReset}
          className="cursor-pointer rounded-lg p-2 text-muted transition-colors hover:bg-surface-hover hover:text-foreground"
          title="Reset (Esc)"
        >
          <RotateCcw className="h-4 w-4" />
        </button>
      </div>

      {/* Spacer for balance */}
      <div className="w-[100px]" />
    </motion.header>
  );
});

export default TopBar;
