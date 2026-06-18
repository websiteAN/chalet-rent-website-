"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Reveal } from "@/components/animations/Reveal";
import { Container } from "@/components/ui/Container";

export function HomeCTA() {
  return (
    <section className="relative py-32 overflow-hidden" aria-labelledby="cta-heading">
      {/* Background */}
      <div className="absolute inset-0" aria-hidden="true">
        <Image
          src="/images/pool.png"
          alt=""
          fill
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-forest-deep/82" />
      </div>

      {/* Glow accents */}
      <div
        className="absolute top-0 left-1/4 w-96 h-96 rounded-full bg-alpine-gold opacity-10 blur-3xl pointer-events-none"
        aria-hidden="true"
      />

      <Container className="relative z-10 text-center">
        <Reveal>
          <p className="text-xs font-bold tracking-[0.26em] uppercase text-alpine-gold mb-6">
            Reserve Your Stay
          </p>
        </Reveal>

        <Reveal delay={0.1}>
          <h2
            id="cta-heading"
            className="font-display text-4xl sm:text-5xl md:text-6xl font-bold text-soft-white leading-tight mb-6 max-w-3xl mx-auto"
          >
            Ready to Book Your Mountain Escape?
          </h2>
        </Reveal>

        <Reveal delay={0.2}>
          <p className="text-base text-warm-cream/75 max-w-xl mx-auto mb-10 leading-relaxed">
            Reserve your private chalet today and create unforgettable memories with the ones who matter most.
          </p>
        </Reveal>

        <Reveal delay={0.3}>
          <div className="flex flex-wrap justify-center gap-4">
            <motion.div whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}>
              <Link
                href="#booking"
                className="bg-alpine-gold text-forest-deep px-10 py-4 rounded-lg font-bold text-base shadow-lg hover:brightness-105 transition-all cursor-pointer inline-block"
              >
                Book Now
              </Link>
            </motion.div>
            <motion.div whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}>
              <Link
                href="/contact"
                className="border-2 border-soft-white/50 text-soft-white px-10 py-4 rounded-lg font-bold text-base hover:bg-white/10 transition-all cursor-pointer inline-block"
              >
                Contact Us
              </Link>
            </motion.div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
