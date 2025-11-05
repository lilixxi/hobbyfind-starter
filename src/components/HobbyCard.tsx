'use client';

import Image from 'next/image';
import { type Hobby } from '@/constants/hobbies';

interface HobbyCardProps {
  hobby: Hobby;
}

export function HobbyCard({ hobby }: HobbyCardProps) {
  return (
    <div className="group overflow-hidden rounded-xl bg-white shadow-md transition-all duration-200 hover:scale-[1.02] hover:shadow-lg">
      <div className="relative h-40 w-full overflow-hidden">
        <Image
          src={hobby.image}
          alt={hobby.name}
          fill
          className="object-cover transition-transform duration-300 group-hover:scale-105"
          sizes="(max-width: 640px) 50vw, (max-width: 768px) 33vw, 25vw"
        />
      </div>
      <div className="p-4">
        <h3 className="mb-1 text-lg font-semibold text-text-main">
          {hobby.name}
        </h3>
        <p className="text-sm text-text-sub">{hobby.categoryLabel}</p>
      </div>
    </div>
  );
}

