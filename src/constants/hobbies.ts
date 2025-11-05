export type CategoryType = 'sports' | 'intelligence' | 'arts';

export interface Hobby {
  id: string;
  name: string;
  category: CategoryType;
  categoryLabel: string;
  image: string;
}

export const CATEGORY_LABELS: Record<CategoryType, string> = {
  sports: '운동형',
  intelligence: '지능형',
  arts: '예술형',
};

export const CATEGORY_DESCRIPTIONS: Record<CategoryType, string> = {
  sports: '몸을 움직이며 활력을 찾는 취미',
  intelligence: '생각하고 배우며 성장하는 취미',
  arts: '창의력을 발휘하며 표현하는 취미',
};

export const HOBBIES: Hobby[] = [
  {
    id: 'sports-1',
    name: '조깅/러닝',
    category: 'sports',
    categoryLabel: CATEGORY_LABELS.sports,
    image: '/thumbnails/running.jpg',
  },
  {
    id: 'sports-2',
    name: '요가',
    category: 'sports',
    categoryLabel: CATEGORY_LABELS.sports,
    image: '/thumbnails/yoga.jpg',
  },
  {
    id: 'sports-3',
    name: '수영',
    category: 'sports',
    categoryLabel: CATEGORY_LABELS.sports,
    image: '/thumbnails/swimming.jpg',
  },
  {
    id: 'sports-4',
    name: '자전거',
    category: 'sports',
    categoryLabel: CATEGORY_LABELS.sports,
    image: '/thumbnails/cycling.jpg',
  },
  {
    id: 'sports-5',
    name: '클라이밍',
    category: 'sports',
    categoryLabel: CATEGORY_LABELS.sports,
    image: '/thumbnails/climbing.jpg',
  },
  {
    id: 'sports-6',
    name: '댄스',
    category: 'sports',
    categoryLabel: CATEGORY_LABELS.sports,
    image: '/thumbnails/dance.jpg',
  },
  {
    id: 'intelligence-1',
    name: '독서',
    category: 'intelligence',
    categoryLabel: CATEGORY_LABELS.intelligence,
    image: '/thumbnails/reading.jpg',
  },
  {
    id: 'intelligence-2',
    name: '퍼즐',
    category: 'intelligence',
    categoryLabel: CATEGORY_LABELS.intelligence,
    image: '/thumbnails/puzzle.jpg',
  },
  {
    id: 'intelligence-3',
    name: '체스',
    category: 'intelligence',
    categoryLabel: CATEGORY_LABELS.intelligence,
    image: '/thumbnails/chess.jpg',
  },
  {
    id: 'intelligence-4',
    name: '프로그래밍',
    category: 'intelligence',
    categoryLabel: CATEGORY_LABELS.intelligence,
    image: '/thumbnails/programming.jpg',
  },
  {
    id: 'intelligence-5',
    name: '외국어 학습',
    category: 'intelligence',
    categoryLabel: CATEGORY_LABELS.intelligence,
    image: '/thumbnails/foreign_language_learning.jpg',
  },
  {
    id: 'intelligence-6',
    name: '사진 촬영',
    category: 'intelligence',
    categoryLabel: CATEGORY_LABELS.intelligence,
    image: '/thumbnails/photography.jpg',
  },
  {
    id: 'arts-1',
    name: '그림 그리기',
    category: 'arts',
    categoryLabel: CATEGORY_LABELS.arts,
    image: '/thumbnails/drawing.jpg',
  },
  {
    id: 'arts-2',
    name: '악기 연주',
    category: 'arts',
    categoryLabel: CATEGORY_LABELS.arts,
    image: '/thumbnails/instrument_playing.jpg',
  },
  {
    id: 'arts-3',
    name: '요리',
    category: 'arts',
    categoryLabel: CATEGORY_LABELS.arts,
    image: '/thumbnails/cooking.jpg',
  },
  {
    id: 'arts-4',
    name: '서예',
    category: 'arts',
    categoryLabel: CATEGORY_LABELS.arts,
    image: '/thumbnails/calligraphy.jpg',
  },
  {
    id: 'arts-5',
    name: '도자기 만들기',
    category: 'arts',
    categoryLabel: CATEGORY_LABELS.arts,
    image: '/thumbnails/pottery.jpg',
  },
  {
    id: 'arts-6',
    name: '정원 가꾸기',
    category: 'arts',
    categoryLabel: CATEGORY_LABELS.arts,
    image: '/thumbnails/gardening.jpg',
  },
];

export const getHobbiesByCategory = (category: CategoryType): Hobby[] => {
  return HOBBIES.filter((hobby) => hobby.category === category);
};

