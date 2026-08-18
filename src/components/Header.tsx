"use client";

import React from "react";
import { MoreVertical } from "lucide-react";
import { motion } from "framer-motion";

interface HeaderProps {
  onOpenMenu?: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onOpenMenu }) => {
  return (
    <motion.header
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="relative flex items-center justify-between w-full bg-header-yellow px-5 py-3.5 shadow-sm select-none z-10"
      aria-label="App Header"
    >
      {/* Invisible placeholder for true horizontal centering of the logo */}
      <div className="w-8 h-8 flex items-center justify-center opacity-0 pointer-events-none" aria-hidden="true">
        <MoreVertical className="w-5 h-5" />
      </div>

      {/* Centered Logo */}
      <div className="flex-1 text-center">
        <h1 className="font-serif font-black text-2xl md:text-[28px] tracking-tight text-[#111111] leading-none">
          ChemShaa
        </h1>
      </div>

      {/* 3-Dot Vertical Menu Icon */}
      <button
        type="button"
        onClick={onOpenMenu}
        className="w-8 h-8 flex items-center justify-center text-[#111111] hover:bg-black/10 active:bg-black/20 rounded-full transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-black/40 cursor-pointer"
        aria-label="More options menu"
        title="More options"
      >
        <MoreVertical className="w-5 h-5 stroke-[2.5]" />
      </button>
    </motion.header>
  );
};
