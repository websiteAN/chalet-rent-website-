"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { useRef, useCallback } from "react";
import { Star, BedDouble, Bath, Users, MapPin, ArrowRight } from "lucide-react";
import { featuredChalets } from "@/data/chalets";
import type { Chalet } from "@/types/chalet";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/animations/Reveal";

function ChaletCard({ chalet, index }: { chalet: Chalet; index: number }) {
  const cardRef = useRef<HTMLDivElement>(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const springX = useSpring(mouseX, { stiffness: 150, damping: 20 });
  const springY = useSpring(mouseY, { stiffness: 150, damping: 20 });
  const rotateX = useTransform(springY, [-0.5, 0.5], [5, -5]);
  const rotateY = useTransform(springX, [-0.5, 0.5], [-5, 5]);

  const onMouseMove = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      const el = cardRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
      mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
    },
    [mouseX, mouseY],
  );

  const onMouseLeave = useCallback(() => {
    mouseX.set(0);
    mouseY.set(0);
  }, [mouseX, mouseY]);

  return (
    <motion.div
      className="horizontal-scroll-item w-[320px] md:w-[380px] shrink-0 [perspective:1000px]"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.75, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
    >
      <motion.article
        ref={cardRef}
        onMouseMove={onMouseMove}
        onMouseLeave={onMouseLeave}
        style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
        className="group bg-soft-white rounded-2xl overflow-hidden ambient-shadow shine-card cursor-pointer"
      >
        {/* Image */}
        <div className="relative h-56 overflow-hidden">
          <Image
            src={chalet.image}
            alt={`${chalet.name} — ${chalet.location}`}
            fill
            sizes="(max-width: 768px) 320px, 380px"
            className="object-cover transition-transform duration-700 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-forest-deep/55 to-transparent" />

          {/* Badge */}
          {chalet.badge && (
            <div className="absolute top-4 left-4 bg-alpine-gold text-forest-deep text-[10px] font-bold tracking-[0.15em] uppercase px-3 py-1.5 rounded-md shadow-sm">
              {chalet.badge}
            </div>
          )}

          {/* Rating chip */}
          <div className="absolute top-4 right-4 glass-card flex items-center gap-1 px-2.5 py-1.5 rounded-md">
            <Star size={11} className="text-alpine-gold fill-alpine-gold" aria-hidden="true" />
            <span className="text-xs font-bold text-on-surface">{chalet.rating}</span>
            <span className="text-xs text-on-surface-variant">({chalet.reviewCount})</span>
          </div>

          {/* Location overlay */}
          <div className="absolute bottom-4 left-4 flex items-center gap-1.5 text-soft-white/90">
            <MapPin size={11} className="text-alpine-gold" aria-hidden="true" />
            <span className="text-xs font-medium">{chalet.location}</span>
          </div>
        </div>

        {/* Content */}
        <div className="p-6">
          <h3 className="font-display font-semibold text-xl text-forest-deep leading-tight mb-3">
            {chalet.name}
          </h3>

          <div className="flex items-center gap-4 text-xs text-on-surface-variant mb-5">
            <span className="flex items-center gap-1.5">
              <Users size={12} aria-hidden="true" /> {chalet.guests} guests
            </span>
            <span className="flex items-center gap-1.5">
              <BedDouble size={12} aria-hidden="true" /> {chalet.bedrooms} beds
            </span>
            <span className="flex items-center gap-1.5">
              <Bath size={12} aria-hidden="true" /> {chalet.bathrooms} baths
            </span>
          </div>

          <div className="flex items-center justify-between pt-4 border-t border-surface-variant">
            <div>
              <span className="text-xl font-bold text-alpine-gold">${chalet.pricePerNight}</span>
              <span className="text-xs text-on-surface-variant ml-1">/ night</span>
            </div>
            <Link
              href={`/chalets/${chalet.slug}`}
              className="bg-forest-deep text-soft-white text-xs font-bold px-4 py-2.5 rounded-lg hover:bg-forest-mid transition-colors cursor-pointer inline-flex items-center gap-1.5 group/btn"
            >
              View Details
              <ArrowRight
                size={12}
                className="transition-transform group-hover/btn:translate-x-0.5"
                aria-hidden="true"
              />
            </Link>
          </div>
        </div>
      </motion.article>
    </motion.div>
  );
}

export function FeaturedChalets() {
  const trackRef = useRef<HTMLDivElement>(null);

  const scrollLeft = useCallback(() => {
    trackRef.current?.scrollBy({ left: -400, behavior: "smooth" });
  }, []);

  const scrollRight = useCallback(() => {
    trackRef.current?.scrollBy({ left: 400, behavior: "smooth" });
  }, []);

  return (
    <section className="py-28 overflow-hidden" aria-labelledby="chalets-heading">
      <Container>
        {/* Header row */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div className="max-w-xl">
            <Reveal>
              <p className="text-xs font-bold tracking-[0.22em] uppercase text-alpine-gold mb-3">
                Our Collection
              </p>
            </Reveal>
            <div className="h-0.5 w-14 bg-alpine-gold mb-4" aria-hidden="true" />
            <Reveal delay={0.1}>
              <h2
                id="chalets-heading"
                className="font-display text-4xl md:text-5xl font-bold text-forest-deep leading-tight"
              >
                Discover Your Perfect<br />Mountain Escape
              </h2>
            </Reveal>
          </div>

          <Reveal direction="right">
            <div className="flex items-center gap-4">
              {/* Scroll nav buttons */}
              <div className="hidden md:flex gap-2">
                <button
                  type="button"
                  onClick={scrollLeft}
                  aria-label="Scroll left"
                  className="w-10 h-10 rounded-full border border-surface-variant flex items-center justify-center hover:border-alpine-gold hover:text-alpine-gold transition-all cursor-pointer"
                >
                  ←
                </button>
                <button
                  type="button"
                  onClick={scrollRight}
                  aria-label="Scroll right"
                  className="w-10 h-10 rounded-full border border-surface-variant flex items-center justify-center hover:border-alpine-gold hover:text-alpine-gold transition-all cursor-pointer"
                >
                  →
                </button>
              </div>
              <Link
                href="/chalets"
                className="inline-flex items-center gap-2 text-forest-deep font-bold text-sm hover:text-alpine-gold transition-colors group cursor-pointer"
              >
                Browse All
                <span className="group-hover:translate-x-1 transition-transform inline-block">→</span>
              </Link>
            </div>
          </Reveal>
        </div>
      </Container>

      {/* Horizontal scroll track — bleeds past container */}
      <div
        ref={trackRef}
        className="horizontal-scroll-container flex gap-6 px-4 md:px-8 lg:px-[max(2rem,calc((100vw-1280px)/2+2rem))] pb-4"
      >
        {featuredChalets.map((chalet, i) => (
          <ChaletCard key={chalet.id} chalet={chalet} index={i} />
        ))}

        {/* "See all" end card */}
        <div className="horizontal-scroll-item w-[220px] shrink-0 flex items-center justify-center">
          <Link
            href="/chalets"
            className="flex flex-col items-center gap-4 text-on-surface-variant hover:text-alpine-gold transition-colors group cursor-pointer"
          >
            <div className="w-14 h-14 rounded-full border-2 border-dashed border-surface-variant group-hover:border-alpine-gold transition-colors flex items-center justify-center">
              <ArrowRight size={20} aria-hidden="true" />
            </div>
            <span className="text-xs font-bold tracking-wide text-center">
              See All<br />Properties
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
}
