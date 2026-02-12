import React, { useState } from 'react';
import { 
  Eye, EyeOff, Mail, Lock, 
  ArrowRight, Github, Chrome, Sprout, 
  ChevronLeft 
} from 'lucide-react';
import { Link } from 'react-router-dom';

const LoginPage = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({ email: '', password: '' });

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Logging in with:", formData);
  };

  return (
    <div className="min-h-screen flex bg-white font-sans">
      
      {/* --- LEFT SIDE: THE VIBE (Hidden on Mobile) --- */}
      <div className="hidden lg:flex lg:w-1/2 relative bg-[#010F1C] overflow-hidden">
        {/* Animated Background Elements */}
        <div className="absolute top-[-10%] left-[-10%] w-[60%] h-[60%] bg-[#678E61]/20 rounded-full blur-[120px] animate-pulse" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-white/5 rounded-full blur-[100px]" />
        
        <div className="relative z-10 w-full flex flex-col justify-between p-20">
          <Link to="/" className="flex items-center gap-2 text-white group">
            <div className="w-10 h-10 bg-[#678E61] rounded-xl flex items-center justify-center group-hover:rotate-12 transition-transform">
              <Sprout size={20} />
            </div>
            <span className="font-black tracking-widest uppercase text-xs">Pure Harvest</span>
          </Link>

          <div className="max-w-md">
            <h2 className="text-6xl font-black text-white tracking-tighter leading-none mb-8">
              Welcome to the <span className="text-[#678E61] italic">Circle.</span>
            </h2>
            <p className="text-gray-400 text-lg font-medium leading-relaxed">
              Log in to access your curated harvest, track your organic journey, and manage your seasonal subscriptions.
            </p>
          </div>

          <div className="flex items-center gap-8 border-t border-white/10 pt-10">
            <div>
              <p className="text-white font-black text-xl">50k+</p>
              <p className="text-gray-500 text-[10px] font-bold uppercase tracking-widest">Active Members</p>
            </div>
            <div>
              <p className="text-white font-black text-xl">100%</p>
              <p className="text-gray-500 text-[10px] font-bold uppercase tracking-widest">Organic Certified</p>
            </div>
          </div>
        </div>

        {/* Overlay Image (Optional) */}
        <img 
          src="https://images.unsplash.com/photo-1542838132-92c53300491e?q=80&w=1000" 
          className="absolute inset-0 w-full h-full object-cover opacity-20"
          alt="Organic Farm"
        />
      </div>

      {/* --- RIGHT SIDE: THE FORM --- */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8 md:p-20 bg-[#FBFBFA]">
        <div className="w-full max-w-md">
          
          <div className="mb-12">
            <Link to="/" className="inline-flex items-center gap-2 text-gray-400 hover:text-[#678E61] transition-colors font-black text-[10px] uppercase tracking-widest mb-8">
              <ChevronLeft size={14} /> Back to Home
            </Link>
            <h3 className="text-4xl font-black text-[#010F1C] tracking-tighter mb-2">Member Login</h3>
            <p className="text-gray-500 font-medium">Enter your credentials to continue your journey.</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Email Field */}
            <div className="space-y-2">
              <label className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-400 ml-1">Email Address</label>
              <div className="relative group">
                <Mail className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-300 group-focus-within:text-[#678E61] transition-colors" size={18} />
                <input 
                  type="email" 
                  required
                  placeholder="name@company.com"
                  className="w-full h-16 bg-white border border-gray-100 rounded-2xl pl-14 pr-6 text-sm font-medium focus:outline-none focus:border-[#678E61] focus:ring-4 focus:ring-[#678E61]/5 transition-all"
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                />
              </div>
            </div>

            {/* Password Field */}
            <div className="space-y-2">
              <div className="flex justify-between items-center px-1">
                <label className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-400">Password</label>
                <Link to="/forgot" className="text-[10px] font-black uppercase tracking-widest text-[#678E61] hover:underline">Forgot?</Link>
              </div>
              <div className="relative group">
                <Lock className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-300 group-focus-within:text-[#678E61] transition-colors" size={18} />
                <input 
                  type={showPassword ? "text" : "password"} 
                  required
                  placeholder="••••••••"
                  className="w-full h-16 bg-white border border-gray-100 rounded-2xl pl-14 pr-14 text-sm font-medium focus:outline-none focus:border-[#678E61] focus:ring-4 focus:ring-[#678E61]/5 transition-all"
                  onChange={(e) => setFormData({...formData, password: e.target.value})}
                />
                <button 
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-5 top-1/2 -translate-y-1/2 text-gray-300 hover:text-gray-500 transition-colors"
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            <button className="w-full h-16 bg-[#010F1C] text-white rounded-2xl font-black uppercase text-xs tracking-[0.2em] flex items-center justify-center gap-3 hover:bg-[#678E61] transition-all duration-500 shadow-xl shadow-gray-200">
              Sign In Now <ArrowRight size={16} />
            </button>
          </form>

          {/* Social Logins */}
          <div className="mt-10">
            <div className="relative flex items-center justify-center mb-8">
              <div className="w-full h-px bg-gray-100" />
              <span className="absolute bg-[#FBFBFA] px-4 text-[10px] font-black uppercase tracking-widest text-gray-300">Or continue with</span>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <button className="h-14 bg-white border border-gray-100 rounded-2xl flex items-center justify-center gap-3 hover:bg-gray-50 transition-all font-bold text-xs">
                <Chrome size={18} /> Google
              </button>
              <button className="h-14 bg-white border border-gray-100 rounded-2xl flex items-center justify-center gap-3 hover:bg-gray-50 transition-all font-bold text-xs">
                <Github size={18} /> GitHub
              </button>
            </div>
          </div>

          <p className="mt-12 text-center text-sm text-gray-500 font-medium">
            New to the harvest? <Link to="/signup" className="text-[#678E61] font-black hover:underline ml-1">Create an Account</Link>
          </p>

        </div>
      </div>
    </div>
  );
};

export default LoginPage;