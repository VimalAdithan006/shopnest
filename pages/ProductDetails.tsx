import React, { useState, useMemo, useEffect, useRef } from 'react';
import { useParams, Link, useNavigate, useLocation } from 'react-router-dom';
import { Star, ShoppingCart, ArrowLeft, ShieldCheck, Truck, Plus, Minus, Send, Loader2, AlertCircle, CheckCircle2, Zap, Share2, Heart, Info, Tag, X, ChevronRight, MessageSquare, TicketPercent } from 'lucide-react';
import { useShop } from '../context/ShopContext';
import { Review } from '../types';
import { getPublicUrl } from '../lib/supabase';

export const ProductDetails: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const location = useLocation();
  const { addToCart, cart, updateCartQuantity, user, products, loading, addReview, fetchReviews, fetchProductGallery, showNotification, toggleWishlist, isInWishlist } = useShop();
  
  const [activeTab, setActiveTab] = useState<'description' | 'specs' | 'reviews'>('description');
  const [reviews, setReviews] = useState<Review[]>([]);
  const [galleryImages, setGalleryImages] = useState<string[]>([]);
  const [loadingReviews, setLoadingReviews] = useState(false);
  const [isAllReviewsOpen, setIsAllReviewsOpen] = useState(false);

  const [formRating, setFormRating] = useState(0);
  const [formHover, setFormHover] = useState(0);
  const [formComment, setFormComment] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [selectedImage, setSelectedImage] = useState<string>('');

  const reviewsRef = useRef<HTMLDivElement>(null);
  const modalContentRef = useRef<HTMLDivElement>(null);

  const product = useMemo(() => {
    return products.find(p => p.id === Number(id));
  }, [id, products]);

  // Handle image collection
  const allImages = useMemo(() => {
    if (!product) return [];
    const list: string[] = [product.image];
    
    if (product.images) {
      if (Array.isArray(product.images)) {
        list.push(...product.images);
      } else if (typeof product.images === 'string') {
        try {
          const parsed = JSON.parse(product.images);
          if (Array.isArray(parsed)) list.push(...parsed);
        } catch {
          const split = (product.images as string).split(',').map(s => s.trim());
          list.push(...split);
        }
      }
    }

    if (galleryImages.length > 0) {
      list.push(...galleryImages);
    }

    return Array.from(new Set(list.filter(Boolean)));
  }, [product, galleryImages]);

  useEffect(() => {
    if (isAllReviewsOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
  }, [isAllReviewsOpen]);

  useEffect(() => {
    if (product) {
      setSelectedImage(product.image);
      loadReviews(product.id);
      loadGallery(product.id);
    }
  }, [product]);

  const loadReviews = async (prodId: number) => {
    setLoadingReviews(true);
    const data = await fetchReviews(prodId);
    setReviews(data);
    setLoadingReviews(false);
  };

  const loadGallery = async (prodId: number) => {
    try {
      const images = await fetchProductGallery(prodId);
      if (images && images.length > 0) {
        setGalleryImages(images);
      }
    } catch (err) {
      console.error("Gallery fetch failed", err);
    }
  };

  const scrollToReviews = () => {
    setActiveTab('reviews');
    setTimeout(() => {
      reviewsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 100);
  };

  const handleReviewSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (formRating === 0) { showNotification('Please select stars.', 'error'); return; }
    if (!formComment.trim()) { showNotification('Please write a comment.', 'error'); return; }

    setIsSubmitting(true);
    try {
      if (product) {
        await addReview(product.id, formRating, formComment);
        showNotification('Review posted!', 'success');
        setFormRating(0);
        setFormComment('');
        await loadReviews(product.id);
      }
    } catch (err: any) {
      showNotification('Failed to post review.', 'error');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleAddToCart = () => {
    if (!product) return;
    if (!user) {
      showNotification("Please login first", 'info');
      navigate(`/login?redirect=${location.pathname}`);
      return;
    }
    addToCart(product);
    showNotification(`Added to cart!`, 'success');
  };

  const handleBuyNow = () => {
    if (!product) return;
    if (!user) {
      showNotification("Please login first", 'info');
      navigate(`/login?redirect=${location.pathname}`);
      return;
    }
    addToCart(product);
    navigate('/checkout');
  };

  const isLiked = product ? isInWishlist(product.id) : false;
  const isOutOfStock = product ? product.stock <= 0 : true;

  if (loading) return <div className="min-h-screen flex items-center justify-center bg-brand-600"><Loader2 className="w-8 h-8 animate-spin text-white" /></div>;
  if (!product) return <div className="max-w-[1400px] mx-auto px-4 py-32 text-center bg-brand-600"><h2 className="text-3xl font-bold text-white mb-4">Product not found</h2><Link to="/shop" className="text-white font-bold hover:underline underline-offset-8 text-lg">Return to Shop</Link></div>;

  const discountPercentage = product.originalPrice ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100) : 0;
  
  const activeImage = selectedImage || product.image;

  return (
    <>
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 py-4 sm:py-6 reveal-on-scroll">
        {/* Responsive Breadcrumbs */}
        <nav className="flex items-center text-[10px] sm:text-[11px] font-bold text-white/70 uppercase tracking-widest mb-4 sm:mb-6 overflow-x-auto no-scrollbar whitespace-nowrap">
          <Link to="/" className="hover:text-white transition-colors">Home</Link>
          <span className="mx-2">/</span>
          <Link to="/shop" className="hover:text-white transition-colors">Shop</Link>
          <span className="mx-2">/</span>
          <span className="text-white truncate max-w-[120px] sm:max-w-none">{product.name}</span>
        </nav>

        <div className="bg-white rounded-[1.5rem] sm:rounded-[2.5rem] shadow-2xl border border-white/20 overflow-hidden">
          <div className="flex flex-col lg:flex-row">
            {/* LEFT: Image Gallery Section (Optimized for Mobile) */}
            <div className="lg:w-[50%] p-3 sm:p-10 flex flex-col border-b lg:border-b-0 lg:border-r border-slate-50 bg-white">
              <div className="flex flex-col sm:flex-row gap-4 sm:gap-6">
                {/* Thumbnails list - Scrollable horizontal on mobile, vertical on desktop */}
                {allImages.length > 1 && (
                  <div className="flex sm:flex-col flex-row space-x-3 sm:space-x-0 sm:space-y-4 w-full sm:w-24 overflow-x-auto sm:overflow-y-auto no-scrollbar py-2 order-2 sm:order-1">
                    {allImages.map((img, idx) => (
                      <button 
                        key={idx} 
                        onMouseEnter={() => setSelectedImage(img)}
                        onClick={() => setSelectedImage(img)} 
                        className={`relative w-16 h-16 sm:w-24 sm:h-24 flex-shrink-0 rounded-xl sm:rounded-2xl border-2 transition-all duration-300 ${activeImage === img ? 'border-brand-600 ring-2 sm:ring-4 ring-brand-50 shadow-lg scale-105' : 'border-slate-100'}`}
                      >
                        <img src={getPublicUrl(img)} alt={`Thumbnail ${idx + 1}`} className="w-full h-full object-contain bg-white rounded-lg sm:rounded-xl" />
                      </button>
                    ))}
                  </div>
                )}
                
                {/* Main Product View Container */}
                <div className="relative flex-1 aspect-square sm:aspect-square bg-slate-50/30 p-4 sm:p-12 border border-slate-100 rounded-[1.5rem] sm:rounded-[2.5rem] flex items-center justify-center overflow-hidden group order-1 sm:order-2">
                  <img src={getPublicUrl(activeImage)} alt={product.name} className="w-full h-full object-contain group-hover:scale-110 transition-transform duration-700" />
                  <button onClick={() => toggleWishlist(product.id)} className={`absolute top-4 right-4 sm:top-6 sm:right-6 p-3 sm:p-4 rounded-full shadow-2xl border-2 transition-all ${isLiked ? 'bg-red-50 border-red-100 text-red-600' : 'bg-white border-brand-600 text-brand-600 active:scale-90'}`}>
                    <Heart className={`w-5 h-5 sm:w-6 sm:h-6 ${isLiked ? 'fill-red-600 text-red-600' : ''}`} />
                  </button>
                </div>
              </div>
            </div>

            {/* RIGHT: Details & Buy Actions */}
            <div className="lg:w-[50%] p-5 sm:p-14 flex flex-col text-gray-900">
              <span className="text-[10px] sm:text-[11px] font-bold text-brand-600 uppercase tracking-[0.2em] bg-brand-50 px-3 py-1 sm:px-4 sm:py-1.5 rounded-full w-fit mb-4 sm:mb-6">{product.category}</span>
              <h1 className="text-2xl sm:text-5xl font-bold leading-tight mb-4 sm:mb-6 tracking-tight">{product.name}</h1>
              
              <div className="flex items-center space-x-4 sm:space-x-6 mb-6 sm:mb-10">
                <button onClick={scrollToReviews} className="flex items-center bg-emerald-600 text-white px-3 py-1 sm:px-4 sm:py-1.5 rounded-lg sm:rounded-xl text-sm sm:text-lg font-bold shadow-lg">
                  {product.rating.toFixed(1)} <Star className="w-3.5 h-3.5 sm:w-4 sm:h-4 ml-1 fill-current" />
                </button>
                <button onClick={scrollToReviews} className="text-gray-400 text-[10px] sm:text-xs font-bold hover:text-brand-600 transition-colors uppercase tracking-widest border-b border-dashed border-gray-200">
                  {product.reviews.toLocaleString()} Customer Reviews
                </button>
              </div>

              <div className="mb-8 sm:mb-12 bg-slate-50/50 p-6 sm:p-8 rounded-[1.5rem] sm:rounded-[3rem] border border-slate-100">
                <div className="flex items-end space-x-3 sm:space-x-4">
                  <span className="text-3xl sm:text-5xl font-bold text-gray-900">₹{product.price.toLocaleString('en-IN')}</span>
                  {product.originalPrice && product.originalPrice > product.price && (
                    <div className="flex flex-col pb-0.5 sm:pb-1">
                      <span className="text-sm sm:text-xl text-gray-400 line-through font-bold">₹{product.originalPrice.toLocaleString('en-IN')}</span>
                      <span className="text-sm sm:text-xl font-bold text-emerald-600">{discountPercentage}% OFF</span>
                    </div>
                  )}
                </div>
                <p className="text-[10px] sm:text-[12px] font-bold text-emerald-600 mt-3 sm:mt-4 flex items-center">
                  <CheckCircle2 className="w-4 h-4 sm:w-5 h-5 mr-1.5 sm:mr-2" /> {product.delivery_info || 'Express delivery to your pincode'}
                </p>
                <div className="mt-4 sm:mt-6">
                  {product.stock > 0 ? (
                    <span className="px-3 py-1.5 sm:px-4 sm:py-2 rounded-lg sm:rounded-xl text-[9px] sm:text-[11px] font-bold bg-emerald-100 text-emerald-700 border border-emerald-200 uppercase tracking-widest">In Stock</span>
                  ) : (
                    <span className="px-3 py-1.5 sm:px-4 sm:py-2 rounded-lg sm:rounded-xl text-[9px] sm:text-[11px] font-bold bg-red-100 text-red-700 border border-red-200 uppercase tracking-widest">Sold Out</span>
                  )}
                </div>
              </div>

              {/* ACTION BUTTONS: Fixed responsiveness */}
              <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 mb-8 sm:mb-12">
                <button 
                  onClick={handleAddToCart} 
                  disabled={isOutOfStock} 
                  className="w-full sm:flex-1 h-16 sm:h-24 rounded-xl sm:rounded-[1.5rem] font-bold bg-white text-brand-600 border-2 border-brand-100 hover:bg-brand-50 disabled:opacity-50 uppercase tracking-[0.15em] sm:tracking-[0.2em] flex items-center justify-center text-sm sm:text-lg transition-all shadow-lg active:scale-95"
                >
                  <ShoppingCart className="w-5 h-5 sm:w-8 sm:h-8 mr-2 sm:mr-4" /> Add to Cart
                </button>
                <button 
                  onClick={handleBuyNow} 
                  disabled={isOutOfStock} 
                  className="w-full sm:flex-1 h-16 sm:h-24 rounded-xl sm:rounded-[1.5rem] font-bold bg-brand-600 text-white hover:bg-brand-700 disabled:opacity-50 uppercase tracking-[0.15em] sm:tracking-[0.2em] flex items-center justify-center text-sm sm:text-lg transition-all shadow-xl shadow-brand-600/30 active:scale-95"
                >
                  <Zap className="w-5 h-5 sm:w-8 sm:h-8 mr-2 sm:mr-4" /> Buy Now
                </button>
              </div>

              {/* Highlights Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
                <div className="flex items-center p-4 sm:p-6 bg-white rounded-2xl sm:rounded-3xl border-2 border-slate-50 shadow-sm">
                  <div className="p-3 sm:p-4 bg-brand-50 rounded-xl sm:rounded-2xl mr-4 sm:mr-5">
                    <Truck className="w-6 h-6 sm:w-8 sm:h-8 text-brand-600" />
                  </div>
                  <div>
                    <p className="text-[9px] sm:text-[11px] font-bold text-slate-400 uppercase tracking-widest">Delivery</p>
                    <p className="text-sm sm:text-base font-bold text-gray-900">Fast Shipping</p>
                  </div>
                </div>
                <div className="flex items-center p-4 sm:p-6 bg-white rounded-2xl sm:rounded-3xl border-2 border-slate-50 shadow-sm">
                  <div className="p-3 sm:p-4 bg-brand-50 rounded-xl sm:rounded-2xl mr-4 sm:mr-5">
                    <ShieldCheck className="w-6 h-6 sm:w-8 sm:h-8 text-brand-600" />
                  </div>
                  <div>
                    <p className="text-[9px] sm:text-[11px] font-bold text-slate-400 uppercase tracking-widest">Service</p>
                    <p className="text-sm sm:text-base font-bold text-gray-900">{product.warranty_info || '1 Year Warranty'}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* TABS SECTION - Responsive behavior */}
          <div className="border-t border-slate-100" ref={reviewsRef}>
            <div className="flex bg-slate-50 px-4 sm:px-14 border-b border-slate-100 overflow-x-auto no-scrollbar whitespace-nowrap">
              {[
                { label: 'Overview', key: 'description' },
                { label: 'Technical Details', key: 'specs' },
                { label: 'Reviews', key: 'reviews' }
              ].map((tab) => (
                <button 
                  key={tab.key} 
                  onClick={() => setActiveTab(tab.key as any)} 
                  className={`px-6 sm:px-10 py-5 sm:py-8 text-[10px] sm:text-[12px] font-bold uppercase tracking-[0.2em] sm:tracking-[0.3em] border-b-4 transition-all ${activeTab === tab.key ? 'border-brand-600 text-brand-600 bg-white' : 'border-transparent text-gray-400 hover:text-gray-600'}`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <div className="p-6 sm:p-16 text-gray-900 bg-white">
              {activeTab === 'description' && (
                <div className="max-w-4xl animate-fade-in">
                  <h3 className="text-xl sm:text-2xl font-bold mb-6 sm:mb-8">About this product</h3>
                  <p className="text-gray-600 leading-relaxed font-medium text-base sm:text-xl">{product.description}</p>
                </div>
              )}
              
              {activeTab === 'specs' && (
                <div className="max-w-4xl animate-fade-in">
                  <h3 className="text-xl sm:text-2xl font-bold mb-6 sm:mb-10 text-gray-900">Technical Details</h3>
                  {product.specs && Object.entries(product.specs).length > 0 ? (
                    <div className="border-t border-slate-200">
                      {Object.entries(product.specs).map(([key, value], i) => (
                        <div 
                          key={i} 
                          className="flex flex-col sm:grid sm:grid-cols-[1fr_2fr] lg:grid-cols-[300px_1fr] py-4 sm:py-5 border-b border-slate-200 hover:bg-slate-50/50 transition-colors"
                        >
                          <span className="text-[11px] sm:text-[13px] font-bold text-gray-800 uppercase tracking-tight mb-1 sm:mb-0 px-2 sm:px-6">
                            {key}
                          </span>
                          <span className="text-sm sm:text-[15px] font-medium text-gray-600 px-2 sm:px-6">
                            {value}
                          </span>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="text-gray-400 italic font-bold py-10">Standard technical details apply.</p>
                  )}
                </div>
              )}

              {activeTab === 'reviews' && (
                <div className="max-w-6xl animate-fade-in">
                  <div className="flex flex-col md:flex-row items-center gap-8 sm:gap-12 mb-12 sm:mb-20">
                    <div className="text-center p-8 sm:p-10 bg-brand-50 rounded-[2rem] sm:rounded-[3rem] min-w-full sm:min-w-[240px] shadow-sm">
                       <p className="text-6xl sm:text-7xl font-bold text-brand-600 mb-2 sm:mb-4">{product.rating.toFixed(1)}</p>
                       <div className="flex justify-center text-amber-400 mb-2 sm:mb-4">
                         {[...Array(5)].map((_, i) => <Star key={i} className={`w-5 h-5 sm:w-6 sm:h-6 ${i < Math.round(product.rating) ? 'fill-current' : 'text-amber-200/50'}`} />)}
                       </div>
                       <p className="text-[10px] sm:text-[11px] font-bold text-brand-400 uppercase tracking-widest">Customer Score</p>
                    </div>
                    <div className="flex-1 w-full space-y-4 sm:space-y-6 text-center md:text-left">
                       <h3 className="text-2xl sm:text-3xl font-bold tracking-tight">Verified Feedback</h3>
                       <p className="text-gray-500 font-medium text-base sm:text-lg">Discover experiences from our global shopping community.</p>
                       <button 
                         onClick={() => setIsAllReviewsOpen(true)}
                         className="px-8 py-4 sm:px-10 sm:py-5 bg-white border-2 border-slate-100 rounded-xl sm:rounded-[1.5rem] font-bold uppercase tracking-widest text-[10px] sm:text-[11px] text-gray-600 hover:border-brand-600 hover:text-brand-600 transition-all flex items-center mx-auto md:mx-0 shadow-sm"
                       >
                         View All Reviews <ChevronRight className="w-5 h-5 ml-2" />
                       </button>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 sm:gap-16">
                    <div className="bg-slate-50 rounded-[2rem] sm:rounded-[3rem] p-8 sm:p-14 border border-slate-100 shadow-sm">
                      <h3 className="text-lg sm:text-xl font-bold mb-8 sm:mb-10 uppercase tracking-widest">Write a Review</h3>
                      {user ? (
                        <form onSubmit={handleReviewSubmit} className="space-y-6 sm:space-y-8">
                          <div className="flex space-x-3 sm:space-x-4 bg-white p-4 sm:p-6 rounded-xl sm:rounded-[1.5rem] w-fit border border-slate-100">
                            {[1, 2, 3, 4, 5].map((star) => (
                              <button key={star} type="button" onClick={() => setFormRating(star)} onMouseEnter={() => setFormHover(star)} onMouseLeave={() => setFormHover(0)}>
                                <Star className={`w-10 h-10 sm:w-12 sm:h-12 transition-all ${star <= (formHover || formRating) ? 'text-amber-400 fill-current scale-110' : 'text-amber-300'}`} />
                              </button>
                            ))}
                          </div>
                          <textarea 
                            required 
                            value={formComment} 
                            onChange={(e) => setFormComment(e.target.value)} 
                            placeholder="Share your thoughts..." 
                            className="w-full px-6 py-4 sm:px-8 sm:py-6 rounded-xl sm:rounded-[1.5rem] border-2 border-white bg-white focus:border-brand-600 outline-none resize-none font-bold text-base sm:text-lg shadow-sm min-h-[150px] sm:min-h-[200px]" 
                          />
                          <button type="submit" disabled={isSubmitting} className="w-full h-16 sm:h-20 bg-brand-600 text-white rounded-xl sm:rounded-[1.5rem] font-bold uppercase tracking-widest shadow-xl hover:bg-brand-700 active:scale-95 disabled:opacity-50 flex justify-center items-center">
                            {isSubmitting ? <Loader2 className="animate-spin w-5 h-5 sm:w-6 sm:h-6 mr-3" /> : <Send className="w-5 h-5 sm:w-6 sm:h-6 mr-3" />} Post Review
                          </button>
                        </form>
                      ) : (
                        <div className="text-center py-12 sm:py-16 bg-white rounded-2xl sm:rounded-[2.5rem] border-2 border-dashed border-slate-200">
                          <p className="text-gray-400 font-bold italic mb-6 sm:mb-8">Please login to write a review.</p>
                          <Link to="/login" className="bg-brand-600 text-white px-8 py-3 sm:px-10 sm:py-4 rounded-xl sm:rounded-2xl font-bold uppercase tracking-widest text-[10px] sm:text-[12px] hover:bg-brand-700 shadow-xl">Go to Login</Link>
                        </div>
                      )}
                    </div>
                    
                    <div className="space-y-6 sm:space-y-8">
                        <h3 className="text-[10px] sm:text-[11px] font-bold text-slate-400 uppercase tracking-[0.3em] mb-4">Latest Feedback</h3>
                        {reviews.length > 0 ? reviews.slice(0, 3).map((review) => (
                          <div key={review.id} className="bg-white p-6 sm:p-8 rounded-[1.5rem] sm:rounded-[2rem] border border-slate-50 shadow-sm hover:shadow-xl transition-all duration-500">
                            <div className="flex items-center justify-between mb-4 sm:mb-6">
                              <div className="flex items-center">
                                <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl sm:rounded-2xl bg-brand-600 text-white flex items-center justify-center font-bold text-base sm:text-lg mr-4 sm:mr-5 shadow-lg">{review.user_name.charAt(0)}</div>
                                <div><p className="font-bold text-sm sm:text-lg">{review.user_name}</p><p className="text-[9px] sm:text-[10px] text-slate-400 font-bold uppercase tracking-widest">{new Date(review.created_at).toLocaleDateString()}</p></div>
                              </div>
                              <div className="flex text-amber-400">{[...Array(5)].map((_, j) => (<Star key={j} className={`w-3.5 h-3.5 sm:w-4 sm:h-4 ${j < review.rating ? 'fill-current' : 'text-amber-200/50'}`} />))}</div>
                            </div>
                            <p className="text-gray-600 text-sm sm:text-base font-bold leading-relaxed italic">"{review.comment}"</p>
                          </div>
                        )) : (
                          <div className="text-center py-16 sm:py-20 border-2 border-dashed border-slate-100 rounded-[2rem] sm:rounded-[2.5rem]">
                            <p className="text-gray-300 italic font-bold uppercase tracking-widest">No reviews yet.</p>
                          </div>
                        )}
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* ALL REVIEWS OVERLAY */}
      {isAllReviewsOpen && (
        <div className="fixed inset-0 z-[100] bg-slate-950/90 backdrop-blur-md flex items-end sm:items-center justify-center p-0 sm:p-10 animate-fade-in">
          <div className="bg-white w-full max-w-5xl h-[92vh] sm:h-[85vh] rounded-t-[2.5rem] sm:rounded-[4rem] shadow-2xl overflow-hidden flex flex-col animate-slide-in-up">
              <div className="px-8 sm:px-16 py-8 sm:py-10 border-b border-slate-50 flex items-center justify-between flex-shrink-0 bg-white">
                  <div>
                    <h2 className="text-2xl sm:text-4xl font-bold text-gray-900 tracking-tight">Customer Reviews</h2>
                    <p className="text-[10px] sm:text-[11px] font-bold text-slate-400 uppercase tracking-[0.3em] mt-1 sm:mt-2 truncate max-w-[200px] sm:max-w-none">{product.name}</p>
                  </div>
                  <button onClick={() => setIsAllReviewsOpen(false)} className="p-4 sm:p-5 bg-slate-50 rounded-xl sm:rounded-2xl text-gray-400 hover:text-brand-600 transition-colors active:scale-90 shadow-sm">
                    <X className="w-6 h-6 sm:w-8 sm:h-8" />
                  </button>
              </div>

              <div ref={modalContentRef} className="flex-1 overflow-y-auto p-6 sm:p-16 no-scrollbar bg-slate-50/20">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
                    {reviews.map((review) => (
                        <div key={review.id} className="bg-white p-8 sm:p-10 rounded-[2rem] sm:rounded-[3rem] border border-slate-100 hover:shadow-2xl transition-all duration-500 group">
                          <div className="flex items-center justify-between mb-6 sm:mb-8">
                              <div className="flex items-center">
                                <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-xl sm:rounded-2xl bg-brand-600 text-white flex items-center justify-center font-bold text-lg sm:text-xl shadow-xl group-hover:scale-110 transition-transform">
                                    {review.user_name.charAt(0)}
                                </div>
                                <div className="ml-4 sm:ml-5">
                                    <p className="font-bold text-gray-900 text-base sm:text-lg">{review.user_name}</p>
                                    <p className="text-[9px] sm:text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em]">{new Date(review.created_at).toLocaleDateString()}</p>
                                </div>
                              </div>
                              <div className="flex items-center space-x-1 sm:space-x-1.5 text-amber-400">
                                {[...Array(5)].map((_, j) => (
                                    <Star key={j} className={`w-3.5 h-3.5 sm:w-4 sm:h-4 ${j < review.rating ? 'fill-current' : 'text-slate-200'}`} />
                                ))}
                              </div>
                          </div>
                          <p className="text-gray-600 font-bold leading-relaxed text-base sm:text-lg italic">
                              "{review.comment}"
                          </p>
                        </div>
                    ))}
                  </div>
              </div>

              <div className="px-8 sm:px-10 py-6 sm:py-8 bg-slate-50 border-t border-slate-100 flex items-center justify-center">
                  <p className="text-[9px] sm:text-[11px] font-bold text-slate-400 uppercase tracking-[0.4em] flex items-center">
                    <MessageSquare className="w-4 h-4 sm:w-5 h-5 mr-3 sm:mr-4 text-brand-600" /> 100% Verified Community Feedback
                  </p>
              </div>
          </div>
        </div>
      )}
    </>
  );
};
