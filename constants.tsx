
import { Category, CategoryTheme } from './types';

export const CATEGORIES: Category[] = [
  'Tech',
  'Music',
  'Education',
  'Entertainment',
  'Gaming',
  'Lifestyle',
  'Other'
];

export const CATEGORY_THEMES: Record<Category, CategoryTheme> = {
  Tech: { bg: 'bg-blue-500/10', text: 'text-blue-400', border: 'border-blue-500/20' },
  Music: { bg: 'bg-purple-500/10', text: 'text-purple-400', border: 'border-purple-500/20' },
  Education: { bg: 'bg-emerald-500/10', text: 'text-emerald-400', border: 'border-emerald-500/20' },
  Entertainment: { bg: 'bg-red-500/10', text: 'text-red-400', border: 'border-red-500/20' },
  Gaming: { bg: 'bg-orange-500/10', text: 'text-orange-400', border: 'border-orange-500/20' },
  Lifestyle: { bg: 'bg-pink-500/10', text: 'text-pink-400', border: 'border-pink-500/20' },
  Other: { bg: 'bg-zinc-500/10', text: 'text-zinc-400', border: 'border-zinc-500/20' },
};
