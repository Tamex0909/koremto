import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, Leaf, ArrowRight, Star } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';

const Hero = () => {
  const [headline, setHeadline] = useState("Quality Flooring & Construction Finishing Materials");
  const [subheadline, setSubheadline] = useState("Established in 2009, Koremto General Trading PLC is a trusted importer and supplier of quality flooring and construction finishing materials. For over 15 years, we have provided affordable, reliable solutions to contractors, developers, businesses, and homeowners.");

  useEffect(() => {
    const storedSettings = localStorage.getItem('koremto_settings');
    if (storedSettings) {
      try {
        const parsed = JSON.parse(storedSettings);
        if (parsed.heroHeadline) setHeadline(parsed.heroHeadline);
        if (parsed.heroSubheadline) setSubheadline(parsed.heroSubheadline);
      } catch (e) {
        console.error(e);
      }
    }
  }, []);

  return (
    <section className="relative w-full min-h-screen flex items-center overflow-hidden">
      {/* Full-bleed background image */}
      <img
        src="/Hero2.jpg"
        alt="Beautiful modern interior with natural bamboo wood flooring"
        className="absolute inset-0 w-full h-full object-cover object-center"
      />

      {/* Gradient overlays — strong on left for readability, fading right */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/40 to-transparent z-10" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-black/20 z-10" />

      {/* Content */}
      <div className="relative z-20 container mx-auto px-6 md:px-12 pt-32 pb-20">
        <div className="max-w-2xl">

          {/* Eyebrow tag */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 bg-[#1E7F38]/20 border border-[#1E7F38]/50 backdrop-blur-sm text-[#7FCC95] text-xs font-bold tracking-widest uppercase px-4 py-1.5 rounded-full mb-6"
          >
            <Leaf size={12} />
            Premium Finishing Solutions — Imported Quality
          </motion.div>

          {/* Main Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.1 }}
            className="text-white text-4xl md:text-5xl lg:text-6xl font-extrabold leading-[1.1] tracking-tight mb-6"
          >
            {headline}
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-white/80 text-base md:text-lg leading-relaxed mb-10 max-w-xl font-normal"
          >
            {subheadline}
          </motion.p>

          {/* CTA Button */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-col sm:flex-row gap-4 items-start"
          >
            <Link to="/products">
              <Button
                size="lg"
                className="bg-[#1E7F38] hover:bg-[#25a34a] text-white font-bold text-sm tracking-wide rounded-lg h-13 px-8 flex items-center gap-2 shadow-xl shadow-[#1E7F38]/40 transition-all duration-300 cursor-pointer"
              >
                Explore Products
                <ArrowRight size={16} />
              </Button>
            </Link>
            <Link to="/request-quote">
              <Button
                variant="outline"
                size="lg"
                className="border-[#1E7F38]/80 text-[#5FBF76] hover:bg-[#1E7F38]/10 hover:border-[#1E7F38] font-bold text-sm tracking-wide rounded-lg h-13 px-8 backdrop-blur-sm transition-all duration-300 cursor-pointer"
              >
                Get a Quote
              </Button>
            </Link>
          </motion.div>

          {/* Trust badges */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.5 }}
            className="flex items-center gap-6 mt-12 pt-8 border-t border-white/20"
          >
            <div className="flex items-center gap-2 text-white/70">
              <ShieldCheck size={18} className="text-[#5FBF76]" />
              <span className="text-xs font-semibold uppercase tracking-wider">Waterproof</span>
            </div>
            <div className="w-px h-5 bg-white/20" />
            <div className="flex items-center gap-2 text-white/70">
              <Leaf size={18} className="text-[#5FBF76]" />
              <span className="text-xs font-semibold uppercase tracking-wider">Eco Friendly</span>
            </div>
            <div className="w-px h-5 bg-white/20" />
            <div className="flex items-center gap-1 text-white/70">
              <Star size={14} className="text-yellow-400 fill-yellow-400" />
              <Star size={14} className="text-yellow-400 fill-yellow-400" />
              <Star size={14} className="text-yellow-400 fill-yellow-400" />
              <Star size={14} className="text-yellow-400 fill-yellow-400" />
              <Star size={14} className="text-yellow-400 fill-yellow-400" />
              <span className="text-xs font-semibold ml-1">Top Rated</span>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default Hero;