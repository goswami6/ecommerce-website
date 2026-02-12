import React, { useState } from 'react';
import { 
  Heart, ShoppingCart, Trash2, ArrowLeft, 
  ChevronRight, Sparkles, Share2, ShoppingBag 
} from 'lucide-react';
import { Link } from 'react-router-dom';

const WishlistPage = () => {
  const [wishlistItems, setWishlistItems] = useState([
    { 
      id: 1, 
      name: "Organic Forest Honey", 
      price: 28.00, 
      img: "https://images.unsplash.com/photo-1587049352846-4a222e784d38?q=80&w=200",
      status: "In Stock",
      category: "Pantry"
    },
    { 
      id: 2, 
      name: "Cold Pressed Olive Oil", 
      price: 45.00, 
      img: "https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?q=80&w=200",
      status: "Low Stock",
      category: "Essence"
    },
    { 
      id: 3, 
      name: "Himalayan Pink Salt", 
      price: 12.00, 
      img: "https://images.unsplash.com/photo-1615484477778-ca3b77940c25?q=80&w=200",
      status: "In Stock",
      category: "Spices"
    }
  ]);

  const removeWish = (id) => {
    setWishlistItems(prev => prev.filter(item => item.id !== id));
  };

  return (
    <div className="min-h-screen bg-[#FBFBFA] pt-52 pb-20">
      
      {/* --- HERO SECTION --- */}
      <div className="container mx-auto px-6 mb-16">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
          <div>
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-[#678E61]/10 rounded-full mb-6 text-[#678E61]">
              <Sparkles size={14} />
              <span className="text-[10px] font-black uppercase tracking-[0.2em]">Curated Picks</span>
            </div>
            <h1 className="text-6xl lg:text-7xl font-black text-[#010F1C] tracking-tighter leading-none">
              Wishlist <span className="text-gray-300 italic">Table.</span>
            </h1>
          </div>
          <div className="flex gap-4">
             <button className="h-14 px-8 bg-white border border-gray-100 rounded-2xl font-black text-[10px] uppercase tracking-widest text-[#010F1C] hover:shadow-lg transition-all flex items-center gap-3">
               <Share2 size={16} /> Share List
             </button>
          </div>
        </div>
      </div>

      {/* --- TABULAR WISHLIST --- */}
      <div className="container mx-auto px-6">
        {wishlistItems.length > 0 ? (
          <div className="bg-white rounded-[3rem] border border-gray-100 overflow-hidden shadow-sm">
            <div className="overflow-x-auto">
              <table className="w-full border-collapse">
                <thead>
                  <tr className="border-b border-gray-50">
                    <th className="px-10 py-8 text-left text-[10px] font-black uppercase tracking-[0.2em] text-gray-400">Product</th>
                    <th className="px-6 py-8 text-left text-[10px] font-black uppercase tracking-[0.2em] text-gray-400">Price</th>
                    <th className="px-6 py-8 text-left text-[10px] font-black uppercase tracking-[0.2em] text-gray-400">Availability</th>
                    <th className="px-6 py-8 text-right text-[10px] font-black uppercase tracking-[0.2em] text-gray-400">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                  {wishlistItems.map((item) => (
                    <tr key={item.id} className="group hover:bg-[#FBFBFA] transition-colors">
                      {/* Product Detail */}
                      <td className="px-10 py-8">
                        <div className="flex items-center gap-6">
                          <div className="w-20 h-20 rounded-2xl overflow-hidden bg-gray-50 border border-gray-100 flex-shrink-0">
                            <img src={item.img} alt={item.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                          </div>
                          <div>
                            <p className="text-[10px] font-black uppercase tracking-widest text-[#678E61] mb-1">{item.category}</p>
                            <h3 className="text-lg font-black text-[#010F1C] tracking-tight">{item.name}</h3>
                          </div>
                        </div>
                      </td>

                      {/* Price */}
                      <td className="px-6 py-8 text-lg font-black text-[#010F1C]">
                        ${item.price.toFixed(2)}
                      </td>

                      {/* Stock Status */}
                      <td className="px-6 py-8">
                        <span className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-[10px] font-black uppercase tracking-widest ${
                          item.status === "Low Stock" ? 'bg-orange-50 text-orange-600' : 'bg-[#678E61]/10 text-[#678E61]'
                        }`}>
                          <div className={`w-1.5 h-1.5 rounded-full ${item.status === "Low Stock" ? 'bg-orange-600' : 'bg-[#678E61]'}`} />
                          {item.status}
                        </span>
                      </td>

                      {/* Actions */}
                      <td className="px-10 py-8">
                        <div className="flex items-center justify-end gap-4">
                          <button 
                            onClick={() => removeWish(item.id)}
                            className="p-4 text-gray-300 hover:text-red-500 hover:bg-red-50 rounded-xl transition-all"
                          >
                            <Trash2 size={18} />
                          </button>
                          <button className="px-6 py-4 bg-[#010F1C] text-white rounded-xl font-black text-[10px] uppercase tracking-widest hover:bg-[#678E61] transition-all flex items-center gap-2">
                            <ShoppingCart size={14} /> Add to Cart
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            
            {/* Footer Table Action */}
            <div className="p-8 bg-gray-50 flex justify-between items-center border-t border-gray-100">
               <p className="text-gray-400 font-medium text-sm">Showing {wishlistItems.length} curated favorites</p>
               <button className="px-8 py-4 bg-white border border-[#010F1C] text-[#010F1C] rounded-xl font-black text-[10px] uppercase tracking-widest hover:bg-[#010F1C] hover:text-white transition-all">
                  Move All to Bag
               </button>
            </div>
          </div>
        ) : (
          <div className="text-center py-32 bg-white rounded-[4rem] border border-dashed border-gray-200">
            <Heart size={60} className="mx-auto text-gray-200 mb-6" />
            <h3 className="text-3xl font-black text-[#010F1C] mb-4">Your wishlist table is empty</h3>
            <button className="px-10 py-5 bg-[#678E61] text-white rounded-2xl font-black text-xs uppercase tracking-widest shadow-xl shadow-[#678E61]/20">
              Start Exploring
            </button>
          </div>
        )}

        {/* --- BACK NAVIGATION --- */}
        <div className="mt-16 flex justify-center">
           <Link to="/shop" className="flex items-center gap-3 text-gray-400 font-black text-[10px] uppercase tracking-[0.3em] hover:text-[#678E61] transition-colors">
             <ArrowLeft size={16} /> Continue Shopping
           </Link>
        </div>
      </div>
    </div>
  );
};

export default WishlistPage;