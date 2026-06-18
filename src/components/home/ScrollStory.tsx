"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { Search, Compass, CalendarCheck, Smile } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/animations/Reveal";

const steps = [
  {
    number: "01",
    icon: Search,
    title: "Choose",
    description:
      "Browse our hand-curated collection of mountain estates. Filter by guests, dates, and the views you dream of.",
  },
  {
    number: "02",
    icon: Compass,
    title: "Explore",
    description:
      "Dive deep into every detail — virtual tours, amenity lists, and honest reviews from guests who have lived it.",
  },
  {
    number: "03",
    icon: CalendarCheck,
    title: "Request",
    description:
      "Submit your booking with our effortless form. Our concierge team confirms within 24 hours and handles everything.",
  },
  {
    number: "04",
    icon: Smile,
    title: "Enjoy",
    description:
      "Arrive to a fully prepared chalet — stocked pantry, lit fireplace, and a personalized welcome from our team.",
  },
];

function StepCard({
  step,
  index,
}: {
  step: (typeof steps)[number];
  index: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.85", "start 0.35"],
  });

  const opacity = useTransform(scrollYProgress, [0, 1], [0, 1]);
  const x       = useTransform(scrollYProgress, [0, 1], [index % 2 === 0 ? -40 : 40, 0]);

  const Icon = step.icon;

  return (
    <motion.div
      ref={ref}
      style={{ opacity, x }}
      className={`flex gap-6 md:gap-10 items-start ${
        index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
      }`}
    >
      {/* Icon side */}
      <div className="shrink-0 flex flex-col items-center gap-3">
        <div className="w-14 h-14 rounded-2xl bg-alpine-gold/10 border border-alpine-gold/30 flex items-center justify-center">
          <Icon size={22} className="text-alpine-gold" aria-hidden="true" />
        </div>
        {index < steps.length - 1 && (
          <div className="w-px h-16 bg-gradient-to-b from-alpine-gold/30 to-transparent" aria-hidden="true" />
        )}
      </div>

      {/* Text side */}
      <div className="pb-10">
        <span className="text-[10px] font-bold tracking-[0.3em] text-alpine-gold/60 uppercase">
          Step {step.number}
        </span>
        <h3 className="font-display text-2xl md:text-3xl font-bold text-soft-white mt-1 mb-3">
          {step.title}
        </h3>
        <p className="text-warm-cream/60 text-base leading-relaxed max-w-sm">
          {step.description}
        </p>
      </div>
    </motion.div>
  );
}

export function ScrollStory() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const lineHeight = useTransform(scrollYProgress, [0.05, 0.9], ["0%", "100%"]);

  return (
    <section
      ref={sectionRef}
      className="relative py-32 bg-forest-deep overflow-hidden"
      aria-labelledby="scroll-story-heading"
    >
      {/* Subtle background particles */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        {(["story-beam-1", "story-beam-2", "story-beam-3", "story-beam-4", "story-beam-5"] as const).map((cls) => (
          <div key={cls} className={`light-beam ${cls} absolute top-0 w-px`} />
        ))}
      </div>

      <Container>
        <div className="text-center mb-20">
          <Reveal>
            <p className="text-xs font-bold tracking-[0.28em] uppercase text-alpine-gold mb-4">
              How It Works
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <h2
              id="scroll-story-heading"
              className="font-display text-4xl sm:text-5xl font-bold text-soft-white leading-tight"
            >
              Your Journey to the<br />
              <span className="text-alpine-gold">Perfect Mountain Stay</span>
            </h2>
          </Reveal>
        </div>

        {/* Steps with animated progress line */}
        <div className="relative max-w-2xl mx-auto">
          {/* Animated vertical line */}
          <div
            className="hidden md:block absolute left-7 top-0 bottom-0 w-px bg-white/5"
            aria-hidden="true"
          >
            <motion.div
              className="absolute top-0 left-0 w-full bg-gradient-to-b from-alpine-gold to-alpine-gold/20"
              style={{ height: lineHeight }}
            />
          </div>

          {steps.map((step, i) => (
            <StepCard key={step.number} step={step} index={i} />
          ))}
        </div>
      </Container>
    </section>
  );
}
