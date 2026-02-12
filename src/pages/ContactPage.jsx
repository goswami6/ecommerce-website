import React, { useState } from 'react';
import { 
  Mail, Phone, MapPin, Clock, 
  Send, MessageCircle, Globe, ArrowRight 
} from 'lucide-react';

const ContactPage = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Message sent successfully! Our team will contact you soon.");
  };

  return (
    <div className="min-h-screen bg-[#FBFBFA] pt-32 pb-20">
      
      {/* 1. Header Section */}
      <div className="container mx-auto px-6 mb-20 text-center py-5">
        <div className="inline-flex items-center gap-2 px-4 py-2 bg-[#678E61]/10 rounded-full mb-6">
          <MessageCircle size={16} className="text-[#678E61]" />
          <span className="text-[10px] font-black uppercase tracking-[0.2em] text-[#678E61]">Get In Touch</span>
        </div>
        <h1 className="text-6xl lg:text-7xl font-black text-[#010F1C] tracking-tighter mb-6">
          Let’s Grow <span className="text-gray-300 italic">Together.</span>
        </h1>
        <p className="text-gray-500 font-medium text-lg max-w-2xl mx-auto">
          Have questions about our organic farming or need help with an order? 
          Our team is here to help you live a healthier life.
        </p>
      </div>

      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
          
          {/* 2. LEFT: CONTACT INFO & MAP (5/12) */}
          <div className="lg:col-span-5 space-y-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {/* Call Us */}
              <div className="group bg-white p-8 rounded-[2.5rem] border border-gray-100 hover:shadow-2xl hover:shadow-[#678E61]/10 transition-all duration-500">
                <div className="w-12 h-12 bg-[#F4F7F2] rounded-2xl flex items-center justify-center text-[#678E61] mb-6 group-hover:scale-110 transition-transform">
                  <Phone size={24} />
                </div>
                <h4 className="text-xs font-black uppercase tracking-widest text-gray-400 mb-2">Call Us</h4>
                <p className="text-[#010F1C] font-black whitespace-nowrap">+1 (234) 567-890</p>
              </div>

              {/* Email Us */}
              <div className="group bg-white p-8 rounded-[2.5rem] border border-gray-100 hover:shadow-2xl hover:shadow-[#678E61]/10 transition-all duration-500">
                <div className="w-12 h-12 bg-[#F4F7F2] rounded-2xl flex items-center justify-center text-[#678E61] mb-6 group-hover:scale-110 transition-transform">
                  <Mail size={24} />
                </div>
                <h4 className="text-xs font-black uppercase tracking-widest text-gray-400 mb-2">Email Us</h4>
                <p className="text-[#010F1C] font-black whitespace-nowrap">hello@organic.com</p>
              </div>
            </div>

            {/* MAP SECTION */}
            <div className="relative group overflow-hidden rounded-[3rem] shadow-sm border border-gray-100 h-[400px]">
              {/* Google Map Iframe */}
              <iframe 
                title="Google Map"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3405.846340245037!2d77.1672!3d31.1048!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390578e5114798e3%3A0x6b4e604476696752!2sShimla%2C%20Himachal%20Pradesh!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin" 
                className="w-full h-full grayscale contrast-125 opacity-80 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-1000"
                style={{ border: 0 }} 
                allowFullScreen="" 
                loading="lazy" 
              ></iframe>
              
              {/* Floating Map Label */}
              <div className="absolute bottom-6 left-6 right-6 bg-[#010F1C]/90 backdrop-blur-md p-6 rounded-3xl text-white transform translate-y-2 group-hover:translate-y-0 transition-transform duration-500">
                <div className="flex items-center justify-between">
                  <div>
                    <h5 className="font-black text-sm mb-1 tracking-tight">Our Main Farm HQ</h5>
                    <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">Himalayan Foothills, HP</p>
                  </div>
                  <div className="w-10 h-10 bg-[#678E61] rounded-xl flex items-center justify-center">
                    <MapPin size={18} />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* 3. RIGHT: CONTACT FORM (7/12) */}
          <div className="lg:col-span-7">
            <div className="bg-white p-10 lg:p-16 rounded-[4rem] border border-gray-100 shadow-sm relative overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-[#678E61]/5 rounded-full blur-[80px] -mr-32 -mt-32" />

              <form onSubmit={handleSubmit} className="relative z-10 space-y-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase tracking-widest text-gray-400 ml-2">Full Name</label>
                    <input 
                      type="text" required placeholder="John Doe"
                      className="w-full h-16 px-8 bg-[#FBFBFA] border border-gray-100 rounded-2xl focus:outline-none focus:ring-4 focus:ring-[#678E61]/5 focus:border-[#678E61] transition-all font-bold"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase tracking-widest text-gray-400 ml-2">Email Address</label>
                    <input 
                      type="email" required placeholder="john@example.com"
                      className="w-full h-16 px-8 bg-[#FBFBFA] border border-gray-100 rounded-2xl focus:outline-none focus:ring-4 focus:ring-[#678E61]/5 focus:border-[#678E61] transition-all font-bold"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-widest text-gray-400 ml-2">Subject</label>
                  <select className="w-full h-16 px-8 bg-[#FBFBFA] border border-gray-100 rounded-2xl focus:outline-none focus:ring-4 focus:ring-[#678E61]/5 focus:border-[#678E61] transition-all font-bold appearance-none">
                    <option>General Inquiry</option>
                    <option>Order Support</option>
                    <option>Wholesale/B2B</option>
                  </select>
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-widest text-gray-400 ml-2">Your Message</label>
                  <textarea 
                    rows="5" required placeholder="How can we help you?"
                    className="w-full p-8 bg-[#FBFBFA] border border-gray-100 rounded-[2rem] focus:outline-none focus:ring-4 focus:ring-[#678E61]/5 focus:border-[#678E61] transition-all font-bold resize-none"
                  ></textarea>
                </div>

                <button className="w-full h-20 bg-[#678E61] text-white rounded-3xl flex items-center justify-center gap-4 font-black text-lg hover:bg-[#010F1C] transition-all duration-500 shadow-xl shadow-[#678E61]/20 group">
                  Send Message
                  <Send size={20} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                </button>
              </form>
            </div>
          </div>
        </div>

        {/* 4. BOTTOM: FAQ TEASER */}
        <div className="mt-32 p-12 bg-white rounded-[3rem] border border-gray-100 flex flex-col md:flex-row items-center justify-between gap-8 text-center md:text-left">
          <div className="flex items-center gap-6">
            <div className="w-16 h-16 bg-[#F4F7F2] rounded-full flex items-center justify-center text-[#678E61]">
              <Clock size={32} />
            </div>
            <div>
              <h3 className="text-2xl font-black text-[#010F1C]">Quick Response Time</h3>
              <p className="text-gray-500 font-medium">We usually respond within 2-4 business hours.</p>
            </div>
          </div>
          <button className="px-10 py-5 bg-[#010F1C] text-white rounded-2xl font-black text-xs uppercase tracking-[0.2em] hover:bg-[#678E61] transition-all">
            Read Our FAQ
          </button>
        </div>
      </div>
    </div>
  );
};

export default ContactPage;