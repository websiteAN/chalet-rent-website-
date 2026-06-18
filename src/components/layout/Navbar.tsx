"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Mountain } from "lucide-react";
import { Container } from "@/components/ui/Container";

const navItems = [
  { href: "/chalets", label: "Chalets" },
  { href: "/gallery", label: "Gallery" },
  { href: "/packages", label: "Packages" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 60);
      const bar = document.getElementById("scroll-progress");
      if (bar) {
        const total = document.documentElement.scrollHeight - window.innerHeight;
        bar.style.width = total > 0 ? `${(window.scrollY / total) * 100}%` : "0%";
      }
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <motion.header
        className={[
          "fixed top-0 left-0 right-0 z-50 transition-all duration-500",
          scrolled
            ? "bg-soft-white/95 [backdrop-filter:blur(12px)] shadow-sm border-b border-surface-variant"
            : "bg-transparent",
        ].join(" ")}
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      >
        <Container className="flex h-20 items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 group" aria-label="Peak Chalet home">
            <div className="w-9 h-9 rounded-lg bg-alpine-gold flex items-center justify-center shrink-0">
              <Mountain size={18} className="text-forest-deep" aria-hidden="true" />
            </div>
            <span
              className={[
                "font-display font-bold tracking-tight text-lg leading-none transition-colors duration-300",
                scrolled ? "text-forest-deep" : "text-soft-white",
              ].join(" ")}
            >
              Peak Chalet
            </span>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-7" aria-label="Main navigation">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={[
                  "text-sm font-medium tracking-wide transition-colors duration-200 hover:text-alpine-gold",
                  scrolled ? "text-on-surface-variant" : "text-soft-white/90",
                ].join(" ")}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* CTA + burger */}
          <div className="flex items-center gap-3">
            <Link
              href="#booking"
              className="hidden md:inline-flex items-center gap-2 bg-alpine-gold text-forest-deep px-6 py-2.5 rounded-lg text-sm font-bold hover:brightness-105 active:scale-95 transition-all shadow-sm cursor-pointer"
            >
              Book Now
            </Link>
            <button
              className={[
                "md:hidden p-2 rounded-lg transition-colors cursor-pointer",
                scrolled
                  ? "text-forest-deep hover:bg-warm-cream"
                  : "text-soft-white hover:bg-white/10",
              ].join(" ")}
              onClick={() => setMenuOpen((v) => !v)}
              type="button"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen ? "true" : "false"}
            >
              {menuOpen ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}
            </button>
          </div>
        </Container>
      </motion.header>

      {/* Mobile drawer */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="fixed inset-0 z-40 bg-forest-deep flex flex-col items-center justify-center [backdrop-filter:blur(8px)]"
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.25 }}
          >
            <nav className="flex flex-col items-center gap-8" aria-label="Mobile navigation">
              {navItems.map((item, i) => (
                <motion.div
                  key={item.href}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.07 }}
                >
                  <Link
                    href={item.href}
                    className="font-display text-2xl font-semibold text-soft-white hover:text-alpine-gold transition-colors cursor-pointer"
                    onClick={() => setMenuOpen(false)}
                  >
                    {item.label}
                  </Link>
                </motion.div>
              ))}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.38 }}
              >
                <Link
                  href="#booking"
                  className="mt-4 bg-alpine-gold text-forest-deep px-8 py-3 rounded-lg font-bold text-lg cursor-pointer"
                  onClick={() => setMenuOpen(false)}
                >
                  Book Now
                </Link>
              </motion.div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
