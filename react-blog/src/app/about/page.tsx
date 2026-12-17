import type { Metadata } from "next";
import Link from "next/link";
import { Shield, Terminal, BookOpen, Flag, Network, Cpu, ArrowRight, ExternalLink } from "lucide-react";
import ProfileAvatar from "@/components/ProfileAvatar";

export const metadata: Metadata = {
  title: "About | Harshith Bandari",
  description:
    "About Harshith Bandari and this technical cybersecurity blog covering web application security, SOC concepts, network traffic analysis, and CTF writeups.",
  alternates: {
    canonical: "https://harshithbandari01.github.io/myblog/about/",
  },
};

const TOPICS = [
  {
    title: "SOC Operations & Blue Team",
    icon: Shield,
    desc: "Hands-on log analysis, SIEM configurations (Splunk, ELK), digital forensics and incident response (DFIR), and threat hunting workflows.",
  },
  {
    title: "CTF Writeups & Exploit Analysis",
    icon: Flag,
    desc: "Detailed challenge breakdowns covering PicoCTF, web application exploitation, modern and classical cryptography, and steganography.",
  },
  {
    title: "Computer Networking & Packet Analysis",
    icon: Network,
    desc: "TCP/IP protocol behavior, Wireshark packet captures, Nmap reconnaissance, network topology security, and traffic inspection.",
  },
  {
    title: "Linux & System Administration",
    icon: Terminal,
    desc: "Linux internals, security hardening, Bash shell scripting, permission models, system monitoring, and command-line efficiency.",
  },
];

export default function AboutPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 md:px-6 lg:px-8 py-24">
      {/* Header */}
      <div className="text-center mb-16">
        <ProfileAvatar
          size="lg"
          className="mx-auto mb-6 border-[#8b4513] shadow-sm"
        />
        <div className="inline-flex items-center gap-1.5 text-xs px-3 py-1 rounded-full border mb-4 font-semibold uppercase tracking-wider text-[#8b4513] border-[#8b451344] bg-[#8b451311]">
          Publication Information
        </div>
        <h1 className="text-4xl md:text-5xl font-bold text-[#333333] mb-3 font-mono">
          HARSHITH BANDARI
        </h1>
        <p className="text-[#8b4513] text-sm font-mono mb-2 font-medium">
          Cybersecurity &amp; Technical Publication • H45H G4L4XY
        </p>
        <p className="text-[var(--text-muted)] text-sm md:text-base max-w-xl mx-auto leading-relaxed font-mono">
          A dedicated technical publication documenting practical cybersecurity research, system internals, and offensive-defensive knowledge.
        </p>
      </div>

      {/* Mission & Purpose */}
      <section className="mb-12 border border-[rgba(139,69,19,0.2)] rounded-lg p-6 md:p-8 bg-[var(--card)]">
        <div className="flex items-center gap-2 mb-4 text-[#8b4513]">
          <BookOpen className="w-5 h-5" />
          <h2 className="text-xl font-bold">Mission &amp; Focus</h2>
        </div>
        <div className="space-y-4 text-[var(--text)] leading-relaxed text-sm">
          <p>
            <strong className="text-[#8b4513]">H45H G4L4XY</strong> is an open-access cybersecurity publication and knowledge repository. The core objective is to demystify digital security through reproducible, step-by-step documentation of challenges, attacks, and defense architectures.
          </p>
          <p>
            True security competence requires understanding both sides of the coin: examining vulnerabilities from an attacker&apos;s mindset in order to architect resilient defensive controls. Every article published here focuses on root-cause analysis, practical utility, and clear technical explanation without unnecessary fluff.
          </p>
        </div>
      </section>

      {/* Coverage Pillars */}
      <section className="mb-12">
        <h2 className="text-2xl font-bold text-[#8b4513] mb-6 flex items-center gap-2">
          <Cpu className="w-5 h-5" /> Publication Coverage
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {TOPICS.map(({ title, icon: Icon, desc }) => (
            <div
              key={title}
              className="p-5 rounded-lg border border-[var(--border)] bg-[var(--card)] hover:border-[#8b451344] transition-all"
            >
              <div className="flex items-center gap-3 mb-2">
                <div className="p-2 rounded-md bg-[#8b451315] text-[#8b4513]">
                  <Icon className="w-4 h-4" />
                </div>
                <h3 className="font-bold text-sm text-[var(--text)]">
                  {title}
                </h3>
              </div>
              <p className="text-xs text-[var(--muted)] leading-relaxed">
                {desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Editorial Methodology */}
      <section className="mb-12 border border-[var(--border)] rounded-lg p-6 bg-[var(--bg-alt)]">
        <h2 className="text-lg font-bold text-[#8b4513] mb-3">
          Editorial &amp; Research Philosophy
        </h2>
        <ul className="space-y-2.5 text-xs text-[var(--text)] leading-relaxed">
          <li className="flex items-start gap-2">
            <span className="text-[#8b4513] font-bold">&gt;</span>
            <span><strong>Reproducible Labs:</strong> Code snippets, terminal commands, and scripts are provided with context so readers can replicate scenarios in their own home labs.</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-[#8b4513] font-bold">&gt;</span>
            <span><strong>Ethical Focus:</strong> All offensive techniques and CTF writeups are presented strictly for defensive education, vulnerability mitigation, and security research.</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-[#8b4513] font-bold">&gt;</span>
            <span><strong>Continuous Updates:</strong> Writeups are periodically reviewed and refined as tooling, standards, and challenge environments evolve.</span>
          </li>
        </ul>
      </section>

      {/* Author & Maintainer (Minimal author identity) */}
      <section className="mb-14 p-6 rounded-lg border border-[var(--border)] bg-[var(--card)] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
        <div className="flex items-start sm:items-center gap-4">
          <ProfileAvatar size="md" className="w-12 h-12 border-[#8b4513]/50" />
          <div>
            <h2 className="font-bold text-base text-[var(--text)] mb-1 font-mono">
              Maintained by <span className="text-[#8b4513]">Harshith Bandari</span>
            </h2>
            <p className="text-xs text-[var(--muted)] leading-relaxed max-w-md font-mono">
              Computer Science undergraduate writing under the handle <span className="text-[#8b4513]">H45H G4L4XY</span>. Documenting practical investigations, network analysis, and security tools.
            </p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <a
            href="https://github.com/harshithbandari01"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-xs font-medium px-4 py-2 rounded-lg border border-[var(--border)] bg-[var(--bg)] text-[var(--text)] hover:border-[#8b4513] hover:text-[#8b4513] transition-colors"
          >
            GitHub <ExternalLink className="w-3 h-3" />
          </a>
          <Link
            href="/blog"
            className="inline-flex items-center gap-1.5 text-xs font-bold px-4 py-2 rounded-lg border border-[#8b4513] bg-[#8b451315] text-[#8b4513] hover:bg-[#8b451325] transition-colors"
          >
            Browse Articles <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </section>
    </div>
  );
}
