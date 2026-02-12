import React from 'react';
import { Sprout, Quote, Target, Eye, ArrowRight, Star } from 'lucide-react';
import { ChevronRight, Leaf, Users, Award, HeartHandshake, ShieldCheck, Truck, CheckCircle } from 'lucide-react';
import { Link } from 'react-router-dom';

const AboutPage = () => {
  const pillars = [
    {
      id: 1,
      title: "100% Organic Certified",
      desc: "Every product in our store goes through rigorous 3rd party testing to ensure zero chemical residue.",
      icon: <Leaf className="text-[#678E61]" size={32} />,
      bg: "bg-[#F4F7F2]"
    },
    {
      id: 2,
      title: "Direct from Farmers",
      desc: "By cutting out the middlemen, we ensure that 80% of the profits go directly back to the local farming communities.",
      icon: <HeartHandshake className="text-[#678E61]" size={32} />,
      bg: "bg-white"
    },
    {
      id: 3,
      title: "Sustainable Packaging",
      desc: "We use 100% biodegradable and plastic-free packaging for all our deliveries to protect Mother Earth.",
      icon: <ShieldCheck className="text-[#678E61]" size={32} />,
      bg: "bg-[#F4F7F2]"
    },
    {
      id: 4,
      title: "Flash Fresh Delivery",
      desc: "Our cold-chain logistics ensure that your veggies reach you within 12 hours of being harvested.",
      icon: <Truck className="text-[#678E61]" size={32} />,
      bg: "bg-white"
    }
  ];
  // Real images add karne ke liye src badlein
  const logos = [
    { name: "USDA Organic", src: "https://cdn-icons-png.flaticon.com/512/188/188333.png" },
    { name: "FSSAI", src: "https://upload.wikimedia.org/wikipedia/en/thumb/9/91/FSSAI_logo.svg/1200px-FSSAI_logo.svg.png" },
    { name: "Non-GMO", src: "https://nongmoproject.org/wp-content/uploads/2017/07/nongmo-logo-1.png" },
    { name: "Fair Trade", src: "https://upload.wikimedia.org/wikipedia/en/thumb/6/64/Fairtrade_International_logo.svg/1200px-Fairtrade_International_logo.svg.png" },
    { name: "ISO Certified", src: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e0/ISO_logo_%282010%29.svg/1200px-ISO_logo_%282010%29.svg.png" },
    { name: "Organic India", src: "https://organicindia.com/cdn/shop/files/logo_180x.png?v=1614336025" },
  ];

  // Infinite effect ke liye array ko double kar rahe hain
  const marqueeLogos = [...logos, ...logos];
  return (
    <>
      <section className="relative w-full bg-[#F4F7F2] py-28 lg:py-40 overflow-hidden">

        {/* 1. Decorative Organic Shapes (Premium Touch) */}
        <div className="absolute top-[-10%] left-[-5%] w-72 h-72 bg-[#678E61]/10 rounded-full blur-[80px] animate-pulse" />
        <div className="absolute bottom-[-10%] right-[-5%] w-96 h-96 bg-[#678E61]/10 rounded-full blur-[100px]" />

        {/* 2. Subtle Floating Icon (Parallax Effect feel) */}
        <div className="absolute top-20 right-[15%] text-[#678E61]/10 rotate-12 hidden lg:block">
          <Sprout size={160} strokeWidth={1} />
        </div>

        <div className="container mx-auto px-6 relative z-10">
          <div className="flex flex-col items-center justify-center text-center">

            {/* 3. Enhanced Breadcrumb with Pill Shape */}
            <nav className="inline-flex items-center gap-2 bg-white/50 backdrop-blur-md px-5 py-2 rounded-full border border-white shadow-sm mb-10 animate-fade-in">
              <Link to="/" className="text-[11px] font-black uppercase tracking-widest text-gray-400 hover:text-[#678E61] transition-colors">
                Home
              </Link>
              <ChevronRight size={12} className="text-gray-300" />
              <span className="text-[11px] font-black uppercase tracking-widest text-[#678E61]">
                About Our Mission
              </span>
            </nav>

            {/* 4. Layered Heading */}
            <div className="relative">
              {/* Background Text (Shadow effect) */}
              <span className="absolute -top-10 left-1/2 -translate-x-1/2 text-8xl lg:text-[10rem] font-black text-[#678E61]/5 select-none tracking-tighter whitespace-nowrap">
                OUR STORY
              </span>

              <h1 className="relative text-6xl lg:text-8xl font-black text-[#010F1C] tracking-tight leading-none">
                About <span className="text-[#678E61]">Us</span>
              </h1>
            </div>

            {/* 5. Elegant Divider & Sub-text */}
            <div className="flex flex-col items-center gap-6 mt-10">
              <div className="flex items-center gap-4">
                <div className="w-12 h-[2px] bg-gradient-to-r from-transparent to-[#678E61]"></div>
                <Sprout size={20} className="text-[#678E61]" />
                <div className="w-12 h-[2px] bg-gradient-to-l from-transparent to-[#678E61]"></div>
              </div>

              <p className="max-w-xl text-gray-500 font-medium text-lg lg:text-xl italic leading-relaxed">
                "Nurturing nature, delivering health, and building a sustainable future for every kitchen."
              </p>
            </div>

          </div>
        </div>

        {/* 6. Bottom Curve/Wave (Optional - for smooth transition) */}
        <div className="absolute bottom-0 left-0 w-full leading-[0]">
          <svg viewBox="0 0 1200 120" preserveAspectRatio="none" className="relative block w-full h-12 fill-white">
            <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V120H0V95.8C57.23,103.19,136.33,101.32,204.43,89.14,260.67,79.08,283.73,63.49,321.39,56.44Z"></path>
          </svg>
        </div>
      </section>
      {/* trust and certification */}
      <section className="py-24 bg-white overflow-hidden border-y border-gray-100">
        <div className="container mx-auto px-6 mb-16">
          <div className="flex flex-col items-center text-center max-w-2xl mx-auto">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-[#678E61]/10 rounded-full mb-6">
              <ShieldCheck size={16} className="text-[#678E61]" />
              <span className="text-[10px] font-black uppercase tracking-widest text-[#678E61]">Worldwide Recognition</span>
            </div>
            <h2 className="text-4xl lg:text-5xl font-black text-[#010F1C] mb-4">
              Our Quality <span className="text-gray-300 italic">Standards</span>
            </h2>
            <p className="text-gray-500 font-medium">
              We are proud to be certified by the most respected organic and food safety organizations globally.
            </p>
          </div>
        </div>

        {/* Marquee Wrapper */}
        <div className="relative flex overflow-x-hidden group bg-[#FBFBFA] py-12">
          <div className="animate-marquee flex items-center whitespace-nowrap pause-group">
            {marqueeLogos.map((logo, index) => (
              <div key={index} className="mx-12 flex flex-col items-center justify-center grayscale hover:grayscale-0 transition-all duration-500 opacity-60 hover:opacity-100">
                <img
                  src={logo.src}
                  alt={logo.name}
                  className="h-16 w-auto object-contain mb-4 transform group-hover:scale-105 transition-transform"
                />
                <span className="text-[10px] font-black text-[#010F1C] uppercase tracking-tighter opacity-0 group-hover:opacity-100 transition-opacity">
                  {logo.name}
                </span>
              </div>
            ))}
          </div>

          {/* Gradient Overlays for Fade Effect (Left & Right) */}
          <div className="absolute top-0 left-0 w-32 h-full bg-gradient-to-r from-white to-transparent z-10" />
          <div className="absolute top-0 right-0 w-32 h-full bg-gradient-to-l from-white to-transparent z-10" />
        </div>

        <style jsx>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-marquee {
          animation: marquee 30s linear infinite;
        }
        .pause-group:hover {
          animation-play-state: paused;
        }
      `}</style>
      </section>
      {/* about */}
      <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 bg-[#FBFBFA] overflow-hidden">

        {/* Background Decorative Graphic */}
        <div className="absolute top-0 right-0 w-1/3 h-full bg-[#678E61]/5 rounded-l-[10rem] -z-0 hidden lg:block" />

        <div className="container mx-auto px-6 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

            {/* Left Side: Content */}
            <div className="space-y-8">
              {/* Breadcrumb */}
              <nav className="flex items-center gap-2 text-sm font-bold text-gray-400 uppercase tracking-widest">
                <Link to="/" className="hover:text-[#678E61] transition-colors">Home</Link>
                <ChevronRight size={14} />
                <span className="text-[#678E61]">About Us</span>
              </nav>

              <h1 className="text-6xl lg:text-[5rem] font-black text-[#010F1C] leading-tight">
                Cultivating <br />
                <span className="text-[#678E61]">Health</span>, One <br /> Harvest at a Time.
              </h1>

              <p className="text-gray-500 text-xl max-w-lg leading-relaxed font-medium border-l-4 border-[#678E61] pl-6">
                Founded on the principles of purity and honesty, we’ve been bridging the gap between local organic farms and your dinner table since 2010.
              </p>

              <div className="flex flex-wrap gap-10 pt-4">
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 rounded-2xl bg-white shadow-xl flex items-center justify-center text-[#678E61]">
                    <Users size={28} />
                  </div>
                  <div>
                    <h4 className="text-2xl font-black text-[#010F1C]">50k+</h4>
                    <p className="text-xs text-gray-400 font-bold uppercase">Happy Clients</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 rounded-2xl bg-white shadow-xl flex items-center justify-center text-[#678E61]">
                    <Leaf size={28} />
                  </div>
                  <div>
                    <h4 className="text-2xl font-black text-[#010F1C]">100%</h4>
                    <p className="text-xs text-gray-400 font-bold uppercase">Organic Certified</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Side: Visual Image Grid */}
            <div className="relative">
              <div className="grid grid-cols-12 gap-4">
                {/* Large Image */}
                <div className="col-span-8">
                  <img
                    src="https://images.unsplash.com/photo-1595196155184-116850d28bca?q=80&w=1000&auto=format&fit=crop"
                    alt="Organic Farming"
                    className="w-full h-[450px] object-cover rounded-[3rem] shadow-2xl border-8 border-white"
                  />
                </div>
                {/* Smaller floating images */}
                <div className="col-span-4 space-y-4 pt-12">
                  <img
                    src="https://images.unsplash.com/photo-1464226184884-fa280b87c399?q=80&w=1000&auto=format&fit=crop"
                    alt="Fresh Veggies"
                    className="w-full h-40 object-cover rounded-3xl shadow-xl"
                  />
                  <div className="bg-[#010F1C] p-6 rounded-3xl text-white aspect-square flex flex-col justify-center items-center text-center shadow-xl">
                    <Award size={32} className="text-yellow-400 mb-2" />
                    <span className="text-xs font-bold uppercase tracking-tighter">Award Winning <br /> Service</span>
                  </div>
                </div>
              </div>

              {/* Decorative Badge */}
              <div className="absolute -bottom-6 left-10 bg-white p-4 rounded-2xl shadow-2xl flex items-center gap-4 border border-gray-100 animate-bounce-slow">
                <div className="bg-[#678E61]/10 p-3 rounded-xl">
                  <Leaf className="text-[#678E61]" size={24} />
                </div>
                <div>
                  <p className="text-[#010F1C] font-black text-sm leading-none">Naturally Grown</p>
                  <p className="text-[10px] text-gray-400 font-bold uppercase mt-1">Direct from Farm</p>
                </div>
              </div>
            </div>

          </div>
        </div>

        <style jsx>{`
        @keyframes bounce-slow {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-10px); }
        }
        .animate-bounce-slow { animation: bounce-slow 4s ease-in-out infinite; }
      `}</style>
      </section>
      {/* mission and vission */}
      <section className="relative py-24 bg-[#010F1C] overflow-hidden">

        {/* 1. Background Visuals (Not Plain) */}
        <div className="absolute top-0 left-0 w-full h-full opacity-20 pointer-events-none">
          <img
            src="https://www.transparenttextures.com/patterns/leaf.png"
            alt="pattern"
            className="w-full h-full object-repeat opacity-30"
          />
        </div>

        {/* Subtle Glowing Orbs */}
        <div className="absolute top-[-10%] right-[-10%] w-[500px] h-[500px] bg-[#678E61]/20 rounded-full blur-[120px]" />
        <div className="absolute bottom-[-10%] left-[-10%] w-[400px] h-[400px] bg-[#678E61]/10 rounded-full blur-[100px]" />

        <div className="container mx-auto px-6 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">

            {/* Left: Content Side (40%) */}
            <div className="lg:col-span-5 space-y-8">
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-[#678E61]/10 border border-[#678E61]/20 rounded-full">
                <Sprout size={16} className="text-[#678E61]" />
                <span className="text-[10px] font-black uppercase tracking-[0.2em] text-[#678E61]">Our Core Purpose</span>
              </div>

              <h2 className="text-5xl lg:text-6xl font-black text-white leading-tight">
                Rooted in <span className="text-[#678E61]">Nature</span>, Driven by Purpose.
              </h2>

              <p className="text-gray-400 text-lg leading-relaxed">
                We started with a vision to heal the world through food. Today, we are a community of 500+ farmers dedicated to bringing honesty back to your dining table.
              </p>

              <button className="flex items-center gap-4 text-white font-bold group">
                <span className="w-12 h-12 bg-[#678E61] rounded-full flex items-center justify-center group-hover:w-32 transition-all duration-500 overflow-hidden whitespace-nowrap px-4">
                  <ArrowRight size={20} className="min-w-[20px]" />
                  <span className="opacity-0 group-hover:opacity-100 ml-2 transition-opacity">Learn More</span>
                </span>
                Join Our Journey
              </button>
            </div>

            {/* Right: Interactive Cards (60%) */}
            <div className="lg:col-span-7 grid grid-cols-1 md:grid-cols-2 gap-6">

              {/* Mission Card */}
              <div className="group bg-white/[0.03] backdrop-blur-xl border border-white/10 p-10 rounded-[3rem] hover:bg-[#678E61] transition-all duration-500 hover:-translate-y-3">
                <div className="w-16 h-16 bg-white/10 rounded-2xl flex items-center justify-center mb-10 group-hover:bg-white group-hover:rotate-[360deg] transition-all duration-700">
                  <Target size={32} className="text-[#678E61] group-hover:text-[#678E61]" />
                </div>
                <h3 className="text-3xl font-black text-white mb-4 group-hover:text-white transition-colors">Our Mission</h3>
                <p className="text-gray-400 group-hover:text-white/80 transition-colors leading-relaxed">
                  To provide chemical-free, nutrient-rich food to every home while empowering local farmers with fair-trade practices.
                </p>
                <div className="mt-10 h-1 w-12 bg-[#678E61] group-hover:bg-white group-hover:w-full transition-all duration-500" />
              </div>

              {/* Vision Card */}
              <div className="group bg-white/[0.03] backdrop-blur-xl border border-white/10 p-10 rounded-[3rem] hover:bg-white transition-all duration-500 hover:-translate-y-3 lg:mt-12">
                <div className="w-16 h-16 bg-white/10 rounded-2xl flex items-center justify-center mb-10 group-hover:bg-[#010F1C] group-hover:rotate-[360deg] transition-all duration-700">
                  <Eye size={32} className="text-[#678E61]" />
                </div>
                <h3 className="text-3xl font-black text-white group-hover:text-[#010F1C] mb-4 transition-colors">Our Vision</h3>
                <p className="text-gray-400 group-hover:text-[#010F1C]/70 transition-colors leading-relaxed">
                  To lead the global transition toward regenerative agriculture where healthy food is accessible to everyone.
                </p>
                <div className="mt-10 h-1 w-12 bg-[#678E61] group-hover:bg-[#010F1C] group-hover:w-full transition-all duration-500" />
              </div>

            </div>
          </div>
        </div>
      </section>
      <section className="py-24 bg-white relative overflow-hidden">
        {/* Decorative Blur Background */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-[#678E61]/5 blur-3xl rounded-full -z-0" />

        <div className="container mx-auto px-6 relative z-10">

          {/* Header Content */}
          <div className="max-w-3xl mb-16">
            <span className="text-[#678E61] font-black uppercase tracking-[0.3em] text-xs mb-4 block">
              The Pillars of Our Purity
            </span>
            <h2 className="text-4xl lg:text-5xl font-black text-[#010F1C] mb-6 leading-tight">
              We don’t just sell food, <br />
              we nurture a <span className="text-[#678E61]">Healthier Lifestyle.</span>
            </h2>
            <p className="text-gray-500 text-lg">
              Our philosophy is simple: keep it honest, keep it fresh, and keep it organic.
              We believe that good health starts with what's on your plate.
            </p>
          </div>

          {/* Pillars Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {pillars.map((item) => (
              <div
                key={item.id}
                className={`p-10 rounded-[2.5rem] ${item.bg} border border-gray-100 hover:border-[#678E61]/30 hover:shadow-2xl hover:shadow-[#678E61]/10 transition-all duration-500 group`}
              >
                <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center shadow-sm mb-8 group-hover:scale-110 transition-transform duration-300">
                  {item.icon}
                </div>
                <h4 className="text-xl font-black text-[#010F1C] mb-4">
                  {item.title}
                </h4>
                <p className="text-gray-500 text-sm leading-relaxed font-medium">
                  {item.desc}
                </p>

                <div className="mt-8 flex items-center gap-2 text-[#678E61] font-bold text-xs uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  Read More <span className="w-8 h-[2px] bg-[#678E61]"></span>
                </div>
              </div>
            ))}
          </div>

          {/* Feature Banner: The Trust Factor */}
          <div className="mt-20 p-8 lg:p-12 bg-[#010F1C] rounded-[3rem] flex flex-col lg:flex-row items-center justify-between gap-8">
            <div className="flex items-center gap-6">
              <div className="w-20 h-20 rounded-full border-2 border-dashed border-[#678E61] flex items-center justify-center">
                <span className="text-white font-black text-2xl tracking-tighter italic">100%</span>
              </div>
              <div>
                <h3 className="text-white text-2xl font-black">Quality Assurance Guarantee</h3>
                <p className="text-gray-400 text-sm">Every order is double-checked for quality before dispatch.</p>
              </div>
            </div>
            <button className="bg-[#678E61] text-white px-10 py-5 rounded-2xl font-black hover:bg-white hover:text-[#010F1C] transition-all duration-300 shadow-lg shadow-[#678E61]/20">
              View Our Certifications
            </button>
          </div>

        </div>
      </section>




    </>
  );
};

export default AboutPage;