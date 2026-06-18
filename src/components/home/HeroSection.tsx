"use client";

import React from "react";
import Image from "next/image";
import {
  motion,
  useScroll,
  useTransform,
  useMotionValue,
  useSpring,
} from "framer-motion";
import { useRef, useCallback } from "react";
import { Waves, Mountain, Flame, Users, Star, MapPin } from "lucide-react";

const badges = [
  { icon: Waves,    label: "Private Pool" },
  { icon: Mountain, label: "Mountain View" },
  { icon: Flame,    label: "BBQ Area" },
  { icon: Users,    label: "Family Friendly" },
];

function MagneticButton({
  children,
  className,
  href,
}: {
  children: React.ReactNode;
  className: string;
  href: string;
}) {
  const ref = useRef<HTMLAnchorElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 300, damping: 20 });
  const springY = useSpring(y, { stiffness: 300, damping: 20 });

  const onMove = useCallback((e: React.MouseEvent<HTMLAnchorElement>) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    x.set((e.clientX - cx) * 0.35);
    y.set((e.clientY - cy) * 0.35);
  }, [x, y]);

  const onLeave = useCallback(() => {
    x.set(0);
    y.set(0);
  }, [x, y]);

  return (
    <motion.a
      ref={ref}
      href={href}
      className={className}
      style={{ x: springX, y: springY }}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      whileTap={{ scale: 0.96 }}
    >
      {children}
    </motion.a>
  );
}

