'use client';

import { TopBar } from '@/components/TopBar';
import { CategoryHeader } from '@/components/CategoryHeader';
import { HobbyGrid } from '@/components/HobbyGrid';
import { CATEGORY_LABELS, CATEGORY_DESCRIPTIONS } from '@/constants/hobbies';

export default function SportsPage() {
  return (
    <>
      <TopBar />
      <main className="min-h-screen bg-white">
        <CategoryHeader
          title={CATEGORY_LABELS.sports}
          description={CATEGORY_DESCRIPTIONS.sports}
        />
        <HobbyGrid category="sports" />
      </main>
    </>
  );
}

