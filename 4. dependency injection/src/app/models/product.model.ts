export interface Product {
  id: number;
  name: string;
  category: 'Audio' | 'Workspace' | 'Accessories' | 'Lighting';
  price: number;
  originalPrice?: number;
  rating: number;
  reviewsCount: number;
  description: string;
  badge?: 'Bestseller' | 'New' | 'Limited';
  inStock: boolean;
  accentColor: string;
  icon: string;
}
