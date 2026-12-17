import { getAllPostSlugs, getPostBySlug, getRelatedPosts, getPrevNextPosts } from "@/lib/posts";
import { formatDate, getCategoryColor } from "@/lib/utils";
import { notFound } from "next/navigation";
import Link from "next/link";
import type { Metadata } from "next";
import { Calendar, Clock, User, Tag, ArrowLeft, ArrowRight } from "lucide-react";
import MarkdownRenderer from "@/components/MarkdownRenderer";
import TableOfContents from "@/components/TableOfContents";
import BlogCard from "@/components/BlogCard";
import ReadingProgressBar from "@/components/ReadingProgressBar";

interface Props {
  params: { slug: string };
}

const SITE_URL = "https://harshithbandari01.github.io/myblog";

export async function generateStaticParams() {
  return getAllPostSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = getPostBySlug(params.slug);
  if (!post) return {};
  const canonicalUrl = `${SITE_URL}/blog/${params.slug}/`;

  return {
    title: `${post.title} | Harshith Bandari`,
    description: post.description,
    keywords: post.tags,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title: `${post.title} | Harshith Bandari`,
      description: post.description,
      type: "article",
      url: canonicalUrl,
      publishedTime: post.date,
      authors: [post.author],
      tags: post.tags,
    },
    twitter: {
      card: "summary_large_image",
      title: `${post.title} | Harshith Bandari`,
      description: post.description,
    },
  };
}

