import { Product, Category } from './types';

export const CATEGORIES: Category[] = [
  {
    id: 'earbuds',
    name: 'Earbuds',
    image: 'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?auto=format&fit=crop&q=80&w=800',
    description: 'Immersive sound, all-day comfort.'
  },
  {
    id: 'fans',
    name: 'Portable Fans',
    image: 'https://images.unsplash.com/photo-1622543925917-763c34d15384?auto=format&fit=crop&q=80&w=800',
    description: 'Stay cool, anywhere you go.'
  }
];

export const PRODUCTS: Product[] = [
  {
    id: 'ryvap-pro-buds',
    name: 'Ryvap Pro Buds',
    price: 49.99,
    originalPrice: 79.99,
    image: 'https://images.unsplash.com/photo-1572569511254-d8f925fe2cbb?auto=format&fit=crop&q=80&w=800',
    category: 'earbuds',
    description: 'Active Noise Cancellation, 30-hour battery life, and crystal clear sound.',
    features: [
      'Active Noise Cancellation',
      '30-Hour Total Battery',
      'IPX5 Water Resistant',
      'Bluetooth 5.3 Stability'
    ],
    rating: 4.8,
    stock: 15,
    isBestSeller: true,
    reviews: [
      { id: '1', user: 'Alex M.', rating: 5, comment: 'Best earbuds I have owned for this price. The ANC is surprisingly good!', date: '2024-03-10' },
      { id: '2', user: 'Sarah J.', rating: 4, comment: 'Very comfortable for long flights.', date: '2024-03-05' }
    ]
  },
  {
    id: 'ryvap-air-mini',
    name: 'Ryvap Air Mini',
    price: 24.99,
    originalPrice: 39.99,
    image: 'https://images.unsplash.com/photo-1619362224246-701544362422?auto=format&fit=crop&q=80&w=800',
    category: 'fans',
    description: 'Ultra-portable, 3-speed settings, and whisper-quiet operation.',
    features: [
      '3 Speed Settings',
      'USB-C Rechargeable',
      'Whisper-Quiet Motor',
      'Foldable Design'
    ],
    rating: 4.7,
    stock: 25,
    isBestSeller: true,
    reviews: [
      { id: '3', user: 'Mike T.', rating: 5, comment: 'Perfect for my office desk. Quiet and powerful.', date: '2024-03-12' }
    ]
  },
  {
    id: 'ryvap-lite-buds',
    name: 'Ryvap Lite Buds',
    price: 29.99,
    originalPrice: 49.99,
    image: 'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?auto=format&fit=crop&q=80&w=800',
    category: 'earbuds',
    description: 'Everyday earbuds with great bass and comfortable fit.',
    features: [
      'Deep Bass Profile',
      '20-Hour Battery',
      'Touch Controls',
      'Compact Case'
    ],
    rating: 4.5,
    stock: 50,
    reviews: []
  },
  {
    id: 'ryvap-breeze-pro',
    name: 'Ryvap Breeze Pro',
    price: 34.99,
    originalPrice: 54.99,
    image: 'https://images.unsplash.com/photo-1565151443333-1a473f42e908?auto=format&fit=crop&q=80&w=800',
    category: 'fans',
    description: 'Neck fan for hands-free cooling during outdoor activities.',
    features: [
      'Hands-Free Design',
      '360° Airflow',
      'Lightweight',
      'Long Battery Life'
    ],
    rating: 4.9,
    stock: 8,
    isFlashSale: true,
    reviews: []
  }
];
