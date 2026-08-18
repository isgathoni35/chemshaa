"use client";

import React from "react";
import { AppContainer } from "@/components/AppContainer";
import { Header } from "@/components/Header";
import { MainContent } from "@/components/MainContent";
import { CountdownFooter } from "@/components/CountdownFooter";

export default function Home() {
  return (
    <AppContainer>
      <Header />
      <MainContent />
      <CountdownFooter />
    </AppContainer>
  );
}
