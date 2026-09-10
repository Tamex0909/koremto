import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  Target, Eye, ShieldCheck, CheckCircle2, Users, Building2, Award,
  Calendar, Handshake, Globe, MapPin, TrendingUp, ArrowUpRight, Check
} from 'lucide-react';

const STATS = [
  { value: '15+', label: 'Years of Experience', icon: Award },
  { value: '500+', label: 'Projects Delivered', icon: Building2 },
  { value: '1,200+', label: 'Satisfied Clients', icon: Users },
];

const BRANDS = [
  { name: 'SIKA', style: 'italic' },
  { name: 'ROSEROSA', style: 'italic' },
  { name: 'TANA PLASTIC', style: 'italic' },
];

const About = () => {
  const [aboutText, setAboutText] = useState(
    "Founded with a vision to revolutionize the trading of construction materials, Koremto General Trading PLC has grown to become a trusted name for contractors, developers, and homeowners alike.\n\nWe specialize in high-performance products that solve real-world construction challenges. From innovative plastic tiles that provide durable flooring solutions to world-class Sika waterproofing products that protect structures from the elements, we are committed to excellence.\n\nOur team brings years of industry expertise, ensuring that every product we supply meets the highest standards of durability and performance."
  );

  useEffect(() => {
    const storedSettings = localStorage.getItem('koremto_settings');
    if (storedSettings) {
      const parsed = JSON.parse(storedSettings);
      if (parsed.aboutText) {
        setAboutText(parsed.aboutText);
      }
    }
  }, []);

  return (
    <div className="pt-20 sm:pt-24 flex flex-col">
      {/* Header Banner */}
      <section className="py-16 sm:py-24 bg-primary text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-accent/8 -skew-x-12 transform translate-x-1/3" />
        <div className="absolute -bottom-20 -left-20 w-80 h-80 bg-white/5 rounded-full blur-3xl" />
        <div className="absolute top-10 right-10 w-48 h-48 bg-accent/10 rounded-full blur-3xl" />
        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 sm:gap-16 items-center">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
              <span className="inline-block py-1.5 px-4 rounded-full bg-white/10 text-accent text-xs font-bold uppercase tracking-wider mb-4 sm:mb-6 border border-white/10">
                Corporate Profile
              </span>
              <h1 className="text-3xl sm:text-4xl md:text-5xl font-black mb-4 sm:mb-6 leading-tight">
                Building Tomorrow<br />
                <span className="gradient-text">with Excellence</span>
              </h1>
              <p className="text-white/75 text-base sm:text-lg leading-relaxed">
                Koremto General Trading PLC is Ethiopia's premier supplier of high-quality construction and household finishing materials — trusted by builders, developers, and homeowners nationwide.
              </p>
            </motion.div>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-1 gap-3 sm:gap-4"
            >
              {STATS.map((stat, i) => (
                <div key={i} className="flex items-center gap-4 sm:gap-5 bg-white/5 border border-white/10 rounded-2xl p-4 sm:p-5 hover:bg-white/10 transition-colors">
                  <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-xl bg-accent/20 flex items-center justify-center text-accent shrink-0">
                    <stat.icon size={20} />
                  </div>
                  <div>
                    <div className="text-2xl sm:text-3xl font-black text-white">{stat.value}</div>
                    <div className="text-xs sm:text-sm text-white/60 font-medium">{stat.label}</div>
                  </div>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* Company Story */}
      <section className="py-16 sm:py-24 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 sm:gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <span className="text-xs font-bold text-accent uppercase tracking-widest mb-2 sm:mb-3 block">About Koremto</span>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-primary mb-6 sm:mb-8">Our Legacy of Quality</h2>
              <div className="space-y-4 sm:space-y-5 text-slate-600 text-sm sm:text-base leading-relaxed">
                {aboutText.split('\n\n').map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>
              <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                {[
                  'Internationally sourced products',
                  'Expert product guidance',
                  'Wholesale & retail pricing',
                  'Convenient in-store pickup',
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-2">
                    <CheckCircle2 size={16} className="text-accent shrink-0" />
                    <span className="text-xs sm:text-sm font-semibold text-slate-700">{item}</span>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative mt-6 lg:mt-0"
            >
              <div className="absolute -inset-3 sm:-inset-4 bg-gradient-to-br from-accent/20 to-primary/10 rounded-3xl -z-10 transform rotate-1 sm:rotate-2" />
              <img
                src="/Hero2.jpg"
                alt="Construction Project"
                className="rounded-2xl shadow-2xl w-full h-[300px] sm:h-[400px] md:h-[480px] object-cover"
              />
              <div className="absolute -bottom-4 left-3 sm:-bottom-6 sm:-left-6 bg-white py-3.5 px-5 sm:py-5 sm:px-7 rounded-2xl shadow-xl border border-slate-100">
                <div className="flex items-center gap-3 sm:gap-4">
                  <div className="text-3xl sm:text-4xl font-black text-accent">15+</div>
                  <div className="text-[10px] sm:text-xs font-bold text-primary uppercase tracking-wider leading-tight">Years of<br />Excellence</div>
                </div>
              </div>
              <div className="absolute top-3 right-3 sm:-top-4 sm:-right-4 bg-accent text-white py-2 px-3.5 sm:py-3 sm:px-5 rounded-xl sm:rounded-2xl shadow-lg font-bold text-xs sm:text-sm">
                ✓ Certified Quality
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Mission Vision Slogan */}
      <section className="py-24 bg-slate-50 border-y border-slate-100">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="text-xs font-bold text-accent uppercase tracking-wider block mb-3">Our Purpose</span>
            <h2 className="text-3xl md:text-4xl font-black text-primary">What Drives Us</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: Target,
                title: 'Our Mission',
                color: 'text-blue-600 bg-blue-50',
                desc: 'To provide quality, affordable, and innovative construction and finishing solutions that create value for customers.'
              },
              {
                icon: Eye,
                title: 'Our Vision',
                color: 'text-accent bg-green-50',
                desc: 'To become a leading supplier and distributor of finishing and construction materials in Ethiopia.'
              },
              {
                icon: ShieldCheck,
                title: 'Building Quality. Delivering Value.',
                color: 'text-orange-600 bg-orange-50',
                desc: 'Over 15 years of industry experience and trusted supply chains dedicated to providing long-lasting satisfaction and premium support.'
              }
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.12 }}
                className="bg-white p-10 rounded-2xl shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300 border border-slate-100 group"
              >
                <div className={`w-14 h-14 rounded-2xl ${item.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                  <item.icon size={26} />
                </div>
                <h4 className="text-lg font-black text-primary mb-4">{item.title}</h4>
                <p className="text-slate-500 text-sm leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Key Strengths */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-xs font-bold text-accent uppercase tracking-wider block mb-3">Why Choose Koremto</span>
            <h2 className="text-3xl md:text-4xl font-black text-primary">Our Core Strengths</h2>
            <p className="text-slate-500 text-sm mt-3 font-semibold">
              For over a decade and a half, we have built key advantages that set us apart in the construction materials market.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: Calendar,
                title: 'Over 15 Years of Experience',
                desc: 'Established in 2009, bringing over a decade and a half of dedicated trading and supply-chain expertise.'
              },
              {
                icon: ShieldCheck,
                title: 'Quality & Affordability',
                desc: 'A robust reputation for delivering high-performance products at prices that fit project budgets.'
              },
              {
                icon: Handshake,
                title: 'Strategic Supplier Alliances',
                desc: 'Authorized partnerships with international market leaders like Sika, Roserosa, and local sister factories.'
              },
              {
                icon: Globe,
                title: 'Extensive Customer Network',
                desc: 'A broad reach serving contractors, developers, government agencies, and retail sub-distributors.'
              },
              {
                icon: MapPin,
                title: 'Located near Merkato Hub',
                desc: 'Ideally positioned near Addis Ababa’s central trading and logistics centers, streamlining regional market distribution.'
              },
              {
                icon: TrendingUp,
                title: 'Strong Financial Backing',
                desc: 'Powered by affiliated sister companies like Tana Plastic Factory, ensuring consistent and scalable supply capacities.'
              }
            ].map((strength, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="p-8 rounded-2xl bg-slate-50 border border-slate-100 hover:bg-white hover:shadow-xl hover:border-slate-200 transition-all duration-300"
              >
                <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center text-accent mb-6">
                  <strength.icon size={22} />
                </div>
                <h4 className="font-extrabold text-primary text-base mb-3">{strength.title}</h4>
                <p className="text-slate-500 text-xs font-semibold leading-relaxed">{strength.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
      {/* Brands & Partners */}
      <section className="py-20 bg-slate-50 border-t border-slate-100">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-bold text-accent uppercase tracking-wider block mb-3">Our Partners</span>
            <h3 className="text-3xl md:text-4xl font-black text-primary mb-4">Global Brands, Local Expertise</h3>
            <p className="text-slate-500 text-base leading-relaxed">
              We collaborate with world-class manufacturers to bring you the best technology and materials available internationally.
            </p>
          </div>
          <div className="relative overflow-hidden rounded-2xl border border-slate-100 bg-white p-10 shadow-sm">
            <div className="flex flex-wrap justify-center items-center gap-10 md:gap-16">
              {BRANDS.map((brand, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="group"
                >
                  <div className="text-2xl md:text-3xl font-black text-slate-300 tracking-tighter hover:text-primary transition-colors duration-300 cursor-default"
                    style={{ fontStyle: brand.style as any }}>
                    {brand.name}
                  </div>
                </motion.div>
              ))}
            </div>
            <p className="text-center text-xs text-slate-400 mt-8">Authorized distributor and partner in Ethiopia</p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;