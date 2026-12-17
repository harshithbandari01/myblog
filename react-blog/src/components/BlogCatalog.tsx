"use client";
import { useState, useMemo, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import type { PostMeta } from "@/types/post";
import BlogCard from "./BlogCard";
import { Search, X, Filter, BookOpen, ChevronLeft, ChevronRight } from "lucide-react";

interface Props {
  posts: PostMeta[];
  categories: { name: string; count: number }[];
}

const POSTS_PER_PAGE = 9;

function BlogCatalogInner({ posts, categories }: Props) {
  const searchParams = useSearchParams();
  const initialQuery = searchParams?.get("q") ?? "";

  const [query, setQuery] = useState(initialQuery);
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [currentPage, setCurrentPage] = useState(1);

  // Sync initial query from URL
  useEffect(() => {
    if (initialQuery) {
      setQuery(initialQuery);
    }
  }, [initialQuery]);

  // Filter posts
  const filteredPosts = useMemo(() => {
    let result = posts;

    // Filter by Category
    if (selectedCategory !== "All") {
      result = result.filter((p) =>
        p.categories.some(
          (c) => c.toLowerCase() === selectedCategory.toLowerCase(),
        ),
      );
    }

    // Filter by Search Query
    if (query.trim()) {
      const q = query.toLowerCase().trim();
      result = result.filter(
        (p) =>
          p.title.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q) ||
          p.tags.some((t) => t.toLowerCase().includes(q)) ||
          p.categories.some((c) => c.toLowerCase().includes(q)) ||
          p.excerpt.toLowerCase().includes(q),
      );
    }

    return result;
  }, [posts, selectedCategory, query]);

  // Reset to page 1 whenever filters change
  useEffect(() => {
    setCurrentPage(1);
  }, [query, selectedCategory]);

  // Pagination calculation
  const totalPages = Math.ceil(filteredPosts.length / POSTS_PER_PAGE);
  const paginatedPosts = useMemo(() => {
    const start = (currentPage - 1) * POSTS_PER_PAGE;
    return filteredPosts.slice(start, start + POSTS_PER_PAGE);
  }, [filteredPosts, currentPage]);

  const handleReset = () => {
    setQuery("");
    setSelectedCategory("All");
    setCurrentPage(1);
  };

  return (
    <div>
      {/* Search & Filter Toolbar */}
      <div className="mb-8 space-y-4">
        {/* Search input */}
        <div className="relative max-w-2xl">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[var(--muted)] pointer-events-none" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search writeups by title, tag (#cryptography), or keyword..."
            className="w-full pl-10 pr-10 py-3 rounded-lg border border-[var(--border)] bg-[var(--card)] text-[var(--text)] text-sm font-mono focus:border-[#8b4513] focus:outline-none transition-colors shadow-sm"
          />
          {query && (
            <button
              onClick={() => setQuery("")}
              className="absolute right-3.5 top-1/2 -translate-y-1/2 p-1 text-[var(--muted)] hover:text-[#8b4513] transition-colors"
              aria-label="Clear search query"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Category Pills */}
        <div className="flex flex-wrap items-center gap-2 pt-1">
          <span className="text-xs text-[var(--muted-dim)] font-mono flex items-center gap-1 mr-1">
            <Filter className="w-3 h-3 text-[#8b4513]" /> Filter:
          </span>
          <button
            onClick={() => setSelectedCategory("All")}
            className={`px-3 py-1.5 rounded-lg text-xs font-mono font-medium border transition-all ${
              selectedCategory === "All"
                ? "bg-[#8b451315] border-[#8b4513] text-[#8b4513] font-bold"
                : "border-[var(--border)] bg-[var(--card)] text-[var(--muted)] hover:border-[#8b451344] hover:text-[#8b4513]"
            }`}
          >
            All ({posts.length})
          </button>
          {categories.map(({ name, count }) => {
            const isActive = selectedCategory === name;
            return (
              <button
                key={name}
                onClick={() => setSelectedCategory(name)}
                className={`px-3 py-1.5 rounded-lg text-xs font-mono font-medium border transition-all ${
                  isActive
                    ? "bg-[#8b451315] border-[#8b4513] text-[#8b4513] font-bold"
                    : "border-[var(--border)] bg-[var(--card)] text-[var(--muted)] hover:border-[#8b451344] hover:text-[#8b4513]"
                }`}
              >
                {name} ({count})
              </button>
            );
          })}

          {(query || selectedCategory !== "All") && (
            <button
              onClick={handleReset}
              className="text-xs text-[var(--muted-dim)] hover:text-[#8b4513] underline ml-2 font-mono transition-colors"
            >
              [Clear All Filters]
            </button>
          )}
        </div>
      </div>

      {/* Results Header */}
      <div className="flex items-center justify-between mb-6 text-xs text-[var(--muted)] font-mono border-b border-[var(--border)] pb-2">
        <span>
          Showing {filteredPosts.length === 0 ? 0 : (currentPage - 1) * POSTS_PER_PAGE + 1}–
          {Math.min(currentPage * POSTS_PER_PAGE, filteredPosts.length)} of {filteredPosts.length} articles
          {selectedCategory !== "All" && ` in [${selectedCategory}]`}
          {query && ` matching "${query}"`}
        </span>
        {totalPages > 1 && (
          <span>
            Page {currentPage} of {totalPages}
          </span>
        )}
      </div>

      {/* Article Grid */}
      {paginatedPosts.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {paginatedPosts.map((post, i) => (
            <BlogCard key={post.slug} post={post} index={i} />
          ))}
        </div>
      ) : (
        /* Empty State */
        <div className="text-center py-20 px-4 border border-dashed border-[var(--border)] rounded-lg bg-[var(--card)] my-6">
          <BookOpen className="w-10 h-10 text-[#8b4513] mx-auto mb-3 opacity-60" />
          <h3 className="text-lg font-bold text-[var(--text)] mb-2">
            No articles found
          </h3>
          <p className="text-xs text-[var(--muted)] max-w-sm mx-auto mb-6">
            We couldn&apos;t find any writeups matching your current search or category filter.
          </p>
          <button
            onClick={handleReset}
            className="text-xs font-bold px-4 py-2 rounded-lg border border-[#8b4513] bg-[#8b451315] text-[#8b4513] hover:bg-[#8b451322] transition-colors"
          >
            Reset Filters
          </button>
        </div>
      )}

      {/* Pagination Controls */}
      {totalPages > 1 && (
        <div className="mt-12 flex items-center justify-center gap-2">
          <button
            onClick={() => {
              setCurrentPage((p) => Math.max(p - 1, 1));
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
            disabled={currentPage === 1}
            className="p-2 rounded-lg border border-[var(--border)] bg-[var(--card)] text-[var(--text)] disabled:opacity-40 disabled:pointer-events-none hover:border-[#8b4513] hover:text-[#8b4513] transition-colors"
            aria-label="Previous page"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>

          {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
            <button
              key={page}
              onClick={() => {
                setCurrentPage(page);
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
              className={`w-9 h-9 rounded-lg text-xs font-mono font-medium border transition-colors ${
                currentPage === page
                  ? "bg-[#8b4513] border-[#8b4513] text-white font-bold"
                  : "border-[var(--border)] bg-[var(--card)] text-[var(--text)] hover:border-[#8b4513] hover:text-[#8b4513]"
              }`}
            >
              {page}
            </button>
          ))}

          <button
            onClick={() => {
              setCurrentPage((p) => Math.min(p + 1, totalPages));
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
            disabled={currentPage === totalPages}
            className="p-2 rounded-lg border border-[var(--border)] bg-[var(--card)] text-[var(--text)] disabled:opacity-40 disabled:pointer-events-none hover:border-[#8b4513] hover:text-[#8b4513] transition-colors"
            aria-label="Next page"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      )}
    </div>
  );
}

export default function BlogCatalog(props: Props) {
  return (
    <Suspense fallback={<div className="py-20 text-center text-xs text-[var(--muted)] font-mono">Loading writeups...</div>}>
      <BlogCatalogInner {...props} />
    </Suspense>
  );
}

