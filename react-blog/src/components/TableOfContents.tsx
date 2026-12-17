"use client";
import { useEffect, useState, memo } from "react";
import { List, ChevronDown } from "lucide-react";

interface Heading {
  id: string;
  text: string;
  level: number;
}

interface Props {
  content: string;
  isMobile?: boolean;
}

function TableOfContents({ content, isMobile = false }: Props) {
  const [headings, setHeadings] = useState<Heading[]>([]);
  const [active, setActive] = useState("");
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    // Parse headings from markdown content
    const lines = content.split("\n");
    const parsed: Heading[] = [];
    lines.forEach((line) => {
      const m = line.match(/^(#{2,4})\s+(.+)$/);
      if (m) {
        const rawText = m[2]
          .replace(/\*\*/g, "")
          .replace(/`/g, "")
          .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
          .trim();
        // GitHub/rehype-slug compatible id generation
        const id = rawText
          .toLowerCase()
          .replace(/[^\w\s-]/g, "")
          .replace(/\s+/g, "-");
        parsed.push({ id, text: rawText, level: m[1].length });
      }
    });
    setHeadings(parsed);
  }, [content]);

  useEffect(() => {
    if (!headings.length || isMobile) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { rootMargin: "-80px 0px -80% 0px", threshold: 0 },
    );
    headings.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, [headings, isMobile]);

  if (!headings.length) return null;

  // Mobile Accordion View
  if (isMobile) {
    return (
      <div className="xl:hidden my-6 border border-[var(--border)] rounded-lg bg-[var(--card)] overflow-hidden font-mono text-sm">
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="w-full flex items-center justify-between p-3.5 text-left text-xs font-bold text-[#8b4513] hover:bg-[#8b451308] transition-colors"
          aria-expanded={mobileOpen}
        >
          <span className="flex items-center gap-2">
            <List className="w-4 h-4 text-[#8b4513]" /> Table of Contents ({headings.length})
          </span>
          <ChevronDown
            className={`w-4 h-4 transition-transform duration-200 ${
              mobileOpen ? "rotate-180" : ""
            }`}
          />
        </button>
        {mobileOpen && (
          <nav className="p-4 pt-1 border-t border-[var(--border)] bg-[var(--bg)] max-h-72 overflow-y-auto">
            <ul className="space-y-1.5">
              {headings.map(({ id, text, level }) => (
                <li
                  key={id}
                  style={{ paddingLeft: `${(level - 2) * 12}px` }}
                >
                  <a
                    href={`#${id}`}
                    onClick={() => setMobileOpen(false)}
                    className="block text-xs py-1 text-[var(--muted)] hover:text-[#8b4513] transition-colors truncate"
                  >
                    <span className="text-[#8b4513] mr-1.5 opacity-60">#</span>
                    {text}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        )}
      </div>
    );
  }

  // Desktop Sticky Sidebar View
  return (
    <nav className="sticky top-24 border border-[var(--border)] rounded-lg bg-[var(--card)] p-4 max-h-[calc(100vh-8rem)] overflow-y-auto font-mono">
      <div className="flex items-center gap-2 mb-3 text-[#8b4513] font-bold text-xs uppercase tracking-wider">
        <List className="w-4 h-4 text-[#8b4513]" />
        Table of Contents
      </div>
      <ul className="space-y-1">
        {headings.map(({ id, text, level }) => (
          <li key={id} style={{ paddingLeft: `${(level - 2) * 10}px` }}>
            <a
              href={`#${id}`}
              className={`block text-xs py-1 border-l-2 pl-2.5 transition-all duration-200 truncate ${
                active === id
                  ? "border-[#8b4513] text-[#8b4513] font-bold bg-[#8b451308]"
                  : "border-[var(--border)] text-[var(--muted)] hover:text-[#8b4513] hover:border-[#8b451388]"
              }`}
            >
              {text}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export default memo(TableOfContents);
