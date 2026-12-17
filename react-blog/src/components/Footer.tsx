import Link from "next/link";
import { Github, Linkedin } from "lucide-react";
import ProfileAvatar from "@/components/ProfileAvatar";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="mt-20 relative bg-[var(--bg)] border-t border-[var(--border)] font-mono">
      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-10">
          {/* Author / Publication Identity */}
          <div>
            <div className="flex items-center gap-2.5 mb-3">
              <ProfileAvatar size="sm" />
              <span className="font-bold text-sm text-[var(--text)]">
                HARSHITH BANDARI
              </span>
            </div>
            <p className="text-xs leading-relaxed text-[var(--muted)] max-w-sm">
              Computer Science undergraduate exploring cybersecurity, network security, web application exploitation, and defensive systems engineering.
            </p>
          </div>

          {/* Navigation Links */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider mb-3 text-[#8b4513]">
              Publication Index
            </h3>
            <ul className="space-y-2 text-xs text-[var(--muted)]">
              {[
                ["Home", "/"],
                ["All Articles", "/blog"],
                ["Categories", "/categories"],
                ["Tags Index", "/tags"],
                ["About Publication", "/about"],
              ].map(([label, href]) => (
                <li key={href}>
                  <Link
                    href={href}
                    className="hover:text-[#8b4513] transition-colors"
                  >
                    &gt; {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* External Profiles */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider mb-3 text-[#8b4513]">
              Connect
            </h3>
            <div className="flex gap-2.5">
              <a
                href="https://github.com/harshithbandari01"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded border border-[var(--border)] bg-[var(--card)] text-[var(--muted)] hover:text-[#8b4513] hover:border-[#8b4513] transition-colors"
                aria-label="GitHub Profile"
              >
                <Github className="w-4 h-4" />
              </a>
              <a
                href="https://www.linkedin.com/in/bandari-harshith"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded border border-[var(--border)] bg-[var(--card)] text-[var(--muted)] hover:text-[#8b4513] hover:border-[#8b4513] transition-colors"
                aria-label="LinkedIn Profile"
              >
                <Linkedin className="w-4 h-4" />
              </a>
            </div>
            <p className="text-[11px] text-[var(--muted-dim)] mt-3 leading-relaxed">
              Open source blog repository hosted on GitHub Pages.
            </p>
          </div>
        </div>

        {/* Bottom divider row */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 border-t border-[var(--border)] text-xs text-[var(--muted-dim)]">
          <p>
            © {year} Harshith Bandari. All technical writeups preserved.
          </p>
          <p>
            Static Technical Publication • Built with Next.js &amp; Tailwind CSS
          </p>
        </div>
      </div>
    </footer>
  );
}
