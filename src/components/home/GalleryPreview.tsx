"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { gallery } from "@/data/gallery";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/animations/Reveal";
import { Images } from "lucide-react";

export function GalleryPreview() {
  return (
    <section className="py-28 bg-forest-deep" aria-labelledby="gallery-heading">
      <Container>
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div>
            <Reveal>
              <p className="text-xs font-bold tracking-[0.22em] uppercase text-alpine-gold mb-4">
                Visual Journey
              </p>
            </Reveal>
            <Reveal delay={0.1}>
              <h2
                id="gallery-heading"
                className="font-display text-4xl md:text-5xl font-bold text-soft-white leading-tight"
              >
                Chalet Gallery
              </h2>
            </Reveal>
          </div>
          <Reveal direction="right">
            <p className="text-warm-cream/60 text-sm max-w-xs leading-relaxed">
              A glimpse inside our meticulously curated spaces and breathtaking alpine surroundings.
            </p>
          </Reveal>
        </div>

        {/* Masonry grid */}
        <div className="masonry-grid">
          {gallery.map((item, i) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.7, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
              className={[
                "relative group overflow-hidden rounded-2xl cursor-pointer",
                item.span === "tall"   ? "masonry-tall"  : "",
                item.span === "wide"   ? "masonry-wide"  : "",
              ].join(" ")}
            >
              <Image
                src={item.src}
                alt={item.alt}
                fill
                sizes="(max-width: 480px) 100vw, (max-width: 768px) 50vw, 33vw"
                className="object-cover transition-transform duration-700 group-hover:scale-108"
              />
              {/* Hover overlay */}
              <div className="absolute inset-0 bg-forest-deep/20 group-hover:bg-forest-deep/10 transition-colors" />
              <div className="absolute inset-0 bg-gradient-to-t from-forest-deep/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-5">
                <span className="text-xs font-bold tracking-[0.15em] uppercase text-soft-white">
                  {item.label}
                </span>
              </div>
            </motion.div>
          ))}

          {/* CTA tile */}
          <div className="masonry-wide relative rounded-2xl overflow-hidden bg-alpine-gold flex flex-col items-center justify-center p-10 text-center">
            <Images size={40} className="text-forest-deep mb-5" aria-hidden="true" />
            <h3 className="font-display font-bold text-2xl text-forest-deep mb-4">
              Discover the Details
            </h3>
            <Link
              href="/gallery"
              className="border-2 border-forest-deep text-forest-deep px-7 py-3 rounded-lg font-bold text-sm hover:bg-forest-deep hover:text-soft-white transition-all cursor-pointer"
            >
              View Full Gallery
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
}
