import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
  Award, Truck, ShieldCheck, Tag, Users,
  FlaskConical, Grid3X3, ShoppingBag, ArrowRight,
  Phone, Mail, MapPin,
  Calendar, Package
} from 'lucide-react';
import Hero from '@/components/home/Hero';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';

/* ── Brand Logo helpers ── */
const KccLogo = () => (
  <div className="flex items-center justify-center w-20 h-10">
    <span className="bg-[#003399] text-white font-black text-sm tracking-[0.15em] px-3 py-1.5 rounded">KCC</span>
  </div>
);
const NorooLogo = () => (
  <div className="flex flex-col items-center justify-center w-24 h-10">
    <span className="text-slate-800 font-black text-sm tracking-[0.2em] border-b-[3px] border-red-500 pb-0.5 leading-none">NOROO</span>
  </div>
);
const SamhwaLogo = () => (
  <div className="flex flex-col items-center justify-center w-24 h-10">
    <span className="text-red-600 font-black text-[11px] tracking-tight leading-none">SAMHWA</span>
    <span className="text-slate-500 font-bold text-[7px] tracking-wider mt-0.5 leading-none">SAMHWA PAINTS</span>
  </div>
);
const JeviscoLogo = () => (
  <div className="flex items-center gap-1.5 h-10">
    <div className="w-4 h-4 bg-blue-500 rounded-sm border-r-2 border-yellow-400" />
    <span className="text-blue-900 font-black text-xs tracking-wider">JEVISCO</span>
  </div>
);
const SikaLogo = () => (
  <div className="flex items-center justify-center w-16 h-10">
    <div className="bg-[#E30613] text-white font-black italic text-sm px-3 py-1.5 rounded skew-x-[-8deg]">
      <span className="inline-block skew-x-[8deg]">Sika</span>
    </div>
  </div>
);
const BasfLogo = () => (
  <div className="flex flex-col justify-center h-10">
    <div className="flex items-center gap-1">
      <div className="w-2.5 h-2.5 bg-black rounded-sm" />
      <span className="text-black font-black text-sm tracking-tight">BASF</span>
    </div>
    <span className="text-slate-500 text-[7px] font-bold leading-none mt-0.5">We create chemistry</span>
  </div>
);
const MapeiLogo = () => (
  <div className="flex items-center justify-center w-20 h-10">
    <span className="text-blue-600 font-black italic text-base tracking-wide">MAPEI</span>
  </div>
);
const ArdexLogo = () => (
  <div className="flex items-center justify-center w-20 h-10">
    <span className="bg-black text-yellow-400 font-bold text-[10px] uppercase tracking-wider px-3 py-1.5 rounded">ARDEX</span>
  </div>
);

// New brand logos
const RoserosaLogo = () => (
  <div className="flex items-center justify-center w-20 h-10">
    <span className="text-pink-600 font-black italic text-base tracking-wide">ROSEROSA</span>
  </div>
);

const TanaLogo = () => (
  <div className="flex items-center justify-center w-20 h-10">
    <span className="text-indigo-600 font-black italic text-base tracking-wide">TANA PLASTIC</span>
  </div>
);

// Update logos rendering (replace existing list)
// In the Home component render block replace the <div className="flex flex-wrap ..."> section


