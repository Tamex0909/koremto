import React from 'react';
import { motion } from 'framer-motion';
import { Award, ShieldCheck, Headphones, Tag, Briefcase } from 'lucide-react';

const features = [
  {
    icon: Award,
    title: 'Quality Products',
    description: 'We source only premium interlocking tiles, adhesives, and certified Sika waterproofing products to guarantee long-lasting durability.',
    color: 'text-amber-500 bg-amber-50',
  },
  {
    icon: ShieldCheck,
    title: 'Trusted Trading Partner',
    description: 'With a solid reputation in the Ethiopian market, we build strong relationships through absolute honesty, reliability, and business integrity.',
    color: 'text-blue-500 bg-blue-50',
  },
  {
    icon: Headphones,
    title: 'Professional Customer Service',
    description: 'Our expert customer support and technical consultants are always ready to guide you on product selection and proper application methods.',
    color: 'text-green-500 bg-green-50',
  },
  {
    icon: Tag,
    title: 'Affordable Prices',
    description: 'We offer highly competitive wholesale and retail pricing models, maximizing value for construction contractors and retail buyers alike.',
    color: 'text-rose-500 bg-rose-50',
  },
  {
    icon: Briefcase,
    title: 'Strong Market Experience',
    description: 'Our years of deep insight in the construction and finishing materials trading market enable us to solve complex architectural challenges efficiently.',
    color: 'text-purple-500 bg-purple-50',
  }
];

const WhyChooseUs = () => {
  return (
    <section className="py-28 bg-primary text-white relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute top-0 right-0 w-96 h-96 bg-accent/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3" />
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-white/5 rounded-full blur-3xl translate-y-1/2 -translate-x-1/4" />
        <div className="absolute top-1/2 left-1/2 w-px h-full bg-white/5 -translate-x-1/2" />
      </div>

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <span className="inline-block py-1.5 px-4 rounded-full bg-accent/20 border border-accent/30 text-accent text-xs font-bold uppercase tracking-widest mb-4">
              Core Values
            </span>
            <h2 className="text-3xl md:text-5xl font-black mb-5 leading-tight">
              Why Choose <span className="gradient-text">Koremto?</span>
            </h2>
            <p className="text-white/60 text-lg leading-relaxed">
              With years of experience in the trading industry, we have built a reputation for excellence, reliability, and integrity.
            </p>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.08 }}
              className="group relative p-8 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 hover:border-white/20 transition-all duration-300 hover:-translate-y-1"
            >
              {/* Hover gradient glow */}
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-accent/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />

              <div className={`relative w-14 h-14 rounded-2xl flex items-center justify-center mb-6 ${feature.color} group-hover:scale-110 transition-transform duration-300`}>
                <feature.icon size={26} />
              </div>
              <h3 className="text-xl font-black mb-3 relative">{feature.title}</h3>
              <p className="text-white/60 text-sm leading-relaxed relative">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;