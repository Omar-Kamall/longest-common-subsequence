"use client";

import { Analyzer } from "@/components/analyzer/Analyzer";
import { AmbientBackground } from "@/components/background/AmbientBackground";
import { Hero } from "@/components/hero/Hero";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";

export function AppShell() {
  return (
    <div className="relative isolate flex min-h-full flex-1 flex-col overflow-hidden">
      <AmbientBackground />
      <SiteHeader />
      <main className="relative z-10 flex-1 px-4 pb-16 pt-6 sm:px-6 sm:pt-10 lg:pt-14">
        <Hero />
        <Analyzer />
      </main>
      <SiteFooter />
    </div>
  );
}
