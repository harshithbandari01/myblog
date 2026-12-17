import { getAllCategories, getPostsByCategory } from "@/lib/posts";
import BlogCard from "@/components/BlogCard";
import CategoryFilter from "@/components/CategoryFilter";
import Link from "next/link";
import type { Metadata } from "next";
import { Layers, ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Categories | Harshith Bandari",
  description:
    "Explore cybersecurity articles and CTF writeups organized by topic domains by Harshith Bandari.",
  alternates: {
    canonical: "https://harshithbandari01.github.io/myblog/categories/",
  },
};

export default function CategoriesPage() {
  const categories = getAllCategories();

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 py-24">
      <div className="mb-10">
        <div className="inline-flex items-center gap-1.5 text-xs px-3 py-1 rounded-full border mb-4 font-semibold uppercase tracking-wider text-[#8b4513] border-[#8b451344] bg-[#8b451311]">
          <Layers className="w-3.5 h-3.5" /> Topic Taxonomy
        </div>
        <h1 className="text-3xl md:text-4xl font-bold text-[#8b4513] mb-2">
          <span className="text-[var(--muted)]">&gt;</span> Publication Categories
        </h1>
        <p className="text-[var(--muted)] text-sm max-w-2xl leading-relaxed">
          Discover {categories.length} core knowledge categories spanning SOC operations, CTF challenges, systems administration, and security projects.
        </p>
      </div>

      <div className="mb-10">
        <CategoryFilter categories={categories} />
      </div>

      {/* Show all categories with preview posts and direct category link */}
      <div className="space-y-16">
        {categories.map(({ name, count }) => {
          const allPosts = getPostsByCategory(name);
          const previewPosts = allPosts.slice(0, 4);
          const slug = name.toLowerCase().replace(/\s+/g, "-");

          return (
            <div key={name} className="border-t border-[var(--border)] pt-8">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h2 className="text-2xl font-bold text-[#8b4513] flex items-center gap-2">
                    <span>{name}</span>
                    <span className="text-xs px-2.5 py-0.5 rounded-full border border-[#8b451333] bg-[#8b451308] text-[#8b4513] font-mono font-normal">
                      {count} {count === 1 ? "article" : "articles"}
                    </span>
                  </h2>
                </div>
                <Link
                  href={`/categories/${slug}`}
                  className="text-xs font-bold text-[#8b4513] hover:underline inline-flex items-center gap-1 font-mono"
                >
                  View all in {name} <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {previewPosts.map((post, i) => (
                  <BlogCard key={post.slug} post={post} index={i} />
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
