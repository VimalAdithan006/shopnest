import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { User, Product, CartItem, Order, Category, Review } from '../types';
import { supabase } from '../lib/supabase';

interface Notification {
  message: string;
  type: 'success' | 'error' | 'info';
}

interface ShopContextType {
  user: User | null;
  cart: CartItem[];
  wishlist: number[]; // Array of product IDs
  orders: Order[];
  products: Product[];
  categories: Category[];
  loading: boolean;
  notification: Notification | null;
  login: (email: string, pass: string) => Promise<void>;
  register: (email: string, pass: string, metadata: any) => Promise<void>;
  logout: () => Promise<void>;
  updateProfile: (data: Partial<User>) => Promise<void>;
  addToCart: (product: Product) => void;
  removeFromCart: (productId: number) => void;
  updateCartQuantity: (productId: number, quantity: number) => void;
  clearCart: () => void;
  toggleWishlist: (productId: number) => Promise<void>;
  isInWishlist: (productId: number) => boolean;
  placeOrder: (orderData: any) => Promise<void>;
  getCartTotal: () => number;
  fetchProducts: () => Promise<void>;
  fetchOrderById: (orderId: string) => Promise<Order | null>;
  fetchProductGallery: (productId: number) => Promise<string[]>;
  addReview: (productId: number, rating: number, comment: string) => Promise<void>;
  fetchReviews: (productId: number) => Promise<Review[]>;
  sendContactMessage: (data: { name: string; email: string; subject: string; message: string }) => Promise<void>;
  showNotification: (message: string, type?: 'success' | 'error' | 'info') => void;
}

const ShopContext = createContext<ShopContextType | undefined>(undefined);

export const useShop = () => {
  const context = useContext(ShopContext);
  if (!context) {
    throw new Error('useShop must be used within a ShopProvider');
  }
  return context;
};

