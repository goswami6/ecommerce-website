import React, { useState } from 'react';
import { 
  User, Mail, Lock, CheckCircle2, 
  ArrowRight, Chrome, Github, Sprout, 
  ChevronLeft, ShieldCheck, Leaf
} from 'lucide-react';
import { Link } from 'react-router-dom';

const RegistrationPage = () => {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    password: '',
    agree: false
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Creating account for:", formData);
  };

  return (
    <div className="min-h-screen flex bg-white font-sans selection:bg-[#678E61] selection:text-white">
      
      {/* --- LEFT SIDE: THE ORGANIC JOURNEY (Hidden on Mobile) --- */}
      <div className="hidden lg:flex lg:w-1/2 relative bg-[#F4F7F2] overflow-hidden">
        {/* Background Decorative Elements */}
        <div className="absolute top-[-5%] left-[-5%] w-[40%] h-[40%] bg-[#678E61]/10 rounded-full blur-[100px]" />
        <div className="absolute bottom-[10%] right-[10%] text-[#678E61]/5 rotate-12">
          <Leaf size={400} strokeWidth={1} />
        </div>
        
        <div className="relative z-10 w-full flex flex-col justify-between p-20">
          <Link to="/" className="flex items-center gap-2 group">
            <div className="w-10 h-10 bg-[#010F1C] rounded-xl flex items-center justify-center group-hover:bg-[#678E61] transition-all duration-500">
              <Sprout size={20} className="text-white" />
            </div>
            <span className="font-black tracking-widest uppercase text-xs text-[#010F1C]">Pure Harvest</span>
          </Link>

          <div className="max-w-md">
            <h2 className="text-6xl font-black text-[#010F1C] tracking-tighter leading-[0.9] mb-8">
              Start Your <br />
              <span className="text-[#678E61] italic">Green Journey.</span>
            </h2>
            
            <div className="space-y-6 mt-12">
              <div className="flex items-start gap-4">
                <div className="w-6 h-6 rounded-full bg-white flex items-center justify-center shadow-sm flex-shrink-0 mt-1">
                  <CheckCircle2 size={14} className="text-[#678E61]" />
                </div>
                <p className="text-gray-500 font-medium">Access to exclusive seasonal harvests.</p>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-6 h-6 rounded-full bg-white flex items-center justify-center shadow-sm flex-shrink-0 mt-1">
                  <CheckCircle2 size={14} className="text-[#678E61]" />
                </div>
                <p className="text-gray-500 font-medium">15% discount on your first three organic boxes.</p>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-6 h-6 rounded-full bg-white flex items-center justify-center shadow-sm flex-shrink-0 mt-1">
                  <CheckCircle2 size={14} className="text-[#678E61]" />
                </div>
                <p className="text-gray-500 font-medium">Priority invitations to our Farm-to-Table events.</p>
              </div>
            </div>
          </div>

          <div className="p-8 bg-white/50 backdrop-blur-md rounded-[2.5rem] border border-white/50 inline-flex items-center gap-4 max-w-sm shadow-xl shadow-[#678E61]/5">
            <ShieldCheck size={32} className="text-[#678E61]" />
            <p className="text-[10px] font-black uppercase tracking-widest text-gray-400 leading-relaxed">
              Your data is protected by <br /> <span className="text-[#010F1C]">Bank-grade encryption</span>
            </p>
          </div>
        </div>
      </div>

      {/* --- RIGHT SIDE: REGISTRATION FORM --- */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8 md:p-20 bg-white">
        <div className="w-full max-w-md">
          
          <div className="mb-10">
            <Link to="/login" className="inline-flex items-center gap-2 text-gray-400 hover:text-[#678E61] transition-colors font-black text-[10px] uppercase tracking-widest mb-8">
              <ChevronLeft size={14} /> Back to Login
            </Link>
            <h3 className="text-4xl font-black text-[#010F1C] tracking-tighter mb-2">Join the Community</h3>
            <p className="text-gray-400 font-medium">Create your account in less than a minute.</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Full Name */}
            <div className="space-y-2">
              <label className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-400 ml-1">Full Name</label>
              <div className="relative group">
                <User className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-300 group-focus-within:text-[#678E61] transition-colors" size={18} />
                <input 
                  type="text" 
                  required
                  placeholder="John Doe"
                  className="w-full h-16 bg-[#FBFBFA] border border-gray-100 rounded-2xl pl-14 pr-6 text-sm font-medium focus:outline-none focus:border-[#678E61] focus:ring-4 focus:ring-[#678E61]/5 transition-all"
                  onChange={(e) => setFormData({...formData, fullName: e.target.value})}
                />
              </div>
            </div>

            {/* Email */}
            <div className="space-y-2">
              <label className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-400 ml-1">Work Email</label>
              <div className="relative group">
                <Mail className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-300 group-focus-within:text-[#678E61] transition-colors" size={18} />
                <input 
                  type="email" 
                  required
                  placeholder="name@email.com"
                  className="w-full h-16 bg-[#FBFBFA] border border-gray-100 rounded-2xl pl-14 pr-6 text-sm font-medium focus:outline-none focus:border-[#678E61] focus:ring-4 focus:ring-[#678E61]/5 transition-all"
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                />
              </div>
            </div>

            {/* Password */}
            <div className="space-y-2">
              <label className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-400 ml-1">Set Password</label>
              <div className="relative group">
                <Lock className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-300 group-focus-within:text-[#678E61] transition-colors" size={18} />
                <input 
                  type="password" 
                  required
                  placeholder="Min. 8 characters"
                  className="w-full h-16 bg-[#FBFBFA] border border-gray-100 rounded-2xl pl-14 pr-6 text-sm font-medium focus:outline-none focus:border-[#678E61] focus:ring-4 focus:ring-[#678E61]/5 transition-all"
                  onChange={(e) => setFormData({...formData, password: e.target.value})}
                />
              </div>
            </div>

            {/* Terms & Conditions */}
            <div className="flex items-center gap-3 py-2">
              <input 
                type="checkbox" 
                id="terms"
                required
                className="w-5 h-5 rounded border-gray-200 text-[#678E61] focus:ring-[#678E61]"
                onChange={(e) => setFormData({...formData, agree: e.target.checked})}
              />
              <label htmlFor="terms" className="text-xs text-gray-500 font-medium">
                I agree to the <span className="text-[#010F1C] font-black underline cursor-pointer">Terms</span> and <span className="text-[#010F1C] font-black underline cursor-pointer">Privacy Policy</span>.
              </label>
            </div>

            <button className="w-full h-16 bg-[#010F1C] text-white rounded-2xl font-black uppercase text-xs tracking-[0.2em] flex items-center justify-center gap-3 hover:bg-[#678E61] transition-all duration-500 shadow-xl shadow-gray-100">
              Create My Account <ArrowRight size={16} />
            </button>
          </form>

          {/* Alternative Signup */}
          <div className="mt-10">
            <div className="relative flex items-center justify-center mb-8">
              <div className="w-full h-px bg-gray-100" />
              <span className="absolute bg-white px-4 text-[10px] font-black uppercase tracking-widest text-gray-300">Fast Signup</span>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <button className="h-14 bg-white border border-gray-100 rounded-2xl flex items-center justify-center gap-3 hover:bg-[#FBFBFA] transition-all font-bold text-xs group">
                <Chrome size={18} className="group-hover:text-[#678E61] transition-colors" /> Google
              </button>
              <button className="h-14 bg-white border border-gray-100 rounded-2xl flex items-center justify-center gap-3 hover:bg-[#FBFBFA] transition-all font-bold text-xs group">
                <Github size={18} className="group-hover:text-[#678E61] transition-colors" /> GitHub
              </button>
            </div>
          </div>

          <p className="mt-12 text-center text-sm text-gray-500 font-medium">
            Already have an account? <Link to="/login" className="text-[#678E61] font-black hover:underline ml-1">Sign In</Link>
          </p>

        </div>
      </div>
    </div>
  );
};

export default RegistrationPage;