import { getAllTags, getPostsByTag } from "@/lib/posts";
import BlogCard from "@/components/BlogCard";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";

interface Props {
  params: { tag: string };
}

export async function generateStaticParams() {
  return getAllTags().map(({ name }) => ({ tag: name }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const title = `#${params.tag} Articles | Harshith Bandari`;
  const description = `Cybersecurity articles and writeups tagged with #${params.tag}`;
  const canonicalUrl = `https://harshithbandari01.github.io/myblog/tags/${params.tag}/`;

  return {
    title,
    description,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title,
      description,
      url: canonicalUrl,
    },
  };
}

export default function TagPage({ params }: Props) {
  const posts = getPostsByTag(params.tag);
  const allTags = getAllTags();

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 py-24">
      <h1 className="text-3xl font-bold text-[#8b4513] mb-2">#{params.tag}</h1>
      <p className="text-[var(--muted)] text-sm mb-8">
        {posts.length} post{posts.length !== 1 ? "s" : ""}
      </p>

      {/* All tags cloud */}
      <div className="flex flex-wrap gap-2 mb-10 p-4 border border-[rgba(139,69,19,0.15)] rounded-lg bg-[var(--card)]">
        {allTags.map(({ name, count }) => (
          <Link
            key={name}
            href={`/tags/${name}`}
            className={`text-xs px-2 py-1 rounded border transition-colors ${
              name === params.tag
                ? "border-[#8b4513] text-[#8b4513] bg-[#8b451315]"
                : "border-[rgba(139,69,19,0.15)] text-[var(--muted-dim)] hover:text-[#8b4513] hover:border-[#8b451333]"
            }`}
          >
            #{name} ({count})
          </Link>
        ))}
      </div>

      {posts.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {posts.map((post, i) => (
            <BlogCard key={post.slug} post={post} index={i} />
          ))}
        </div>
      ) : (
        <div className="text-center py-20 text-[var(--muted-dim)]">
          No posts with this tag.
        </div>
      )}
    </div>
  );
}
