"use client";

import React, { ReactNode } from "react";
import { motion } from "framer-motion";

interface AppContainerProps {
  children: ReactNode;
}

export const AppContainer: React.FC<AppContainerProps> = ({ children }) => {
  return (
    <div className="min-h-screen w-full bg-gradient-to-br from-zinc-950 via-zinc-900 to-black flex items-center justify-center p-0 md:p-6 lg:p-10 relative overflow-hidden font-sans select-none">
      {/* Ambient background glow for desktop showcase */}
      <div
        className="hidden md:block absolute -top-40 -left-40 w-96 h-96 bg-yellow-500/10 rounded-full blur-3xl pointer-events-none"
        aria-hidden="true"
      />
      <div
        className="hidden md:block absolute -bottom-40 -right-40 w-96 h-96 bg-yellow-500/10 rounded-full blur-3xl pointer-events-none"
        aria-hidden="true"
      />

      {/* Mobile-Constrained Container */}
      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.4, ease: "easeOut" }}
        className="w-full max-w-[430px] min-h-[100dvh] md:min-h-[820px] md:h-[840px] md:max-h-[90vh] bg-body-yellow flex flex-col justify-between relative shadow-2xl md:rounded-[36px] overflow-hidden md:border md:border-yellow-500/30 md:shadow-[0_25px_60px_-15px_rgba(0,0,0,0.8),0_0_40px_rgba(238,193,18,0.15)]"
      >
        {/* Subtle simulated speaker notch for desktop phone simulation */}
        <div
          className="hidden md:flex justify-center items-center w-full bg-header-yellow pt-2 pb-0 select-none pointer-events-none z-20"
          aria-hidden="true"
        >
          <div className="w-14 h-1 bg-black/20 rounded-full" />
        </div>

        {/* Inner Content Slot */}
        <div className="relative flex-1 flex flex-col justify-between w-full h-full overflow-hidden">
          {children}
        </div>
      </motion.div>
    </div>
  );
};
