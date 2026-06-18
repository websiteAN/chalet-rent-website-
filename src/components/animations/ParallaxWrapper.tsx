"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef, type ReactNode, type RefObject } from "react";

type ParallaxWrapperProps = {
  children: ReactNode;
  className?: string;
  /** Parallax travel distance expressed as %. Default: 15 */
  offset?: number;
};

export function ParallaxWrapper({
  children,
  className,
  offset = 15,
}: ParallaxWrapperProps) {
  const ref = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: ref as RefObject<HTMLElement>,
    offset: ["start end", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], [`-${offset}%`, `${offset}%`]);

  return (
    <div ref={ref} className={className}>
      <motion.div style={{ y }}>
        {children}
      </motion.div>
    </div>
  );
}
