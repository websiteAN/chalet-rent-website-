"use client";

import Image from "next/image";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { Star } from "lucide-react";
import { Reveal } from "@/components/animations/Reveal";
import { Container } from "@/components/ui/Container";

const stats = [
  { value: 4.9, suffix: "", label: "Guest Rating", prefix: "" },
  { value: 500,  suffix: "+", label: "Happy Guests", prefix: "" },
  { value: 24,   suffix: "/7", label: "Support", prefix: "" },
  { value: 100,  suffix: "%", label: "Premium Comfort", prefix: "" },
];

function AnimatedStat({
  value,
  prefix,
  suffix,
  label,
}: {
  value: number;
  prefix: string;
  suffix: string;
  label: string;
}) {
  const [displayed, setDisplayed] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const started = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true;
          const duration = 1600;
          const start = performance.now();
          const tick = (now: number) => {
            const p = Math.min((now - start) / duration, 1);
            const eased = 1 - Math.pow(1 - p, 3);
            setDisplayed(parseFloat((eased * value).toFixed(1)));
            if (p < 1) requestAnimationFrame(tick);
          };
          requestAnimationFrame(tick);
        }
      },
      { threshold: 0.5 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [value]);

  return (
    <div ref={ref} className="text-center md:text-left">
      <div className="text-3xl font-display font-bold text-alpine-gold">
        {prefix}
        {Number.isInteger(value) ? Math.round(displayed) : displayed.toFixed(1)}
        {suffix}
      </div>
      <div className="text-xs font-bold tracking-[0.15em] uppercase text-on-surface-variant mt-1">
        {label}
      </div>
    </div>
  );
}

export function AboutPreview() {
  const imageRef = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 200, damping: 20 });
  const springY = useSpring(y, { stiffness: 200, damping: 20 });
  const rotateX = useTransform(springY, [-0.5, 0.5], [6, -6]);
  const rotateY = useTransform(springX, [-0.5, 0.5], [-6, 6]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = imageRef.current?.getBoundingClientRect();
    if (!rect) return;
    x.set(((e.clientX - rect.left) / rect.width - 0.5));
    y.set(((e.clientY - rect.top) / rect.height - 0.5));
  };
  const handleMouseLeave = () => { x.set(0); y.set(0); };

  return (
    <section className="py-28" aria-labelledby="about-heading">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">

          {/* Image column — 3D tilt card */}
          <Reveal direction="left">
            <div
              ref={imageRef}
              onMouseMove={handleMouseMove}
              onMouseLeave={handleMouseLeave}
              className="relative [perspective:1000px]"
            >
              <motion.div
                style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
                className="relative w-full aspect-[4/5] rounded-3xl overflow-hidden ambient-shadow"
              >
                <Image
                  src="/images/interior.png"
                  alt="Luxury chalet interior with mountain views"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </motion.div>

              {/* Floating testimonial card */}
              <div className="float-anim absolute -bottom-6 -right-4 md:-right-8 bg-soft-white rounded-2xl p-5 max-w-[220px] ambient-shadow">
                <div className="flex gap-0.5 mb-2">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} size={12} className="text-alpine-gold fill-alpine-gold" aria-hidden="true" />
                  ))}
                </div>
                <p className="text-xs text-on-surface-variant italic leading-relaxed">
                  &ldquo;Absolute magic. The mountain views redefined what a getaway means to me.&rdquo;
                </p>
                <p className="text-[10px] font-bold text-alpine-gold mt-2 tracking-wide">— ISABELLE T.</p>
              </div>
            </div>
          </Reveal>

          {/* Text column */}
          <div>
            <Reveal>
              <p className="text-xs font-bold tracking-[0.22em] uppercase text-alpine-gold mb-4">
                Our Philosophy
              </p>
            </Reveal>
            <div className="h-0.5 w-14 bg-alpine-gold mb-6" aria-hidden="true" />
            <Reveal delay={0.1}>
              <h2
                id="about-heading"
                className="font-display text-4xl md:text-5xl font-bold text-forest-deep leading-tight mb-6"
              >
                Your Private Escape in Nature
              </h2>
            </Reveal>
            <Reveal delay={0.2}>
              <p className="text-base text-on-surface-variant leading-relaxed mb-4">
                Enjoy a peaceful and luxurious chalet experience designed for comfort, privacy, and unforgettable moments. Whether you are planning a romantic weekend, a family vacation, or a fun gathering with friends, our chalets offer the perfect mix of nature, relaxation, and premium amenities.
              </p>
            </Reveal>
            <Reveal delay={0.3}>
              <p className="text-base text-on-surface-variant leading-relaxed mb-12">
                We hand-stitch every detail of your stay, from pre-arrival firewood stocking to bespoke dinner arrangements with local chefs. Our name is our promise: the finest threads of luxury, woven into the fabric of the wilderness.
              </p>
            </Reveal>

            {/* Stats */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 border-t border-surface-variant pt-10">
              {stats.map((s) => (
                <AnimatedStat key={s.label} {...s} />
              ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
