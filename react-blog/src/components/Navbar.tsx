"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { NAV_ITEMS } from "@/lib/utils";
import ProfileAvatar from "@/components/ProfileAvatar";

function isNavActive(pathname: string | null, href: string): boolean {
  if (!pathname) return false;
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-200 ${
        scrolled
          ? "bg-white/95 backdrop-blur-md border-b border-[#e2ddd6] shadow-[0_1px_4px_rgba(0,0,0,0.03)]"
          : "bg-white/85 backdrop-blur-sm border-b border-[#ece7e1]"
      }`}
    >
      <nav
        aria-label="Primary navigation"
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between"
      >
        {/* Logo / Author Identity — clicking opens About profile page */}
        <Link
          href="/about"
          aria-label="About Harshith Bandari"
          title="About Harshith Bandari"
          className="flex items-center gap-3 group"
        >
          <ProfileAvatar
            size="md"
            className="group-hover:border-[#8b4513] transition-colors"
          />
          <div className="flex flex-col">
            <span className="text-[#222222] font-bold text-[13px] tracking-tight font-mono group-hover:text-[#8b4513] transition-colors leading-tight">
              HARSHITH BANDARI
            </span>
            <span className="text-[10px] text-[#777777] font-mono tracking-wide -mt-0.5">
              cybersecurity blog
            </span>
          </div>
        </Link>

        {/* Desktop Nav — clean editorial links with smooth sliding indicator */}
        <div className="hidden md:flex items-center gap-1">
          {NAV_ITEMS.map((item) => {
            const active = isNavActive(pathname, item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`relative px-3.5 py-2 rounded-md text-[13px] font-mono font-medium transition-colors duration-150 ${
                  active
                    ? "text-[#8b4513]"
                    : "text-[#555555] hover:text-[#8b4513] hover:bg-[#faf8f5]"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="navbar-active-bg"
                    transition={{ type: "spring", stiffness: 420, damping: 34 }}
                    className="absolute inset-0 rounded-md bg-[#8b4513]/[0.06] border border-[#8b4513]/15 z-0"
                  />
                )}
                <span className="relative z-10">{item.label}</span>
                {active && (
                  <motion.span
                    layoutId="navbar-active-line"
                    transition={{ type: "spring", stiffness: 420, damping: 34 }}
                    className="absolute left-3 right-3 bottom-1 h-[2px] rounded-full bg-[#8b4513] z-10"
                  />
                )}
              </Link>
            );
          })}
        </div>

        {/* Mobile hamburger */}
        <div className="md:hidden flex items-center gap-2">
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="p-2 rounded-md border border-[#e2ddd6] bg-[#faf8f5] text-[#8b4513] hover:bg-[#f5efe9] transition-colors touch-manipulation"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
          >
            {menuOpen ? (
              <X className="w-5 h-5" />
            ) : (
              <Menu className="w-5 h-5" />
            )}
          </button>
        </div>
      </nav>

      {/* Mobile menu — uses opacity+translateY (GPU composited).
          height:0→auto animations are unreliable on mobile Safari. */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            key="mobile-menu"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.16, ease: "easeOut" }}
            className="md:hidden border-b border-[#e2ddd6] bg-white/95 backdrop-blur-lg shadow-sm"
          >
            <div className="px-4 py-3 space-y-1">
              {NAV_ITEMS.map((item) => {
                const active = isNavActive(pathname, item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMenuOpen(false)}
                    className={`block px-3.5 py-2.5 rounded-md text-xs font-mono transition-colors touch-manipulation border-l-2 ${
                      active
                        ? "border-[#8b4513] text-[#8b4513] font-semibold bg-[#8b4513]/[0.06]"
                        : "border-transparent text-[#555555] hover:text-[#8b4513] hover:bg-[#faf8f5]"
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
