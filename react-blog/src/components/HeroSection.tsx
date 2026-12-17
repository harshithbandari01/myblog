"use client";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import dynamic from "next/dynamic";
import { useState, useEffect, useRef, useCallback } from "react";
import {
  ArrowRight,
  BookOpen,
  Layers,
  Terminal,
  Shield,
  FileText,
  Tag,
  Quote,
} from "lucide-react";

const InteractiveTerminal = dynamic(() => import("./InteractiveTerminal"), {
  ssr: false,
});

// ── Curated cybersecurity & engineering principles ─────────────────────────
const QUOTES = [
  {
    text: "The quieter you become, the more you are able to hear.",
    attr: "Security maxim",
  },
  {
    text: "Security is not a product, but a process.",
    attr: "Bruce Schneier",
  },
  {
    text: "Programs must be written for people to read, and only incidentally for machines to execute.",
    attr: "Harold Abelson",
  },
  {
    text: "Complexity is the enemy of security.",
    attr: "Bruce Schneier",
  },
  {
    text: "Understanding how systems break is the best way to learn how to build them resiliently.",
    attr: "Defensive engineering principle",
  },
];

function QuoteBar() {
  const [idx, setIdx] = useState(0);

  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const interval = setInterval(() => {
      setIdx((i) => (i + 1) % QUOTES.length);
    }, 7000);
    return () => clearInterval(interval);
  }, [idx]);

  const q = QUOTES[idx];
  return (
    <figure className="w-full rounded-lg border border-[#e6e1da] border-l-[3px] border-l-[#8b4513] bg-[#faf8f5] px-4 py-3.5 shadow-[0_1px_3px_rgba(0,0,0,0.02)]">
      <div className="flex items-start gap-2.5 min-h-[3.25rem]">
        <Quote
          className="w-3.5 h-3.5 text-[#8b4513]/45 flex-shrink-0 mt-1"
          aria-hidden="true"
        />
        <div className="flex-1 min-w-0">
          <AnimatePresence mode="wait">
            <motion.blockquote
              key={idx}
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.22, ease: "easeOut" }}
              className="text-xs sm:text-[13px] font-mono leading-[1.6] text-[#2b2b2b]"
            >
              {q.text}
            </motion.blockquote>
          </AnimatePresence>
        </div>
      </div>

      <figcaption className="flex items-center justify-between gap-3 mt-2.5 pt-2 border-t border-[#ece7e1]">
        <span className="text-[11px] font-mono text-[#8b4513] font-medium truncate">
          — {q.attr}
        </span>

        {/* Minimal editorial selector dots */}
        <div className="flex items-center gap-1.5" aria-label="Select quotation">
          {QUOTES.map((item, i) => (
            <button
              key={item.text}
              type="button"
              onClick={() => setIdx(i)}
              aria-label={`Show quote ${i + 1} of ${QUOTES.length}`}
              aria-pressed={i === idx}
              className={`h-1 rounded-full transition-all duration-200 ${
                i === idx
                  ? "w-4 bg-[#8b4513]"
                  : "w-1.5 bg-[#d8d0c7] hover:bg-[#8b4513]/50"
              }`}
            />
          ))}
        </div>
      </figcaption>
    </figure>
  );
}

// ── Verified technical interest candidates supported by blog content ───────
const ROLES = [
  "Cybersecurity Enthusiast",
  "Web Application Security",
  "Network Security Enthusiast",
  "SOC & Threat Detection",
  "Security Automation with Python",
  "UI/UX & Interaction Design",
];

const TYPE_SPEED = 65;
const DELETE_SPEED = 35;
const PAUSE_AFTER_TYPED = 1500;
const PAUSE_BEFORE_NEXT = 300;

