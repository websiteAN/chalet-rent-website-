import Link from "next/link";
import { Mountain, Globe, Share2, Rss } from "lucide-react";
import { Container } from "@/components/ui/Container";

const estates = ["Cedar View Chalet", "Sunset Mountain Villa", "Pine Luxury Chalet", "Alpine Reserve"];
const company = [
  { label: "About", href: "/about" },
  { label: "Sustainability", href: "#" },
  { label: "Careers", href: "#" },
  { label: "Press", href: "#" },
];
const support = [
  { label: "Privacy Policy", href: "#" },
  { label: "Terms of Service", href: "#" },
  { label: "Contact", href: "/contact" },
  { label: "FAQ", href: "#" },
];

export function Footer() {
  return (
    <footer className="bg-forest-deep text-warm-cream">
      <Container className="pt-20 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 pb-14 border-b border-white/10">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-9 h-9 rounded-lg bg-alpine-gold flex items-center justify-center shrink-0">
                <Mountain size={18} className="text-forest-deep" aria-hidden="true" />
              </div>
              <span
                className="font-display font-bold text-lg text-alpine-gold tracking-tight"
              >
                Peak Chalet
              </span>
            </div>
            <p className="text-warm-cream/60 text-sm leading-relaxed mb-6 max-w-xs">
              Redefining mountain luxury through exceptional design, hand-curated details, and unparalleled alpine privacy.
            </p>
            <div className="flex gap-3">
              {[
                { icon: Globe,  label: "Website" },
                { icon: Share2, label: "Share" },
                { icon: Rss,    label: "Feed" },
              ].map(({ icon: Icon, label }) => (
                <a
                  key={label}
                  href="#"
                  aria-label={label}
                  className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center hover:border-alpine-gold hover:text-alpine-gold transition-all duration-300 cursor-pointer"
                >
                  <Icon size={16} aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>

          {/* Estates */}
          <div>
            <h5 className="font-bold text-soft-white mb-4 text-sm uppercase tracking-widest">
              The Estates
            </h5>
            <ul className="flex flex-col gap-3">
              {estates.map((name) => (
                <li key={name}>
                  <Link
                    href="/chalets"
                    className="text-warm-cream/65 text-sm hover:text-alpine-gold transition-colors cursor-pointer"
                  >
                    {name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h5 className="font-bold text-soft-white mb-4 text-sm uppercase tracking-widest">
              Company
            </h5>
            <ul className="flex flex-col gap-3">
              {company.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="text-warm-cream/65 text-sm hover:text-alpine-gold transition-colors cursor-pointer"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Support */}
          <div>
            <h5 className="font-bold text-soft-white mb-4 text-sm uppercase tracking-widest">
              Support
            </h5>
            <ul className="flex flex-col gap-3">
              {support.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="text-warm-cream/65 text-sm hover:text-alpine-gold transition-colors cursor-pointer"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
            <div className="mt-8 space-y-2 text-sm text-warm-cream/60">
              <p>concierge@peakchalet.com</p>
              <p>+41 55 890 1234</p>
            </div>
          </div>
        </div>

        <div className="flex flex-col md:flex-row items-center justify-between gap-4 pt-8 text-xs text-warm-cream/40">
          <p>© {new Date().getFullYear()} Peak Chalet Rentals. All rights reserved.</p>
          <p>Designed for the mountains. Built for memories.</p>
        </div>
      </Container>
    </footer>
  );
}
