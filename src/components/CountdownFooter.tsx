"use client";

import React from "react";
import { motion } from "framer-motion";
import { useCountdown } from "../hooks/useCountdown";

export const CountdownFooter: React.FC = () => {
  const { formattedTime } = useCountdown();

  return (
    <motion.footer
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.35, ease: "easeOut" }}
      className="w-full bg-[#000000] text-white px-6 py-6 md:py-7 flex flex-col items-center justify-center text-center select-none shadow-[0_-4px_20px_rgba(0,0,0,0.3)] z-10"
      aria-label="Live Countdown Timer"
    >
      {/* Subtitle Label */}
      <p className="font-sans font-medium text-xs sm:text-[13px] tracking-wide text-zinc-300 mb-2">
        The next live trivia show begins in
      </p>

      {/* Live Monospace Timer with subtle pulse animation */}
      <motion.div
        animate={{
          scale: [1, 0.985, 1],
          opacity: [1, 0.94, 1],
        }}
        transition={{
          duration: 2.2,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="flex items-center justify-center font-mono tracking-widest"
      >
        <span
          suppressHydrationWarning
          className="font-mono font-bold text-4xl sm:text-[44px] md:text-5xl tracking-widest text-white tabular-nums drop-shadow-md"
          style={{ fontFamily: "var(--font-mono), ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, 'Liberation Mono', 'Courier New', monospace" }}
          aria-live="polite"
          aria-atomic="true"
        >
          {formattedTime}
        </span>
      </motion.div>
    </motion.footer>
  );
};
