"use client";
import { useState, useEffect, useRef, useCallback, KeyboardEvent } from "react";
import { useRouter } from "next/navigation";

// ── Boot sequence ──────────────────────────────────────────────────────────
interface BootLine {
  text: string;
  color: string;
}
const BOOT_LINES: BootLine[] = [
  { text: "Booting H45H G4L4XY security lab...", color: "#a0522d" },
  { text: "Initializing cyber terminal...", color: "#8b4513" },
  { text: "Mounting knowledge base /_posts...", color: "#8b4513" },
  { text: "Loading SOC & CTF writeup indices...", color: "#a0522d" },
  { text: "Verifying integrity: 39+ articles active.", color: "#8b4513" },
  { text: "Ready. Knowledge sharing never stops.", color: "#8b4513" },
];

// ── Static command registry ────────────────────────────────────────────────
type CmdFn = (args: string[]) => string[];

const COMMANDS: Record<string, CmdFn> = {
  help: () => [
    "┌──────────────────────────────────────────────────┐",
    "│               H45H G4L4XY Terminal               │",
    "├──────────────────────────────────────────────────┤",
    "│  help        — show this command guide           │",
    "│  ls          — list blog sections & directories  │",
    "│  whoami      — publication identity              │",
    "│  about       — about the cybersecurity blog      │",
    "│  blog        — open all articles (/blog)         │",
    "│  posts       — view article highlights           │",
    "│  categories  — browse topic taxonomy             │",
    "│  tags        — explore technical tags            │",
    "│  latest      — show recently published writeups  │",
    "│  search <q>  — search articles by keyword        │",
    "│  clear       — clear the terminal screen         │",
    "└──────────────────────────────────────────────────┘",
  ],
  ls: () => [
    "drwxr-xr-x  soc/           (SIEM, DFIR, Log Analysis)",
    "drwxr-xr-x  picoctf/       (Web, Crypto, Stego writeups)",
    "drwxr-xr-x  ctf-tips/      (Challenge methodologies)",
    "drwxr-xr-x  projects/      (Security lab experiments)",
    "-rw-r--r--  all-posts.md   (39+ technical articles)",
    "-rw-r--r--  README.md      (H45H G4L4XY Knowledge Base)",
  ],
  pwd: () => ["/home/h45h_g4l4xy/knowledge_base"],
  whoami: () => [
    "Author      : Harshith Bandari",
    "Publication : Cybersecurity & Technical Blog (H45H G4L4XY)",
    "Focus Areas : Web Application Security, Network Analysis, Cryptography, SOC Concepts",
    "URL         : https://harshithbandari01.github.io/myblog",
  ],
  about: () => [
    "H45H G4L4XY is an open-access technical blog documenting",
    "cybersecurity research, reproducible labs, and CTF challenge",
    "solutions.",
    "",
    "Core Pillars:",
    "  \u2022 SOC Operations & Log Analysis (SIEM, DFIR)",
    "  \u2022 CTF Writeups (PicoCTF, Web, Cryptography)",
    "  \u2022 Linux & System Hardening",
    "  \u2022 Computer Networking & Packet Inspection",
    "",
    'Type "blog" to view all articles or "categories" to explore topics.',
  ],
  posts: () => [
    "Published Writeup Highlights:",
    "  \u2022 Bookmarklet (PicoCTF / Web Exploitation)",
    "  \u2022 Cookie-Monster (PicoCTF / Web Exploitation)",
    "  \u2022 Insp3ct0r (PicoCTF / Web Exploitation)",
    "  \u2022 Mod 26 (PicoCTF / Cryptography)",
    "  \u2022 13 (PicoCTF / Cryptography)",
    "  \u2022 SOC Log Analysis with Splunk & ELK",
    "",
    'Type "blog" to open the complete catalog of 39+ articles.',
  ],
  latest: () => [
    "Latest Published Writeups:",
    "  1. Bookmarklet — PicoCTF JavaScript execution walkthrough",
    "  2. Cookie-Monster — Base64 cookie manipulation & decoding",
    "  3. Insp3ct0r — Multi-file source code inspection",
    "",
    'Type "blog" to read all posts.',
  ],
  search: (args) => {
    if (!args.length) {
      return ['Usage: search <keyword>', 'Example: search wireshark'];
    }
    return [`Searching articles for "${args.join(" ")}"...`];
  },
  echo: (args) => [args.join(" ") || ""],
  clear: () => ["__CLEAR__"],
};

// ── Line types ─────────────────────────────────────────────────────────────
type LineKind = "boot" | "output" | "command" | "error" | "welcome";

interface TermLine {
  id: number;
  kind: LineKind;
  text: string;
  color?: string;
}

let lineId = 0;
const mkLine = (kind: LineKind, text: string, color?: string): TermLine => ({
  id: lineId++,
  kind,
  text,
  color,
});

