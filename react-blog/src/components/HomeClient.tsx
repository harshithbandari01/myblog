"use client";
import { useState, useEffect } from "react";
import HeroSection from "./HeroSection";
import BlogCard from "./BlogCard";
import SearchBar from "./SearchBar";
import Link from "next/link";
import type { PostMeta } from "@/types/post";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Shield,
  Layers,
  BookOpen,
  Terminal,
  Network,
  Lock,
  Cpu,
  FileCode,
} from "lucide-react";

interface Props {
  recentPosts: PostMeta[];
  categories: { name: string; count: number }[];
  allPosts: PostMeta[];
}

const EXPLORATION_DOMAINS = [
  {
    title: "Web Application Security",
    desc: "Vulnerability analysis covering Server-Side Template Injection (SSTI), SQL injection, cookie tampering, and HTTP header security.",
    href: "/categories/web-exploitation",
    count: "23 articles",
    icon: Shield,
  },
  {
    title: "Cryptography & Encryption",
    desc: "Practical exploration of classical and modern ciphers, substitution analysis, certificate parsing, and password hash cracking.",
    href: "/categories/cryptography",
    count: "10 articles",
    icon: Lock,
  },
  {
    title: "Network Traffic Analysis",
    desc: "Packet inspection methodologies, Wireshark display filter crafting, and protocol verification in isolated lab networks.",
    href: "/categories/soc",
    count: "SOC & Network",
    icon: Network,
  },
  {
    title: "SOC Operations & Threat Detection",
    desc: "Log analysis fundamentals, SIEM workflows, incident triage concepts, and defensive detection engineering.",
    href: "/categories/soc",
    count: "Defensive Security",
    icon: Cpu,
  },
  {
    title: "CTF Challenge Methodologies",
    desc: "Structured problem-solving strategies, exploit workflows, and technical walkthroughs for PicoCTF and competitive labs.",
    href: "/categories/ctf-tips-tricks",
    count: "5 guides",
    icon: Terminal,
  },
  {
    title: "Security Lab Engineering",
    desc: "Isolated virtual machine configuration, Linux system hardening, and practical environments for testing security tools.",
    href: "/tags/linux",
    count: "Lab Setup",
    icon: FileCode,
  },
];