/* ── Main Home Component ── */
const Home = () => {
  const [settings, setSettings] = useState({
    phone: "+251 92 990 0654",
    phone2: "",
    email: "Koremtoplc@gmail.com",
    email2: "",
    address: "Piassa, Shelom Building, Addis Ababa, Ethiopia"
  });

  useEffect(() => {
    const storedSettings = localStorage.getItem('koremto_settings');
    if (storedSettings) {
      try {
        const parsed = JSON.parse(storedSettings);
        setSettings(prev => ({
          phone: parsed.phone || prev.phone,
          phone2: parsed.phone2 || prev.phone2,
          email: parsed.email || prev.email,
          email2: parsed.email2 || prev.email2,
          address: parsed.address || prev.address
        }));
      } catch (e) {
        console.error(e);
      }
    }
  }, []);

  const [formData, setFormData] = useState({
    fullName: '', phone: '', email: '',
    productInterest: 'Sika Waterproofing', message: ''
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.fullName || !formData.phone) {
      toast.error('Please enter your Name and Phone number.');
      return;
    }
    // Save to localStorage like the rest of the app
    const quotes = JSON.parse(localStorage.getItem('koremto_quotes') || '[]');
    quotes.push({ ...formData, id: Date.now(), status: 'Pending', date: new Date().toLocaleDateString() });
    localStorage.setItem('koremto_quotes', JSON.stringify(quotes));
    toast.success('Inquiry submitted! Our sales team will contact you shortly.');
    setFormData({ fullName: '', phone: '', email: '', productInterest: 'Sika Waterproofing', message: '' });
  };

  /* ── Data ── */
  const featureItems = [
    { icon: Award,       title: 'IMPORTED QUALITY',             desc: 'Carefully selected products from trusted manufacturers.' },
    { icon: Truck,       title: 'FAST & RELIABLE DISTRIBUTION', desc: 'Efficient supply chain and on-time delivery.' },
    { icon: ShieldCheck, title: 'DURABLE & LONG LASTING',       desc: 'High performance products for every project.' },
    { icon: Tag,         title: 'COMPETITIVE PRICING',          desc: 'Best value products for your business.' },
    { icon: Users,       title: 'TRUSTED PARTNER',              desc: 'Partnering with top brands in Korea and worldwide.' },
  ];

  const categories = [
    {
      title: 'Sika Products',
      icon: FlaskConical,
      desc: 'Waterproofing coatings, sealants, primers, additives and more.',
      image: '/sika ceram 50.jpg',
      link: '/products?category=Sika%20Waterproofing',
    },
    {
      title: 'PLASTIC TILES',
      icon: Grid3X3,
      desc: 'Durable, waterproof and easy to install plastic floor tiles.',
      image: '/tiles 2.jpg',
      link: '/products?category=Plastic%20Tiles',
    },
    {
      title: 'House Hold',
      icon: ShoppingBag,
      desc: 'High quality buckets and tools for construction use.',
      image: '/bucket 20.jpg',
      link: '/products?category=Household%20Finished%20Materials',
    },
    {
      title: 'Water HOSE',
      icon: Package,
      desc: 'Flexible, durable and high pressure wash hoses.',
      image: '/hose.jpg',
      link: '/contact?inquiry=Wash%20Hose',
    },
  ];



  return (
    <div className="flex flex-col bg-white">

      {/* ── 1. Hero ── */}
      <Hero />

      {/* ── 2. Features Strip ── */}
      <section className="bg-white border-b border-slate-100 py-10">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-6 lg:divide-x lg:divide-slate-100">
            {featureItems.map((item, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.07 }}
                className="flex flex-col items-center text-center px-2 py-4"
              >
                <item.icon size={26} strokeWidth={2} className="text-[#081E3B]" />
                <h4 className="text-[10px] font-extrabold text-[#081E3B] tracking-wider mb-1 mt-3 uppercase leading-tight">
                  {item.title}
                </h4>
                <p className="text-[9px] text-slate-500 font-semibold leading-relaxed max-w-[140px]">
                  {item.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 3. Our Products ── */}
      <section className="py-16 bg-[#FAFBFD]" id="products">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center mb-12">
            <h2 className="text-2xl md:text-3xl font-extrabold text-[#081E3B] tracking-tight uppercase inline-block relative pb-3">
              OUR PRODUCTS
              <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-12 h-[3px] bg-[#1E7F38] rounded-full" />
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {categories.map((cat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-white border border-slate-100 rounded-xl shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 overflow-hidden flex flex-col"
              >
                {/* Product image */}
                <div className="aspect-[4/3] bg-slate-50 overflow-hidden">
                  <img
                    src={cat.image}
                    alt={cat.title}
                    className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                    onError={(e) => { (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&q=80&w=800'; }}
                  />
                </div>

                {/* Green title bar */}
                <div className="bg-[#1E7F38] px-4 py-2.5 flex items-center gap-2">
                  <div className="w-6 h-6 rounded-full bg-white flex items-center justify-center shrink-0">
                    <cat.icon size={13} className="text-[#1E7F38]" />
                  </div>
                  <span className="text-[10px] font-extrabold text-white tracking-wider uppercase">
                    {cat.title}
                  </span>
                </div>

                {/* Description + link */}
                <div className="p-5 flex flex-col flex-grow">
                  <p className="text-xs text-slate-500 font-semibold leading-relaxed flex-grow">
                    {cat.desc}
                  </p>
                  <Link
                    to={cat.link}
                    className="mt-4 text-[#1E7F38] hover:text-[#081E3B] text-[10px] font-extrabold tracking-wider uppercase flex items-center gap-1 transition-colors self-start"
                  >
                    VIEW PRODUCTS <ArrowRight size={12} />
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 4. Brands & Partners ── */}
      <section className="py-12 bg-white border-y border-slate-100" id="brands">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center mb-8">
            <h2 className="text-lg md:text-xl font-extrabold text-[#081E3B] tracking-wider uppercase">
              OUR BRANDS & PARTNERS
            </h2>
            <p className="text-[9px] font-bold text-slate-400 uppercase tracking-[0.2em] mt-1">
              INTERNATIONAL BRANDS
            </p>
          </div>

          {/* Official Sika Distributor Badge */}
          <div className="flex justify-center mb-8">
            <div className="inline-flex items-center gap-3 bg-[#E30613]/5 border border-[#E30613]/20 rounded-xl px-5 py-3">
              <div className="bg-[#E30613] text-white font-black italic text-base px-3 py-1.5 rounded skew-x-[-8deg]">
                <span className="inline-block skew-x-[8deg]">Sika</span>
              </div>
              <div className="flex flex-col">
                <span className="text-[10px] font-black text-[#081E3B] tracking-wider uppercase leading-none">OFFICIAL DISTRIBUTOR</span>
                <span className="text-[9px] font-bold text-slate-500 leading-none mt-0.5">Authorized Sika Products Partner</span>
              </div>
              <div className="w-5 h-5 rounded-full bg-[#1E7F38] flex items-center justify-center shrink-0">
                <ShieldCheck size={12} className="text-white" />
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-8 md:gap-12">
            <SikaLogo />
            <RoserosaLogo />
            <TanaLogo />
          </div>
        </div>
      </section>

      {/* ── 5. Stats Strip ── */}
      <section className="bg-[#081E3B] text-white py-8">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-3 gap-4 lg:divide-x lg:divide-white/10">
            {[
              { icon: Package,  num: '15',    label: 'Products Available' },
              { icon: Users,    num: '500+',  label: 'Happy Customers' },
              { icon: Calendar, num: '10+',   label: 'Years of Experience' },
            ].map((s, i) => (
              <div key={i} className="flex flex-col items-center text-center py-3">
                <s.icon className="text-[#1E7F38] mb-2" size={24} />
                <span className="text-2xl font-black leading-none">{s.num}</span>
                <span className="text-[9px] font-bold text-white/50 uppercase tracking-widest mt-1">{s.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>


      {/* ── 7. Request Quote + Contact + Socials ── */}
      <section className="py-16 bg-[#F4F6F9] border-t border-slate-200" id="resources">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">

            {/* Form */}
            <div className="lg:col-span-6 bg-white rounded-2xl shadow-sm border border-slate-100 p-6 md:p-8">
              <h3 className="text-base font-black text-[#081E3B] uppercase tracking-wider mb-1">REQUEST A QUOTE</h3>
              <span className="block w-8 h-[2px] bg-[#1E7F38] mb-6" />

              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <input
                    type="text" name="fullName" placeholder="Full Name"
                    value={formData.fullName} onChange={handleChange}
                    className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2.5 text-xs font-semibold placeholder:text-slate-400 focus:outline-none focus:border-[#1E7F38] transition-colors"
                  />
                  <input
                    type="tel" name="phone" placeholder="Phone Number"
                    value={formData.phone} onChange={handleChange}
                    className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2.5 text-xs font-semibold placeholder:text-slate-400 focus:outline-none focus:border-[#1E7F38] transition-colors"
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <input
                    type="email" name="email" placeholder="Email Address"
                    value={formData.email} onChange={handleChange}
                    className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2.5 text-xs font-semibold placeholder:text-slate-400 focus:outline-none focus:border-[#1E7F38] transition-colors"
                  />
                  <select
                    name="productInterest" value={formData.productInterest} onChange={handleChange}
                    className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2.5 text-xs font-semibold text-slate-700 focus:outline-none focus:border-[#1E7F38] transition-colors"
                  >
                    <option value="Sika Waterproofing">Sika Products</option>
                    <option value="Plastic Tiles">Plastic Tiles</option>
                    <option value="Adhesives">Adhesives</option>
                    <option value="Household Finished Materials">House Hold</option>
                    <option value="Water Hose">Water Hose</option>
                  </select>
                </div>
                <textarea
                  name="message" rows={4} placeholder="Message"
                  value={formData.message} onChange={handleChange}
                  className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2.5 text-xs font-semibold placeholder:text-slate-400 focus:outline-none focus:border-[#1E7F38] transition-colors resize-none"
                />
                <Button
                  type="submit"
                  className="w-full bg-[#1E7F38] hover:bg-[#1E7F38]/90 text-white font-extrabold text-xs tracking-wider h-11 rounded-lg flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  SUBMIT INQUIRY <ArrowRight size={14} />
                </Button>
              </form>
            </div>

            {/* Get in Touch */}
            <div className="lg:col-span-3 space-y-6">
              <div>
                <h3 className="text-base font-black text-[#081E3B] uppercase tracking-wider mb-1">GET IN TOUCH</h3>
                <span className="block w-8 h-[2px] bg-[#1E7F38] mb-5" />
              </div>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <Phone size={15} className="text-[#1E7F38] shrink-0 mt-0.5" />
                  <div className="text-slate-600 font-semibold text-xs leading-relaxed space-y-1">
                    <a href={`tel:${settings.phone.replace(/[^0-9+]/g, '')}`} className="hover:text-[#1E7F38] transition-colors block">
                      {settings.phone}
                    </a>
                    {settings.phone2 && (
                      <a href={`tel:${settings.phone2.replace(/[^0-9+]/g, '')}`} className="hover:text-[#1E7F38] transition-colors block">
                        {settings.phone2}
                      </a>
                    )}
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Mail size={15} className="text-[#1E7F38] shrink-0" />
                  <a href={`mailto:${settings.email}`} className="text-slate-600 font-semibold text-xs hover:text-[#1E7F38] transition-colors">
                    {settings.email}
                  </a>
                </div>
                <div className="flex items-start gap-3">
                  <MapPin size={15} className="text-[#1E7F38] shrink-0 mt-0.5" />
                  <div className="text-slate-600 font-semibold text-xs leading-relaxed">
                    <p>{settings.address}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Business Hours & Showroom */}
            <div className="lg:col-span-3 space-y-6">
              <div>
                <h3 className="text-base font-black text-[#081E3B] uppercase tracking-wider mb-1">BUSINESS HOURS</h3>
                <span className="block w-8 h-[2px] bg-[#1E7F38] mb-5" />
              </div>
              <div className="space-y-4 text-xs font-semibold text-slate-600">
                <div className="flex justify-between border-b border-slate-100 pb-2">
                  <span>Monday - Friday</span>
                  <span className="text-[#081E3B] font-bold">8:30 AM - 5:30 PM</span>
                </div>
                <div className="flex justify-between border-b border-slate-100 pb-2">
                  <span>Saturday</span>
                  <span className="text-[#081E3B] font-bold">8:30 AM - 1:00 PM</span>
                </div>
                <div className="flex justify-between text-slate-400">
                  <span>Sunday</span>
                  <span>Closed</span>
                </div>
                
                <div className="pt-4 border-t border-slate-200">
                  <h4 className="text-[10px] font-extrabold text-[#081E3B] tracking-wider uppercase mb-2">VISIT OUR SHOWROOM</h4>
                  <p className="text-[11px] text-slate-500 leading-relaxed mb-3">
                    Come visit us at our showroom in Piassa to view our complete range of deco tiles and Sika products.
                  </p>
                  <a 
                    href={`https://maps.google.com/?q=${encodeURIComponent(settings.address)}`} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#1E7F38] hover:text-[#081E3B] transition-colors"
                  >
                    GET DIRECTIONS <ArrowRight size={13} />
                  </a>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

    </div>
  );
};

export default Home;