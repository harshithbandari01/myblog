import { getAllTags, getAllPosts } from "@/lib/posts";
import Link from "next/link";
import type { Metadata } from "next";
import { Tag, FileText, ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Tags Index | Harshith Bandari",
  description:
    "Explore cybersecurity articles, CTF solutions, and security writeups by tag by Harshith Bandari.",
  alternates: {
    canonical: "https://harshithbandari01.github.io/myblog/tags/",
  },
};

export default function TagsIndexPage() {
  const tags = getAllTags();
  const totalPosts = getAllPosts().length;

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 py-24">
      {/* Header */}
      <div className="mb-12">
        <div className="inline-flex items-center gap-2 text-xs px-3 py-1 rounded-full border mb-4 font-semibold uppercase tracking-wider text-[#8b4513] border-[#8b451344] bg-[#8b451311]">
          <Tag className="w-3.5 h-3.5" /> Tag Index
        </div>
        <h1 className="text-3xl md:text-4xl font-bold text-[#8b4513] mb-3">
          <span className="text-[var(--muted)]">&gt;</span> All Tags
        </h1>
        <p className="text-[var(--muted)] text-sm max-w-2xl leading-relaxed">
          Browse technical topics across {tags.length} tags indexing {totalPosts} articles in cybersecurity, CTF challenges, SOC investigations, networking, and security tools.
        </p>
      </div>

      {/* Tags Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3">
        {tags.map(({ name, count }) => (
          <Link
            key={name}
            href={`/tags/${name}`}
            className="group flex items-center justify-between p-3.5 rounded-lg border border-[var(--border)] bg-[var(--card)] hover:border-[#8b4513] hover:shadow-sm transition-all duration-200"
          >
            <div className="flex items-center gap-2 min-w-0">
              <span className="text-[#8b4513] text-sm group-hover:translate-x-0.5 transition-transform">
                #
              </span>
              <span className="text-sm font-medium text-[var(--text)] group-hover:text-[#8b4513] truncate transition-colors">
                {name}
              </span>
            </div>
            <span className="text-xs px-2 py-0.5 rounded-full bg-[var(--bg-alt)] text-[var(--muted)] group-hover:bg-[#8b451315] group-hover:text-[#8b4513] transition-colors tabular-nums">
              {count}
            </span>
          </Link>
        ))}
      </div>

      {/* Helpful banner */}
      <div className="mt-16 p-6 rounded-lg border border-[rgba(139,69,19,0.2)] bg-[var(--card)] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h2 className="font-bold text-base text-[#8b4513] flex items-center gap-2 mb-1">
            <FileText className="w-4 h-4" /> Prefer categorized browsing?
          </h2>
          <p className="text-xs text-[var(--muted)]">
            Explore articles grouped by major domains like SOC, PicoCTF, and Projects.
          </p>
        </div>
        <Link
          href="/categories"
          className="inline-flex items-center gap-1.5 text-xs font-bold px-4 py-2 rounded-lg border border-[#8b4513] text-[#8b4513] hover:bg-[#8b451311] transition-colors"
        >
          View Categories <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>
    </div>
  );
}
