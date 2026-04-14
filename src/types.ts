export interface Product {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  image: string;
  category: 'earbuds' | 'fans';
  description: string;
  features: string[];
  reviews: Review[];
  rating: number;
  stock: number;
  isBestSeller?: boolean;
  isFlashSale?: boolean;
}

export interface Review {
  id: string;
  user: string;
  rating: number;
  comment: string;
  date: string;
}

export interface Category {
  id: string;
  name: string;
  image: string;
  description: string;
}
