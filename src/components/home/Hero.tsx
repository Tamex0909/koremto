import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, Leaf, ArrowRight, Star } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';

const Hero = () => {
  const [headline, setHeadline] = useState("Quality Flooring, Industrial Packaging & Construction Materials");
  const [subheadline, setSubheadline] = useState("Established in 2009, Koremto General Trading PLC is Ethiopia's premier supplier of quality plastic tiles, Sika waterproofing, adhesives, plastic household items, and heavy-duty white buckets for industrial packaging, paint, chemical, and adhesives.");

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
    <section className="relative w-full min-h-[100dvh] flex items-center overflow-hidden">
      {/* Full-bleed background image with subtle slow zoom motion */}
      <motion.img
        initial={{ scale: 1.05 }}
        animate={{ scale: 1 }}
        transition={{ duration: 2, ease: "easeOut" }}
        src="/Hero2.jpg"
        alt="Koremto quality flooring and construction materials"
        className="absolute inset-0 w-full h-full object-cover object-center"
      />

      {/* Gradient overlays — strong on left for readability, fading right */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/60 to-black/30 sm:to-transparent z-10" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-black/30 z-10" />

      {/* Content */}
      <div className="relative z-20 container mx-auto px-4 sm:px-6 md:px-12 pt-28 sm:pt-32 pb-16 sm:pb-20">
        <div className="max-w-2xl">
          {/* Main Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.1 }}
            className="text-white text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold leading-[1.15] tracking-tight mb-4 sm:mb-6"
          >
            {headline}
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-white/85 text-sm sm:text-base md:text-lg leading-relaxed mb-8 sm:mb-10 max-w-xl font-normal"
          >
            {subheadline}
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-col sm:flex-row gap-3 sm:gap-4 w-full sm:w-auto items-stretch sm:items-start"
          >
            <Link to="/products" className="w-full sm:w-auto">
              <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} className="w-full">
                <Button
                  size="lg"
                  className="w-full sm:w-auto bg-[#1E7F38] hover:bg-[#25a34a] text-white font-extrabold text-sm tracking-wide rounded-xl h-12 sm:h-13 px-6 sm:px-8 flex items-center justify-center gap-2 shadow-xl shadow-[#1E7F38]/40 transition-all duration-300 cursor-pointer"
                >
                  Explore Products Catalog
                  <ArrowRight size={16} />
                </Button>
              </motion.div>
            </Link>
            <Link to="/request-quote" className="w-full sm:w-auto">
              <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} className="w-full">
                <Button
                  variant="outline"
                  size="lg"
                  className="w-full sm:w-auto border-[#1E7F38]/80 text-[#5FBF76] hover:bg-[#1E7F38]/20 hover:border-[#1E7F38] font-bold text-sm tracking-wide rounded-xl h-12 sm:h-13 px-6 sm:px-8 backdrop-blur-md transition-all duration-300 cursor-pointer flex items-center justify-center"
                >
                  Get Instant Quote
                </Button>
              </motion.div>
            </Link>
          </motion.div>

          {/* Trust badges */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.45 }}
            className="flex flex-wrap items-center gap-4 sm:gap-6 mt-8 sm:mt-12 pt-6 sm:pt-8 border-t border-white/20"
          >
            <div className="flex items-center gap-2 text-white/85">
              <ShieldCheck size={17} className="text-[#5FBF76] shrink-0" />
              <span className="text-xs font-bold uppercase tracking-wider">Industrial Packaging</span>
            </div>
            <div className="w-px h-4 bg-white/20 hidden sm:block" />
            <div className="flex items-center gap-2 text-white/85">
              <ShieldCheck size={17} className="text-[#5FBF76] shrink-0" />
              <span className="text-xs font-bold uppercase tracking-wider">Waterproof & Chemical Safe</span>
            </div>
            <div className="w-px h-4 bg-white/20 hidden sm:block" />
            <div className="flex items-center gap-1 text-white/85">
              <Star size={14} className="text-yellow-400 fill-yellow-400 shrink-0" />
              <Star size={14} className="text-yellow-400 fill-yellow-400 shrink-0" />
              <Star size={14} className="text-yellow-400 fill-yellow-400 shrink-0" />
              <Star size={14} className="text-yellow-400 fill-yellow-400 shrink-0" />
              <Star size={14} className="text-yellow-400 fill-yellow-400 shrink-0" />
              <span className="text-xs font-extrabold ml-1">Top Rated</span>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default Hero;