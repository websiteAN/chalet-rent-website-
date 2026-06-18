"use client";

import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { Reveal } from "@/components/animations/Reveal";
import { Container } from "@/components/ui/Container";

const showcaseCards = [
  {
    title: "Luxury Interior",
    description: "Hand-selected furniture, stone floors, and floor-to-ceiling windows.",
    image: "/images/interior.png",
    alt: "Luxury chalet living room interior",
  },
  {
    title: "Outdoor Pool",
    description: "Heated infinity pool with an unobstructed mountain panorama.",
    image: "/images/pool.png",
    alt: "Private outdoor pool at the chalet",
  },
  {
    title: "Sunset Terrace",
    description: "Watch golden hour paint the peaks from your private terrace.",
    image: "/images/hero.png",
    alt: "Chalet terrace with sunset view",
  },
];

export function ScrollShowcase() {
  const sectionRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const cardY = useTransform(scrollYProgress, [0, 1], ["8%", "-8%"]);
  const cardScale = useTransform(scrollYProgress, [0, 0.5, 1], [0.96, 1, 0.96]);

  return (
    <section
      ref={sectionRef}
      className="py-28 bg-warm-cream overflow-hidden"
      aria-labelledby="showcase-heading"
    >
      <Container>
        {/* Intro text */}
        <div className="max-w-2xl mx-auto text-center mb-20">
          <Reveal>
            <p className="text-xs font-bold tracking-[0.22em] uppercase text-alpine-gold mb-4">
              The Experience
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <h2
              id="showcase-heading"
              className="font-display text-4xl md:text-5xl font-bold text-forest-deep leading-tight mb-5"
                          >
              Designed for unforgettable weekends
            </h2>
          </Reveal>
          <Reveal delay={0.2}>
            <p className="text-base text-on-surface-variant leading-relaxed">
              Family escapes, romantic retreats, and private mountain stays — every detail crafted for the moments that matter most.
            </p>
          </Reveal>
        </div>

        {/* 3D scroll cards */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-3 gap-6"
          style={{ y: cardY, scale: cardScale }}
        >
          {showcaseCards.map((card, i) => (
            <motion.div
              key={card.title}
              initial={{ opacity: 0, y: 40 + i * 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.85, delay: i * 0.15, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ y: -8, scale: 1.02 }}
              className="group relative rounded-2xl overflow-hidden cursor-pointer"
            >
              {/* Image */}
              <div className="relative h-72 overflow-hidden">
                <Image
                  src={card.image}
                  alt={card.alt}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-forest-deep/80 via-forest-deep/20 to-transparent" />
              </div>

              {/* Glass info panel */}
              <div className="absolute bottom-0 left-0 right-0 p-5 glass-card border-0 border-t border-white/10">
                <h3
                  className="font-display font-semibold text-lg text-forest-deep mb-1"
                                  >
                  {card.title}
                </h3>
                <p className="text-sm text-on-surface-variant leading-snug">{card.description}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </Container>
    </section>
  );
}
