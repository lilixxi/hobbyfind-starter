'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { CATEGORY_LABELS, type CategoryType } from '@/constants/hobbies';

const CATEGORIES: { label: string; value: CategoryType; href: string }[] = [
  { label: CATEGORY_LABELS.sports, value: 'sports', href: '/sports' },
  { label: CATEGORY_LABELS.intelligence, value: 'intelligence', href: '/intelligence' },
  { label: CATEGORY_LABELS.arts, value: 'arts', href: '/arts' },
];

export function TopBar() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 flex items-center justify-between border-b border-border-custom bg-white px-6 py-4 md:px-8">
      <Link
        href="/"
        className="text-xl font-semibold text-text-main transition-colors hover:text-brand md:text-2xl"
      >
        HobbyFind
      </Link>

      <nav className="flex gap-2 md:gap-3">
        {CATEGORIES.map((category) => {
          const isActive = pathname === category.href;
          return (
            <Link
              key={category.value}
              href={category.href}
              className={`rounded-full border px-4 py-2 text-sm font-medium transition-all hover:bg-hover focus:outline-none focus:ring-2 focus:ring-brand focus:ring-offset-2 md:text-base ${
                isActive
                  ? 'border-brand bg-brand text-white hover:bg-brand-accent'
                  : 'border-border-custom bg-white text-text-main'
              }`}
            >
              {category.label}
            </Link>
          );
        })}
      </nav>
    </header>
  );
}

