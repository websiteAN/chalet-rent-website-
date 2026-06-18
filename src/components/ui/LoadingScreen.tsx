"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Mountain } from "lucide-react";

export function LoadingScreen() {
  const [visible, setVisible] = useState(true);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const duration = 1800;
    const start = performance.now();
    const tick = (now: number) => {
      const p = Math.min((now - start) / duration, 1);
      setProgress(Math.round(p * 100));
      if (p < 1) {
        requestAnimationFrame(tick);
      } else {
        setTimeout(() => setVisible(false), 400);
      }
    };
    requestAnimationFrame(tick);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-forest-deep overflow-hidden"
          exit={{ opacity: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          {/* Background particles */}
          <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
            {[...Array(6)].map((_, i) => (
              <div
                key={i}
                className="light-beam absolute top-0 w-px"
                style={{
                  left: `${15 + i * 15}%`,
                  height: "60%",
                  animationDelay: `${i * 0.9}s`,
                  animationDuration: `${5 + i * 0.8}s`,
                }}
              />
            ))}
          </div>

          {/* Ambient glow */}
          <div
            className="absolute w-[500px] h-[500px] rounded-full opacity-10 blur-3xl pulse-glow pointer-events-none"
            style={{ background: "radial-gradient(circle, #D4AF37 0%, transparent 70%)" }}
            aria-hidden="true"
          />

          {/* Logo */}
          <motion.div
            className="relative z-10 flex flex-col items-center gap-5"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="w-16 h-16 rounded-2xl bg-alpine-gold flex items-center justify-center shadow-lg glow-gold">
              <Mountain size={30} className="text-forest-deep" aria-hidden="true" />
            </div>

            <div className="text-center">
              <p className="shimmer-text font-display text-3xl font-bold tracking-tight">
                Peak Chalet
              </p>
              <p className="text-warm-cream/40 text-[10px] tracking-[0.3em] uppercase mt-1">
                Luxury Mountain Estates
              </p>
            </div>
          </motion.div>

          {/* Progress bar */}
          <motion.div
            className="relative z-10 mt-14 w-48"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
          >
            <div className="h-px bg-white/10 rounded-full overflow-hidden">
              <motion.div
                className="h-full bg-alpine-gold rounded-full"
                initial={{ width: "0%" }}
                animate={{ width: `${progress}%` }}
                transition={{ duration: 0.05, ease: "linear" }}
              />
            </div>
            <p className="text-center text-[10px] text-warm-cream/30 mt-3 tracking-widest">
              {progress}%
            </p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
