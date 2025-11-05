'use client';

import { motion } from 'framer-motion';
import { HobbyCard } from './HobbyCard';
import { HOBBIES, getHobbiesByCategory, type CategoryType } from '@/constants/hobbies';

interface HobbyGridProps {
  category?: CategoryType | 'all';
}

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: 'easeOut',
    },
  },
};

export function HobbyGrid({ category = 'all' }: HobbyGridProps) {
  const hobbies = category === 'all' 
    ? HOBBIES 
    : getHobbiesByCategory(category);

  if (hobbies.length === 0) {
    return (
      <div className="flex min-h-[400px] items-center justify-center text-text-sub">
        <p>현재 취미 데이터를 불러올 수 없습니다.</p>
      </div>
    );
  }

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="grid grid-cols-2 gap-4 p-6 sm:grid-cols-2 md:grid-cols-3 md:gap-6 lg:grid-cols-4"
    >
      {hobbies.map((hobby) => (
        <motion.div key={hobby.id} variants={itemVariants}>
          <HobbyCard hobby={hobby} />
        </motion.div>
      ))}
    </motion.div>
  );
}