export const ShopProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [wishlist, setWishlist] = useState<number[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [notification, setNotification] = useState<Notification | null>(null);

  const fetchProfile = async (userId: string, email: string) => {
    const { data } = await supabase
      .from('profiles')
      .select('*')
      .eq('id', userId)
      .single();
    
    if (data) {
      setUser({
        id: data.id,
        email: data.email || email,
        name: data.name || 'User',
        mobile: data.mobile || '',
        address: data.address || '',
        city: data.city || '',
        state: data.state || '',
        pincode: data.pincode || '',
        role: 'customer'
      });
    } else {
      setUser({
        id: userId,
        email: email,
        name: 'User',
        mobile: '',
        role: 'customer'
      });
    }
  };

  const fetchWishlist = async (userId: string) => {
    const { data } = await supabase
      .from('wishlist')
      .select('product_id')
      .eq('user_id', userId);
    if (data) {
      setWishlist(data.map(item => item.product_id));
    }
  };

  useEffect(() => {
    const init = async () => {
      setLoading(true);
      
      const { data: { session } } = await supabase.auth.getSession();
      if (session?.user) {
        await Promise.all([
          fetchProfile(session.user.id, session.user.email!),
          fetchOrders(session.user.id),
          fetchWishlist(session.user.id)
        ]);
      }

      await Promise.all([fetchCategories(), fetchProducts()]);

      const storedCart = localStorage.getItem('shopnest_cart');
      if (storedCart) setCart(JSON.parse(storedCart));

      setLoading(false);
    };

    init();

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      if (session?.user) {
        fetchProfile(session.user.id, session.user.email!);
        fetchOrders(session.user.id);
        fetchWishlist(session.user.id);
      } else {
        setUser(null);
        setOrders([]);
        setWishlist([]);
      }
    });

    return () => subscription.unsubscribe();
  }, []);

  useEffect(() => {
    localStorage.setItem('shopnest_cart', JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    if (notification) {
      const timer = setTimeout(() => setNotification(null), 3000);
      return () => clearTimeout(timer);
    }
  }, [notification]);

  const showNotification = (message: string, type: 'success' | 'error' | 'info' = 'success') => {
    setNotification({ message, type });
  };

  const fetchCategories = async () => {
    const { data } = await supabase.from('categories').select('*');
    if (data) setCategories(data);
  };

  const fetchProducts = async () => {
    const { data } = await supabase.from('products').select('*').order('id', { ascending: true });
    if (data) setProducts(data);
  };

  const fetchOrders = async (userId: string) => {
    const { data } = await supabase
      .from('orders')
      .select('*, order_items(*, products(*))')
      .eq('user_id', userId)
      .order('created_at', { ascending: false });
    
    if (data) {
      const mappedOrders = data.map(o => ({
        id: o.id,
        userId: o.user_id,
        items: o.order_items.map((oi: any) => ({
          ...oi.products,
          quantity: oi.quantity
        })),
        totalAmount: o.total_amount,
        status: o.status,
        date: o.created_at,
        paymentMethod: o.payment_method,
        deliveryAddress: o.delivery_address
      }));
      setOrders(mappedOrders);
    }
  };

  const fetchOrderById = async (orderId: string): Promise<Order | null> => {
    const { data, error } = await supabase
      .from('orders')
      .select('*, order_items(*, products(*))')
      .eq('id', orderId)
      .single();

    if (error || !data) return null;

    return {
      id: data.id,
      userId: data.user_id,
      items: data.order_items.map((oi: any) => ({
        ...oi.products,
        quantity: oi.quantity
      })),
      totalAmount: data.total_amount,
      status: data.status,
      date: data.created_at,
      paymentMethod: data.payment_method,
      deliveryAddress: data.delivery_address
    };
  };

  const fetchProductGallery = async (productId: number): Promise<string[]> => {
    const { data, error } = await supabase
      .from('product_gallery')
      .select('image_file')
      .eq('product_id', productId);
    
    if (error || !data) return [];
    return data.map(item => item.image_file).filter(Boolean) as string[];
  };

  const login = async (email: string, pass: string) => {
    const { error } = await supabase.auth.signInWithPassword({ email, password: pass });
    if (error) throw error;
  };

  const register = async (email: string, pass: string, metadata: any) => {
    const { error } = await supabase.auth.signUp({ 
      email, 
      password: pass,
      options: { data: metadata }
    });
    if (error) throw error;
  };

  const logout = async () => {
    await supabase.auth.signOut();
    setUser(null);
    setCart([]);
    setOrders([]);
    setWishlist([]);
  };

  const updateProfile = async (data: Partial<User>) => {
    if (!user) return;
    const { error } = await supabase
      .from('profiles')
      .update({
        address: data.address,
        city: data.city,
        state: data.state,
        pincode: data.pincode,
        updated_at: new Date().toISOString()
      })
      .eq('id', user.id);
    if (error) throw error;
    await fetchProfile(user.id, user.email);
    showNotification('Address saved successfully!', 'success');
  };

  const addToCart = (product: Product) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
  };

  const removeFromCart = (productId: number) => {
    setCart((prev) => prev.filter((item) => item.id !== productId));
  };

  const updateCartQuantity = (productId: number, quantity: number) => {
    if (quantity < 1) return;
    setCart((prev) =>
      prev.map((item) => (item.id === productId ? { ...item, quantity } : item))
    );
  };

  const clearCart = () => setCart([]);

  const isInWishlist = (productId: number) => wishlist.includes(productId);

  const toggleWishlist = async (productId: number) => {
    if (!user) {
      showNotification('Please login to use Wishlist', 'info');
      return;
    }
    const alreadyExists = isInWishlist(productId);
    if (alreadyExists) {
      const { error } = await supabase
        .from('wishlist')
        .delete()
        .eq('user_id', user.id)
        .eq('product_id', productId);
      if (!error) {
        setWishlist(prev => prev.filter(id => id !== productId));
        showNotification('Removed from Wishlist', 'info');
      }
    } else {
      const { error } = await supabase
        .from('wishlist')
        .insert({ user_id: user.id, product_id: productId });
      if (!error) {
        setWishlist(prev => [...prev, productId]);
        showNotification('Added to Wishlist!', 'success');
      }
    }
  };

  const placeOrder = async (orderData: any) => {
    if (!user) return;
    const { data: order, error: orderError } = await supabase
      .from('orders')
      .insert({
        user_id: user.id,
        total_amount: orderData.totalAmount,
        status: 'Pending',
        payment_method: orderData.paymentMethod,
        delivery_address: orderData.deliveryAddress
      })
      .select().single();
    if (orderError) throw orderError;
    const orderItems = cart.map(item => ({
      order_id: order.id,
      product_id: item.id,
      quantity: item.quantity,
      price: item.price
    }));
    const { error: itemsError } = await supabase.from('order_items').insert(orderItems);
    if (itemsError) throw itemsError;
    await fetchOrders(user.id);
    clearCart();
  };

  const getCartTotal = () => cart.reduce((total, item) => total + item.price * item.quantity, 0);

  const addReview = async (productId: number, rating: number, comment: string) => {
    if (!user) throw new Error("Must be logged in");
    
    const { error: reviewError } = await supabase.from('reviews').insert({
      product_id: productId,
      user_id: user.id,
      user_name: user.name,
      rating,
      comment
    });
    if (reviewError) throw reviewError;

    const { data: productData, error: productFetchError } = await supabase
      .from('products')
      .select('rating, reviews')
      .eq('id', productId)
      .single();

    if (!productFetchError && productData) {
      const currentRating = Number(productData.rating) || 0;
      const currentReviewsCount = Number(productData.reviews) || 0;
      
      const newReviewsCount = currentReviewsCount + 1;
      const newAverageRating = ((currentRating * currentReviewsCount) + rating) / newReviewsCount;

      const { error: updateError } = await supabase
        .from('products')
        .update({
          rating: Number(newAverageRating.toFixed(2)),
          reviews: newReviewsCount
        })
        .eq('id', productId);
      
      if (updateError) console.error("Error updating product stats:", updateError);
    }

    await fetchProducts(); 
  };

  const fetchReviews = async (productId: number): Promise<Review[]> => {
    const { data, error } = await supabase
      .from('reviews')
      .select('*')
      .eq('product_id', productId)
      .order('created_at', { ascending: false });
    if (error) return [];
    return data as Review[];
  };

  const sendContactMessage = async (data: { name: string; email: string; subject: string; message: string }) => {
    const { error } = await supabase.from('contact_messages').insert(data);
    if (error) throw error;
  };

  return (
    <ShopContext.Provider
      value={{
        user, cart, wishlist, orders, products, categories, loading, notification,
        login, register, logout, updateProfile, addToCart, removeFromCart,
        updateCartQuantity, clearCart, toggleWishlist, isInWishlist, placeOrder, getCartTotal, fetchProducts,
        fetchOrderById, fetchProductGallery, addReview, fetchReviews, sendContactMessage, showNotification
      }}
    >
      {children}
    </ShopContext.Provider>
  );
};