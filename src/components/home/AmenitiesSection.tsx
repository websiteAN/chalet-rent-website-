"use client";

import { Waves, Flame, Mountain, Sofa, UtensilsCrossed, Wifi, ParkingCircle, Headphones } from "lucide-react";
import { amenities } from "@/data/amenities";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/animations/Reveal";
import { motion } from "framer-motion";

const iconMap: Record<string, React.ElementType> = {
  pool:      Waves,
  bbq:       Flame,
  terrace:   Mountain,
  fireplace: Sofa,
  kitchen:   UtensilsCrossed,
  wifi:      Wifi,
  parking:   ParkingCircle,
  support:   Headphones,
};

export function AmenitiesSection() {
  return (
    <section className="py-28 bg-warm-cream" aria-labelledby="amenities-heading">
      <Container>
        {/* Header */}
        <div className="text-center max-w-xl mx-auto mb-20">
          <Reveal>
            <p className="text-xs font-bold tracking-[0.22em] uppercase text-alpine-gold mb-4">
              The Stitch Peak Way
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <h2
              id="amenities-heading"
              className="font-display text-4xl md:text-5xl font-bold text-forest-deep leading-tight"
            >
              Everything You Need for a Perfect Stay
            </h2>
          </Reveal>
        </div>

        {/* Amenities grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6">
          {amenities.map((amenity, i) => {
            const Icon = iconMap[amenity.id] ?? Waves;
            return (
              <motion.div
                key={amenity.id}
                initial={{ opacity: 0, scale: 0.88 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.65, delay: i * 0.07, ease: [0.22, 1, 0.36, 1] }}
                className="glass-card rounded-2xl p-6 flex flex-col items-center text-center group hover:shadow-lg transition-shadow cursor-default"
              >
                <div className="w-16 h-16 rounded-full bg-warm-cream border border-surface-variant flex items-center justify-center mb-4 group-hover:bg-alpine-gold group-hover:border-alpine-gold transition-colors duration-300">
                  <Icon
                    size={24}
                    className="text-forest-deep group-hover:text-white transition-colors duration-300"
                    aria-hidden="true"
                  />
                </div>
                <h3 className="font-semibold text-forest-deep text-sm mb-2 leading-snug">
                  {amenity.name}
                </h3>
                <p className="text-xs text-on-surface-variant leading-relaxed">
                  {amenity.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
