import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-4 text-center">
      <div className="border border-[#8b451333] rounded-lg p-10 bg-[var(--card)] max-w-md">
        <div className="text-[#8b4513] font-mono text-6xl font-bold mb-4">
          404
        </div>
        <div className="text-[var(--muted)] text-sm font-mono mb-6 space-y-1">
          <p>&gt; Page not found</p>
          <p>&gt; Target host unreachable</p>
          <p className="text-[#8b4513]">
            &gt; Redirecting to base...
            <span className="animate-[blink_1s_step-end_infinite]">█</span>
          </p>
        </div>
        <div className="flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/"
            className="inline-block px-5 py-2 bg-[#8b4513] text-white font-bold rounded-lg hover:bg-[#a0522d] transition-colors text-xs font-mono"
          >
            &gt; Return Home
          </Link>
          <Link
            href="/blog"
            className="inline-block px-5 py-2 border border-[#8b4513] text-[#8b4513] font-bold rounded-lg hover:bg-[#8b451315] transition-colors text-xs font-mono"
          >
            &gt; Browse Articles
          </Link>
        </div>
      </div>
    </div>
  );
}
