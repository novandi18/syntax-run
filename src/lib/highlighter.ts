import { createHighlighter, type Highlighter, type BundledLanguage } from "shiki";
import type { Language } from "@/data/snippets";

let highlighterPromise: Promise<Highlighter> | null = null;

const shikiLangMap: Record<Language, BundledLanguage> = {
  javascript: "javascript",
  python: "python",
  css: "css",
  rust: "rust",
  cpp: "cpp",
  php: "php",
  kotlin: "kotlin",
  go: "go",
  swift: "swift",
  dart: "dart",
  sql: "sql",
};

const allLangs: BundledLanguage[] = Object.values(shikiLangMap);

function getHighlighter() {
  if (!highlighterPromise) {
    highlighterPromise = createHighlighter({
      themes: ["vitesse-dark"],
      langs: allLangs,
    });
  }
  return highlighterPromise;
}

export interface TokenSpan {
  content: string;
  color: string;
  offset: number; // global char offset within the source code
}

/**
 * Produces an array of TokenSpan objects mapping each character range
 * to its syntax-highlighted color.
 */
export async function highlightCode(
  code: string,
  language: Language
): Promise<TokenSpan[]> {
  const highlighter = await getHighlighter();

  const tokens = highlighter.codeToTokensBase(code, {
    lang: shikiLangMap[language],
    theme: "vitesse-dark",
  });

  const spans: TokenSpan[] = [];
  let offset = 0;

  for (let lineIdx = 0; lineIdx < tokens.length; lineIdx++) {
    const line = tokens[lineIdx];
    for (const token of line) {
      spans.push({
        content: token.content,
        color: token.color || "#d4d4d4",
        offset,
      });
      offset += token.content.length;
    }
    // Account for newline character between lines (except last line)
    if (lineIdx < tokens.length - 1) {
      spans.push({
        content: "\n",
        color: "#d4d4d4",
        offset,
      });
      offset += 1;
    }
  }

  return spans;
}
