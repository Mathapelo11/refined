import { Theme, ContentLength } from './types';
import { 
  BookOpen, 
  Rocket, 
  Ghost, 
  Heart, 
  Feather, 
  Coffee 
} from 'lucide-react';
import React from 'react';

export const THEMES: Theme[] = [
  {
    id: 'fantasy',
    name: 'Fantasy',
    description: 'Dragons, magic, and epic journeys.',
    iconName: 'BookOpen',
  },
  {
    id: 'scifi',
    name: 'Sci-Fi',
    description: 'Future tech, space travel, and aliens.',
    iconName: 'Rocket',
  },
  {
    id: 'mystery',
    name: 'Mystery',
    description: 'Detectives, puzzles, and hidden secrets.',
    iconName: 'Ghost',
  },
  {
    id: 'romance',
    name: 'Romance',
    description: 'Love, relationships, and emotional depth.',
    iconName: 'Heart',
  },
  {
    id: 'poetry',
    name: 'Poetry',
    description: 'Rhythmic, lyrical, and expressive verse.',
    iconName: 'Feather',
  },
  {
    id: 'sliceoflife',
    name: 'Slice of Life',
    description: 'Everyday occurrences and realistic stories.',
    iconName: 'Coffee',
  },
];

export const LENGTH_OPTIONS: ContentLength[] = [
  ContentLength.SHORT,
  ContentLength.MEDIUM,
  ContentLength.LONG,
];

export const getIconComponent = (iconName: string) => {
  switch (iconName) {
    case 'BookOpen': return <BookOpen className="w-8 h-8" />;
    case 'Rocket': return <Rocket className="w-8 h-8" />;
    case 'Ghost': return <Ghost className="w-8 h-8" />;
    case 'Heart': return <Heart className="w-8 h-8" />;
    case 'Feather': return <Feather className="w-8 h-8" />;
    case 'Coffee': return <Coffee className="w-8 h-8" />;
    default: return <BookOpen className="w-8 h-8" />;
  }
};
