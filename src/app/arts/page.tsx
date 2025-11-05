'use client';

import { TopBar } from '@/components/TopBar';
import { CategoryHeader } from '@/components/CategoryHeader';
import { HobbyGrid } from '@/components/HobbyGrid';
import { CATEGORY_LABELS, CATEGORY_DESCRIPTIONS } from '@/constants/hobbies';

export default function ArtsPage() {
  return (
    <>
      <TopBar />
      <main className="min-h-screen bg-white">
        <CategoryHeader
          title={CATEGORY_LABELS.arts}
          description={CATEGORY_DESCRIPTIONS.arts}
        />
        <HobbyGrid category="arts" />
      </main>
    </>
  );
}

