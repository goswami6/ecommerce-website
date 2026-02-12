import React from 'react';
import { Facebook, Instagram, Twitter, Youtube, Send, Heart } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-[#010F1C] text-white pt-24 pb-12 relative overflow-hidden">
      
      {/* Decorative Blur Background */}
      <div className="absolute top-0 left-1/4 w-64 h-64 bg-[#678E61]/10 rounded-full blur-[120px]"></div>

      <div className="container mx-auto px-6 relative z-10">
        
        {/* Newsletter Section - Overlapping style feel */}
        <div className="bg-[#678E61] rounded-[3rem] p-8 md:p-12 mb-20 flex flex-col lg:flex-row items-center justify-between gap-8 transform -translate-y-12 shadow-2xl">
          <div className="max-w-md">
            <h3 className="text-3xl md:text-4xl font-black mb-2">Join our green club.</h3>
            <p className="text-white/80 font-medium">Subscribe for weekly recipes, organic tips, and 20% off your first order.</p>
          </div>
          <div className="w-full lg:w-auto flex flex-col sm:flex-row gap-3">
            <input 
              type="email" 
              placeholder="Your email address" 
              className="px-8 py-5 rounded-2xl bg-white/10 border border-white/20 text-white placeholder:text-white/60 focus:outline-none focus:ring-2 focus:ring-white/50 w-full sm:w-80 backdrop-blur-md"
            />
            <button className="bg-white text-[#010F1C] px-8 py-5 rounded-2xl font-black hover:bg-[#010F1C] hover:text-white transition-all flex items-center justify-center gap-2">
              Subscribe <Send size={18} />
            </button>
          </div>
        </div>

        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20">
          
          {/* Brand Info */}
          <div className="space-y-6">
            <h2 className="text-3xl font-black tracking-tighter">
              Organic<span className="text-[#678E61]">.</span>
            </h2>
            <p className="text-gray-400 leading-relaxed">
              We bring the farm to your doorstep. Fresh, organic, and sustainably sourced products for a better lifestyle.
            </p>
            <div className="flex gap-4">
              <SocialIcon icon={<Instagram size={20} />} />
              <SocialIcon icon={<Facebook size={20} />} />
              <SocialIcon icon={<Twitter size={20} />} />
              <SocialIcon icon={<Youtube size={20} />} />
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-xl font-black mb-8">Quick Links</h4>
            <ul className="space-y-4 text-gray-400">
              <FooterLink label="About Our Farm" />
              <FooterLink label="Current Offers" />
              <FooterLink label="Store Locator" />
              <FooterLink label="Organic Certifications" />
              <FooterLink label="Become a Partner" />
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h4 className="text-xl font-black mb-8">Categories</h4>
            <ul className="space-y-4 text-gray-400">
              <FooterLink label="Fresh Vegetables" />
              <FooterLink label="Dairy & Eggs" />
              <FooterLink label="Meat & Seafood" />
              <FooterLink label="Frozen Foods" />
              <FooterLink label="Beverages" />
            </ul>
          </div>

          {/* Contact & Apps */}
          <div>
            <h4 className="text-xl font-black mb-8">Download App</h4>
            <p className="text-gray-400 mb-6">Experience the best shopping on our mobile app.</p>
            <div className="space-y-3">
              <button className="w-full bg-white/5 hover:bg-white/10 border border-white/10 py-3 rounded-xl flex items-center justify-center gap-3 transition-all group">
                 <div className="text-left leading-none">
                   <span className="text-[10px] block text-gray-400">Download on the</span>
                   <span className="text-lg font-bold">App Store</span>
                 </div>
              </button>
              <button className="w-full bg-white/5 hover:bg-white/10 border border-white/10 py-3 rounded-xl flex items-center justify-center gap-3 transition-all group">
                 <div className="text-left leading-none">
                   <span className="text-[10px] block text-gray-400">Get it on</span>
                   <span className="text-lg font-bold">Google Play</span>
                 </div>
              </button>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-gray-500 text-sm font-medium">
            © 2026 Organic Market. Built with <Heart size={14} className="inline text-red-500" /> for a healthy life.
          </p>
          <div className="flex gap-8">
            <a href="#" className="text-gray-500 text-sm hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="text-gray-500 text-sm hover:text-white transition-colors">Terms of Service</a>
            <a href="#" className="text-gray-500 text-sm hover:text-white transition-colors">Cookie Policy</a>
          </div>
        </div>

      </div>
    </footer>
  );
};

// Helper Components
const FooterLink = ({ label }) => (
  <li>
    <a href="#" className="hover:text-[#678E61] transition-colors duration-300 flex items-center gap-2 group">
      <span className="w-0 h-[2px] bg-[#678E61] group-hover:w-3 transition-all duration-300"></span>
      {label}
    </a>
  </li>
);

const SocialIcon = ({ icon }) => (
  <a href="#" className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center hover:bg-[#678E61] hover:-translate-y-1 transition-all duration-300">
    {icon}
  </a>
);

export default Footer;