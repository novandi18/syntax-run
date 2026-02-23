"use client";

import {
  useEffect,
  useRef,
  useState,
  useCallback,
  memo,
} from "react";
import { motion } from "framer-motion";
import { highlightCode, type TokenSpan } from "@/lib/highlighter";
import type { Language } from "@/data/snippets";

interface CharData {
  char: string;
  status: "correct" | "incorrect" | "current" | "pending";
}

interface TypingAreaProps {
  code: string;
  language: Language;
  chars: CharData[];
  cursor: number;
  status: "idle" | "running" | "finished";
  onKey: (key: string) => void;
}

/**
 * The TypingArea renders:
 * 1. A syntax-highlighted ghost layer (faded) using Shiki tokens.
 * 2. An overlay layer showing the user's typed characters with color feedback.
 * 3. An animated caret at the current cursor position.
 */
const TypingArea = memo(function TypingArea({
  code,
  language,
  chars,
  cursor,
  status,
  onKey,
}: TypingAreaProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const caretRef = useRef<HTMLSpanElement>(null);
  const [tokens, setTokens] = useState<TokenSpan[]>([]);
  const [focused, setFocused] = useState(true);

  // Load syntax highlighting
  useEffect(() => {
    let cancelled = false;
    highlightCode(code, language).then((t) => {
      if (!cancelled) setTokens(t);
    });
    return () => {
      cancelled = true;
    };
  }, [code, language]);

  // Focus the container on mount
  useEffect(() => {
    containerRef.current?.focus();
  }, [code]);

  // Scroll caret into view
  useEffect(() => {
    if (caretRef.current) {
      caretRef.current.scrollIntoView({
        block: "nearest",
        inline: "nearest",
      });
    }
  }, [cursor]);

  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent) => {
      if (status === "finished") return;

      // Prevent default for special keys we handle
      if (e.key === "Tab" || e.key === "Enter") {
        e.preventDefault();
      }

      // Ignore modifier-only keys, navigation, etc.
      if (
        e.ctrlKey ||
        e.metaKey ||
        e.altKey ||
        e.key === "Shift" ||
        e.key === "CapsLock" ||
        e.key === "Escape" ||
        e.key === "ArrowLeft" ||
        e.key === "ArrowRight" ||
        e.key === "ArrowUp" ||
        e.key === "ArrowDown" ||
        e.key === "Backspace" ||
        e.key === "Delete"
      ) {
        return;
      }

      onKey(e.key);
    },
    [onKey, status]
  );

  // Build a color map: charIndex → shiki color
  const colorMap = useRef<string[]>([]);
  useEffect(() => {
    if (tokens.length === 0) return;
    const map: string[] = new Array(code.length).fill("#d4d4d4");
    for (const token of tokens) {
      for (let i = 0; i < token.content.length; i++) {
        const idx = token.offset + i;
        if (idx < map.length) {
          map[idx] = token.color;
        }
      }
    }
    colorMap.current = map;
  }, [tokens, code]);

  return (
    <div className="relative w-full">
      {/* Unfocused overlay */}
      {!focused && status !== "finished" && (
        <div
          className="absolute inset-0 z-20 flex items-center justify-center rounded-xl bg-background/70 backdrop-blur-sm cursor-pointer"
          onClick={() => containerRef.current?.focus()}
        >
          <p className="text-muted text-sm tracking-wide">
            Click here or press any key to focus
          </p>
        </div>
      )}

      <div
        ref={containerRef}
        tabIndex={0}
        className="typing-area relative w-full overflow-y-auto rounded-xl border border-border bg-surface p-6 font-mono text-[15px] leading-relaxed hide-scrollbar focus:border-accent/30"
        style={{ maxHeight: "420px", caretColor: "transparent" }}
        onKeyDown={handleKeyDown}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
      >
        {/* Line numbers + code area */}
        <div className="flex">
          {/* Line numbers */}
          <div
            className="select-none pr-6 text-right text-muted/40"
            aria-hidden="true"
          >
            {code.split("\n").map((_, i) => (
              <div key={i} className="leading-relaxed">
                {i + 1}
              </div>
            ))}
          </div>

          {/* Code rendering area */}
          <div className="relative flex-1">
            {/* Ghost layer — syntax highlighted, faint */}
            <pre className="pointer-events-none whitespace-pre" aria-hidden="true">
              <code>
                {chars.map((ch, i) => {
                  const color = colorMap.current[i] || "#d4d4d4";
                  const isNewline = ch.char === "\n";

                  return (
                    <span
                      key={i}
                      style={{
                        color:
                          ch.status === "pending"
                            ? `${color}50` // faded ghost
                            : "transparent", // typed chars hidden in ghost
                      }}
                    >
                      {isNewline ? "\n" : ch.char}
                    </span>
                  );
                })}
              </code>
            </pre>

            {/* Typed overlay — absolute positioned on top */}
            <pre className="pointer-events-none absolute inset-0 whitespace-pre">
              <code>
                {chars.map((ch, i) => {
                  const color = colorMap.current[i] || "#d4d4d4";
                  const isNewline = ch.char === "\n";
                  const isCurrent = i === cursor;

                  let charColor: string;
                  switch (ch.status) {
                    case "correct":
                      charColor = color;
                      break;
                    case "incorrect":
                      charColor = "var(--color-error)";
                      break;
                    case "current":
                    case "pending":
                      charColor = "transparent";
                      break;
                  }

                  return (
                    <span key={i} className="relative">
                      {/* Caret */}
                      {isCurrent && focused && status !== "finished" && (
                        <motion.span
                          ref={caretRef}
                          className="pointer-events-none absolute top-0 left-0 z-10"
                          style={{
                            width: "2px",
                            height: "1.5em",
                            background: "var(--color-accent)",
                            borderRadius: "1px",
                          }}
                          layoutId="caret"
                          initial={false}
                          transition={{
                            layout: {
                              type: "spring",
                              stiffness: 800,
                              damping: 45,
                              mass: 0.3,
                            },
                          }}
                          animate={{
                            opacity: [1, 1, 0.3, 1],
                            transition: {
                              opacity: {
                                repeat: Infinity,
                                duration: 1.2,
                                ease: "easeInOut",
                              },
                            },
                          }}
                        />
                      )}
                      {/* Error background highlight */}
                      {ch.status === "incorrect" && !isNewline && (
                        <span
                          className="absolute inset-0 rounded-sm"
                          style={{
                            background: "rgba(239, 68, 68, 0.15)",
                          }}
                        />
                      )}
                      {/* Character */}
                      <span style={{ color: charColor }}>
                        {isNewline ? "\n" : ch.char}
                      </span>
                    </span>
                  );
                })}
              </code>
            </pre>
          </div>
        </div>
      </div>
    </div>
  );
});

export default TypingArea;
