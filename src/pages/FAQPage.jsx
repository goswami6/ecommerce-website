import React, { useState } from 'react';
import { Plus, Minus, HelpCircle, MessageCircle, ArrowRight, Sparkles, Zap, Leaf, Sprout, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const FAQPage = () => {
  const [openIndex, setOpenIndex] = useState(0);

  const faqs = [
    {
      id: "01",
      question: "Are your products 100% organic?",
      answer: "Absolutely. Every product in our collection is strictly non-GMO and certified organic. We partner directly with farmers who follow regenerative agriculture practices to ensure the soil—and your food—stays pure."
    },
    {
      id: "02",
      question: "How do you handle shipping for fresh produce?",
      answer: "We use 'Fresh-Lock' technology. Your produce is harvested at dawn, packed in biodegradable temperature-controlled units, and delivered within a 24-hour window to maintain peak enzyme activity."
    },
    {
      id: "03",
      question: "Do you offer a subscription model?",
      answer: "Yes! Our 'Seasonal Harvest' subscription allows you to customize your weekly basket. Subscribing not only saves you 15% but also gives you priority access to rare, limited-edition harvests."
    },
    {
      id: "04",
      question: "What is your return policy?",
      answer: "We believe in our quality. If your harvest isn't perfect, we offer a 'Freshness Guarantee'—simply send us a photo within 24 hours for an instant credit or replacement. No complicated forms."
    }
  ];

  return (
    <>
      {/* --- HERO SECTION (About Us Style) --- */}
      <section className="relative w-full bg-[#F4F7F2] py-28 lg:py-40 overflow-hidden">

        {/* 1. Decorative Organic Shapes */}
        <div className="absolute top-[-10%] left-[-5%] w-72 h-72 bg-[#678E61]/10 rounded-full blur-[80px] animate-pulse" />
        <div className="absolute bottom-[-10%] right-[-5%] w-96 h-96 bg-[#678E61]/10 rounded-full blur-[100px]" />

        {/* 2. Subtle Floating Icon */}
        <div className="absolute top-20 right-[15%] text-[#678E61]/10 rotate-12 hidden lg:block">
          <HelpCircle size={160} strokeWidth={1} />
        </div>

        <div className="container mx-auto px-6 relative z-10">
          <div className="flex flex-col items-center justify-center text-center">

            {/* 3. Enhanced Breadcrumb */}
            <nav className="inline-flex items-center gap-2 bg-white/50 backdrop-blur-md px-5 py-2 rounded-full border border-white shadow-sm mb-10">
              <Link to="/" className="text-[11px] font-black uppercase tracking-widest text-gray-400 hover:text-[#678E61] transition-colors">
                Home
              </Link>
              <ChevronRight size={12} className="text-gray-300" />
              <span className="text-[11px] font-black uppercase tracking-widest text-[#678E61]">
                Help Center
              </span>
            </nav>

            {/* 4. Layered Heading */}
            <div className="relative">
              <span className="absolute -top-10 left-1/2 -translate-x-1/2 text-8xl lg:text-[10rem] font-black text-[#678E61]/5 select-none tracking-tighter whitespace-nowrap">
                SUPPORT
              </span>
              <h1 className="relative text-6xl lg:text-8xl font-black text-[#010F1C] tracking-tight leading-none">
                Common <span className="text-[#678E61]">FAQ</span>
              </h1>
            </div>

            {/* 5. Divider & Sub-text */}
            <div className="flex flex-col items-center gap-6 mt-10">
              <div className="flex items-center gap-4">
                <div className="w-12 h-[2px] bg-gradient-to-r from-transparent to-[#678E61]"></div>
                <Sparkles size={20} className="text-[#678E61]" />
                <div className="w-12 h-[2px] bg-gradient-to-l from-transparent to-[#678E61]"></div>
              </div>
              <p className="max-w-xl text-gray-500 font-medium text-lg lg:text-xl italic leading-relaxed">
                "Finding clarity in your organic journey is our priority. Explore our detailed guide below."
              </p>
            </div>

          </div>
        </div>

        {/* 6. Bottom Curve/Wave */}
        <div className="absolute bottom-0 left-0 w-full leading-[0]">
          <svg viewBox="0 0 1200 120" preserveAspectRatio="none" className="relative block w-full h-12 fill-white">
            <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V120H0V95.8C57.23,103.19,136.33,101.32,204.43,89.14,260.67,79.08,283.73,63.49,321.39,56.44Z"></path>
          </svg>
        </div>
      </section>
      <div className="min-h-screen bg-[#F8F9F7] relative overflow-hidden font-sans selection:bg-[#678E61] selection:text-white">

        {/* --- BACKGROUND BLOBS (Premium Aesthetic) --- */}
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-[#678E61]/5 rounded-full blur-[120px] animate-pulse" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-[#010F1C]/5 rounded-full blur-[120px]" />

        {/* --- 1. LUXE HERO SECTION --- */}
        <section className="container mx-auto px-6 pt-32 pb-20 relative z-10">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-3 px-5 py-2 bg-white border border-[#678E61]/10 rounded-full mb-8 shadow-sm">
              <Sparkles size={14} className="text-[#678E61]" />
              <span className="text-[10px] font-black uppercase tracking-[0.3em] text-[#678E61]">Assistance Portal</span>
            </div>
            <h1 className="text-7xl lg:text-8xl font-black text-[#010F1C] tracking-[ -0.05em] leading-[0.9] mb-8">
              Answers for a <br />
              <span className="text-[#678E61] flex items-center gap-4">
                Better Life <Leaf size={40} strokeWidth={3} />
              </span>
            </h1>
            <p className="text-gray-500 font-medium text-xl leading-relaxed max-w-lg">
              We believe transparency is the first step to health. Explore our most common inquiries below.
            </p>
          </div>
        </section>

        {/* --- 2. PREMIUM ACCORDION DESIGN --- */}
        <section className="container mx-auto px-6 pb-32 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">

            {/* Left Stats/Info */}
            <div className="lg:col-span-4 space-y-8">
              <div className="p-10 bg-[#010F1C] rounded-[3rem] text-white overflow-hidden relative group">
                <Zap className="absolute top-[-20px] right-[-20px] text-white/5 group-hover:rotate-12 transition-transform duration-700" size={150} />
                <p className="text-[#678E61] font-black text-4xl mb-2">99.8%</p>
                <h4 className="text-lg font-bold mb-4">Customer Satisfaction</h4>
                <p className="text-gray-400 text-sm leading-relaxed">Based on 50,000+ organic deliveries made this year alone.</p>
              </div>

              <div className="p-10 bg-white rounded-[3rem] border border-gray-100 shadow-sm">
                <h4 className="font-black text-[#010F1C] uppercase text-xs tracking-widest mb-6">Need more help?</h4>
                <div className="space-y-4">
                  <button className="w-full py-4 px-6 rounded-2xl bg-[#FBFBFA] flex items-center justify-between group hover:bg-[#678E61] hover:text-white transition-all duration-300">
                    <span className="font-bold text-sm">Download Guide</span>
                    <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                  </button>
                </div>
              </div>
            </div>

            {/* FAQ Accordion */}
            <div className="lg:col-span-8 space-y-6">
              {faqs.map((faq, index) => (
                <div
                  key={index}
                  className={`group transition-all duration-700 rounded-[2.5rem] border ${openIndex === index
                    ? 'bg-white border-[#678E61]/20 shadow-[0_30px_60px_-15px_rgba(103,142,97,0.1)]'
                    : 'bg-white/40 border-gray-100 hover:bg-white'
                    }`}
                >
                  <button
                    onClick={() => setOpenIndex(openIndex === index ? null : index)}
                    className="w-full px-10 py-10 flex items-center gap-8 text-left"
                  >
                    <span className="text-gray-300 font-black text-2xl tracking-tighter group-hover:text-[#678E61]/40 transition-colors">
                      {faq.id}
                    </span>
                    <span className={`flex-1 text-xl font-black tracking-tight transition-all duration-500 ${openIndex === index ? 'text-[#010F1C] translate-x-2' : 'text-[#010F1C]/70'
                      }`}>
                      {faq.question}
                    </span>
                    <div className={`w-12 h-12 rounded-2xl flex items-center justify-center transition-all duration-500 ${openIndex === index ? 'bg-[#678E61] text-white rotate-[135deg] shadow-lg shadow-[#678E61]/30' : 'bg-white text-[#010F1C] border border-gray-100'
                      }`}>
                      <Plus size={20} />
                    </div>
                  </button>

                  <div
                    className={`transition-all duration-700 ease-[cubic-bezier(0.4,0,0.2,1)] overflow-hidden ${openIndex === index ? 'max-h-[300px] opacity-100' : 'max-h-0 opacity-0'
                      }`}
                  >
                    <div className="px-10 pb-10 pl-[110px] text-gray-500 font-medium text-lg leading-relaxed">
                      <div className="h-px w-full bg-gradient-to-r from-[#678E61]/20 to-transparent mb-8" />
                      {faq.answer}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* --- 3. MINIMALIST CONTACT BANNER --- */}
        <section className="container mx-auto px-6 mb-20 relative z-10">
          <div className="bg-[#010F1C] rounded-[4rem] p-12 lg:p-24 overflow-hidden relative group">
            <div className="absolute inset-0 bg-gradient-to-br from-[#678E61]/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-1000" />

            <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-12">
              <div className="text-center lg:text-left">
                <h2 className="text-4xl lg:text-6xl font-black text-white tracking-tighter mb-4">
                  Curiosity is <span className="text-[#678E61] italic">healthy.</span>
                </h2>
                <p className="text-gray-400 font-medium text-lg max-w-md">
                  Can't find what you're looking for? Our experts are ready to chat.
                </p>
              </div>
              <div className="flex gap-4">
                <button className="px-12 py-6 bg-[#678E61] text-white rounded-[2rem] font-black text-xs uppercase tracking-[0.2em] hover:bg-white hover:text-[#010F1C] transition-all duration-500 shadow-2xl shadow-[#678E61]/20">
                  Email Our Team
                </button>
              </div>
            </div>
          </div>
        </section>

      </div>
    </>
  );
};

export default FAQPage;