
export type Category = 'Tech' | 'Music' | 'Education' | 'Entertainment' | 'Gaming' | 'Lifestyle' | 'Other';

export interface Channel {
  id: string;
  name: string;
  url: string;
  category: Category;
  description?: string;
  createdAt: number;
}

export interface CategoryTheme {
  bg: string;
  text: string;
  border: string;
}
