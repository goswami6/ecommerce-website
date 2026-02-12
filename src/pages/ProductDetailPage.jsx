import React, { useState } from 'react';
import { 
  Star, ShoppingBag, Heart, Share2, ShieldCheck, 
  Truck, RefreshCcw, Minus, Plus, ChevronRight, Check, Eye
} from 'lucide-react';

const ProductPage = () => {
  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState('Description');
  const [isWishlisted, setIsWishlisted] = useState(false);

  const product = {
    name: "Pure Organic Wildflower Honey",
    price: 24.99,
    oldPrice: 32.00,
    rating: 4.8,
    reviews: 128,
    sku: "ORG-HNY-001",
    category: "Pantry Essentials",
    description: "Our wildflower honey is harvested from the untouched meadows of the Himalayas. Cold-pressed and unpasteurized, it retains all the natural enzymes and antioxidants that nature intended.",
    nutrition: {
      calories: "60 kcal",
      sugar: "17g",
      protein: "0g",
      fat: "0g"
    },
    images: [
      "https://images.unsplash.com/photo-1587049352846-4a222e784d38?q=80&w=1000&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1558642452-9d2a7deb7f62?q=80&w=1000&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1471943311424-646960669fbc?q=80&w=1000&auto=format&fit=crop"
    ]
  };

  const relatedProducts = [
    { id: 1, name: "Organic Almonds", price: "18.00", img: "https://images.unsplash.com/photo-1508817628294-5a453fa0b8fb?q=80&w=400" },
    { id: 2, name: "Pure Ghee", price: "35.00", img: "https://images.unsplash.com/photo-1590502593747-42a996133562?q=80&w=400" },
    { id: 3, name: "Green Tea", price: "12.00", img: "https://images.unsplash.com/photo-1523906630133-f74b5d1c530a?q=80&w=400" },
    { id: 4, name: "Walnut Kernels", price: "22.50", img: "https://images.unsplash.com/photo-1585233862678-4a772bb9c5c7?q=80&w=400" },
  ];

  return (
    <div className="min-h-screen bg-[#FBFBFA] pt-38 pb-20">
      <div className="container mx-auto px-6">
        
        {/* Breadcrumb Navigation */}
        <nav className="flex items-center gap-3 text-[10px] font-black uppercase tracking-[0.2em] text-gray-400 mb-12">
          <a href="/" className="hover:text-[#678E61] transition-colors">Home</a>
          <ChevronRight size={10} />
          <a href="/shop" className="hover:text-[#678E61] transition-colors">Shop</a>
          <ChevronRight size={10} />
          <span className="text-[#678E61]">{product.name}</span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 xl:gap-24">
          
          {/* LEFT: IMAGE GALLERY */}
          <div className="lg:col-span-6">
            <div className="sticky top-32 space-y-6">
              <div className="relative aspect-square rounded-[3.5rem] overflow-hidden bg-white border border-gray-100 shadow-sm group cursor-zoom-in">
                <img 
                  src={product.images[selectedImage]} 
                  alt={product.name}
                  className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                />
                <button 
                  onClick={() => setIsWishlisted(!isWishlisted)}
                  className={`absolute top-8 right-8 p-4 rounded-full shadow-2xl transition-all duration-300 ${isWishlisted ? 'bg-red-500 text-white' : 'bg-white/90 text-gray-900 hover:bg-white'}`}
                >
                  <Heart size={20} fill={isWishlisted ? "currentColor" : "none"} />
                </button>
              </div>
              
              <div className="flex gap-5 justify-center">
                {product.images.map((img, idx) => (
                  <button 
                    key={idx}
                    onClick={() => setSelectedImage(idx)}
                    className={`w-24 h-24 rounded-3xl overflow-hidden border-2 transition-all duration-300 ${
                      selectedImage === idx ? 'border-[#678E61] p-1 shadow-lg scale-105' : 'border-transparent opacity-50 hover:opacity-100'
                    }`}
                  >
                    <img src={img} className="w-full h-full object-cover rounded-2xl" alt="thumbnail" />
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* RIGHT: PRODUCT DETAILS */}
          <div className="lg:col-span-6 py-4">
            <div className="space-y-8">
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className="px-4 py-1.5 bg-[#678E61]/10 text-[#678E61] rounded-full text-[10px] font-black uppercase tracking-widest border border-[#678E61]/20">
                    <ShieldCheck size={12} className="inline mr-2 mb-0.5" /> Organic Certified
                  </div>
                  <div className="px-4 py-1.5 bg-yellow-400/10 text-yellow-600 rounded-full text-[10px] font-black uppercase tracking-widest border border-yellow-400/20">
                    In Stock
                  </div>
                </div>

                <h1 className="text-5xl lg:text-6xl font-black text-[#010F1C] tracking-tighter leading-[1.1]">
                  {product.name}
                </h1>

                <div className="flex items-center gap-6">
                  <div className="flex items-center text-yellow-400 bg-yellow-400/5 px-3 py-1 rounded-lg">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} size={14} fill={i < 4 ? "currentColor" : "none"} className="mr-0.5" />
                    ))}
                    <span className="ml-2 text-sm font-black text-[#010F1C]">{product.rating}</span>
                  </div>
                  <span className="text-xs font-bold text-gray-400 uppercase tracking-widest">
                    {product.reviews} Reviews
                  </span>
                </div>
              </div>

              <div className="flex items-baseline gap-5">
                <span className="text-5xl font-black text-[#678E61] tracking-tighter">${product.price}</span>
                <span className="text-2xl text-gray-300 line-through font-bold">${product.oldPrice}</span>
                <span className="bg-red-500 text-white text-[10px] font-black px-3 py-1 rounded-full animate-pulse">Save 25%</span>
              </div>

              <p className="text-gray-500 text-xl leading-relaxed font-medium max-w-xl italic">
                "{product.description}"
              </p>

              {/* Purchase Actions */}
              <div className="flex flex-col sm:flex-row gap-5 items-stretch py-8 border-y border-gray-100">
                <div className="flex items-center bg-white border border-gray-100 rounded-2xl p-2 shadow-sm">
                  <button 
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="w-12 h-12 flex items-center justify-center hover:bg-gray-50 rounded-xl transition-all"
                  >
                    <Minus size={18} />
                  </button>
                  <span className="w-14 text-center font-black text-xl">{quantity}</span>
                  <button 
                    onClick={() => setQuantity(quantity + 1)}
                    className="w-12 h-12 flex items-center justify-center hover:bg-gray-50 rounded-xl transition-all"
                  >
                    <Plus size={18} />
                  </button>
                </div>

                <button className="flex-1 bg-[#678E61] text-white rounded-2xl flex items-center justify-center gap-4 font-black text-lg hover:bg-[#010F1C] transition-all duration-500 shadow-2xl shadow-[#678E61]/30 group">
                  <ShoppingBag size={22} className="group-hover:-translate-y-1 transition-transform" />
                  Add To Basket
                </button>
              </div>

              {/* Feature Highlights */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-5 bg-white rounded-3xl flex items-center gap-5 border border-gray-50 shadow-sm">
                  <div className="w-12 h-12 bg-[#F4F7F2] rounded-2xl flex items-center justify-center text-[#678E61]">
                    <Truck size={24} />
                  </div>
                  <div>
                    <h4 className="text-sm font-black text-[#010F1C]">Fast Delivery</h4>
                    <p className="text-[10px] text-gray-400 font-bold uppercase tracking-tighter">24-48 Hours</p>
                  </div>
                </div>
                <div className="p-5 bg-white rounded-3xl flex items-center gap-5 border border-gray-50 shadow-sm">
                  <div className="w-12 h-12 bg-[#F4F7F2] rounded-2xl flex items-center justify-center text-[#678E61]">
                    <RefreshCcw size={24} />
                  </div>
                  <div>
                    <h4 className="text-sm font-black text-[#010F1C]">Easy Returns</h4>
                    <p className="text-[10px] text-gray-400 font-bold uppercase tracking-tighter">Hassle Free</p>
                  </div>
                </div>
              </div>

              {/* Share & Meta */}
              <div className="flex items-center justify-between pt-4 border-t border-gray-50">
                <div className="flex gap-6 text-[10px] font-black uppercase text-gray-400">
                  <p><span className="text-[#010F1C]">SKU:</span> {product.sku}</p>
                  <p><span className="text-[#010F1C]">Cat:</span> {product.category}</p>
                </div>
                <button className="flex items-center gap-2 text-[#010F1C] hover:text-[#678E61] transition-colors font-black uppercase text-[10px] tracking-widest">
                  <Share2 size={16} /> Share
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* TABS SECTION */}
        <div className="mt-32">
          <div className="flex justify-center gap-12 border-b border-gray-100 mb-12 overflow-x-auto">
            {['Description', 'Nutrition', 'Reviews'].map((tab) => (
              <button 
                key={tab} 
                onClick={() => setActiveTab(tab)}
                className={`pb-6 text-xs font-black uppercase tracking-[0.3em] transition-all relative ${
                  activeTab === tab ? 'text-[#010F1C]' : 'text-gray-300 hover:text-gray-500'
                }`}
              >
                {tab}
                {activeTab === tab && <div className="absolute bottom-0 left-0 w-full h-1 bg-[#678E61] rounded-full" />}
              </button>
            ))}
          </div>
          
          <div className="max-w-4xl mx-auto min-h-[200px]">
            {activeTab === 'Description' && (
              <div className="animate-fadeIn space-y-6 text-gray-500 text-lg leading-relaxed text-center">
                <p>Wildflower honey is often referred to as 'polyfloral' honey. Because it's made from the nectar of many different types of flowers, the taste, aroma, and color can vary from season to season.</p>
                <p>Harvested from mountain wild blooms, this honey is naturally rich in minerals and local pollen, making it excellent for seasonal allergies and overall immunity.</p>
              </div>
            )}
            {activeTab === 'Nutrition' && (
              <div className="animate-fadeIn grid grid-cols-2 md:grid-cols-4 gap-6">
                {Object.entries(product.nutrition).map(([key, val]) => (
                  <div key={key} className="bg-white p-8 rounded-[2.5rem] text-center border border-gray-50 shadow-sm hover:border-[#678E61]/20 transition-all">
                    <p className="text-gray-400 text-[10px] font-black uppercase tracking-widest mb-2">{key}</p>
                    <p className="text-2xl font-black text-[#010F1C]">{val}</p>
                  </div>
                ))}
              </div>
            )}
            {activeTab === 'Reviews' && (
              <div className="animate-fadeIn space-y-8">
                <div className="flex items-center justify-between bg-white p-10 rounded-[3rem] border border-gray-50">
                   <div>
                     <p className="text-5xl font-black text-[#010F1C]">4.8</p>
                     <p className="text-gray-400 font-bold uppercase text-[10px] tracking-widest mt-2">Overall Rating</p>
                   </div>
                   <button className="bg-[#010F1C] text-white px-8 py-4 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-[#678E61] transition-all">Write A Review</button>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* RELATED PRODUCTS */}
        <div className="mt-40">
          <div className="flex items-end justify-between mb-16">
            <div>
              <h2 className="text-sm font-black text-[#678E61] uppercase tracking-[0.4em] mb-4">Complete the set</h2>
              <h3 className="text-4xl lg:text-5xl font-black text-[#010F1C] tracking-tighter">You May Also <span className="text-gray-300 italic">Like</span></h3>
            </div>
            <button className="hidden md:flex items-center gap-2 text-xs font-black uppercase tracking-widest border-b-2 border-[#678E61] pb-1">
              Shop All Products
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {relatedProducts.map((p) => (
              <div key={p.id} className="group cursor-pointer">
                <div className="relative aspect-[4/5] rounded-[2.5rem] overflow-hidden bg-white mb-6">
                  <img src={p.img} alt={p.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                  <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-3">
                     <button className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-[#010F1C] hover:bg-[#678E61] hover:text-white transition-all"><ShoppingBag size={18}/></button>
                     <button className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-[#010F1C] hover:bg-[#678E61] hover:text-white transition-all"><Eye size={18}/></button>
                  </div>
                </div>
                <h4 className="text-lg font-black text-[#010F1C] mb-1">{p.name}</h4>
                <p className="text-[#678E61] font-black tracking-tight">${p.price}</p>
              </div>
            ))}
          </div>
        </div>

      </div>

      <style jsx>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fadeIn {
          animation: fadeIn 0.5s ease-out forwards;
        }
      `}</style>
    </div>
  );
};

export default ProductPage;