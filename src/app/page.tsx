'use client';

import { TopBar } from '@/components/TopBar';
import { HeroSection } from '@/components/HeroSection';
import { HobbyGrid } from '@/components/HobbyGrid';

export default function HomePage() {
  return (
    <>
      <TopBar />
      <main className="min-h-screen bg-white">
        <HeroSection />
        <HobbyGrid category="all" />
      </main>
    </>
  );
}
