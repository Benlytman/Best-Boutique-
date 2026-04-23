import { CategoryInfo, Product, Review } from './types';

export const CATEGORIES: CategoryInfo[] = [
  {
    id: 'Hair Care',
    title: 'Hair Care',
    description: 'Wigs, extensions, braids, and professional hair treatments.',
    image: 'https://images.unsplash.com/photo-1560869713-7d0a29430039?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'Nail Care',
    title: 'Nail Care',
    description: 'Acrylic kits, gel polish, and precision tools.',
    image: 'https://images.unsplash.com/photo-1604654894610-df490668711-8c4c?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'Skincare',
    title: 'Skincare',
    description: 'Body lotions, serums, and oils for radiant skin.',
    image: 'https://images.unsplash.com/photo-1556228578-0d85b1a4d571?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'Salon Equipment',
    title: 'Salon Equipment',
    description: 'Dryers, clippers, chairs, and salon essentials.',
    image: 'https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'Cosmetics',
    title: 'Cosmetics',
    description: 'Premium makeup kits, foundations, and lipsticks.',
    image: 'https://images.unsplash.com/photo-1522335789203-aabd1fc043b8?auto=format&fit=crop&q=80&w=800'
  }
];

export const PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Virgin Human Hair Wig - 24"',
    category: 'Hair Care',
    price: 15000,
    description: 'High-quality 100% human hair wig with lace front. Natural look and feel.',
    image: 'https://images.unsplash.com/photo-1595476108010-b4d1f80d77d2?auto=format&fit=crop&q=80&w=800',
    isTopPick: true
  },
  {
    id: '2',
    name: 'Professional Gel Polish Kit',
    category: 'Nail Care',
    price: 4500,
    description: 'Complete kit including 12 colors, UV lamp, and top/base coats.',
    image: 'https://images.unsplash.com/photo-1634712282287-14ed57b9cc89?auto=format&fit=crop&q=80&w=800',
    isNew: true
  },
  {
    id: '3',
    name: 'Radiance Body Serum',
    category: 'Skincare',
    price: 2800,
    description: 'Infused with vitamin C and vitamin E for a natural glow.',
    image: 'https://images.unsplash.com/photo-1612817288484-6f916006741a?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: '4',
    name: 'Pro Hair Dryer 2500W',
    category: 'Salon Equipment',
    price: 7500,
    description: 'Professional grade dryer with ionic technology for frizz-free drying.',
    image: 'https://images.unsplash.com/photo-1522337363553-5ca7412cd271?auto=format&fit=crop&q=80&w=800',
    isTopPick: true
  },
  {
    id: '5',
    name: 'Matte Liquid Lipstick Set',
    category: 'Cosmetics',
    price: 1200,
    description: 'Long-lasting, smudge-proof liquid lipsticks in 6 trending shades.',
    image: 'https://images.unsplash.com/photo-1586776977607-310e9c725c37?auto=format&fit=crop&q=80&w=800',
    isNew: true
  },
  {
    id: '6',
    name: 'Soft Satin Braiding Hair',
    category: 'Hair Care',
    price: 800,
    description: 'Ultra-soft kanekalon fiber for tangle-free braiding. Lightweight.',
    image: 'https://images.unsplash.com/photo-1549439602-43ebcb232811?auto=format&fit=crop&q=80&w=800'
  }
];

export const REVIEWS: Review[] = [
  {
    id: '1',
    user: 'Sarah M.',
    rating: 5,
    comment: 'Best quality wigs in Kitale! The customer service is excellent.',
    avatar: 'https://i.pravatar.cc/150?u=sarah'
  },
  {
    id: '2',
    user: 'Joy W.',
    rating: 5,
    comment: "I always get my salon supplies here. Affordable and high quality.",
    avatar: 'https://i.pravatar.cc/150?u=joy'
  },
  {
    id: '3',
    user: 'Mercy A.',
    rating: 4,
    comment: 'The skincare products have really helped my glow. Highly recommend!',
    avatar: 'https://i.pravatar.cc/150?u=mercy'
  }
];
