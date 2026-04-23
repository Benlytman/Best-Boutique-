export type Category = 'Hair Care' | 'Nail Care' | 'Skincare' | 'Salon Equipment' | 'Cosmetics';

export interface Product {
  id: string;
  name: string;
  category: Category;
  price: number;
  description: string;
  image: string;
  isNew?: boolean;
  isTopPick?: boolean;
}

export interface Review {
  id: string;
  user: string;
  rating: number;
  comment: string;
  avatar?: string;
}

export interface CategoryInfo {
  id: Category;
  title: string;
  image: string;
  description: string;
}