export function HeroSection() {
  const containerRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const bgY        = useTransform(scrollYProgress, [0, 1], ["0%", "40%"]);
  const midLayerY  = useTransform(scrollYProgress, [0, 1], ["0%", "20%"]);
  const textY      = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const opacity    = useTransform(scrollYProgress, [0, 0.65], [1, 0]);
  const cardY      = useTransform(scrollYProgress, [0, 1], ["0%", "-12%"]);
  const cardOpacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  const wordReveal = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.08, delayChildren: 0.35 } },
  };
  const wordChild = {
    hidden:  { opacity: 0, y: 60, rotateX: -20 },
    visible: { opacity: 1, y: 0, rotateX: 0, transition: { duration: 0.85, ease: [0.22, 1, 0.36, 1] as const } },
  };

  return (
    <section
      ref={containerRef}
      className="relative h-screen min-h-[700px] w-full flex items-center justify-center overflow-hidden"
      aria-label="Hero"
    >
      {/* Layer 1 — deep parallax background */}
      <motion.div
        className="absolute inset-0 scale-115"
        style={{ y: bgY }}
        aria-hidden="true"
      >
        <Image
          src="/images/hero.png"
          alt="Luxury chalet in the mountains at sunset"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
      </motion.div>

      {/* Layer 2 — gradient overlay (mid parallax) */}
      <motion.div
        className="absolute inset-0"
        style={{ y: midLayerY }}
        aria-hidden="true"
      >
        <div className="absolute inset-0 bg-gradient-to-b from-forest-deep/75 via-forest-deep/25 to-soft-white" />
        <div className="absolute inset-0 bg-gradient-to-r from-forest-deep/40 via-transparent to-transparent" />
      </motion.div>

      {/* Ambient glow orb */}
      <div
        className="hero-glow-orb absolute top-1/3 left-1/2 -translate-x-1/2 w-[600px] h-[600px] rounded-full opacity-10 blur-3xl pulse-glow pointer-events-none"
        aria-hidden="true"
      />

      {/* Light beams */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
        {(["hero-beam-1", "hero-beam-2", "hero-beam-3"] as const).map((cls) => (
          <div key={cls} className={`light-beam ${cls} absolute top-0 w-px`} />
        ))}
      </div>

      {/* Hero content */}
      <motion.div
        className="relative z-10 text-center max-w-5xl mx-auto px-5 flex flex-col items-center"
        style={{ y: textY, opacity }}
      >
        {/* Eyebrow */}
        <motion.p
          initial={{ opacity: 0, y: 20, letterSpacing: "0.1em" }}
          animate={{ opacity: 1, y: 0, letterSpacing: "0.28em" }}
          transition={{ duration: 1, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="text-xs font-bold tracking-[0.28em] text-alpine-gold uppercase mb-6"
        >
          Exclusive Mountain Estates
        </motion.p>

        {/* Headline — word-by-word reveal */}
        <motion.h1
          variants={wordReveal}
          initial="hidden"
          animate="visible"
          className="font-display text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold text-soft-white leading-[1.05] tracking-tight mb-6 [perspective:800px]"
        >
          {["Escape", "to", "Your"].map((w) => (
            <motion.span key={w} variants={wordChild} className="inline-block mr-[0.3em]">
              {w}
            </motion.span>
          ))}
          <br />
          {["Private"].map((w) => (
            <motion.span key={w} variants={wordChild} className="inline-block mr-[0.3em]">
              {w}
            </motion.span>
          ))}
          <motion.span
            variants={wordChild}
            className="inline-block text-alpine-gold mr-[0.3em]"
          >
            Luxury
          </motion.span>
          {["Chalet"].map((w) => (
            <motion.span key={w} variants={wordChild} className="inline-block mr-[0.3em]">
              {w}
            </motion.span>
          ))}
        </motion.h1>

        {/* Subtitle — mask reveal */}
        <div className="overflow-hidden mb-10">
          <motion.p
            initial={{ y: "100%", opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.9, delay: 0.85, ease: [0.22, 1, 0.36, 1] }}
            className="text-base sm:text-lg text-soft-white/85 max-w-2xl mx-auto leading-relaxed"
          >
            Book a peaceful mountain getaway with premium comfort, privacy, and unforgettable views.
          </motion.p>
        </div>

        {/* CTA magnetic buttons */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.1, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-wrap justify-center gap-4 mb-16"
        >
          <MagneticButton
            href="#booking"
            className="bg-alpine-gold text-forest-deep px-8 py-4 rounded-lg font-bold text-base shadow-lg cursor-pointer inline-block hover:brightness-105 transition-all"
          >
            Book Your Stay
          </MagneticButton>
          <MagneticButton
            href="/chalets"
            className="border border-soft-white/40 text-soft-white px-8 py-4 rounded-lg font-bold text-base hover:bg-white/10 transition-all cursor-pointer [backdrop-filter:blur(8px)] inline-block"
          >
            Explore Chalets
          </MagneticButton>
        </motion.div>

        {/* Feature badges */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 1.35 }}
          className="flex flex-wrap justify-center gap-6 sm:gap-10"
        >
          {badges.map(({ icon: Icon, label }, i) => (
            <div
              key={label}
              className={[
                "flex items-center gap-2.5 text-soft-white/85",
                i % 2 === 0 ? "float-anim" : "float-anim-delay",
              ].join(" ")}
            >
              <Icon size={16} className="text-alpine-gold shrink-0" aria-hidden="true" />
              <span className="text-xs font-bold tracking-[0.15em] uppercase">{label}</span>
            </div>
          ))}
        </motion.div>
      </motion.div>

      {/* Floating 3D glass property card */}
      <motion.div
        className="absolute bottom-20 right-6 sm:right-12 lg:right-20 z-20 hidden sm:block"
        style={{ y: cardY, opacity: cardOpacity }}
        initial={{ opacity: 0, x: 40, scale: 0.9 }}
        animate={{ opacity: 1, x: 0, scale: 1 }}
        transition={{ duration: 1, delay: 1.5, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="glass-dark rounded-2xl p-4 w-56 ambient-shadow float-anim">
          <div className="relative w-full h-28 rounded-xl overflow-hidden mb-3">
            <Image
              src="/images/interior.png"
              alt="Cedar View Chalet interior"
              fill
              sizes="224px"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-forest-deep/40 to-transparent" />
          </div>
          <div className="flex items-start justify-between gap-2 mb-1">
            <p className="text-soft-white font-display font-semibold text-sm leading-tight">
              Cedar View Chalet
            </p>
          </div>
          <div className="flex items-center gap-1 mb-2">
            <MapPin size={10} className="text-alpine-gold shrink-0" aria-hidden="true" />
            <span className="text-warm-cream/60 text-[10px]">Jungfrau, Switzerland</span>
          </div>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1">
              <Star size={10} className="text-alpine-gold fill-alpine-gold" aria-hidden="true" />
              <span className="text-soft-white text-[11px] font-bold">4.9</span>
              <span className="text-warm-cream/40 text-[10px]">(142)</span>
            </div>
            <div>
              <span className="text-alpine-gold font-bold text-sm">$395</span>
              <span className="text-warm-cream/40 text-[10px] ml-0.5">/night</span>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Scroll indicator */}
      <div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2 text-soft-white/50"
        aria-hidden="true"
      >
        <span className="text-[9px] font-bold tracking-[0.25em] uppercase">Scroll</span>
        <div className="w-5 h-8 rounded-full border border-soft-white/30 flex items-start justify-center pt-1.5">
          <div className="w-1 h-1.5 rounded-full bg-soft-white/60 scroll-dot" />
        </div>
      </div>
    </section>
  );
}