function AnimatedRole() {
  const [index, setIndex] = useState(0);
  const [text, setText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const clear = useCallback(() => {
    if (timerRef.current) clearTimeout(timerRef.current);
  }, []);

  useEffect(() => {
    if (typeof window !== "undefined") {
      const prefersReduced = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches;
      setReducedMotion(prefersReduced);
    }
  }, []);

  useEffect(() => {
    if (reducedMotion) return;
    clear();
    const current = ROLES[index];

    if (!isDeleting) {
      if (text.length < current.length) {
        timerRef.current = setTimeout(() => {
          setText(current.slice(0, text.length + 1));
        }, TYPE_SPEED);
      } else {
        timerRef.current = setTimeout(() => {
          setIsDeleting(true);
        }, PAUSE_AFTER_TYPED);
      }
    } else {
      if (text.length > 0) {
        timerRef.current = setTimeout(() => {
          setText(text.slice(0, -1));
        }, DELETE_SPEED);
      } else {
        setIsDeleting(false);
        setIndex((prev) => (prev + 1) % ROLES.length);
        timerRef.current = setTimeout(() => {}, PAUSE_BEFORE_NEXT);
      }
    }

    return clear;
  }, [text, isDeleting, index, clear, reducedMotion]);

  if (reducedMotion) {
    return (
      <div className="text-lg sm:text-xl md:text-2xl font-bold text-[#8b4513] mb-5 font-mono">
        Cybersecurity &amp; Systems Exploration
      </div>
    );
  }

  return (
    <div
      className="text-lg sm:text-xl md:text-2xl font-bold text-[#8b4513] mb-5 font-mono flex items-center min-h-[2rem]"
      aria-label="Professional Interests"
    >
      <span>{text}</span>
      <span className="inline-block w-[3px] h-5 bg-[#8b4513] ml-1.5 animate-[blink_0.8s_step-end_infinite]" />
    </div>
  );
}

// ── Publication metrics (no emojis) ────────────────────────────────────────
const METRICS = [
  { label: "Articles Published", value: "39+", icon: FileText },
  { label: "Web Exploitation", value: "23", icon: Shield },
  { label: "Cryptography", value: "10", icon: Terminal },
  { label: "Indexed Topics", value: "90+", icon: Tag },
];

export default function HeroSection() {
  return (
    <section className="relative pt-24 pb-16 px-4 md:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-12 items-start min-h-[75vh]">
        {/* Left: Author & Publication Header */}
        <div className="flex flex-col">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            {/* Subtle publication context badge */}
            <div className="inline-flex items-center gap-2 text-xs font-mono px-3 py-1 rounded border mb-4 font-medium text-[var(--muted)] border-[var(--border)] bg-[var(--card)]">
              <span>H45H G4L4XY</span>
              <span className="text-[var(--border)]">•</span>
              <span className="text-[#8b4513]">
                Cybersecurity Knowledge Base
              </span>
            </div>

            {/* Primary Hero Heading: HARSHITH BANDARI */}
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-[#333333] mb-2 tracking-tight font-mono">
              HARSHITH BANDARI
            </h1>

            {/* Rotating / Blinking professional identity */}
            <AnimatedRole />

            {/* Professional Author Introduction */}
            <p className="text-[var(--text)] text-sm sm:text-base mb-8 max-w-xl leading-relaxed font-mono">
              Computer Science undergraduate exploring cybersecurity, network
              security, SOC operations, web application security, and security
              automation. This blog documents practical experiments, technical
              investigations, CTF writeups, and concepts learned while working
              with security tools and modern technologies.
            </p>

            {/* CTA action buttons */}
            <div className="flex flex-wrap items-center gap-3 mb-10">
              <Link
                href="/blog"
                className="px-5 py-2.5 rounded-lg font-bold text-xs font-mono transition-all duration-200 inline-flex items-center gap-2 bg-[#8b4513] text-white hover:bg-[#a0522d] shadow-sm"
              >
                <BookOpen className="w-3.5 h-3.5" />
                <span>Explore Articles</span>
              </Link>
              <Link
                href="/categories"
                className="px-5 py-2.5 rounded-lg font-bold text-xs font-mono transition-all duration-200 inline-flex items-center gap-2 border border-[var(--border)] bg-[var(--card)] text-[var(--text)] hover:border-[#8b4513] hover:text-[#8b4513]"
              >
                <Layers className="w-3.5 h-3.5" />
                <span>Browse Categories</span>
              </Link>
              <Link
                href="/about"
                className="px-4 py-2.5 rounded-lg text-xs font-mono text-[var(--muted)] hover:text-[#8b4513] transition-colors inline-flex items-center gap-1"
              >
                <span>About publication</span>
                <ArrowRight className="w-3 h-3" />
              </Link>
            </div>

            {/* Publication Metrics */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-5 border-t border-[#e8e4de]">
              {METRICS.map(({ label, value, icon: Icon }) => (
                <div
                  key={label}
                  className="rounded-lg p-3 bg-[#faf8f5] border border-[#e6e1da] shadow-[0_1px_2px_rgba(0,0,0,0.02)] hover:border-[#8b4513]/40 hover:bg-[#f5f1eb] hover:-translate-y-0.5 transition-all duration-200 group"
                >
                  <div className="flex items-center gap-1.5 mb-1.5">
                    <div className="w-5 h-5 rounded bg-white border border-[#e5dfd8] flex items-center justify-center text-[#8b4513] group-hover:border-[#8b4513]/30">
                      <Icon className="w-3 h-3 text-[#8b4513]" />
                    </div>
                    <span className="text-[10px] font-mono uppercase tracking-wider text-[#777777] font-medium">
                      {label}
                    </span>
                  </div>
                  <div className="text-xl sm:text-2xl font-bold font-mono text-[#222222] tracking-tight group-hover:text-[#8b4513] transition-colors mt-0.5">
                    {value}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Right: Quotes at top right + Interactive Terminal directly below */}
        <motion.div
          initial={{ opacity: 0, x: 24 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.15 }}
          className="flex flex-col gap-3.5 w-full"
        >
          {/* Quotes section horizontally aligned at the top right */}
          <QuoteBar />

          {/* Interactive Shell directly below quotes */}
          <InteractiveTerminal />

          <p className="text-[11px] font-mono text-[var(--muted-dim)] text-center">
            Interactive terminal for blog navigation • Type{" "}
            <span className="text-[#8b4513] font-semibold">help</span> to begin
          </p>
        </motion.div>
      </div>
    </section>
  );
}