export default function HomeClient({
  recentPosts,
  categories,
  allPosts,
}: Props) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return <div className="min-h-screen" aria-hidden="true" />;
  }

  // Selected featured technical writing (real articles from _posts)
  const featuredSlugs = ["wireshark-filters", "Headers_cheatsheet", "crypto-guide"];
  const featuredPosts = featuredSlugs
    .map((slug) => allPosts.find((p) => p.slug === slug))
    .filter((p): p is PostMeta => p !== undefined);

  // If some couldn't be found, fallback to top posts
  const finalFeatured = featuredPosts.length === 3 ? featuredPosts : allPosts.slice(0, 3);

  // CTF Writeups
  const ctfPosts = allPosts
    .filter((p) =>
      p.categories.some(
        (c) =>
          c.toLowerCase() === "picoctf" ||
          c.toLowerCase() === "ctf tips & tricks" ||
          c.toLowerCase().includes("ctf"),
      ),
    )
    .filter((p) => !finalFeatured.some((f) => f.slug === p.slug))
    .slice(0, 3);

  return (
    <div className="relative">
      {/* Hero Section */}
      <HeroSection />

      {/* Quick Search */}
      <section className="relative z-10 max-w-7xl mx-auto px-4 md:px-6 lg:px-8 py-6">
        <div className="text-center mb-3">
          <p className="text-xs text-[var(--muted)] font-mono">
            Search technical articles across all {allPosts.length} published writeups:
          </p>
        </div>
        <SearchBar posts={allPosts} />
      </section>

      {/* Featured Technical Writing */}
      <section className="relative z-10 max-w-7xl mx-auto px-4 md:px-6 lg:px-8 py-10">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-8 pb-3 border-b border-[var(--border)]">
          <div>
            <div className="text-[11px] font-mono uppercase tracking-wider text-[#8b4513] font-semibold mb-1">
              Curated Investigations
            </div>
            <h2 className="text-2xl md:text-3xl font-bold font-mono text-[#333333]">
              Featured Technical Writing
            </h2>
          </div>
          <Link
            href="/blog"
            className="text-xs font-mono font-bold text-[#8b4513] hover:text-[#a0522d] inline-flex items-center gap-1.5 self-start sm:self-auto"
          >
            <span>Browse all articles ({allPosts.length})</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {finalFeatured.map((post, i) => (
            <BlogCard key={post.slug} post={post} index={i} />
          ))}
        </div>
      </section>

      {/* Areas of Exploration */}
      <section className="relative z-10 max-w-7xl mx-auto px-4 md:px-6 lg:px-8 py-12">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-8 pb-3 border-b border-[var(--border)]">
          <div>
            <div className="text-[11px] font-mono uppercase tracking-wider text-[#8b4513] font-semibold mb-1">
              Technical Domains
            </div>
            <h2 className="text-2xl md:text-3xl font-bold font-mono text-[#333333]">
              Areas of Exploration
            </h2>
          </div>
          <Link
            href="/categories"
            className="text-xs font-mono font-bold text-[#8b4513] hover:text-[#a0522d] inline-flex items-center gap-1.5 self-start sm:self-auto"
          >
            <span>All categories ({categories.length})</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {EXPLORATION_DOMAINS.map(({ title, desc, href, count, icon: Icon }) => (
            <Link
              key={title}
              href={href}
              className="group flex flex-col justify-between p-5 rounded-lg border border-[#e6e1da] bg-[#faf8f5] shadow-[0_1px_3px_rgba(0,0,0,0.02)] hover:border-[#8b4513] hover:shadow-[0_4px_16px_rgba(139,69,19,0.06)] hover:-translate-y-0.5 transition-all duration-200"
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <div className="w-8 h-8 rounded-md bg-white border border-[#e4dfd8] flex items-center justify-center text-[#8b4513] group-hover:border-[#8b4513]/40 group-hover:bg-[#faf6f2] transition-colors shadow-[0_1px_2px_rgba(0,0,0,0.02)]">
                    <Icon className="w-4 h-4" />
                  </div>
                  <span className="text-[10px] font-mono uppercase tracking-wider text-[#777777] font-medium px-2 py-0.5 rounded bg-white border border-[#e5dfd8]">
                    {count}
                  </span>
                </div>
                <h3 className="font-bold text-sm font-mono text-[#222222] group-hover:text-[#8b4513] transition-colors mb-2">
                  {title}
                </h3>
                <p className="text-xs font-mono text-[#666666] leading-relaxed mb-4">
                  {desc}
                </p>
              </div>

              <div className="pt-3 border-t border-[#ece7e1] flex items-center justify-between text-xs font-mono text-[#8b4513]">
                <span className="font-semibold">Explore topics</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Latest Articles */}
      <section className="relative z-10 max-w-7xl mx-auto px-4 md:px-6 lg:px-8 py-10">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-8 pb-3 border-b border-[var(--border)]">
          <div>
            <div className="text-[11px] font-mono uppercase tracking-wider text-[#8b4513] font-semibold mb-1">
              Recent Publications
            </div>
            <h2 className="text-2xl md:text-3xl font-bold font-mono text-[#333333]">
              Latest Articles
            </h2>
          </div>
          <Link
            href="/blog"
            className="text-xs font-mono font-bold text-[#8b4513] hover:text-[#a0522d] inline-flex items-center gap-1.5 self-start sm:self-auto"
          >
            <span>View all articles</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {recentPosts.slice(0, 6).map((post, i) => (
            <BlogCard key={post.slug} post={post} index={i} />
          ))}
        </div>
      </section>

      {/* CTF Writeups & Lab Exercises */}
      {ctfPosts.length > 0 && (
        <section className="relative z-10 max-w-7xl mx-auto px-4 md:px-6 lg:px-8 py-12 pb-24">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-8 pb-3 border-b border-[var(--border)]">
            <div>
              <div className="text-[11px] font-mono uppercase tracking-wider text-[#8b4513] font-semibold mb-1">
                Practical Exercises
              </div>
              <h2 className="text-2xl md:text-3xl font-bold font-mono text-[#333333]">
                CTF &amp; Vulnerability Writeups
              </h2>
            </div>
            <Link
              href="/categories/picoctf"
              className="text-xs font-mono font-bold text-[#8b4513] hover:text-[#a0522d] inline-flex items-center gap-1.5 self-start sm:self-auto"
            >
              <span>Explore CTF writeups</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {ctfPosts.map((post, i) => (
              <BlogCard key={post.slug} post={post} index={i} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
