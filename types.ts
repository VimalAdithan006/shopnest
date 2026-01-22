export interface User {
  id: string;
  name: string;
  email: string;
  mobile: string;
  address?: string;
  city?: string;
  state?: string;
  pincode?: string;
  role: 'customer' | 'admin';
}

export interface Review {
  id: number;
  product_id: number;
  user_id: string;
  user_name: string;
  rating: number;
  comment: string;
  created_at: string;
}

export interface Product {
  id: number;
  name: string;
  description: string;
  price: number;
  originalPrice?: number; // For discount display
  category: string;
  image: string;
  images?: string[]; // Additional images for gallery
  specs?: Record<string, string>; // Dynamic specifications (JSON)
  rating: number;
  reviews: number; // Count of reviews
  stock: number;
  delivery_info?: string;
  warranty_info?: string;
  offers?: string[]; // Array of dynamic bank/festive offers
  is_trending?: boolean; // Flag for Home page featured section
}

export interface WishlistItem {
  id: number;
  product_id: number;
  user_id: string;
  created_at: string;
}

export interface CartItem extends Product {
  quantity: number;
}

export interface Order {
  id: string;
  userId: string;
  items: CartItem[];
  totalAmount: number;
  status: 'Pending' | 'Confirmed' | 'Shipped' | 'Delivered' | 'Cancelled';
  date: string;
  paymentMethod: 'UPI' | 'COD' | 'Card';
  deliveryAddress: string;
}

export interface Category {
  id: string;
  name: string;
  image: string;
}