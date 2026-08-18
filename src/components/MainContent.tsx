"use client";

import React from "react";
import { motion, Variants } from "framer-motion";

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.15,
    },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, ease: "easeOut" },
  },
};

export const MainContent: React.FC = () => {
  return (
    <motion.main
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="flex-1 flex flex-col justify-between w-full bg-[#fce116] px-6 py-6 md:py-8 text-[#111111] select-text overflow-y-auto"
      aria-label="Trivia Lobby Content"
    >
      {/* Upper Content Section */}
      <div className="flex flex-col space-y-6">
        {/* Headline */}
        <motion.div variants={itemVariants} className="text-center px-1">
          <h2 className="font-sans font-extrabold text-[22px] sm:text-[24px] md:text-[25px] leading-[1.25] tracking-tight text-[#111111]">
            Get ready! Tomorrow&apos;s live trivia show kicks off at at 2:00 PM
          </h2>
        </motion.div>

        {/* Rules Section */}
        <motion.section variants={itemVariants} className="flex flex-col" aria-labelledby="rules-heading">
          {/* Rules Subheading */}
          <h3
            id="rules-heading"
            className="font-sans font-bold italic text-center text-[16px] sm:text-[17px] text-[#111111] mb-3.5"
          >
            Live Trivia Show Rules:
          </h3>

          {/* Rule 1 & Rule 2 using custom <p> tags and relaxed leading as specified */}
          <div className="space-y-3.5 text-[#111111]">
            <p className="font-sans font-semibold text-[13.5px] sm:text-[14.5px] leading-relaxed text-left">
              1. Answer 10 multiple-choice questions correctly during the live trivia show to win cash prizes deposited directly into your mobile money account. Please note: the cash prize is divided equally among all winners.
            </p>
            <p className="font-sans font-semibold text-[13.5px] sm:text-[14.5px] leading-relaxed text-left">
              2. You&apos;re eliminated if you answer incorrectly, skip questions, or don&apos;t answer at all.
            </p>
          </div>
        </motion.section>
      </div>

      {/* Lower Section (Messaging & Feedback Link) */}
      <div className="flex flex-col space-y-5 pt-6 pb-1">
        {/* Eliminated Note */}
        <motion.p
          variants={itemVariants}
          className="font-sans italic font-normal text-[13px] sm:text-[13.5px] leading-relaxed text-left text-zinc-900"
        >
          Eliminated? No worries—you can still earn points for correct answers. Stay tuned; something extra sweet is coming soon.
        </motion.p>

        {/* Feedback Link */}
        <motion.div variants={itemVariants} className="text-center">
          <a
            href="https://play.google.com/store/apps/details?id=com.chemshaa"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block font-sans font-semibold text-[14px] text-[#111111] underline underline-offset-4 decoration-[#111111]/70 hover:decoration-[#111111] hover:opacity-80 active:opacity-60 transition-opacity cursor-pointer"
          >
            Share your feedback on our app
          </a>
        </motion.div>
      </div>
    </motion.main>
  );
};
