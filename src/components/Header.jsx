import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom'; // Link import karna zaroori hai
import { Search, User, Heart, ShoppingBag, Menu, ChevronDown, X } from 'lucide-react';

const Header = () => {
  const [isSticky, setIsSticky] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Handle sticky header on scroll
  useEffect(() => {
    const handleScroll = () => {
      setIsSticky(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '/' },
    { 
      name: 'Shop', 
      href: '/shop', 
      submenu: [
        { name: 'All Products', href: '/all-products' },
        { name: 'Shop Details', href: '/shop' },
        { name: 'Cart', href: '/cart' },
        { name: 'Wishlist', href: '/wishlist' }
      ] 
    },
    { 
      name: 'Pages', 
      href: '/about', 
      submenu: [
        { name: 'About', href: '/about' },
        { name: 'Login', href: '/login' },
        { name: 'Register', href: '/register' },
        { name: 'FAQ', href: '/faq' }
      ] 
    },
    { name: 'Blog', href: '/blog' },
    { name: 'Contact', href: '/contact' },
  ];

  return (
    <header 
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        isSticky ? 'bg-[#567951] shadow-lg py-2' : 'bg-[#678E61] py-4'
      }`}
    >
      <div className="container mx-auto px-4 lg:px-6">
        <div className="flex items-center justify-between h-16 lg:h-20">
          
          {/* Left: Logo & Hamburger */}
          <div className="flex items-center gap-4">
            <button 
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="text-white p-2 hover:bg-white/10 rounded-md lg:hidden"
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
            <div className="flex-shrink-0">
              <Link to="/" className="text-2xl lg:text-3xl font-black text-white tracking-tighter">
                ORGANIC<span className="text-yellow-400">.</span>
              </Link>
            </div>
          </div>

          {/* Center: Main Navigation (Desktop) */}
          <nav className="hidden lg:block">
            <ul className="flex items-center gap-6 xl:gap-8">
              {navLinks.map((link) => (
                <li key={link.name} className="relative group">
                  <Link 
                    to={link.href} 
                    className="text-white font-semibold flex items-center gap-1 py-7 hover:text-yellow-300 transition-colors"
                  >
                    {link.name}
                    {link.submenu && <ChevronDown size={14} className="group-hover:rotate-180 transition-transform" />}
                  </Link>
                  
                  {/* Dropdown Menu */}
                  {link.submenu && (
                    <ul className="absolute top-full left-0 w-52 bg-white shadow-2xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 border-t-4 border-yellow-400 py-3 rounded-b-xl overflow-hidden">
                      {link.submenu.map((sub) => (
                        <li key={sub.name}>
                          <Link 
                            to={sub.href} 
                            className="block px-6 py-2.5 text-sm font-medium text-gray-700 hover:bg-[#F4F7F2] hover:text-[#678E61] transition-colors"
                          >
                            {sub.name}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              ))}
            </ul>
          </nav>

          {/* Right: Search, Profile, Actions */}
          <div className="flex items-center gap-3 lg:gap-6">
            
            {/* Search Bar (Desktop) - Adjusted for layout */}
            <div className="hidden xl:block relative">
              <input 
                type="text" 
                placeholder="Search..." 
                className="bg-white/10 text-white placeholder-white/70 border border-white/20 rounded-full py-2 px-4 pl-10 focus:outline-none focus:bg-white focus:text-gray-900 w-40 xl:w-64 transition-all focus:ring-2 focus:ring-yellow-400"
              />
              <Search className="absolute left-3 top-2.5 text-white/70" size={18} />
            </div>

            {/* User Login */}
            <Link to="/login" className="hidden md:flex items-center gap-3 text-white group">
              <div className="p-2 border border-white/20 rounded-full group-hover:bg-white/10 transition-colors">
                <User size={20} />
              </div>
              <div className="text-[10px] xl:text-xs leading-tight hidden lg:block">
                <span className="opacity-80">Welcome,</span>
                <p className="font-bold uppercase tracking-wider">Login</p>
              </div>
            </Link>

            {/* Action Icons */}
            <div className="flex items-center gap-3 lg:gap-4">
              <Link to="/wishlist" className="relative text-white group">
                <Heart size={24} className="group-hover:scale-110 transition-transform" />
                <span className="absolute -top-1.5 -right-1.5 bg-yellow-400 text-[#010F1C] text-[10px] font-black w-5 h-5 flex items-center justify-center rounded-full border-2 border-[#678E61]">
                  1
                </span>
              </Link>
              <Link to="/cart" className="relative text-white group">
                <ShoppingBag size={24} className="group-hover:scale-110 transition-transform" />
                <span className="absolute -top-1.5 -right-1.5 bg-yellow-400 text-[#010F1C] text-[10px] font-black w-5 h-5 flex items-center justify-center rounded-full border-2 border-[#678E61]">
                  0
                </span>
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Menu Sidebar */}
      <div className={`fixed inset-0 bg-black/50 z-50 transition-opacity duration-300 lg:hidden ${mobileMenuOpen ? 'opacity-100 visible' : 'opacity-0 invisible'}`}>
        <div className={`fixed left-0 top-0 w-72 h-full bg-white transition-transform duration-300 ${mobileMenuOpen ? 'translate-x-0' : '-translate-x-full'}`}>
            <div className="p-6 bg-[#678E61] flex justify-between items-center">
                <span className="text-xl font-black text-white">MENU</span>
                <button onClick={() => setMobileMenuOpen(false)} className="text-white"><X size={24}/></button>
            </div>
            <nav className="p-4">
                {navLinks.map((link) => (
                    <Link 
                        key={link.name} 
                        to={link.href} 
                        onClick={() => setMobileMenuOpen(false)}
                        className="block py-4 border-b border-gray-50 font-bold text-gray-800 hover:text-[#678E61]"
                    >
                        {link.name}
                    </Link>
                ))}
            </nav>
        </div>
      </div>
    </header>
  );
};

export default Header;