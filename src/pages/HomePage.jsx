import React, { useState, useEffect } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Autoplay, EffectFade } from 'swiper/modules';
import { Star, ArrowRight, Quote, ArrowLeft, Plus, Heart, ShoppingCart } from 'lucide-react';
import { Truck, ShieldCheck, Zap, Leaf, Timer } from 'lucide-react';
import { Mail, Phone, MapPin, MessageCircle, Send, ChevronRight, ChevronDown } from 'lucide-react';

// Swiper styles import karein
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import 'swiper/css/effect-fade';

const categories = [
  { id: 1, title: 'Frozen Foods', count: 5, img: '', bg: '#E5EFE2', textColor: '#5C8C10' },
  { id: 2, title: 'Meat and Fish', count: 2, img: '/images/category/5/category-2.jpg', bg: '#F6E9E9', textColor: '#FA3737' },
  { id: 3, title: 'Milk & Dairy', count: 2, img: '/images/category/5/category-3.jpg', bg: '#FFF1E5', textColor: '#F87117' },
  { id: 4, title: 'Beverages', count: 3, img: '/images/category/5/category-4.jpg', bg: '#EBF4F1', textColor: '#5C8C10' },
  { id: 5, title: 'Vegetables', count: 2, img: '/images/category/5/category-5.jpg', bg: '#FFF3E6', textColor: '#FF7B02' },
  { id: 6, title: 'Fruits', count: 3, img: '/images/category/5/category-6.jpg', bg: '#FEEFEF', textColor: '#F63C3B' },
];

const products = [
  { id: 1, category: 'Frozen Foods', tag: 'Baby Food', title: 'Ergonomic Linen Pants', price: 25.00, oldPrice: null, rating: 4.5, img: 'https://shofi-grocery.vercel.app/images/category/5/category-1.jpg' },
  { id: 2, category: 'Meat and Fish', tag: 'Fresh Fruit', title: 'Grapefruit Fun Facts', price: 34.83, oldPrice: 35.00, rating: 4, img: '/images/product/product-2.jpg' },
  { id: 3, category: 'Milk & Dairy', tag: 'Meat', title: 'Marshmallow Candy White', price: 50.00, oldPrice: null, rating: 5, img: '/images/product/product-3.jpg' },
  { id: 4, category: 'Meat and Fish', tag: 'Fish', title: 'Raw Meat on White', price: 58.80, oldPrice: 60.00, rating: 4.5, img: '/images/product/product-4.jpg' },
];

const testimonials = [
  {
    id: 1,
    name: "Priya Sharma",
    role: "Entrepreneur",
    image: "https://randomuser.me/api/portraits/women/44.jpg",
    content: "The quality and freshness are simply unmatched! My family loves every order. Shofi has become our go-to for organic groceries.",
    rating: 5
  },
  {
    id: 2,
    name: "Kwame Mensah",
    role: "Busy Dad",
    image: "https://randomuser.me/api/portraits/men/32.jpg",
    content: "Shofi made my life so much easier. Healthy groceries, delivered fast! No more long weekend trips to the supermarket.",
    rating: 5
  },
  {
    id: 3,
    name: "Olivia Chen",
    role: "Food Blogger",
    image: "https://randomuser.me/api/portraits/women/68.jpg",
    content: "I'm obsessed with their organic selection. My recipes have never tasted better! Highly recommend the seasonal fruits.",
    rating: 5
  },
  {
    id: 4,
    name: "Ahmed Al-Farsi",
    role: "Professional Chef",
    image: "https://randomuser.me/api/portraits/men/46.jpg",
    content: "Reliable, fresh, and fantastic customer service. Shofi is my secret ingredient for high-quality farm-to-table meals.",
    rating: 5
  },
  {
    id: 5,
    name: "Olivia Chen",
    role: "Food Blogger",
    image: "https://randomuser.me/api/portraits/women/68.jpg",
    content: "I'm obsessed with their organic selection. My recipes have never tasted better! Highly recommend the seasonal fruits.",
    rating: 5
  },
  {
    id: 6,
    name: "Ahmed Al-Farsi",
    role: "Professional Chef",
    image: "https://randomuser.me/api/portraits/men/46.jpg",
    content: "Reliable, fresh, and fantastic customer service. Shofi is my secret ingredient for high-quality farm-to-table meals.",
    rating: 5
  }
];

const features = [
  {
    id: 1,
    title: "Free Shipping",
    desc: "On orders over $50",
    icon: <Truck size={32} className="text-[#678E61]" />,
    bg: "bg-[#F4F7F2]"
  },
  {
    id: 2,
    title: "Eco-Friendly",
    desc: "100% Organic certified",
    icon: <Leaf size={32} className="text-[#678E61]" />,
    bg: "bg-[#F0F4EF]"
  },
  {
    id: 3,
    title: "Instant Delivery",
    desc: "Within 2 hours locally",
    icon: <Zap size={32} className="text-[#678E61]" />,
    bg: "bg-[#F4F7F2]"
  },
  {
    id: 4,
    title: "Secure Payment",
    desc: "100% Protected fintech",
    icon: <ShieldCheck size={32} className="text-[#678E61]" />,
    bg: "bg-[#F0F4EF]"
  }
];

const bestSellers = [
  {
    id: 17,
    tag: "Seafood",
    title: "Frozen Spinach & Greens",
    price: 60.00,
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSGGl0ZhBOpat5Yj9vcxOphgaflxMYNbzHX7Q&s",
    desc: "Organic, farm-fresh greens frozen at peak nutrition."
  },
  {
    id: 13,
    tag: "Fruits",
    title: "Mangosteen Organic",
    price: 78.00,
    image: "/images/product/product-13.jpg",
  },
  {
    id: 9,
    tag: "Beverage",
    title: "Soda Water Maker",
    price: 55.00,
    image: "/images/product/product-9.jpg",
  },
  {
    id: 8,
    tag: "Dairy",
    title: "Fresh Almond Milk",
    price: 12.00,
    image: "/images/product/product-8.jpg",
  }
];

