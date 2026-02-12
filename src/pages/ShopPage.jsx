import React, { useState, useMemo } from 'react';
import { 
  Search, SlidersHorizontal, ShoppingBag, 
  Heart, Eye, ChevronDown, LayoutGrid, List,
  ArrowRight, X 
} from 'lucide-react';

const ShopPage = () => {
  const [activeCategory, setActiveCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState("Featured");
  const [viewMode, setViewMode] = useState("grid");

  const categories = ["All", "Vegetables", "Fruits", "Pantry", "Dairy", "Honey"];

  const products = [
    { id: 1, name: "Wildflower Honey", price: 24.99, category: "Honey", img: "https://images.unsplash.com/photo-1587049352846-4a222e784d38?q=80&w=600", badge: "Best Seller" },
    { id: 2, name: "Organic Avocados", price: 12.50, category: "Fruits", img: "https://images.unsplash.com/photo-1523049673857-eb18f1d7b578?q=80&w=600", badge: "Fresh" },
    { id: 3, name: "Fresh Broccoli", price: 4.00, category: "Vegetables", img: "https://images.unsplash.com/photo-1459411621453-7b03977f4bfc?q=80&w=600", badge: null },
    { id: 4, name: "Pure Cow Ghee", price: 35.00, category: "Dairy", img: "https://images.unsplash.com/photo-1590502593747-42a996133562?q=80&w=600", badge: "Premium" },
    { id: 5, name: "Almond Milk", price: 8.99, category: "Dairy", img: "https://images.unsplash.com/photo-1550583724-b2692b85b150?q=80&w=600", badge: null },
    { id: 6, name: "Himalayan Apples", price: 15.00, category: "Fruits", img: "https://images.unsplash.com/photo-1560806887-1e4cd0b6bcd6?q=80&w=600", badge: "New" },
    { id: 7, name: "Organic Spinach", price: 3.50, category: "Vegetables", img: "https://images.unsplash.com/photo-1576045057995-568f588f82fb?q=80&w=600", badge: null },
    { id: 8, name: "Raw Walnuts", price: 22.00, category: "Pantry", img: "https://images.unsplash.com/photo-1585233862678-4a772bb9c5c7?q=80&w=600", badge: "Rich Nutrients" },
  ];

  // Filtering Logic
  const filteredProducts = useMemo(() => {
    return products
      .filter(p => activeCategory === "All" || p.category === activeCategory)
      .filter(p => p.name.toLowerCase().includes(searchQuery.toLowerCase()))
      .sort((a, b) => {
        if (sortBy === "Price: Low to High") return a.price - b.price;
        if (sortBy === "Price: High to Low") return b.price - a.price;
        return 0;
      });
  }, [activeCategory, searchQuery, sortBy]);

  return (
    <div className="min-h-screen bg-[#FBFBFA] pt-52 pb-20">
      
      {/* Header & Search Section */}
      <div className="container mx-auto px-6 mb-16">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <div className="max-w-xl">
            <h1 className="text-6xl font-black text-[#010F1C] tracking-tighter mb-4">
              The <span className="text-[#678E61]">Organic</span> Shop
            </h1>
            <p className="text-gray-500 font-medium text-lg">
              Explore our curated selection of 100% certified organic products delivered straight from the farm.
            </p>
          </div>

          <div className="relative group max-w-md w-full">
            <Search className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-[#678E61] transition-colors" size={20} />
            <input 
              type="text"
              placeholder="Search products..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full h-16 pl-14 pr-6 bg-white border border-gray-100 rounded-[2rem] shadow-sm focus:outline-none focus:ring-4 focus:ring-[#678E61]/5 transition-all font-medium text-[#010F1C]"
            />
          </div>
        </div>
      </div>

      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row gap-12">
          
          {/* LEFT SIDE: FILTERS */}
          <aside className="lg:w-64 space-y-10">
            <div>
              <h4 className="text-xs font-black uppercase tracking-[0.3em] text-[#010F1C] mb-6">Categories</h4>
              <div className="flex flex-wrap lg:flex-col gap-3">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setActiveCategory(cat)}
                    className={`px-5 py-3 rounded-2xl text-sm font-bold transition-all text-left flex justify-between items-center group ${
                      activeCategory === cat 
                      ? 'bg-[#010F1C] text-white shadow-xl shadow-black/10' 
                      : 'bg-white text-gray-500 hover:bg-gray-50'
                    }`}
                  >
                    {cat}
                    <span className={`w-1.5 h-1.5 rounded-full bg-[#678E61] transition-opacity ${activeCategory === cat ? 'opacity-100' : 'opacity-0 group-hover:opacity-50'}`} />
                  </button>
                ))}
              </div>
            </div>

            <div className="p-8 bg-[#678E61] rounded-[2.5rem] text-white relative overflow-hidden group">
              <div className="relative z-10">
                <h4 className="text-2xl font-black mb-2">Get 20% Discount</h4>
                <p className="text-white/80 text-xs font-bold uppercase mb-6">On your first order</p>
                <button className="bg-white text-[#678E61] px-6 py-3 rounded-xl font-black text-[10px] uppercase tracking-widest hover:bg-[#010F1C] hover:text-white transition-all">
                  Claim Now
                </button>
              </div>
              <ShoppingBag className="absolute -bottom-4 -right-4 text-white/10 rotate-12 group-hover:rotate-0 transition-transform duration-700" size={120} />
            </div>
          </aside>

          {/* RIGHT SIDE: PRODUCT GRID */}
          <main className="flex-1">
            
            {/* Toolbar */}
            <div className="flex items-center justify-between mb-10 bg-white p-4 rounded-3xl border border-gray-50 shadow-sm">
              <div className="flex items-center gap-6">
                <button onClick={() => setViewMode('grid')} className={`p-2 transition-colors ${viewMode === 'grid' ? 'text-[#678E61]' : 'text-gray-300'}`}>
                  <LayoutGrid size={20} />
                </button>
                <button onClick={() => setViewMode('list')} className={`p-2 transition-colors ${viewMode === 'list' ? 'text-[#678E61]' : 'text-gray-300'}`}>
                  <List size={20} />
                </button>
                <span className="text-xs font-bold text-gray-400 uppercase tracking-widest border-l pl-6 border-gray-100">
                  Showing {filteredProducts.length} Results
                </span>
              </div>

              <div className="flex items-center gap-3">
                <SlidersHorizontal size={16} className="text-gray-400" />
                <select 
                  className="text-xs font-black uppercase tracking-widest focus:outline-none cursor-pointer"
                  onChange={(e) => setSortBy(e.target.value)}
                >
                  <option>Featured</option>
                  <option>Price: Low to High</option>
                  <option>Price: High to Low</option>
                </select>
              </div>
            </div>

            {/* Products Grid */}
            <div className={`grid gap-8 ${viewMode === 'grid' ? 'grid-cols-1 md:grid-cols-2 xl:grid-cols-3' : 'grid-cols-1'}`}>
              {filteredProducts.map((p) => (
                <div key={p.id} className={`group bg-white rounded-[2.5rem] border border-gray-50 overflow-hidden hover:shadow-2xl hover:shadow-[#678E61]/10 transition-all duration-500 ${viewMode === 'list' ? 'flex items-center' : ''}`}>
                  
                  {/* Image Container */}
                  <div className={`relative overflow-hidden bg-[#FBFBFA] ${viewMode === 'list' ? 'w-72 h-72' : 'aspect-[4/5]'}`}>
                    <img 
                      src={p.img} 
                      alt={p.name} 
                      className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" 
                    />
                    
                    {p.badge && (
                      <div className="absolute top-6 left-6 px-4 py-1.5 bg-[#010F1C] text-white text-[10px] font-black uppercase tracking-widest rounded-full shadow-xl">
                        {p.badge}
                      </div>
                    )}

                    <div className="absolute inset-0 bg-black/40 flex items-center justify-center gap-3 translate-y-full group-hover:translate-y-0 transition-transform duration-500 backdrop-blur-sm">
                      <button className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-[#010F1C] hover:bg-[#678E61] hover:text-white transition-all">
                        <ShoppingBag size={18} />
                      </button>
                      <button className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-[#010F1C] hover:bg-[#678E61] hover:text-white transition-all">
                        <Eye size={18} />
                      </button>
                      <button className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-[#010F1C] hover:bg-[#678E61] hover:text-white transition-all">
                        <Heart size={18} />
                      </button>
                    </div>
                  </div>

                  {/* Content Container */}
                  <div className="p-8 flex-1">
                    <div className="flex justify-between items-start mb-4">
                      <div>
                        <p className="text-[#678E61] text-[10px] font-black uppercase tracking-widest mb-1">{p.category}</p>
                        <h3 className="text-xl font-black text-[#010F1C] tracking-tight">{p.name}</h3>
                      </div>
                      <p className="text-xl font-black text-[#010F1C]">${p.price.toFixed(2)}</p>
                    </div>
                    
                    <button className="w-full h-14 border-2 border-gray-50 rounded-2xl flex items-center justify-center gap-3 font-black text-xs uppercase tracking-[0.2em] group-hover:bg-[#678E61] group-hover:text-white group-hover:border-[#678E61] transition-all duration-300">
                      View Details <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Empty State */}
            {filteredProducts.length === 0 && (
              <div className="text-center py-40">
                <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6 text-gray-300">
                  <X size={40} />
                </div>
                <h3 className="text-2xl font-black text-[#010F1C] mb-2">No products found</h3>
                <p className="text-gray-500 font-medium">Try adjusting your filters or search query.</p>
                <button 
                  onClick={() => {setActiveCategory("All"); setSearchQuery("");}}
                  className="mt-8 text-[#678E61] font-black uppercase tracking-widest text-xs border-b-2 border-[#678E61]"
                >
                  Clear All Filters
                </button>
              </div>
            )}
          </main>
        </div>
      </div>
    </div>
  );
};

export default ShopPage;