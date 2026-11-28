"use client";

import { useEffect, useRef, useState } from "react";
import { DATA } from "@/data/resume";
import { Terminal } from "lucide-react";

interface HistoryEntry {
  id: number;
  command?: string;
  lines: string[];
  isError?: boolean;
}

const INITIAL_COMMAND = "cat interests.txt";

function runSimulatedCommand(raw: string): {
  lines: string[];
  isError?: boolean;
  clear?: boolean;
} {
  const cmd = raw.trim().toLowerCase().replace(/\s+/g, " ");

  if (!cmd) {
    return { lines: [] };
  }
  if (cmd === "clear") {
    return { lines: [], clear: true };
  }
  if (cmd === "whoami") {
    return {
      lines: [
        `${DATA.name} — ${DATA.headline}`,
        DATA.description,
      ],
    };
  }
  if (cmd === "cat interests.txt") {
    return {
      lines: DATA.terminalInterests.map((item) => `> ${item}`),
    };
  }
  if (cmd === "ls projects") {
    return {
      lines: DATA.projects.map(
        (p) => `${p.id}/  [${p.status} · ${p.dates}]  ${p.title}`
      ),
    };
  }
  if (cmd === "help") {
    return {
      lines: [
        "Available commands:",
        "  whoami             Display professional introduction",
        "  cat interests.txt  List core cybersecurity focus areas",
        "  ls projects        List featured DFIR & SIEM projects",
        "  help               Show available commands",
        "  clear              Clear terminal output",
      ],
    };
  }

  return {
    isError: true,
    lines: [
      `zsh: command not found: ${raw.trim()}. Type 'help' for available commands.`,
    ],
  };
}

export function TerminalInterests() {
  const [typedLength, setTypedLength] = useState(0);
  const [introDone, setIntroDone] = useState(false);
  const [history, setHistory] = useState<HistoryEntry[]>([]);
  const [cmdHistory, setCmdHistory] = useState<string[]>([]);
  const [historyIndex, setHistoryIndex] = useState<number>(-1);
  const [input, setInput] = useState("");

  const nextIdRef = useRef(1);
  const inputRef = useRef<HTMLInputElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  // Subtle typing animation for `cat interests.txt` on initial load
  useEffect(() => {
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (reduced) {
      const doneTimer = window.setTimeout(() => {
        setTypedLength(INITIAL_COMMAND.length);
        setIntroDone(true);
      }, 0);
      return () => window.clearTimeout(doneTimer);
    }

    let index = 0;
    const interval = window.setInterval(() => {
      index += 1;
      setTypedLength(index);
      if (index >= INITIAL_COMMAND.length) {
        window.clearInterval(interval);
        window.setTimeout(() => setIntroDone(true), 140);
      }
    }, 35);

    return () => window.clearInterval(interval);
  }, []);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [history, introDone]);

  const execute = (raw: string) => {
    const trimmed = raw.trim();
    const result = runSimulatedCommand(raw);

    if (result.clear) {
      setHistory([]);
      setInput("");
      setHistoryIndex(-1);
      return;
    }

    const id = nextIdRef.current++;
    setHistory((prev) => [
      ...prev,
      {
        id,
        command: trimmed,
        lines: result.lines,
        isError: result.isError,
      },
    ]);

    if (trimmed) {
      setCmdHistory((prev) => [trimmed, ...prev]);
    }
    setInput("");
    setHistoryIndex(-1);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    execute(input);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "ArrowUp") {
      e.preventDefault();
      if (cmdHistory.length === 0) return;
      const nextIdx = Math.min(historyIndex + 1, cmdHistory.length - 1);
      setHistoryIndex(nextIdx);
      setInput(cmdHistory[nextIdx] ?? "");
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      if (historyIndex <= 0) {
        setHistoryIndex(-1);
        setInput("");
      } else {
        const nextIdx = historyIndex - 1;
        setHistoryIndex(nextIdx);
        setInput(cmdHistory[nextIdx] ?? "");
      }
    }
  };

  const promptPrefix = "aditya@sec-lab:~$";

  return (
    <div
      className="rounded-lg border border-border bg-card/85 backdrop-blur-xs font-mono text-xs overflow-hidden"
      aria-label="Interactive simulated terminal"
      onClick={() => inputRef.current?.focus()}
    >
      {/* Header bar */}
      <div className="flex items-center justify-between border-b border-border bg-muted/40 px-3.5 py-2">
        <div className="flex items-center gap-2 text-muted-foreground">
          <Terminal className="size-3.5 text-primary" aria-hidden="true" />
          <span>aditya@sec-lab:~</span>
        </div>
        <span className="text-[11px] text-muted-foreground">
          type &apos;help&apos;
        </span>
      </div>

      {/* Scrollable terminal body */}
      <div
        ref={scrollRef}
        className="p-3.5 space-y-2.5 max-h-60 overflow-y-auto"
      >
        {/* Initial typed command + interests.txt output */}
        <div className="space-y-1.5">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="text-primary font-semibold select-none">
              {promptPrefix}
            </span>
            <span className="text-foreground">
              {INITIAL_COMMAND.slice(0, typedLength)}
            </span>
            {!introDone && (
              <span
                aria-hidden="true"
                className="inline-block h-3.5 w-1.5 bg-primary motion-safe:animate-pulse"
              />
            )}
          </div>

          {introDone && (
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 pt-0.5">
              {DATA.terminalInterests.map((interest) => (
                <li
                  key={interest}
                  className="flex items-center gap-2 text-foreground/95"
                >
                  <span className="text-primary select-none" aria-hidden="true">
                    &gt;
                  </span>
                  <span>{interest}</span>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Interactive command history */}
        {history.map((entry) => (
          <div key={entry.id} className="space-y-1">
            {entry.command !== undefined && (
              <div className="flex flex-wrap items-center gap-1.5">
                <span className="text-primary font-semibold select-none">
                  {promptPrefix}
                </span>
                <span className="text-foreground">{entry.command}</span>
              </div>
            )}
            {entry.lines.length > 0 && (
              <div
                className={
                  entry.isError
                    ? "text-destructive space-y-0.5"
                    : "text-foreground/90 space-y-0.5 whitespace-pre-wrap break-words"
                }
              >
                {entry.lines.map((line, i) => (
                  <div key={i}>{line}</div>
                ))}
              </div>
            )}
          </div>
        ))}

        {/* Active prompt input */}
        {introDone && (
          <form
            onSubmit={handleSubmit}
            className="flex items-center gap-1.5 pt-0.5"
          >
            <label
              htmlFor="sec-lab-terminal-input"
              className="text-primary font-semibold select-none shrink-0"
            >
              {promptPrefix}
            </label>
            <div className="relative flex flex-1 items-center min-w-0">
              <input
                ref={inputRef}
                id="sec-lab-terminal-input"
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                aria-label="Simulated terminal command input"
                placeholder="help"
                autoComplete="off"
                autoCapitalize="off"
                spellCheck={false}
                className="w-full bg-transparent text-foreground placeholder:text-muted-foreground/50 focus:outline-none caret-primary"
              />
              {input.length === 0 && (
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute left-0 h-3.5 w-1.5 bg-primary motion-safe:animate-pulse"
                />
              )}
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
