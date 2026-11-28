export interface ProductColor {
  name: string;
  hex: string;
}

export interface Review {
  id: string;
  userName: string;
  userAvatar?: string;
  rating: number;
  date: string;
  comment: string;
  verifiedPurchase: boolean;
}

export interface Product {
  id: string;
  name: string;
  brand: string;
  category: string; // matches Category id
  price: number;
  originalPrice?: number;
  discountPercent?: number;
  rating: number;
  ratingCount: number;
  description: string;
  images: string[];
  colors: ProductColor[];
  sizes?: string[];
  inStock: boolean;
  stockCount: number;
  isTrending?: boolean;
  isBestSeller?: boolean;
  isNewArrival?: boolean;
  isRecommended?: boolean;
  features: string[];
  reviews: Review[];
}

export interface CartItem {
  id: string; // unique cart item id (e.g. productId-color-size)
  product: Product;
  selectedColor: ProductColor;
  selectedSize?: string;
  quantity: number;
}

export interface UserAddress {
  id: string;
  title: string; // e.g. "Home", "Office"
  recipientName: string;
  phone: string;
  street: string;
  city: string;
  state: string;
  zipCode: string;
  country: string;
  isDefault: boolean;
}

export interface PaymentCard {
  id: string;
  holderName: string;
  cardNumber: string; // masked e.g. "•••• •••• •••• 4242"
  expiry: string;
  brand: 'visa' | 'mastercard' | 'amex' | 'apple_pay';
  isDefault: boolean;
}

export type OrderStatus = 'pending' | 'confirmed' | 'shipped' | 'out_for_delivery' | 'delivered' | 'cancelled';

export interface OrderItem {
  productId: string;
  productName: string;
  productImage: string;
  brand: string;
  colorName: string;
  size?: string;
  price: number;
  quantity: number;
}

export interface Order {
  id: string;
  orderNumber: string;
  date: string;
  status: OrderStatus;
  items: OrderItem[];
  subtotal: number;
  discount: number;
  shipping: number;
  tax: number;
  total: number;
  deliveryAddress: UserAddress;
  paymentMethod: string;
  estimatedDelivery: string;
  trackingNumber?: string;
}

export interface UserProfile {
  id: string;
  email: string;
  fullName: string;
  phone?: string;
  avatarUrl?: string;
  gender?: 'male' | 'female' | 'other' | 'prefer_not_to_say';
  birthDate?: string;
  createdAt: string;
}

export interface AppNotification {
  id: string;
  title: string;
  message: string;
  date: string;
  read: boolean;
  type: 'order' | 'promo' | 'system' | 'delivery';
  orderId?: string;
}

export interface Voucher {
  code: string;
  description: string;
  discountPercent: number;
  minOrderValue?: number;
  expiryDate: string;
}
