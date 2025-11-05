'use client';

import { motion } from 'framer-motion';

export function HeroSection() {
  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: 'easeOut' }}
      className="bg-bg-subtle py-12 text-center md:py-16"
    >
      <motion.h1
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.2, ease: 'easeOut' }}
        className="mb-3 text-2xl font-semibold leading-tight text-text-main md:text-3xl"
      >
        나에게 맞는 취미를 찾아보세요
      </motion.h1>
      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.4, ease: 'easeOut' }}
        className="text-base text-text-sub md:text-lg"
      >
        운동형, 지능형, 예술형 중에서 선택하세요
      </motion.p>
    </motion.section>
  );
}

