import { getAllPosts, getAllCategories } from "@/lib/posts";
import BlogCatalog from "@/components/BlogCatalog";
import type { Metadata } from "next";
import { BookOpen } from "lucide-react";

export const metadata: Metadata = {
  title: "Articles & Writeups | Harshith Bandari",
  description:
    "Complete technical collection of cybersecurity articles, CTF challenge writeups, and network security investigations by Harshith Bandari.",
  alternates: {
    canonical: "https://harshithbandari01.github.io/myblog/blog/",
  },
};

export default function BlogPage() {
  const posts = getAllPosts();
  const categories = getAllCategories();

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 py-24">
      {/* Header */}
      <div className="mb-10">
        <div className="inline-flex items-center gap-1.5 text-xs px-3 py-1 rounded-full border mb-4 font-semibold uppercase tracking-wider text-[#8b4513] border-[#8b451344] bg-[#8b451311]">
          <BookOpen className="w-3.5 h-3.5" /> Technical Catalog
        </div>
        <h1 className="text-3xl md:text-4xl font-bold text-[#8b4513] mb-2">
          <span className="text-[var(--muted)]">&gt;</span> All Articles &amp; Writeups
        </h1>
        <p className="text-[var(--muted)] text-sm max-w-2xl leading-relaxed">
          Comprehensive archive of {posts.length} published articles across cybersecurity, SOC operations, PicoCTF solutions, and systems research.
        </p>
      </div>

      {/* Catalog with live search, category filtering & pagination */}
      <BlogCatalog posts={posts} categories={categories} />
    </div>
  );
}
