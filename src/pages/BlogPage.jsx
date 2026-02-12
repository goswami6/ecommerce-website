import React, { useState } from 'react';
import { 
  Calendar, Clock, ArrowRight, X, 
  Share2, Bookmark, ChevronRight, Sprout 
} from 'lucide-react';

const BlogPage = () => {
  const [selectedPost, setSelectedPost] = useState(null);

  const blogs = [
    {
      id: 1,
      title: "The Art of Organic Soil Preparation",
      excerpt: "Discover the secrets to creating the perfect foundation for your organic garden using natural composting techniques...",
      content: "Organic soil is more than just dirt; it's a living ecosystem. To prepare your soil, start with high-quality compost. Avoid synthetic fertilizers that kill beneficial microbes. Instead, focus on crop rotation and cover cropping. This not only improves yield but also protects the planet's biodiversity for future generations.",
      category: "Farming",
      author: "Dr. Green",
      date: "Oct 12, 2025",
      readTime: "5 min read",
      image: "https://images.unsplash.com/photo-1523348837708-15d4a09cfac2?q=80&w=800"
    },
    {
      id: 2,
      title: "Why Seasonal Eating is Better for You",
      excerpt: "Eating with the seasons isn't just a trend—it's how our ancestors lived and how our bodies thrive naturally...",
      content: "When you eat seasonally, you're consuming produce at its nutritional peak. Strawberries in summer have more Vitamin C than those grown in winter greenhouses. Seasonal eating also supports local farmers and reduces the carbon footprint of your meals. It's a win-win for your health and the environment.",
      category: "Nutrition",
      author: "Sarah Jenkins",
      date: "Nov 05, 2025",
      readTime: "8 min read",
      image: "https://images.unsplash.com/photo-1490818387583-1baba5e638af?q=80&w=800"
    },
    {
      id: 3,
      title: "Sustainable Packaging in Food Industry",
      excerpt: "How we are moving towards 100% plastic-free delivery systems and why it matters for our oceans...",
      content: "Our commitment to the earth goes beyond the farm. We are now using mushroom-based packaging and cornstarch liners for all deliveries. These materials decompose in your backyard compost within 45 days. Transitioning away from plastic is the most critical step a brand can take today.",
      category: "Eco-Life",
      author: "Mark Woods",
      date: "Dec 02, 2025",
      readTime: "6 min read",
      image: "https://images.unsplash.com/photo-1542601906990-b4d3fb773b09?q=80&w=800"
    }
  ];

  return (
    <div className="min-h-screen bg-[#FBFBFA]">
      
      {/* --- PREMIUM HERO SECTION --- */}
      <section className="relative w-full bg-[#F4F7F2] py-32 lg:py-48 overflow-hidden">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#678E61]/20 rounded-full blur-[120px] -mr-64 -mt-64" />
        <div className="container mx-auto px-6 relative z-10 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/5 rounded-full mb-8 border border-white/10 backdrop-blur-sm">
            <Sprout size={14} className="text-[#678E61]" />
            <span className="text-[10px] font-black uppercase tracking-[0.3em] text-[#010F1C]">Our Journal</span>
          </div>
          <h1 className="text-6xl lg:text-8xl font-black text-[#010F1C] tracking-tighter mb-8 leading-[0.9]">
            The Organic <br /> <span className="text-[#678E61] italic">Chronicles.</span>
          </h1>
          <p className="text-gray-400 font-medium text-xl max-w-2xl mx-auto">
            Deep dives into sustainable living, farming secrets, and the future of pure food.
          </p>
        </div>
      </section>

      {/* --- BLOG GRID SECTION --- */}
      <section className="py-24 container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {blogs.map((post) => (
            <article 
              key={post.id}
              onClick={() => setSelectedPost(post)}
              className="group bg-white rounded-[3rem] border border-gray-100 overflow-hidden cursor-pointer hover:shadow-2xl hover:shadow-[#678E61]/10 transition-all duration-700"
            >
              <div className="relative h-72 overflow-hidden">
                <img 
                  src={post.image} 
                  alt={post.title} 
                  className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" 
                />
                <div className="absolute top-6 left-6 px-4 py-2 bg-white/90 backdrop-blur-md rounded-2xl text-[10px] font-black uppercase tracking-widest text-[#010F1C]">
                  {post.category}
                </div>
              </div>
              
              <div className="p-10">
                <div className="flex items-center gap-4 text-gray-400 text-[10px] font-black uppercase tracking-widest mb-4">
                  <span className="flex items-center gap-1"><Calendar size={12} /> {post.date}</span>
                  <span className="flex items-center gap-1"><Clock size={12} /> {post.readTime}</span>
                </div>
                <h3 className="text-2xl font-black text-[#010F1C] tracking-tight mb-4 group-hover:text-[#678E61] transition-colors">
                  {post.title}
                </h3>
                <p className="text-gray-500 font-medium leading-relaxed mb-8">
                  {post.excerpt}
                </p>
                <div className="flex items-center justify-between">
                   <span className="flex items-center gap-2 font-black text-xs uppercase tracking-widest text-[#010F1C]">
                      Read Story <ArrowRight size={16} className="group-hover:translate-x-2 transition-transform" />
                   </span>
                   <Bookmark size={18} className="text-gray-200 group-hover:text-[#678E61] transition-colors" />
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* --- BLOG DETAIL MODAL --- */}
      {selectedPost && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 lg:p-10">
          {/* Backdrop */}
          <div 
            className="absolute inset-0 bg-[#010F1C]/90 backdrop-blur-xl transition-opacity animate-in fade-in duration-500"
            onClick={() => setSelectedPost(null)}
          />
          
          {/* Modal Content */}
          <div className="relative bg-white w-full max-w-5xl h-full lg:h-auto max-h-[90vh] overflow-y-auto rounded-[3.5rem] shadow-2xl animate-in zoom-in-95 duration-500">
            
            <button 
              onClick={() => setSelectedPost(null)}
              className="absolute top-8 right-8 w-12 h-12 bg-[#FBFBFA] rounded-full flex items-center justify-center text-[#010F1C] hover:bg-[#678E61] hover:text-white transition-all z-20"
            >
              <X size={24} />
            </button>

            <div className="grid grid-cols-1 lg:grid-cols-2">
              <div className="h-80 lg:h-auto relative">
                <img src={selectedPost.image} alt={selectedPost.title} className="w-full h-full object-cover" />
              </div>
              
              <div className="p-10 lg:p-16">
                <div className="flex items-center gap-4 text-[#678E61] text-[10px] font-black uppercase tracking-[0.2em] mb-6">
                  <span className="px-3 py-1 bg-[#678E61]/10 rounded-full">{selectedPost.category}</span>
                  <span>{selectedPost.date}</span>
                </div>
                
                <h2 className="text-4xl lg:text-5xl font-black text-[#010F1C] tracking-tighter mb-8">
                  {selectedPost.title}
                </h2>
                
                <div className="flex items-center gap-4 mb-10 pb-10 border-b border-gray-100">
                  <div className="w-12 h-12 bg-gray-100 rounded-full" />
                  <div>
                    <p className="text-[#010F1C] font-black text-sm">{selectedPost.author}</p>
                    <p className="text-gray-400 text-xs font-bold uppercase tracking-widest">Expert Columnist</p>
                  </div>
                </div>

                <div className="prose prose-lg">
                  <p className="text-gray-600 font-medium leading-loose text-lg">
                    {selectedPost.content}
                  </p>
                  <p className="mt-6 text-gray-600 font-medium leading-loose text-lg">
                    Organic living is not a destination, but a continuous path of making better choices for the body and soul.
                  </p>
                </div>

                <div className="mt-12 flex items-center gap-6">
                  <button className="flex-1 h-16 bg-[#010F1C] text-white rounded-2xl font-black uppercase text-xs tracking-widest hover:bg-[#678E61] transition-all flex items-center justify-center gap-3">
                    <Share2 size={16} /> Share Article
                  </button>
                  <button className="w-16 h-16 border border-gray-100 rounded-2xl flex items-center justify-center text-[#010F1C] hover:bg-gray-50 transition-all">
                    <Bookmark size={20} />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

     

    </div>
  );
};

export default BlogPage;