import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Phone, Mail, MapPin, Facebook, Instagram, Twitter, Linkedin, MessageCircle, Clock, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';

const Contact = () => {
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

  const contactItems = [
    {
      icon: Phone,
      title: 'Phone',
      details: settings.phone2 ? [settings.phone, settings.phone2] : [settings.phone, 'Marketing Manager'],
      action: `tel:${settings.phone.replace(/[^0-9+]/g, '')}`,
      actionLabel: 'Call Now',
      color: 'bg-blue-50 text-blue-600',
    },
    {
      icon: Mail,
      title: 'Email',
      details: settings.email2 ? [settings.email, settings.email2] : [settings.email],
      action: `mailto:${settings.email}`,
      actionLabel: 'Send Email',
      color: 'bg-orange-50 text-accent',
    },
    {
      icon: MapPin,
      title: 'Office',
      details: settings.address.includes(', ') ? [settings.address.substring(0, settings.address.indexOf(',')), settings.address.substring(settings.address.indexOf(',') + 2)] : [settings.address],
      action: `https://maps.google.com/?q=${encodeURIComponent(settings.address)}`,
      actionLabel: 'Get Directions',
      color: 'bg-green-50 text-green-600',
    },
    {
      icon: MessageCircle,
      title: 'WhatsApp',
      details: [settings.phone, 'Chat with us anytime'],
      action: `https://wa.me/${settings.phone.replace(/[^0-9]/g, '')}?text=Hello%20Koremto%2C%20I%20am%20interested%20in%20your%20products!`,
      actionLabel: 'Open Chat',
      color: 'bg-green-50 text-[#25D366]',
    },
  ];

  return (
    <div className="pt-20 sm:pt-24 min-h-screen">
      {/* Header */}
      <section className="py-14 sm:py-20 bg-primary text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/3 h-full bg-accent/10 -skew-x-12 transform translate-x-1/3" />
        <div className="absolute -bottom-16 -left-16 w-64 h-64 bg-white/5 rounded-full blur-3xl" />
        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-3xl"
          >
            <span className="inline-block py-1 px-3 rounded-full bg-white/10 text-accent text-xs font-bold uppercase tracking-wider mb-3 sm:mb-4 border border-white/10">
              Get In Touch
            </span>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-black mb-4 sm:mb-6">Contact Us</h1>
            <p className="text-base sm:text-xl text-white/75 leading-relaxed max-w-2xl">
              Have questions about our products or need technical assistance? Our expert team is ready to help you find the right solution.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-12 sm:py-20">
        <div className="container mx-auto px-4 md:px-6">
          {/* Contact Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-12 sm:mb-16">
            {contactItems.map((item, i) => (
              <motion.a
                key={i}
                href={item.action}
                target={item.action.startsWith('http') ? '_blank' : undefined}
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="group bg-white p-5 sm:p-7 rounded-2xl border border-slate-100 shadow-xs hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
              >
                <div className={`w-11 h-11 sm:w-12 sm:h-12 rounded-xl ${item.color} flex items-center justify-center mb-4 sm:mb-5 group-hover:scale-110 transition-transform`}>
                  <item.icon size={22} />
                </div>
                <h3 className="font-bold text-primary text-base sm:text-lg mb-2 sm:mb-3">{item.title}</h3>
                {item.details.map((d, idx) => (
                  <p key={idx} className="text-slate-500 text-xs sm:text-sm leading-relaxed">{d}</p>
                ))}
                <div className="mt-4 flex items-center gap-1 text-accent text-xs sm:text-sm font-bold group-hover:gap-2 transition-all">
                  {item.actionLabel} <ArrowRight size={14} />
                </div>
              </motion.a>
            ))}
          </div>

          {/* Map + Showroom Info */}
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 sm:gap-10">
            {/* Google Maps embed */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="lg:col-span-3 rounded-2xl sm:rounded-3xl overflow-hidden border border-slate-200 shadow-md"
            >
              <iframe
                title="Koremto Office Location — Addis Ababa, Ethiopia"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d126765.38673614966!2d38.6843!3d9.0222!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x164b85cef5ab402d%3A0x8467b6b037a24d49!2sAddis%20Ababa%2C%20Ethiopia!5e0!3m2!1sen!2s!4v1716000000000!5m2!1sen!2s"
                width="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full h-[280px] sm:h-[380px] md:h-[450px]"
              />
            </motion.div>

            {/* Showroom Info */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="lg:col-span-2 bg-primary text-white p-6 sm:p-10 rounded-2xl sm:rounded-3xl relative overflow-hidden flex flex-col justify-between"
            >
              <div className="absolute top-0 right-0 w-40 h-40 bg-accent/15 rounded-full blur-3xl" />
              <div className="absolute bottom-0 left-0 w-32 h-32 bg-white/5 rounded-full blur-2xl" />

              <div className="relative z-10">
                <h2 className="text-xl sm:text-2xl font-black mb-2 text-accent">Visit Our Showroom</h2>
                <p className="text-white/70 text-xs sm:text-sm leading-relaxed mb-6 sm:mb-8">
                  We welcome you to visit our main showroom to see our full range of plastic tiles and construction materials in person.
                </p>

                {/* Business Hours */}
                <div className="p-6 rounded-2xl bg-white/5 border border-white/10 mb-6">
                  <div className="flex items-center gap-2 mb-4">
                    <Clock size={16} className="text-accent" />
                    <h4 className="font-bold text-sm uppercase tracking-wider">Business Hours</h4>
                  </div>
                  <ul className="space-y-3 text-sm">
                    <li className="flex justify-between items-center pb-2 border-b border-white/10">
                      <span className="text-white/70">Monday – Friday</span>
                      <span className="font-semibold">8:30 AM – 5:00 PM</span>
                    </li>
                    <li className="flex justify-between items-center pb-2 border-b border-white/10">
                      <span className="text-white/70">Saturday</span>
                      <span className="font-semibold">8:30 AM – 5:00 PM</span>
                    </li>
                    <li className="flex justify-between items-center">
                      <span className="text-white/70">Sunday</span>
                      <span className="text-accent font-semibold">Closed</span>
                    </li>
                  </ul>
                </div>

                {/* Social Links */}
                <div className="mb-6">
                  <p className="text-white/50 text-xs uppercase tracking-wider mb-3">Follow Us</p>
                  <div className="flex gap-3">
                    {[Facebook, Instagram, Twitter, Linkedin].map((Icon, i) => (
                      <a
                        key={i}
                        href="#"
                        className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center hover:bg-accent transition-colors duration-200"
                      >
                        <Icon size={18} />
                      </a>
                    ))}
                  </div>
                </div>
              </div>

              <div className="relative z-10 space-y-3">
                <a href={`tel:${settings.phone.replace(/[^0-9+]/g, '')}`}>
                  <Button className="w-full bg-accent hover:bg-accent/90 text-white font-bold h-12 rounded-xl shadow-lg shadow-accent/20">
                    <Phone size={16} className="mr-2" /> Call for Directions
                  </Button>
                </a>
                <Link to="/request-quote">
                  <Button variant="outline" className="w-full border-white/20 text-white hover:bg-white/10 font-bold h-12 rounded-xl">
                    Request a Quote
                  </Button>
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;