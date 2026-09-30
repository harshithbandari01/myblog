import Link from "next/link";
import { Github, Linkedin, Shield, Terminal } from "lucide-react";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer
      className="mt-16 relative overflow-hidden bg-white border-t border-[#e0e0e0]"
    >
      <div className="max-w-7xl mx-auto px-6 py-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <Shield className="w-5 h-5 text-[#8b4513]" />
              <span className="font-bold text-[#8b4513]">
                H45H_G4L4XY
              </span>
            </div>
            <p className="text-sm leading-relaxed text-[#666666]">
              Cybersecurity Researcher | SOC Analyst | CTF Player.
              <br />
              Breaking things to understand how to protect them.
            </p>
          </div>

          {/* Links */}
          <div>
            <h3 className="text-sm font-semibold mb-3 text-[#8b4513]">
              Navigation
            </h3>
            <ul className="space-y-2 text-sm text-[#666666]">
              {[
                ["Home", "/"],
                ["Blog", "/blog"],
                ["CTF Writeups", "/categories/picoctf"],
                ["SOC Learning", "/categories/soc"],
                ["About", "/about"],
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

          {/* Social */}
          <div>
            <h3 className="text-sm font-semibold mb-3 text-[#8b4513]">
              Connect
            </h3>
            <div className="flex gap-3">
              <a
                href="https://github.com/harshithbandari01"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-lg border border-[#e0e0e0] text-[#666666] hover:text-[#8b4513] hover:border-[#8b451333] transition-all"
              >
                <Github className="w-4 h-4" />
              </a>
              <a
                href="https://www.linkedin.com/in/bandari-harshith"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-lg border border-[#e0e0e0] text-[#666666] hover:text-[#8b4513] hover:border-[#8b451333] transition-all"
              >
                <Linkedin className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>

        <div className="pt-6 flex flex-col md:flex-row items-center justify-between gap-3 border-t border-[#e0e0e0]">
          <p className="text-xs font-mono text-[#999999]">
            © {year} HARSHITH (H45H G4L4XY). All rights reserved.
          </p>
          <div className="flex items-center gap-2 text-xs font-mono text-[#999999]">
            <Terminal className="w-3 h-3 text-[#8b4513]" />
            <span>Built with Next.js + ❤️ + caffeine</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
