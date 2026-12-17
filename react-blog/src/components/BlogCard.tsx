"use client";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import type { PostMeta } from "@/types/post";
import { formatCardDate } from "@/lib/utils";
import { memo } from "react";

interface BlogCardProps {
  post: PostMeta;
  index?: number;
}

function BlogCard({ post, index = 0 }: BlogCardProps) {
  const primaryCat = post.categories[0] ?? "Cybersecurity";
  const catSlug = primaryCat.toLowerCase().replace(/\s+/g, "-");

  return (
    <motion.article
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: Math.min(index * 0.04, 0.3), duration: 0.3 }}
      className="group flex flex-col justify-between h-full bg-[#faf8f5] border border-[#e6e1da] rounded-lg p-5 shadow-[0_1px_3px_rgba(0,0,0,0.02)] transition-all duration-200 hover:border-[#8b4513] hover:shadow-[0_4px_16px_rgba(139,69,19,0.06)] hover:-translate-y-0.5"
    >
      <div>
        {/* Top Header Row: Category & Publication Date */}
        <div className="flex items-center justify-between gap-2 text-xs font-mono pb-3 border-b border-[#ece7e1]">
          <Link
            href={`/categories/${catSlug}`}
            className="font-semibold uppercase tracking-wider text-[#8b4513] hover:underline flex items-center gap-1.5"
            onClick={(e) => e.stopPropagation()}
          >
            <span className="w-1.5 h-1.5 rounded-full bg-[#8b4513]" />
            <span>{primaryCat}</span>
          </Link>
          {post.date && (
            <span className="text-[11px] text-[#888888] tracking-widest">
              {formatCardDate(post.date)}
            </span>
          )}
        </div>

        {/* Title */}
        <Link href={`/blog/${post.slug}`} className="block mt-3.5 mb-2.5">
          <h3 className="text-base font-bold font-mono text-[#222222] group-hover:text-[#8b4513] transition-colors line-clamp-2 leading-snug">
            {post.title}
          </h3>
        </Link>

        {/* Description / Excerpt */}
        <p className="text-xs font-mono text-[#666666] line-clamp-3 leading-relaxed mb-4">
          {post.excerpt}
        </p>
      </div>

      <div>
        {/* Tags (optional minimal list) */}
        {post.tags.length > 0 && (
          <div className="flex flex-wrap gap-1.5 pt-3 pb-3 border-t border-[#ece7e1]">
            {post.tags.slice(0, 3).map((tag) => (
              <Link
                key={tag}
                href={`/tags/${tag}`}
                className="text-[10px] font-mono px-2 py-0.5 rounded border border-[#e2ddd6] bg-white text-[#666666] hover:text-[#8b4513] hover:border-[#8b4513]/40 transition-colors"
                onClick={(e) => e.stopPropagation()}
              >
                #{tag}
              </Link>
            ))}
            {post.tags.length > 3 && (
              <span className="text-[10px] font-mono text-[#888888] self-center">
                +{post.tags.length - 3}
              </span>
            )}
          </div>
        )}

        {/* Bottom Action Row */}
        <div className="flex items-center justify-between pt-3 border-t border-[#ece7e1] text-xs font-mono">
          <Link
            href={`/blog/${post.slug}`}
            className="inline-flex items-center gap-1.5 font-bold text-[#8b4513] group-hover:text-[#a0522d] transition-colors"
          >
            <span>Read article</span>
            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
          </Link>
          <span className="text-[11px] text-[#888888]">
            {post.readingTime}
          </span>
        </div>
      </div>
    </motion.article>
  );
}

export default memo(BlogCard);