export default function BlogPostPage({ params }: Props) {
  const post = getPostBySlug(params.slug);
  if (!post) notFound();

  const related = getRelatedPosts(params.slug, 3);
  const { prev, next } = getPrevNextPosts(params.slug);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.description,
    author: {
      "@type": "Person",
      name: post.author,
    },
    datePublished: post.date,
    dateModified: post.date,
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `${SITE_URL}/blog/${params.slug}/`,
    },
  };

  return (
    <>
      <ReadingProgressBar />
      {/* Schema.org Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 pt-20 pb-16">
        {/* Back link */}
        <Link
          href="/blog"
          className="inline-flex items-center gap-1.5 text-xs text-[#777777] hover:text-[#8b4513] transition-colors mb-5 font-mono"
        >
          <ArrowLeft className="w-3.5 h-3.5" /> &lt; Back to All Articles
        </Link>

        <div className="grid grid-cols-1 xl:grid-cols-[minmax(0,1fr)_260px] gap-8 items-start">
          {/* Main article column */}
          <article className="min-w-0 max-w-4xl">
            {/* Categories */}
            <div className="flex flex-wrap gap-2 mb-3">
              {post.categories.map((cat) => (
                <Link
                  key={cat}
                  href={`/categories/${cat.toLowerCase().replace(/\s+/g, "-")}`}
                  className="text-[11px] px-2.5 py-0.5 rounded border border-[#e2ddd6] bg-[#faf8f5] font-semibold uppercase tracking-wider text-[#8b4513] hover:border-[#8b4513] transition-colors font-mono"
                >
                  {cat}
                </Link>
              ))}
            </div>

            {/* Title */}
            <h1 className="text-2xl sm:text-3xl md:text-[2rem] font-bold text-[#8b4513] mb-3 leading-snug font-mono">
              {post.title}
            </h1>

            {/* Description */}
            {post.description && (
              <p className="text-xs sm:text-[13px] text-[#555555] mb-4 leading-relaxed border-l-2 border-[#8b4513] pl-3.5 py-1.5 bg-[#faf8f5] rounded-r-md font-mono">
                {post.description}
              </p>
            )}

            {/* Meta */}
            <div className="flex flex-wrap items-center gap-4 text-xs text-[#777777] mb-6 border-y border-[#ece8e3] py-2 font-mono">
              <span className="flex items-center gap-1.5">
                <User className="w-3.5 h-3.5 text-[#8b4513]" />
                {post.author}
              </span>
              {post.date && (
                <span className="flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5 text-[#8b4513]" />
                  {formatDate(post.date)}
                </span>
              )}
              <span className="flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5 text-[#8b4513]" />
                {post.readingTime}
              </span>
            </div>

            {/* Mobile collapsible Table of Contents */}
            <TableOfContents content={post.content} isMobile />

            {/* Markdown Content */}
            <MarkdownRenderer content={post.content} />

            {/* Tags */}
            {post.tags.length > 0 && (
              <div className="flex flex-wrap items-center gap-2 mt-8 pt-4 border-t border-[#ece8e3]">
                <span className="text-xs text-[#777777] flex items-center gap-1 font-mono">
                  <Tag className="w-3 h-3 text-[#8b4513]" /> Tags:
                </span>
                {post.tags.map((tag) => (
                  <Link
                    key={tag}
                    href={`/tags/${tag}`}
                    className="text-[11px] font-mono px-2 py-0.5 rounded border border-[#e2ddd6] text-[#666666] hover:text-[#8b4513] hover:border-[#8b4513]/40 transition-colors bg-[#faf8f5]"
                  >
                    #{tag}
                  </Link>
                ))}
              </div>
            )}

            {/* Previous & Next Article Navigation */}
            {(prev || next) && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-6 pt-5 border-t border-[#ece8e3]">
                {prev ? (
                  <Link
                    href={`/blog/${prev.slug}`}
                    className="group p-3.5 rounded-lg border border-[#e6e1da] bg-[#faf8f5] hover:border-[#8b4513] hover:shadow-[0_2px_8px_rgba(139,69,19,0.04)] transition-all"
                  >
                    <span className="text-[10px] text-[#888888] flex items-center gap-1 mb-1 font-mono uppercase tracking-wider">
                      <ArrowLeft className="w-3 h-3 text-[#8b4513] group-hover:-translate-x-1 transition-transform" />{" "}
                      Previous Article
                    </span>
                    <span className="text-xs sm:text-[13px] font-bold font-mono text-[#222222] group-hover:text-[#8b4513] transition-colors line-clamp-1">
                      {prev.title}
                    </span>
                  </Link>
                ) : (
                  <div className="hidden sm:block" />
                )}

                {next && (
                  <Link
                    href={`/blog/${next.slug}`}
                    className="group p-3.5 rounded-lg border border-[#e6e1da] bg-[#faf8f5] hover:border-[#8b4513] hover:shadow-[0_2px_8px_rgba(139,69,19,0.04)] transition-all text-left sm:text-right"
                  >
                    <span className="text-[10px] text-[#888888] flex items-center sm:justify-end gap-1 mb-1 font-mono uppercase tracking-wider">
                      Next Article{" "}
                      <ArrowRight className="w-3 h-3 text-[#8b4513] group-hover:translate-x-1 transition-transform" />
                    </span>
                    <span className="text-xs sm:text-[13px] font-bold font-mono text-[#222222] group-hover:text-[#8b4513] transition-colors line-clamp-1">
                      {next.title}
                    </span>
                  </Link>
                )}
              </div>
            )}

            {/* Related posts */}
            {related.length > 0 && (
              <div className="mt-10 pt-6 border-t border-[#ece8e3]">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-base sm:text-lg font-bold font-mono text-[#8b4513]">
                    <span className="text-[#888888]">&gt;</span> Related Articles
                  </h2>
                  <Link
                    href="/blog"
                    className="text-xs text-[#8b4513] hover:underline font-mono"
                  >
                    View All &gt;
                  </Link>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {related.map((p, i) => (
                    <BlogCard key={p.slug} post={p} index={i} />
                  ))}
                </div>
              </div>
            )}
          </article>

          {/* Sticky Desktop Table of Contents */}
          <aside className="hidden xl:block">
            <TableOfContents content={post.content} />
          </aside>
        </div>
      </div>
    </>
  );
}
