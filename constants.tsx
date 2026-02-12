
import { Product, User, UserRole } from './types';

export const INITIAL_PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Eternal Rose Elixir',
    description: 'A luxurious anti-aging serum infused with Bulgarian rose extract and 24K gold flakes.',
    price: 185,
    category: 'Skincare',
    images: ['https://picsum.photos/800/800?random=1'],
    stock: 50,
    isVisible: true,
    isFeatured: true,
    tags: ['Luxury', 'Anti-Aging', 'Serum']
  },
  {
    id: '2',
    name: 'Silk Chiffon Hijab - Sand',
    description: 'Feather-light silk chiffon scarf with hand-rolled edges. Perfect for elegant occasions.',
    price: 45,
    category: 'Accessories',
    images: ['https://picsum.photos/800/800?random=2'],
    stock: 120,
    isVisible: true,
    tags: ['Hijab', 'Silk', 'Nude']
  },
  {
    id: '3',
    name: 'Midnight Velvet Palette',
    description: '12 highly pigmented shades ranging from soft mattes to brilliant duo-chromes.',
    price: 68,
    category: 'Makeup',
    images: ['https://picsum.photos/800/800?random=3'],
    stock: 200,
    isVisible: true,
    isFeatured: true,
    tags: ['Eyeshadow', 'Palette', 'Bestseller']
  }
];

export const INITIAL_USERS: User[] = [
  {
    id: 'u-admin-1',
    email: 'admin@shiny.com',
    name: 'Maison Admin',
    role: UserRole.ADMIN,
    createdAt: new Date().toISOString()
  }
];

export const CATEGORIES = ['All', 'Skincare', 'Makeup', 'Accessories', 'Fragrance', 'Beauty Tools', 'Men'];
