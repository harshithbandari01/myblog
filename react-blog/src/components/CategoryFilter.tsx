"use client";
import Link from "next/link";

interface Props {
  categories: { name: string; count: number }[];
  active?: string;
}

export default function CategoryFilter({ categories, active }: Props) {
  return (
    <div className="flex flex-wrap gap-2 font-mono">
      <Link
        href="/blog"
        className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-all duration-200 ${
          !active
            ? "bg-[#8b451315] border-[#8b4513] text-[#8b4513] font-bold"
            : "border-[var(--border)] bg-[var(--card)] text-[var(--muted)] hover:border-[#8b4513] hover:text-[#8b4513]"
        }`}
      >
        All ({categories.reduce((s, c) => s + c.count, 0)})
      </Link>
      {categories.map(({ name, count }) => {
        const slug = name.toLowerCase().replace(/\s+/g, "-");
        const isActive = active === slug;
        return (
          <Link
            key={name}
            href={`/categories/${slug}`}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-all duration-200 ${
              isActive
                ? "bg-[#8b451315] border-[#8b4513] text-[#8b4513] font-bold"
                : "border-[var(--border)] bg-[var(--card)] text-[var(--muted)] hover:border-[#8b4513] hover:text-[#8b4513]"
            }`}
          >
            {name} ({count})
          </Link>
        );
      })}
    </div>
  );
}
