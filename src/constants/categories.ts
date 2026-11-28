export interface Category {
  id: string;
  name: string;
  icon: string;
  image: string;
  bannerImage?: string;
  itemCount: number;
}

export const CATEGORIES: Category[] = [
  {
    id: 'men',
    name: "Men's Fashion",
    icon: 'shirt-outline',
    image: 'https://images.unsplash.com/photo-1617137984095-74e4e5e3613f?w=600&auto=format&fit=crop&q=80',
    itemCount: 42,
  },
  {
    id: 'women',
    name: "Women's Fashion",
    icon: 'woman-outline',
    image: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?w=600&auto=format&fit=crop&q=80',
    itemCount: 56,
  },
  {
    id: 'electronics',
    name: 'Electronics',
    icon: 'headset-outline',
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&auto=format&fit=crop&q=80',
    itemCount: 38,
  },
  {
    id: 'shoes',
    name: 'Shoes',
    icon: 'footsteps-outline',
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&auto=format&fit=crop&q=80',
    itemCount: 34,
  },
  {
    id: 'watches',
    name: 'Watches',
    icon: 'watch-outline',
    image: 'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=600&auto=format&fit=crop&q=80',
    itemCount: 22,
  },
  {
    id: 'bags',
    name: 'Bags',
    icon: 'briefcase-outline',
    image: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=600&auto=format&fit=crop&q=80',
    itemCount: 29,
  },
  {
    id: 'beauty',
    name: 'Beauty',
    icon: 'sparkles-outline',
    image: 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=600&auto=format&fit=crop&q=80',
    itemCount: 41,
  },
  {
    id: 'home',
    name: 'Home & Living',
    icon: 'home-outline',
    image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=600&auto=format&fit=crop&q=80',
    itemCount: 33,
  },
  {
    id: 'accessories',
    name: 'Accessories',
    icon: 'glasses-outline',
    image: 'https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=600&auto=format&fit=crop&q=80',
    itemCount: 27,
  },
  {
    id: 'sports',
    name: 'Sports & Fitness',
    icon: 'fitness-outline',
    image: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?w=600&auto=format&fit=crop&q=80',
    itemCount: 30,
  },
];