// ── Component ──────────────────────────────────────────────────────────────
export default function InteractiveTerminal() {
  const router = useRouter();
  const [lines, setLines] = useState<TermLine[]>([]);
  const [inputVal, setInputVal] = useState("");
  const [history, setHistory] = useState<string[]>([]);
  const [histIdx, setHistIdx] = useState(-1);
  const [interactive, setInteractive] = useState(false);
  const [cursorBlink, setCursorBlink] = useState(true);
  const bootStarted = useRef(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  // ── Blinking cursor ──────────────────────────────────────────────────────
  useEffect(() => {
    const id = setInterval(() => setCursorBlink((b) => !b), 530);
    return () => clearInterval(id);
  }, []);

  // ── Boot sequence ────────────────────────────────────────────────────────
  useEffect(() => {
    if (bootStarted.current) return;
    bootStarted.current = true;

    setLines([]);
    setInteractive(false);

    const timers: ReturnType<typeof setTimeout>[] = [];
    let delay = 0;

    BOOT_LINES.forEach((line, i) => {
      delay += i === 0 ? 0 : 320;
      const d = delay;
      timers.push(
        setTimeout(() => {
          setLines((prev) => [...prev, mkLine("boot", line.text, line.color)]);
        }, d),
      );
    });

    const clearDelay = delay + 1200;
    timers.push(
      setTimeout(() => {
        setLines([
          mkLine("welcome", 'H45H G4L4XY Terminal ready. Type "help" to see commands.'),
        ]);
        setInteractive(true);
      }, clearDelay),
    );

    return () => {
      bootStarted.current = false;
      timers.forEach(clearTimeout);
    };
  }, []);

  // ── Auto-scroll inside terminal box only ──────────────────────────────────
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [lines, interactive]);

  // Focus input
  const focusInput = useCallback(() => {
    const isTouchDevice =
      typeof window !== "undefined" &&
      ("ontouchstart" in window || navigator.maxTouchPoints > 0);
    inputRef.current?.focus({ preventScroll: !isTouchDevice });
  }, []);

  // ── Process command ───────────────────────────────────────────────────────
  const runCommand = useCallback(
    (raw: string) => {
      const trimmed = raw.trim();
      if (!trimmed) return;

      setLines((prev) => [...prev, mkLine("command", trimmed)]);
      setHistory((h) => [trimmed, ...h.slice(0, 49)]);
      setHistIdx(-1);

      const [cmd, ...args] = trimmed.split(/\s+/);
      const lower = cmd.toLowerCase();

      // Navigation commands
      if (lower === "blog") {
        setLines((prev) => [
          ...prev,
          mkLine("output", "Navigating to /blog (All Articles)..."),
          mkLine("output", ""),
        ]);
        setTimeout(() => router.push("/blog"), 500);
        return;
      }

      if (lower === "categories") {
        setLines((prev) => [
          ...prev,
          mkLine("output", "Opening /categories (Topic Taxonomy)..."),
          mkLine("output", ""),
        ]);
        setTimeout(() => router.push("/categories"), 500);
        return;
      }

      if (lower === "tags") {
        setLines((prev) => [
          ...prev,
          mkLine("output", "Opening /tags (Tag Index)..."),
          mkLine("output", ""),
        ]);
        setTimeout(() => router.push("/tags"), 500);
        return;
      }

      if (lower === "search" && args.length > 0) {
        const q = args.join(" ");
        setLines((prev) => [
          ...prev,
          mkLine("output", `Searching for "${q}" on /blog...`),
          mkLine("output", ""),
        ]);
        setTimeout(() => router.push(`/blog?q=${encodeURIComponent(q)}`), 500);
        return;
      }

      const fn = COMMANDS[lower];
      if (!fn) {
        setLines((prev) => [
          ...prev,
          mkLine("error", `${cmd}: command not found. Type "help" for available commands.`),
        ]);
        return;
      }

      const result = fn(args);
      if (result[0] === "__CLEAR__") {
        setLines([]);
        return;
      }

      setLines((prev) => [
        ...prev,
        ...result.map((l) => mkLine("output", l)),
        mkLine("output", ""),
      ]);
    },
    [router],
  );

  // ── Keyboard handling ─────────────────────────────────────────────────────
  const onKeyDown = useCallback(
    (e: KeyboardEvent<HTMLInputElement>) => {
      if (e.key === "Enter") {
        e.preventDefault();
        runCommand(inputVal);
        setInputVal("");
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        const nextIdx = Math.min(histIdx + 1, history.length - 1);
        setHistIdx(nextIdx);
        setInputVal(history[nextIdx] ?? "");
      } else if (e.key === "ArrowDown") {
        e.preventDefault();
        const nextIdx = Math.max(histIdx - 1, -1);
        setHistIdx(nextIdx);
        setInputVal(nextIdx === -1 ? "" : (history[nextIdx] ?? ""));
      } else if (e.key === "l" && e.ctrlKey) {
        e.preventDefault();
        setLines([]);
      }
    },
    [inputVal, histIdx, history, runCommand],
  );

  // ── Render a single terminal line ─────────────────────────────────────────
  const renderLine = (line: TermLine) => {
    if (line.kind === "command") {
      return (
        <div key={line.id} className="leading-relaxed">
          <span style={{ color: "#8b4513" }} className="select-none font-semibold">
            h45h@blog:~$
          </span>{" "}
          <span style={{ color: "var(--text)" }}>{line.text}</span>
        </div>
      );
    }
    if (line.kind === "boot") {
      return (
        <div
          key={line.id}
          className="leading-relaxed"
          style={{ color: line.color }}
        >
          {line.text}
        </div>
      );
    }
    if (line.kind === "welcome") {
      return (
        <div
          key={line.id}
          className="leading-relaxed font-semibold"
          style={{ color: "#8b4513" }}
        >
          {line.text}
        </div>
      );
    }
    if (line.kind === "error") {
      return (
        <div
          key={line.id}
          className="leading-relaxed"
          style={{ color: "#b91c1c" }}
        >
          {line.text}
        </div>
      );
    }
    return (
      <div
        key={line.id}
        className="leading-relaxed"
        style={{ color: "#5c3a21" }}
      >
        {line.text}
      </div>
    );
  };

  return (
    <div
      ref={containerRef}
      className="relative rounded-lg overflow-hidden w-full font-mono text-sm flex flex-col terminal-container"
      style={{
        minHeight: 340,
        maxHeight: 420,
        background: "var(--bg)",
        border: "1px solid rgba(139,69,19,0.2)",
        boxShadow:
          "0 0 30px rgba(139,69,19,0.08), inset 0 0 30px rgba(255,255,255,0.05)",
      }}
      onClick={focusInput}
    >
      {/* Title bar */}
      <div
        className="flex items-center gap-2 px-4 py-2 flex-shrink-0"
        style={{ background: "var(--bg-alt)", borderBottom: "1px solid rgba(139,69,19,0.2)" }}
      >
        <div className="w-3 h-3 rounded-full bg-[#ff5f57]" />
        <div className="w-3 h-3 rounded-full bg-[#febc2e]" />
        <div className="w-3 h-3 rounded-full bg-[#28c840]" />
        <span
          className="ml-3 text-xs tracking-wide font-medium"
          style={{ color: "#8b4513" }}
        >
          h45h@blog — bash
        </span>
        <span
          className="ml-auto text-[10px]"
          style={{ color: "#8b4513", opacity: 0.6 }}
        >
          {interactive ? "INTERACTIVE" : "BOOTING..."}
        </span>
      </div>

      {/* Output area */}
      <div
        ref={scrollRef}
        className="flex-1 overflow-y-auto px-4 py-3 space-y-0.5 relative"
      >
        {/* CRT scanline overlay */}
        <div
          className="absolute inset-0 pointer-events-none z-10 opacity-[0.03]"
          style={{
            background:
              "repeating-linear-gradient(0deg, transparent, transparent 3px, rgba(139,69,19,0.15) 3px, rgba(139,69,19,0.15) 4px)",
          }}
        />

        {lines.map(renderLine)}

        {/* Interactive prompt row */}
        {interactive && (
          <div className="flex items-center mt-1">
            <div
              className="flex items-start flex-1 min-w-0 flex-wrap"
              style={{ wordBreak: "break-word", overflowWrap: "break-word" }}
            >
              <span
                className="flex-shrink-0 select-none whitespace-nowrap font-semibold"
                style={{ color: "#8b4513" }}
              >
                h45h@blog:~$
              </span>{" "}
              <span
                className="whitespace-pre-wrap break-all ml-1.5"
                style={{ color: "var(--text)" }}
              >
                {inputVal}
              </span>
              <span
                className="flex-shrink-0 select-none ml-0.5"
                style={{ opacity: cursorBlink ? 1 : 0, color: "#8b4513" }}
              >
                &#x2588;
              </span>
            </div>
            {/* Mobile run button */}
            <button
              className="md:hidden flex-shrink-0 ml-2 px-2.5 py-1 rounded text-xs font-bold select-none"
              style={{
                color: "#8b4513",
                border: "1px solid #8b451355",
                background: "rgba(139,69,19,0.08)",
              }}
              onPointerDown={(e) => {
                e.preventDefault();
                runCommand(inputVal);
                setInputVal("");
              }}
              aria-label="Run command"
            >
              &#x25b6;
            </button>
          </div>
        )}

        {/* Boot cursor */}
        {!interactive && (
          <span
            className="inline-block select-none"
            style={{ opacity: cursorBlink ? 1 : 0, color: "#8b4513" }}
          >
            █
          </span>
        )}
      </div>

      {/* Hidden input for keyboard interaction */}
      {interactive && (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            runCommand(inputVal);
            setInputVal("");
          }}
          style={{
            position: "absolute",
            bottom: 0,
            left: 0,
            width: "100%",
            height: "1px",
            overflow: "hidden",
            opacity: 0,
            pointerEvents: "none",
          }}
        >
          <input
            ref={inputRef}
            value={inputVal}
            onChange={(e) => setInputVal(e.target.value)}
            onKeyDown={onKeyDown}
            autoComplete="off"
            autoCorrect="off"
            autoCapitalize="off"
            spellCheck={false}
            enterKeyHint="send"
            aria-label="Terminal command input"
            style={{ fontSize: "16px", width: "100%" }}
          />
        </form>
      )}
    </div>
  );
}