const HomePage = () => {
  const [activeTab, setActiveTab] = useState('All Product');
  const tabs = ['All Product', 'Frozen Foods', 'Meat and Fish', 'Milk & Dairy'];
  const [expiryTime] = useState("Dec 30 2026 20:20:22");
  const [countdown, setCountdown] = useState({ days: 0, hours: 0, mins: 0, secs: 0 });


  // Countdown Logic
  useEffect(() => {
    const timer = setInterval(() => {
      const now = new Date().getTime();
      const distance = new Date(expiryTime).getTime() - now;
      if (distance < 0) clearInterval(timer);
      else {
        setCountdown({
          days: Math.floor(distance / (1000 * 60 * 60 * 24)),
          hours: Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
          mins: Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)),
          secs: Math.floor((distance % (1000 * 60)) / 1000),
        });
      }
    }, 1000);
    return () => clearInterval(timer);
  }, [expiryTime]);

  const filteredProducts = activeTab === 'All Product'
    ? products
    : products.filter(p => p.category === activeTab);

  const topSelling = [
    { id: 1, tag: 'Baby Food', title: 'Ergonomic Linen Pants', price: '$25', img: '/images/product/product-1.jpg' },
    { id: 3, tag: 'Meat', title: 'Marshmallow Candy White', price: '$50', img: '/images/product/product-3.jpg' },
    { id: 5, tag: 'Milk', title: 'Chocolate Protein Booster', price: '$65', img: '/images/product/product-5.jpg' },
  ]
  const topRated = [
    { id: 17, tag: 'Seafood', title: 'Frozen Spinach', price: '$60', img: '/images/product/product-17.jpg' },
    { id: 13, tag: 'Fruit', title: 'Mangosteen Organic', price: '$78', img: '/images/product/product-13.jpg' },
    { id: 9, tag: 'Drinks', title: 'Soda Water Maker', price: '$55', img: '/images/product/product-9.jpg' },
  ];
  return (
    <>
      <section className="relative min-h-[100vh] bg-[#F8F9F7] overflow-hidden mt-20 lg:mt-25">
        {/* Background Abstract Shapes */}
        <div className="absolute top-[-10%] right-[-5%] w-[300px] lg:w-[500px] h-[300px] lg:h-[500px] bg-[#678E61]/5 rounded-full blur-[80px] lg:blur-[100px] pointer-events-none" />
        <div className="absolute bottom-[-10%] left-[-5%] w-[250px] lg:w-[400px] h-[250px] lg:h-[400px] bg-[#678E61]/10 rounded-full blur-[80px] lg:blur-[100px] pointer-events-none" />

        <Swiper
          modules={[Navigation, Pagination, Autoplay, EffectFade]}
          effect="fade"
          loop={true}
          speed={1000}
          autoplay={{ delay: 6000, disableOnInteraction: false }}
          pagination={{ clickable: true, dynamicBullets: true }}
          className="h-auto min-h-[700px] lg:h-[90vh]"
        >
          {/* Slide 1 */}
          <SwiperSlide>
            <div className="container mx-auto h-full px-6 lg:px-16 flex items-center py-12 lg:py-0">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center w-full">

                {/* Image Side (Mobile pe Order 1) */}
                <div className="order-1 lg:order-2 relative flex justify-center items-center">
                  <div className="relative z-10 animate-float scale-90 lg:scale-100">
                    <img
                      src="https://shofi-grocery.vercel.app/images/slider/5/slider-1.png"
                      alt="Organic Veggies"
                      className="w-full max-w-[320px] lg:max-w-[550px] object-contain drop-shadow-[0_30px_30px_rgba(0,0,0,0.12)] lg:drop-shadow-[0_50px_50px_rgba(0,0,0,0.15)]"
                    />

                    {/* Floating Stat Card 1 - Responsive scaling */}
                    <div className="absolute -right-4 lg:-right-8 top-1/4 bg-white p-3 lg:p-4 rounded-2xl shadow-2xl border border-gray-100 animate-bounce-slow scale-75 lg:scale-100">
                      <div className="flex items-center gap-3">
                        <div className="bg-orange-100 p-2 rounded-lg text-orange-600 font-bold text-lg lg:text-xl">4.9</div>
                        <div>
                          <p className="text-[10px] text-gray-400 font-bold uppercase tracking-tighter">Rating</p>
                          <p className="text-sm font-black text-[#010F1C]">12k+ Reviews</p>
                        </div>
                      </div>
                    </div>

                    {/* Floating Price Card 2 */}
                    <div className="absolute -left-6 lg:-left-12 bottom-1/4 bg-[#678E61] p-3 lg:p-5 rounded-2xl lg:rounded-3xl shadow-2xl rotate-[-5deg] scale-90 lg:scale-100">
                      <p className="text-white/80 text-[10px] lg:text-xs font-bold uppercase italic">From</p>
                      <p className="text-white text-xl lg:text-3xl font-black">$09.99</p>
                    </div>
                  </div>

                  {/* Background Rotating Element */}
                  <div className="absolute w-[280px] lg:w-[450px] h-[280px] lg:h-[450px] border-[20px] lg:border-[40px] border-white rounded-full shadow-inner animate-spin-slow opacity-50" />
                </div>

                {/* Text Side (Mobile pe Order 2) */}
                <div className="order-2 lg:order-1 relative z-20 text-center lg:text-left">
                  <div className="inline-flex items-center gap-2 bg-white/80 backdrop-blur-md px-4 py-2 rounded-full border border-[#678E61]/20 mb-6 animate-fade-in-down mx-auto lg:mx-0">
                    <Leaf size={16} className="text-[#678E61]" />
                    <span className="text-[10px] lg:text-xs font-bold uppercase tracking-widest text-[#678E61]">100% Organic & Fresh</span>
                  </div>

                  <h1 className="text-4xl md:text-5xl lg:text-[5.5rem] font-black text-[#010F1C] leading-[1.1] mb-6 lg:mb-8">
                    The Online <br />
                    <span className="relative inline-block">
                      Grocery
                      <svg className="absolute -bottom-1 lg:-bottom-2 left-0 w-full" viewBox="0 0 338 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M3 9C118.957 4.47226 254.444 -3.56636 335 7" stroke="#678E61" strokeWidth="5" strokeLinecap="round" />
                      </svg>
                    </span> Store
                  </h1>

                  <p className="text-gray-500 text-base lg:text-xl max-w-lg mb-8 lg:mb-10 font-medium mx-auto lg:mx-0">
                    Experience the essence of nature delivered to your doorstep. Pure, handpicked, and ethically sourced.
                  </p>

                  <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 lg:gap-5">
                    <button className="w-full sm:w-auto bg-[#010F1C] hover:bg-[#678E61] text-white px-8 lg:px-10 py-4 lg:py-5 rounded-2xl font-black text-base lg:text-lg transition-all duration-300 transform hover:scale-105 flex items-center justify-center gap-3 shadow-xl shadow-black/10">
                      Start Shopping <ShoppingCart size={20} />
                    </button>
                    <button className="w-full sm:w-auto bg-white border-2 border-gray-100 hover:border-[#678E61] px-8 lg:px-10 py-4 lg:py-5 rounded-2xl font-black text-base lg:text-lg transition-all flex items-center justify-center gap-2 group">
                      Our Story <ChevronRight size={20} className="group-hover:translate-x-1 transition-transform" />
                    </button>
                  </div>
                </div>

              </div>
            </div>
          </SwiperSlide>
        </Swiper>

        <style jsx global>{`
    @keyframes float {
      0%, 100% { transform: translateY(0); }
      50% { transform: translateY(-15px); }
    }
    @keyframes bounce-slow {
      0%, 100% { transform: translateY(0); }
      50% { transform: translateY(-8px); }
    }
    .animate-float { animation: float 6s ease-in-out infinite; }
    .animate-bounce-slow { animation: bounce-slow 4s ease-in-out infinite; }
    .animate-spin-slow { animation: spin 20s linear infinite; }
    @keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }

    .swiper-pagination-bullet { width: 8px; height: 8px; background: #010F1C !important; opacity: 0.2; }
    @media (min-width: 1024px) {
      .swiper-pagination-bullet { width: 12px; height: 12px; }
    }
    .swiper-pagination-bullet-active { width: 30px; border-radius: 6px; background: #678E61 !important; opacity: 1; transition: all 0.3s; }
    @media (min-width: 1024px) {
      .swiper-pagination-bullet-active { width: 40px; }
    }
  `}</style>
      </section>
      {/* category sections */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="container mx-auto px-4 lg:px-20">

          {/* Header - Optimized for Mobile */}
          <div className="text-center mb-12 lg:mb-16 relative">
            <div className="inline-block relative">
              <span className="text-[#678E61] text-xs lg:text-sm font-bold uppercase tracking-widest block mb-2">
                Shop by Category
              </span>
              <svg className="absolute -bottom-1 left-0 w-full" width="114" height="35" viewBox="0 0 114 35" fill="none" preserveAspectRatio="none">
                <path d="M7 28C7 28 37.1368 21.2404 69 25C100.863 28.7596 107 20 107 20" stroke="#678E61" strokeWidth="2" strokeLinecap="round" />
              </svg>
            </div>
            <h2 className="text-[32px] md:text-[52px] font-bold text-[#010F1C] mt-6 tracking-tight leading-tight">
              Popular on the Shofi store.
            </h2>
          </div>

          {/* Category Grid - 2 columns on mobile, 3 on tablet, 5 on desktop */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 lg:gap-6">
            {categories.slice(0, 5).map((cat) => (
              <div
                key={cat.id}
                className="group relative rounded-2xl p-6 lg:p-8 pt-8 lg:pt-10 pb-6 transition-all duration-500 hover:shadow-[0_20px_40px_rgba(0,0,0,0.05)] flex flex-col items-center min-h-[260px] lg:min-h-[320px] overflow-hidden border border-transparent hover:border-white"
                style={{ backgroundColor: cat.bg }}
              >
                {/* Card Background Pattern */}
                <div className="absolute inset-0 opacity-[0.03] pointer-events-none group-hover:scale-110 transition-transform duration-700">
                  <svg width="100%" height="100%" viewBox="0 0 100 100" preserveAspectRatio="none">
                    <path d="M0 100 C 20 0 50 0 100 100" fill="currentColor" />
                  </svg>
                </div>

                {/* Text Content */}
                <div className="text-center relative z-10 mb-6 lg:mb-8">
                  <h3 className="text-lg lg:text-[20px] font-bold text-[#010F1C] leading-tight mb-2">
                    {cat.title}
                  </h3>
                  <span
                    className="text-[12px] lg:text-[13px] font-bold tracking-tight"
                    style={{ color: cat.textColor }}
                  >
                    {cat.count} Items
                  </span>
                </div>

                {/* Product Image - Scaled for Mobile */}
                <div className="mt-auto relative z-10 w-full flex justify-center translate-y-2 group-hover:translate-y-0 transition-transform duration-500">
                  <img
                    src={cat.img}
                    alt={cat.title}
                    className="w-28 h-28 lg:w-40 lg:h-40 object-contain drop-shadow-[0_15px_20px_rgba(0,0,0,0.1)] group-hover:scale-110 transition-transform duration-500"
                  />
                </div>
              </div>
            ))}
          </div>

          {/* Bottom Progress Bar - Hidden or smaller on mobile */}
          <div className="w-full max-w-[300px] lg:max-w-[500px] h-[3px] bg-[#F2F2F2] mx-auto mt-12 lg:mt-20 relative rounded-full overflow-hidden">
            <div className="absolute left-0 top-0 h-full w-[40%] bg-[#678E61] rounded-full shadow-[0_0_10px_rgba(103,142,97,0.4)]"></div>
          </div>

        </div>
      </section>

      {/* freatured products */}
      <section className="py-12 lg:py-24 bg-[#F9FAF9]">
        <div className="container mx-auto px-4 lg:px-10">

          {/* Header & Tabs */}
          <div className="flex flex-col lg:flex-row justify-between items-center lg:items-end mb-10 lg:mb-12 gap-6">
            <div className="text-center lg:text-left">
              <div className="flex items-center justify-center lg:justify-start gap-2 mb-2">
                <span className="text-[#678E61] font-semibold uppercase text-[10px] lg:text-sm tracking-widest">All Product Shop</span>
                <svg width="40" height="10" viewBox="0 0 82 22" fill="none" className="text-[#678E61]/30">
                  <path d="M81 14.5798C0.890564 -8.05914 -5.81154 0.0503902 5.00322 21" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
                </svg>
              </div>
              <h2 className="text-3xl lg:text-4xl font-bold text-[#010F1C]">Featured Products</h2>
            </div>

            {/* Modern Tabs - Added Horizontal Scroll for Mobile */}
            <nav className="flex w-full lg:w-auto overflow-x-auto no-scrollbar pb-2 lg:pb-0 gap-2 bg-white lg:bg-white/50 p-1.5 rounded-full shadow-sm border border-gray-100">
              <div className="flex flex-nowrap gap-2 mx-auto">
                {tabs.map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className={`px-5 lg:px-6 py-2 rounded-full text-xs lg:text-sm font-medium whitespace-nowrap transition-all ${activeTab === tab
                      ? 'bg-[#678E61] text-white shadow-md'
                      : 'text-gray-500 hover:text-[#678E61]'
                      }`}
                  >
                    {tab}
                  </button>
                ))}
              </div>
            </nav>
          </div>

          {/* Product Grid - 2 Columns on Mobile */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 lg:gap-8">
            {filteredProducts.map((product) => (
              <div key={product.id} className="group bg-white rounded-xl lg:rounded-2xl overflow-hidden border border-gray-50 hover:border-[#678E61]/20 hover:shadow-xl lg:hover:shadow-2xl transition-all duration-500">

                {/* Product Image & Actions */}
                <div className="relative aspect-[4/5] lg:aspect-square overflow-hidden bg-gray-50">
                  <img
                    src={product.img}
                    alt={product.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />

                  {/* Side Actions - Modified for Mobile Touch */}
                  <div className="absolute top-2 right-2 lg:top-4 lg:right-[-50px] lg:group-hover:right-4 transition-all duration-300 flex flex-col gap-1.5 lg:gap-2">
                    <ActionButton icon="shopping-cart" tooltip="Add to Cart" highlight />
                    <div className="hidden lg:flex flex-col gap-2">
                      <ActionButton icon="eye" tooltip="Quick View" />
                      <ActionButton icon="heart" tooltip="Wishlist" />
                    </div>
                  </div>

                  {/* Sale Badge */}
                  {product.oldPrice && (
                    <span className="absolute top-2 left-2 lg:top-4 lg:left-4 bg-[#FFB800] text-white text-[8px] lg:text-[10px] font-bold px-1.5 lg:px-2 py-0.5 lg:py-1 rounded">
                      SALE
                    </span>
                  )}
                </div>

                {/* Product Content */}
                <div className="p-3 lg:p-6">
                  <span className="text-[9px] lg:text-xs text-gray-400 font-medium mb-1 block uppercase tracking-tighter">
                    {product.tag}
                  </span>
                  <h3 className="text-sm lg:text-lg font-bold text-[#010F1C] mb-1 lg:mb-2 group-hover:text-[#678E61] transition-colors leading-tight line-clamp-1">
                    <a href={`/product/${product.id}`}>{product.title}</a>
                  </h3>

                  {/* Rating - Smaller for Mobile */}
                  <div className="flex items-center gap-1 mb-2 text-[#FFB800] text-[10px]">
                    {"★".repeat(Math.floor(product.rating))}
                    <span className="text-gray-300 hidden lg:inline">({product.rating})</span>
                  </div>

                  {/* Price */}
                  <div className="flex items-center gap-2 lg:gap-3">
                    <span className="text-base lg:text-xl font-bold text-[#678E61]">${product.price.toFixed(2)}</span>
                    {product.oldPrice && (
                      <span className="text-[10px] lg:text-sm text-gray-400 line-through">${product.oldPrice.toFixed(2)}</span>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Custom Scrollbar CSS for Tabs */}
          <style jsx>{`
      .no-scrollbar::-webkit-scrollbar { display: none; }
      .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
    `}</style>
        </div>
      </section>
      {/* cash */}

      <section className="relative py-16 lg:py-32 bg-[#678E61] overflow-hidden">

        {/* Background Tech-Organic Elements */}
        <div className="absolute inset-0 pointer-events-none opacity-30">
          <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10"></div>
          <div className="absolute top-[-10%] right-[-5%] w-[300px] lg:w-[500px] h-[300px] lg:h-[500px] bg-white/10 rounded-full blur-[80px] lg:blur-[120px]"></div>
        </div>

        <div className="container mx-auto px-6 relative z-10">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-12 lg:gap-16">

            {/* Left: Content Strategy */}
            <div className="max-w-xl text-center lg:text-left">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 border border-white/20 mb-6 lg:mb-8">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-white"></span>
                </span>
                <span className="text-[10px] font-black uppercase tracking-[0.3em] text-white">Live Offer Event</span>
              </div>

              <h2 className="text-4xl lg:text-7xl font-black text-white leading-tight tracking-tighter mb-6">
                Premium <br /> <span className="text-[#010F1C]">Harvest Flash.</span>
              </h2>

              <p className="text-white/70 text-base lg:text-lg font-medium mb-8 lg:mb-10 leading-relaxed">
                Our most anticipated organic selection is now available at exclusive seasonal rates. Ends strictly when the clock hits zero.
              </p>

              <button className="w-full sm:w-auto group flex items-center justify-center gap-4 bg-[#010F1C] text-white px-8 py-4 rounded-xl font-bold transition-all hover:bg-white hover:text-[#678E61] hover:shadow-2xl hover:-translate-y-1">
                Unlock Exclusive Access
                <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24"><path d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
              </button>
            </div>

            {/* Right: Professional Countdown Engine */}
            <div className="w-full lg:w-auto relative p-6 lg:p-10 bg-white/5 backdrop-blur-3xl rounded-[2rem] lg:rounded-[3rem] border border-white/10 shadow-2xl">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6 lg:gap-8">
                {[
                  { label: 'Days', value: countdown.days, max: 30 },
                  { label: 'Hours', value: countdown.hours, max: 24 },
                  { label: 'Minutes', value: countdown.mins, max: 60 },
                  { label: 'Seconds', value: countdown.secs, max: 60 }
                ].map((item, idx) => (
                  <div key={idx} className="relative flex flex-col items-center">
                    {/* Circular Progress Path - Responsive Sizing */}
                    <div className="relative w-20 h-20 md:w-32 md:h-32 flex items-center justify-center">
                      <svg className="absolute inset-0 w-full h-full -rotate-90">
                        <circle cx="50%" cy="50%" r="45%" stroke="currentColor" strokeWidth="2" fill="transparent" className="text-white/10" />
                        <circle
                          cx="50%" cy="50%" r="45%" stroke="currentColor" strokeWidth="3" fill="transparent"
                          className="text-white transition-all duration-1000"
                          strokeDasharray="283"
                          strokeDashoffset={283 - (283 * item.value) / item.max}
                          strokeLinecap="round"
                        />
                      </svg>
                      <span className="text-xl md:text-4xl font-mono font-black text-white">
                        {String(item.value).padStart(2, '0')}
                      </span>
                    </div>
                    <span className="mt-3 lg:mt-4 text-[9px] lg:text-[10px] font-black uppercase tracking-[0.2em] text-white/50">{item.label}</span>
                  </div>
                ))}
              </div>

              {/* Price/Deal Indicator Badge */}
              <div className="mt-8 lg:mt-10 pt-6 lg:pt-8 border-t border-white/10 flex items-center justify-center gap-4 lg:gap-8">
                <div className="text-center">
                  <p className="text-[9px] lg:text-[10px] font-bold text-white/40 uppercase tracking-widest">Base</p>
                  <p className="text-base lg:text-xl font-bold text-white/60 line-through">$120.00</p>
                </div>
                <div className="h-8 w-[1px] bg-white/10"></div>
                <div className="text-center">
                  <p className="text-[9px] lg:text-[10px] font-bold text-white/40 uppercase tracking-widest">Deal Price</p>
                  <p className="text-2xl lg:text-3xl font-black text-white">$79.00</p>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Product List Section */}
      <section className="py-24 bg-[#FAFAF9]">
        <div className="container mx-auto px-6 lg:px-20">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">

            {/* --- Column 1: Feature Promo Banner --- */}
            <div className="relative group overflow-hidden rounded-[2rem] bg-[#EEEBE4] p-10 flex flex-col items-center text-center transition-all duration-700 hover:shadow-2xl">
              <div className="relative z-10 mb-8">
                <span className="inline-block px-4 py-1 bg-[#678E61]/10 text-[#678E61] rounded-full text-[10px] font-black uppercase tracking-widest mb-4">
                  Limited Offer
                </span>
                <h3 className="text-3xl font-black text-[#010F1C] leading-tight mb-6">
                  Get Up to <span className="text-[#678E61]">26% Off</span> <br /> Vegetables
                </h3>
                <button className="group/btn flex items-center gap-2 bg-[#678E61] text-white px-8 py-3 rounded-full font-bold text-sm transition-all hover:bg-[#010F1C]">
                  Shop Now
                  <ArrowRight className="w-4 h-4 transition-transform group-hover/btn:translate-x-1" />
                </button>
              </div>

              {/* Image floating with a smooth hover lift */}
              <div className="relative mt-auto pt-10 transition-transform duration-700 group-hover:scale-110">
                <img src="/images/product/side/side-1.png" alt="Vegetables" className="w-full h-auto drop-shadow-2xl" />
              </div>

              {/* Background Accent Circle */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-white/40 rounded-full blur-3xl pointer-events-none group-hover:bg-[#678E61]/10 transition-colors"></div>
            </div>

            {/* --- Column 2: Top Selling --- */}
            <div>
              <div className="flex items-center justify-between mb-10">
                <h3 className="text-xl font-black text-[#010F1C] relative inline-block">
                  Top Selling
                  <span className="absolute -bottom-2 left-0 w-1/2 h-1 bg-[#678E61]"></span>
                </h3>
              </div>

              <div className="space-y-6">
                {topSelling.map((product) => (
                  <ProductSmallCard key={product.id} {...product} />
                ))}
              </div>
            </div>

            {/* --- Column 3: Top Rated --- */}
            <div>
              <div className="flex items-center justify-between mb-10">
                <h3 className="text-xl font-black text-[#010F1C] relative inline-block">
                  Top Rated
                  <span className="absolute -bottom-2 left-0 w-1/2 h-1 bg-[#678E61]"></span>
                </h3>
              </div>

              <div className="space-y-6">
                {topRated.map((product) => (
                  <ProductSmallCard key={product.id} {...product} />
                ))}
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* testimonials */}
      <section className="py-16 lg:py-24 bg-white overflow-hidden">
        <div className="container mx-auto px-6 lg:px-20">

          {/* Header - Adjusted for mobile centering */}
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 lg:mb-16 gap-6">
            <div className="max-w-xl text-center md:text-left">
              <span className="text-[#678E61] text-[10px] lg:text-xs font-black uppercase tracking-[0.4em] block mb-4">
                Customer Reviews
              </span>
              <h2 className="text-3xl md:text-5xl font-black text-[#010F1C] tracking-tighter leading-tight">
                Our Happy Customers
              </h2>
            </div>

            {/* Custom Navigation Buttons - Hidden on small mobile for cleaner look */}
            <div className="hidden sm:flex gap-3 justify-center">
              <button className="nav-prev w-12 h-12 rounded-full border border-gray-100 flex items-center justify-center hover:bg-[#678E61] hover:text-white transition-all duration-300">
                <ArrowLeft size={20} />
              </button>
              <button className="nav-next w-12 h-12 rounded-full border border-gray-100 flex items-center justify-center hover:bg-[#678E61] hover:text-white transition-all duration-300">
                <ArrowRight size={20} />
              </button>
            </div>
          </div>

          <Swiper
            modules={[Autoplay, Navigation, Pagination]}
            spaceBetween={30}
            slidesPerView={1}
            autoplay={{ delay: 5000, disableOnInteraction: false }}
            navigation={{
              prevEl: '.nav-prev',
              nextEl: '.nav-next',
            }}
            pagination={{ clickable: true, el: '.swiper-pagination-custom' }}
            className="relative max-w-5xl mx-auto"
          >
            {testimonials.map((item) => (
              <SwiperSlide key={item.id}>
                {/* Main Card - Vertical on Mobile, Horizontal on MD+ */}
                <div className="bg-[#F9F9F7] rounded-[2rem] md:rounded-[2.5rem] p-6 md:p-16 flex flex-col md:flex-row items-center gap-8 md:gap-12">

                  {/* Avatar - Balanced for Mobile */}
                  <div className="relative flex-shrink-0">
                    <div className="w-32 h-32 lg:w-56 lg:h-56 rounded-2xl md:rounded-3xl overflow-hidden shadow-xl lg:shadow-2xl">
                      <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                    </div>
                    <div className="absolute -bottom-2 -right-2 md:-bottom-4 md:-right-4 w-10 h-10 md:w-12 md:h-12 bg-[#678E61] rounded-xl flex items-center justify-center text-white shadow-lg">
                      <span className="text-xl md:text-2xl font-serif">“</span>
                    </div>
                  </div>

                  {/* Content - Centered on Mobile */}
                  <div className="flex flex-col text-center md:text-left">
                    <div className="flex justify-center md:justify-start gap-1 mb-4 lg:mb-6 text-yellow-400">
                      {[...Array(5)].map((_, i) => <Star key={i} size={14} fill="currentColor" />)}
                    </div>
                    <p className="text-base md:text-2xl font-medium text-[#010F1C] leading-relaxed mb-6 lg:mb-8 italic">
                      "{item.content}"
                    </p>
                    <div>
                      <h4 className="text-lg md:text-xl font-black text-[#010F1C]">{item.name}</h4>
                      <p className="text-xs md:text-sm font-bold text-[#678E61] uppercase tracking-widest mt-1">{item.role}</p>
                    </div>
                  </div>
                </div>
              </SwiperSlide>
            ))}

            {/* Pagination Container */}
            <div className="swiper-pagination-custom flex justify-center mt-8 lg:mt-10 gap-2"></div>
          </Swiper>

          {/* Trust Indicators - Optimized for Wrapping on Mobile */}
          <div className="mt-12 lg:mt-20 pt-8 lg:pt-10 border-t border-gray-50 flex flex-wrap justify-center items-center gap-6 lg:gap-12 grayscale opacity-40">
            <span className="font-bold tracking-tighter text-sm lg:text-xl">TRUSTPILOT</span>
            <span className="font-bold tracking-tighter text-sm lg:text-xl">GOOGLE</span>
            <span className="font-bold tracking-tighter text-sm lg:text-xl">FORBES</span>
          </div>
        </div>
      </section>

      {/* BestsellerSection */}
      <section className="py-16 lg:py-24 bg-[#F9FBFA] overflow-hidden">
        <div className="container mx-auto px-6 lg:px-10">

          {/* Modern Header - Responsive Alignment */}
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 lg:mb-16 gap-6">
            <div className="space-y-3 text-center md:text-left">
              <div className="flex items-center justify-center md:justify-start gap-3">
                <span className="h-[2px] w-8 lg:w-12 bg-[#678E61]"></span>
                <span className="text-[#678E61] font-bold tracking-[0.2em] text-[10px] lg:text-xs uppercase">Top Rated</span>
              </div>
              <h2 className="text-3xl lg:text-5xl font-black text-[#010F1C] tracking-tight">
                Weekly <span className="text-[#678E61]">Bestsellers</span>
              </h2>
            </div>
            <a href="/shop" className="group flex items-center justify-center gap-3 bg-white border border-gray-200 px-7 py-4 rounded-2xl font-bold hover:bg-[#010F1C] hover:text-white transition-all duration-300 shadow-sm w-full md:w-auto">
              Explore All Products
              <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
            </a>
          </div>

          {/* The Bento Grid Layout - Responsive Column Spanning */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6">

            {/* Main Featured Card (Left Side) */}
            <div className="md:col-span-7 lg:col-span-8 group relative bg-white rounded-[2.5rem] lg:rounded-[3rem] p-8 lg:p-12 overflow-hidden border border-gray-100 flex flex-col justify-between min-h-[450px] lg:min-h-[500px] hover:shadow-2xl transition-all duration-500">
              <div className="relative z-20 max-w-sm">
                <span className="bg-[#678E61]/10 text-[#678E61] px-4 py-1 rounded-full text-[10px] font-black uppercase tracking-widest mb-4 lg:mb-6 inline-block">
                  {bestSellers[0].tag}
                </span>
                <h3 className="text-2xl lg:text-4xl font-black text-[#010F1C] mb-4 leading-tight">
                  {bestSellers[0].title}
                </h3>
                <p className="text-gray-500 text-base lg:text-lg mb-6 lg:mb-8 leading-relaxed">
                  {bestSellers[0].desc}
                </p>
                <div className="flex flex-wrap items-center gap-4 lg:gap-6">
                  <span className="text-3xl lg:text-4xl font-black text-[#678E61]">${bestSellers[0].price.toFixed(2)}</span>
                  <button className="bg-[#010F1C] text-white px-6 lg:px-8 py-3 lg:py-4 rounded-2xl font-bold hover:bg-[#678E61] transition-colors flex items-center gap-2">
                    <Plus size={20} /> <span className="text-sm lg:text-base">Add to Cart</span>
                  </button>
                </div>
              </div>

              {/* Floating Image Decoration - Adjusted for Mobile Visibility */}
              <div className="absolute right-[-10%] bottom-[-5%] md:right-[-5%] w-4/5 md:w-3/5 h-1/2 md:h-4/5 pointer-events-none transition-transform duration-700 group-hover:scale-110 group-hover:-rotate-6 z-10 opacity-40 md:opacity-100">
                <img
                  src={bestSellers[0].image}
                  className="w-full h-full object-contain mix-blend-multiply"
                  alt="featured"
                />
              </div>
            </div>

            {/* Vertical Stack (Right Side) */}
            <div className="md:col-span-5 lg:col-span-4 flex flex-col gap-6">
              {bestSellers.slice(1, 3).map((item) => (
                <div key={item.id} className="group flex items-center bg-white p-4 lg:p-6 rounded-[2rem] lg:rounded-[2.5rem] border border-gray-100 hover:border-[#678E61]/30 transition-all duration-300">
                  <div className="w-24 h-24 lg:w-32 lg:h-32 bg-[#F4F7F2] rounded-[1.2rem] lg:rounded-[1.5rem] flex-shrink-0 overflow-hidden p-2">
                    <img src={item.image} className="w-full h-full object-contain group-hover:scale-110 transition-transform" alt="" />
                  </div>
                  <div className="ml-4 lg:ml-6 flex-grow">
                    <span className="text-[#678E61] text-[9px] lg:text-[10px] font-bold uppercase">{item.tag}</span>
                    <h4 className="font-bold text-[#010F1C] text-base lg:text-lg leading-tight mb-2 truncate max-w-[120px] lg:max-w-[150px]">{item.title}</h4>
                    <div className="flex justify-between items-center">
                      <span className="font-black text-lg lg:text-xl">${item.price.toFixed(2)}</span>
                      <button className="p-2 lg:p-3 bg-[#010F1C] text-white rounded-xl opacity-100 md:opacity-0 md:group-hover:opacity-100 translate-y-0 md:translate-y-2 md:group-hover:translate-y-0 transition-all">
                        <Plus size={16} />
                      </button>
                    </div>
                  </div>
                </div>
              ))}

              {/* Member Special Promo Card */}
              <div className="bg-[#678E61] rounded-[2rem] lg:rounded-[2.5rem] p-6 lg:p-8 text-white relative overflow-hidden flex-grow min-h-[150px]">
                <div className="relative z-10">
                  <h4 className="text-xl lg:text-2xl font-black mb-2">Member Special</h4>
                  <p className="text-white/80 text-xs lg:text-sm mb-4 max-w-[180px]">Get 20% off on all organic dairy products</p>
                  <button className="text-xs lg:text-sm font-bold underline hover:text-white/70">Claim Offer</button>
                </div>
                <div className="absolute right-[-10px] bottom-[-10px] opacity-20 rotate-12">
                  <ShoppingCart size={100} lg:size={120} />
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* why choose us */}
      <div className="bg-white py-16">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((item) => (
              <div
                key={item.id}
                className={`flex items-center p-8 rounded-[2rem] ${item.bg} hover:shadow-lg transition-shadow duration-300 border border-transparent hover:border-[#678E61]/10`}
              >
                <div className="bg-white p-4 rounded-2xl shadow-sm mr-5">
                  {item.icon}
                </div>
                <div>
                  <h4 className="text-lg font-black text-[#010F1C]">{item.title}</h4>
                  <p className="text-sm text-gray-500 font-medium">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>



      {/* contact section */}

      <section className="py-24 bg-[#F4F7F2]/50 relative overflow-hidden">
        {/* Decorative background circle */}
        <div className="absolute -top-24 -right-24 w-96 h-96 bg-[#678E61]/5 rounded-full blur-3xl"></div>

        <div className="container mx-auto px-3 lg:px-16  relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">

            {/* Left Side: Contact Info & Support Cards */}
            <div className="lg:col-span-5 space-y-8">
              <div>
                <h2 className="text-5xl font-black text-[#010F1C] mb-6 leading-tight">
                  Let’s start a <br />
                  <span className="text-[#678E61]">Conversation.</span>
                </h2>
                <p className="text-gray-500 text-lg">
                  Ask us anything! Our team is here to help you find the best organic products for your lifestyle.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <ContactCard
                  icon={<Phone className="text-[#678E61]" />}
                  title="Call Support"
                  detail="+1 (555) 000-1234"
                  link="tel:+15550001234"
                />
                <ContactCard
                  icon={<Mail className="text-[#678E61]" />}
                  title="Email Us"
                  detail="hello@organic.com"
                  link="mailto:hello@organic.com"
                />
                <ContactCard
                  icon={<MessageCircle className="text-[#678E61]" />}
                  title="Live Chat"
                  detail="Available 24/7"
                  link="#"
                />
                <ContactCard
                  icon={<MapPin className="text-[#678E61]" />}
                  title="Our Store"
                  detail="New York, NY 10001"
                  link="#"
                />
              </div>

              {/* Availability Badge */}
              <div className="bg-white p-6 rounded-[2rem] border border-[#678E61]/10 flex items-center gap-4 shadow-sm">
                <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
                <p className="text-[#010F1C] font-bold">Agents are currently online <span className="text-gray-400 font-normal">(Avg. response 5m)</span></p>
              </div>
            </div>

            {/* Right Side: Modern Contact Form */}
            <div className="lg:col-span-7">
              {/* Container: Mobile pe rounded corners thode kam aur padding adjust ki hai */}
              <div className="bg-white p-6 md:p-12 rounded-[2rem] lg:rounded-[3rem] shadow-xl shadow-[#678E61]/5 border border-gray-100 w-full">
                <form className="space-y-5 lg:space-y-6">

                  {/* Grid: Mobile pe 1 column aur MD+ pe 2 columns */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5 lg:gap-6">
                    <div className="space-y-2">
                      <label className="text-xs lg:text-sm font-black text-[#010F1C] ml-1">Full Name</label>
                      <input
                        type="text"
                        placeholder="John Doe"
                        className="w-full px-5 lg:px-6 py-4 bg-[#F8F9F7] rounded-xl lg:rounded-2xl border-none focus:ring-2 focus:ring-[#678E61] transition-all outline-none text-sm lg:text-base"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs lg:text-sm font-black text-[#010F1C] ml-1">Email Address</label>
                      <input
                        type="email"
                        placeholder="john@example.com"
                        className="w-full px-5 lg:px-6 py-4 bg-[#F8F9F7] rounded-xl lg:rounded-2xl border-none focus:ring-2 focus:ring-[#678E61] transition-all outline-none text-sm lg:text-base"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-xs lg:text-sm font-black text-[#010F1C] ml-1">Subject</label>
                    <div className="relative">
                      <select className="w-full px-5 lg:px-6 py-4 bg-[#F8F9F7] rounded-xl lg:rounded-2xl border-none focus:ring-2 focus:ring-[#678E61] transition-all outline-none appearance-none text-sm lg:text-base">
                        <option>Product Inquiry</option>
                        <option>Order Tracking</option>
                        <option>Partnership</option>
                        <option>Other</option>
                      </select>
                      {/* Custom Arrow for select */}
                      <div className="absolute right-5 top-1/2 -translate-y-1/2 pointer-events-none opacity-50">
                        <ChevronDown size={18} />
                      </div>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-xs lg:text-sm font-black text-[#010F1C] ml-1">Your Message</label>
                    <textarea
                      rows="4"
                      placeholder="How can we help you today?"
                      className="w-full px-5 lg:px-6 py-4 bg-[#F8F9F7] rounded-xl lg:rounded-2xl border-none focus:ring-2 focus:ring-[#678E61] transition-all outline-none resize-none text-sm lg:text-base"
                    ></textarea>
                  </div>

                  {/* Button: Mobile pe Full Width aur thoda compact padding */}
                  <button className="w-full bg-[#010F1C] text-white py-4 lg:py-5 rounded-xl lg:rounded-2xl font-black text-base lg:text-lg hover:bg-[#678E61] transition-all duration-300 flex items-center justify-center gap-3 group shadow-lg shadow-black/5 active:scale-[0.98]">
                    Send Message
                    <Send size={18} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                  </button>
                </form>
              </div>
            </div>

          </div>
        </div>
      </section>

    </>
  );
};

// Reusable Action Button Component
const ActionButton = ({ icon, tooltip, highlight }) => {
  const icons = {
    'shopping-cart': <path d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />,
    // 'eye': <path d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /><path d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />,
    'heart': <path d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
  };

  return (
    <div className="relative group/tool">
      <button className={`w-10 h-10 rounded-full flex items-center justify-center shadow-lg transition-all ${highlight ? 'bg-brand-green text-white hover:bg-brand-dark' : 'bg-white text-brand-black hover:bg-brand-green hover:text-white'}`}>
        <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
          {icons[icon]}
        </svg>
      </button>
      <span className="absolute right-12 top-1/2 -translate-y-1/2 bg-brand-black text-white text-[10px] px-2 py-1 rounded opacity-0 group-hover/tool:opacity-100 whitespace-nowrap transition-opacity">
        {tooltip}
      </span>
    </div>
  );
};

/* --- Component: Reusable Small Product Card --- */
const ProductSmallCard = ({ tag, title, price, img }) => (
  <div className="group flex items-center gap-5 p-4 bg-white border border-gray-100 rounded-2xl transition-all duration-300 hover:border-[#678E61]/30 hover:shadow-xl hover:-translate-y-1">
    <div className="w-24 h-24 bg-[#F8F8F8] rounded-xl overflow-hidden flex-shrink-0 relative">
      <img src={img} alt={title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
    </div>

    <div className="flex flex-col">
      <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1">{tag}</span>
      <h4 className="text-sm font-bold text-[#010F1C] mb-2 leading-snug group-hover:text-[#678E61] transition-colors line-clamp-1">
        {title}
      </h4>
      <div className="flex items-center gap-1 mb-2 text-yellow-400">
        {[...Array(5)].map((_, i) => (
          <Star key={i} className="w-3 h-3 fill-current" />
        ))}
      </div>
      <span className="text-md font-black text-[#678E61]">{price}</span>
    </div>
  </div>
);

// Helper Component for Countdown
const TimeBox = ({ value, label }) => (
  <div className="bg-white/10 backdrop-blur-md border border-white/20 p-4 rounded-2xl w-20 text-center">
    <span className="block text-3xl font-black">{value.toString().padStart(2, '0')}</span>
    <span className="text-[10px] uppercase font-bold text-gray-400 tracking-widest">{label}</span>
  </div>
);

// Helper Component for Info Cards
const ContactCard = ({ icon, title, detail, link }) => (
  <a href={link} className="group p-6 bg-white rounded-[2rem] border border-gray-50 hover:border-[#678E61]/20 hover:shadow-md transition-all duration-300">
    <div className="bg-[#F4F7F2] w-12 h-12 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
      {icon}
    </div>
    <h4 className="font-bold text-[#010F1C] mb-1">{title}</h4>
    <p className="text-sm text-gray-400 group-hover:text-[#678E61] transition-colors">{detail}</p>
  </a>
);

export default HomePage;