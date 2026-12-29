export type CategoryId = 'all' | 'hydration' | 'nutrition' | 'science' | 'reviews' | 'quiz';

export type SubcategoryId = 'all' | '500ml' | '1L' | '1_5L' | 'mental_boost' | 'skin_glow' | 'deep_sleep' | 'endurance' | 'bundle';

export interface ProductVariant {
  id: string;
  name: string;
  price: number;
  subscribePrice: number;
  savingsPercentage: number;
  stockStatus: 'In Stock' | 'Out of Stock' | 'Currently unavailable' | 'Only 4 left' | 'Low Stock';
}

export interface NutritionFact {
  nutrient: string;
  amount: string;
  dailyValue?: string;
}

export interface Product {
  id: string;
  asin: string;
  title: string;
  subtitle: string;
  category: 'hydration' | 'nutrition';
  subcategory: SubcategoryId;
  tagline: string;
  price: number;
  originalPrice?: number;
  subscribePrice: number;
  discountPercentage?: number;
  rating: number;
  reviewCount: number;
  badge?: string;
  badgeType?: 'bestseller' | 'choice' | 'deal' | 'exclusive';
  featuredImage: string;
  galleryImages: string[];
  bannerImage?: string;
  volumeOrCount: string;
  variants: ProductVariant[];
  flavors?: string[];
  phLevel?: string;
  description: string;
  highlights: string[];
  benefits: {
    icon: string;
    title: string;
    desc: string;
  }[];
  nutritionFacts: NutritionFact[];
  keyIngredients: string[];
  directions: string;
  amazonChoiceFor?: string;
}

export interface CartItem {
  id: string; // unique item id (product.id + variant.id + isSubscription)
  product: Product;
  selectedVariant: ProductVariant;
  selectedFlavor?: string;
  isSubscription: boolean;
  subscriptionFrequency?: 'Every 2 Weeks' | 'Every Month' | 'Every 6 Weeks' | 'Every 2 Months';
  quantity: number;
}

export interface Review {
  id: string;
  author: string;
  verified: boolean;
  rating: number;
  date: string;
  title: string;
  content: string;
  productTitle: string;
  helpfulCount: number;
  variantPurchased: string;
  avatarSeed: string;
}

export interface FilterState {
  category: CategoryId;
  subcategory: SubcategoryId;
  searchQuery: string;
  priceRange: [number, number];
  sortBy: 'featured' | 'price-low' | 'price-high' | 'rating' | 'reviews';
  onlyPrime: boolean;
}
