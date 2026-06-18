"use client";

import React from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/animations/Reveal";

const floatingLabels = [
  { text: "Private Pool",      top: "12%",  left: "-10%", delay: 0.1 },
  { text: "Mountain View",     top: "8%",   right: "-8%", delay: 0.22 },
  { text: "Luxury Interior",   top: "42%",  left: "-14%", delay: 0.35 },
  { text: "Event Ready",       top: "38%",  right: "-12%", delay: 0.47 },
  { text: "Family Friendly",   bottom: "15%", left: "-8%", delay: 0.58 },
  { text: "Concierge Service", bottom: "12%", right: "-6%", delay: 0.7 },
];

export function SignatureExperience() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const imageScale = useTransform(scrollYProgress, [0, 0.4, 1], [0.88, 1, 1.04]);
  const imageY     = useTransform(scrollYProgress, [0, 1], ["6%", "-6%"]);

  return (
    <section
      ref={sectionRef}
      className="relative py-32 overflow-hidden bg-forest-deep section-glow"
      aria-labelledby="signature-heading"
    >
      {/* Background gradient glow */}
      <div className="signature-section-bg absolute inset-0 pointer-events-none" aria-hidden="true" />

      <Container>
        {/* Section header */}
        <div className="text-center mb-20">
          <Reveal>
            <p className="text-xs font-bold tracking-[0.28em] uppercase text-alpine-gold mb-4">
              The Signature Stay
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <h2
              id="signature-heading"
              className="font-display text-4xl sm:text-5xl md:text-6xl font-bold text-soft-white leading-tight"
            >
              Everything You Need,<br />
              <span className="text-alpine-gold">Nothing You Don&apos;t</span>
            </h2>
          </Reveal>
          <Reveal delay={0.2}>
            <p className="text-warm-cream/60 text-base max-w-xl mx-auto mt-5 leading-relaxed">
              Every detail of your stay is considered. From sunrise views to sunset fires — an experience curated for you.
            </p>
          </Reveal>
        </div>

        {/* Central card with floating labels */}
        <div className="relative max-w-2xl mx-auto">
          {/* Floating labels — desktop only */}
          <div className="hidden lg:block" aria-hidden="true">
            {floatingLabels.map((label) => (
              <motion.div
                key={label.text}
                className="floating-label floating-label-pos"
                style={
                  {
                    "--fl-top":    label.top    ?? "auto",
                    "--fl-left":   label.left   ?? "auto",
                    "--fl-right":  label.right  ?? "auto",
                    "--fl-bottom": label.bottom ?? "auto",
                  } as React.CSSProperties
                }
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{
                  duration: 0.6,
                  delay: label.delay,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                <span className="inline-block w-1.5 h-1.5 rounded-full bg-alpine-gold mr-2 align-middle" />
                {label.text}
              </motion.div>
            ))}
          </div>

          {/* Main image card */}
          <motion.div
            className="relative w-full aspect-[3/4] rounded-3xl overflow-hidden ambient-shadow shine-card [perspective:800px]"
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          >
            <motion.div
              className="absolute inset-0"
              style={{ scale: imageScale, y: imageY }}
            >
              <Image
                src="/images/pool.png"
                alt="Signature chalet pool with mountain view"
                fill
                sizes="(max-width: 1024px) 100vw, 672px"
                className="object-cover"
              />
            </motion.div>

            {/* Gradient overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-forest-deep/80 via-forest-deep/10 to-transparent" />

            {/* Bottom info panel */}
            <div className="absolute bottom-0 left-0 right-0 p-6">
              <div className="glass-dark rounded-2xl p-4">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <p className="font-display font-semibold text-soft-white text-lg">
                      Sunset Mountain Villa
                    </p>
                    <p className="text-warm-cream/50 text-xs mt-0.5">
                      Verbier, Switzerland · Up to 10 guests
                    </p>
                  </div>
                  <div className="text-right shrink-0">
                    <p className="text-alpine-gold font-bold text-xl">$520</p>
                    <p className="text-warm-cream/40 text-xs">/night</p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Mobile labels — list form */}
          <div className="lg:hidden mt-8 grid grid-cols-2 gap-3">
            {floatingLabels.map((label) => (
              <div
                key={label.text}
                className="flex items-center gap-2 text-warm-cream/70 text-xs font-bold tracking-wide uppercase"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-alpine-gold shrink-0" aria-hidden="true" />
                {label.text}
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
