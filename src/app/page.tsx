"use client";

import React, { useState } from "react";
import { AnimatePresence } from "framer-motion";
import { AppContainer } from "@/components/AppContainer";
import { Header } from "@/components/Header";
import { MainContent } from "@/components/MainContent";
import { CountdownFooter } from "@/components/CountdownFooter";
import { MoreMenu } from "@/components/MoreMenu";

export default function Home() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <AppContainer>
      <Header onOpenMenu={() => setIsMenuOpen(true)} />
      <MainContent />
      <CountdownFooter />

      {/* Slide-over More Menu with Framer Motion AnimatePresence */}
      <AnimatePresence>
        {isMenuOpen && (
          <MoreMenu isOpen={isMenuOpen} onClose={() => setIsMenuOpen(false)} />
        )}
      </AnimatePresence>
    </AppContainer>
  );
}
