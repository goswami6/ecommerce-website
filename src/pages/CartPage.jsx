import React, { useState } from 'react';
import { 
  Trash2, Plus, Minus, ArrowLeft, 
  ShoppingBag, CreditCard, ShieldCheck, Truck,
  ChevronRight, Gift
} from 'lucide-react';

const CartPage = () => {
  const [cartItems, setCartItems] = useState([
    { id: 1, name: "Wildflower Honey", price: 24.99, qty: 1, img: "https://images.unsplash.com/photo-1587049352846-4a222e784d38?q=80&w=300", category: "Pantry" },
    { id: 2, name: "Organic Avocados", price: 12.50, qty: 2, img: "https://images.unsplash.com/photo-1523049673857-eb18f1d7b578?q=80&w=300", category: "Fruits" },
    { id: 3, name: "Pure Cow Ghee", price: 35.00, qty: 1, img: "https://images.unsplash.com/photo-1590502593747-42a996133562?q=80&w=300", category: "Dairy" }
  ]);

  const updateQty = (id, delta) => {
    setCartItems(prev => prev.map(item => 
      item.id === id ? { ...item, qty: Math.max(1, item.qty + delta) } : item
    ));
  };

  const removeItem = (id) => {
    setCartItems(prev => prev.filter(item => item.id !== id));
  };

  const subtotal = cartItems.reduce((acc, item) => acc + (item.price * item.qty), 0);
  const shipping = subtotal > 50 ? 0 : 5.00;
  const total = subtotal + shipping;

  return (
    <div className="min-h-screen bg-[#FBFBFA] pt-52 pb-20">
      
      {/* 1. SHOPPING PROGRESS */}
      <div className="container mx-auto px-6 mb-12">
        <div className="flex items-center justify-center gap-4 text-[10px] font-black uppercase tracking-[0.2em]">
          <span className="text-[#678E61] flex items-center gap-2">01 Shopping Cart <ChevronRight size={12}/></span>
          <span className="text-gray-300 flex items-center gap-2">02 Checkout <ChevronRight size={12}/></span>
          <span className="text-gray-300">03 Order Success</span>
        </div>
      </div>

      <div className="container mx-auto px-6">
        <h1 className="text-5xl font-black text-[#010F1C] tracking-tighter mb-10 flex items-center gap-4">
          Your Bag <span className="text-[#678E61] text-2xl bg-[#678E61]/10 px-4 py-1 rounded-full">{cartItems.length}</span>
        </h1>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* 2. CART ITEMS LIST (Left 8 Cols) */}
          <div className="lg:col-span-8 space-y-6">
            {cartItems.length > 0 ? (
              cartItems.map((item) => (
                <div key={item.id} className="group bg-white p-6 rounded-[2.5rem] border border-gray-100 flex flex-col md:flex-row items-center gap-8 hover:shadow-xl hover:shadow-[#678E61]/5 transition-all duration-500">
                  {/* Product Image */}
                  <div className="w-32 h-32 bg-[#FBFBFA] rounded-[2rem] overflow-hidden">
                    <img src={item.img} alt={item.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                  </div>

                  {/* Product Info */}
                  <div className="flex-1 text-center md:text-left">
                    <p className="text-[10px] font-black uppercase tracking-widest text-[#678E61] mb-1">{item.category}</p>
                    <h3 className="text-xl font-black text-[#010F1C] tracking-tight mb-2">{item.name}</h3>
                    <p className="text-gray-400 font-bold text-sm">${item.price.toFixed(2)} / unit</p>
                  </div>

                  {/* Qty Controls */}
                  <div className="flex items-center gap-6 bg-[#FBFBFA] px-6 py-3 rounded-2xl border border-gray-100">
                    <button onClick={() => updateQty(item.id, -1)} className="text-gray-400 hover:text-[#010F1C] transition-colors"><Minus size={16}/></button>
                    <span className="font-black text-[#010F1C] w-4 text-center">{item.qty}</span>
                    <button onClick={() => updateQty(item.id, 1)} className="text-gray-400 hover:text-[#010F1C] transition-colors"><Plus size={16}/></button>
                  </div>

                  {/* Price & Remove */}
                  <div className="text-right flex flex-col items-center md:items-end gap-2 min-w-[100px]">
                    <p className="text-xl font-black text-[#010F1C]">${(item.price * item.qty).toFixed(2)}</p>
                    <button onClick={() => removeItem(item.id)} className="text-red-400 hover:text-red-600 transition-colors p-2">
                      <Trash2 size={18} />
                    </button>
                  </div>
                </div>
              ))
            ) : (
              <div className="text-center py-20 bg-white rounded-[3rem] border border-dashed border-gray-200">
                <ShoppingBag size={60} className="mx-auto text-gray-200 mb-6" />
                <h3 className="text-2xl font-black text-[#010F1C] mb-4">Your bag is empty</h3>
                <button className="px-8 py-4 bg-[#678E61] text-white rounded-2xl font-black text-xs uppercase tracking-widest">Start Shopping</button>
              </div>
            )}

            <button className="flex items-center gap-2 text-gray-400 font-black text-[10px] uppercase tracking-widest hover:text-[#678E61] transition-colors">
              <ArrowLeft size={14} /> Continue Browsing
            </button>
          </div>

          {/* 3. ORDER SUMMARY (Right 4 Cols) */}
          <aside className="lg:col-span-4">
            <div className="bg-[#010F1C] rounded-[3rem] p-10 text-white sticky top-32">
              <h2 className="text-2xl font-black mb-8 tracking-tight">Order Summary</h2>
              
              <div className="space-y-4 mb-8">
                <div className="flex justify-between text-gray-400 font-medium">
                  <span>Subtotal</span>
                  <span className="text-white font-bold">${subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-gray-400 font-medium">
                  <span>Shipping</span>
                  <span className="text-white font-bold">{shipping === 0 ? "FREE" : `$${shipping.toFixed(2)}`}</span>
                </div>
                {shipping > 0 && (
                  <p className="text-[10px] text-[#678E61] font-bold italic">Add ${(50 - subtotal).toFixed(2)} more for FREE shipping!</p>
                )}
                <div className="h-px bg-white/10 my-4" />
                <div className="flex justify-between items-end">
                  <span className="text-gray-400 font-medium">Total Price</span>
                  <span className="text-4xl font-black text-[#678E61] tracking-tighter">${total.toFixed(2)}</span>
                </div>
              </div>

              {/* Promo Code */}
              <div className="relative mb-8">
                <Gift className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" size={18} />
                <input type="text" placeholder="Promo Code" className="w-full h-14 bg-white/5 border border-white/10 rounded-2xl pl-12 pr-4 text-sm focus:outline-none focus:border-[#678E61]" />
              </div>

              <button className="w-full h-20 bg-[#678E61] text-white rounded-3xl flex items-center justify-center gap-4 font-black text-lg hover:bg-white hover:text-[#010F1C] transition-all duration-500 shadow-xl shadow-[#678E61]/20">
                Checkout Now <CreditCard size={20} />
              </button>

              {/* Trust Badges */}
              <div className="mt-8 grid grid-cols-2 gap-4">
                <div className="flex items-center gap-2 text-[9px] font-bold text-gray-400 uppercase tracking-widest">
                  <ShieldCheck size={14} className="text-[#678E61]" /> Secure Payment
                </div>
                <div className="flex items-center gap-2 text-[9px] font-bold text-gray-400 uppercase tracking-widest">
                  <Truck size={14} className="text-[#678E61]" /> Eco Delivery
                </div>
              </div>
            </div>
          </aside>

        </div>
      </div>
    </div>
  );
};

export default CartPage;