import React from 'react';
import { motion } from 'framer-motion';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { PRODUCTS } from '@/lib/data';
import { Link } from 'react-router-dom';
import { ArrowUpRight, ArrowRight } from 'lucide-react';

const FeaturedProducts = () => {
  const featured = PRODUCTS.slice(0, 4);

  return (
    <section className="py-28 bg-white">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-14 gap-6">
          <div className="max-w-xl">
            <span className="text-xs font-bold text-accent uppercase tracking-widest mb-3 block">Our Collections</span>
            <h2 className="text-3xl md:text-4xl font-black text-primary leading-tight">
              Featured Products
            </h2>
            <p className="text-slate-500 mt-4 leading-relaxed">
              Explore our hand-picked selection of high-quality materials designed to meet the demands of modern construction and interior design.
            </p>
          </div>
          <Link to="/products">
            <Button variant="outline" className="border-primary text-primary hover:bg-primary hover:text-white rounded-xl gap-2 px-6 shrink-0">
              View All Products <ArrowRight size={16} />
            </Button>
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-7">
          {featured.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
            >
              <Card className="group h-full overflow-hidden border-none shadow-sm hover:shadow-2xl transition-all duration-400 bg-white rounded-2xl">
                <CardContent className="p-0 flex flex-col h-full">
                  {/* Image */}
                  <div className="relative aspect-[4/5] overflow-hidden bg-slate-100 flex-shrink-0">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    {/* Gradient overlay on hover */}
                    <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-primary/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-between p-5">
                      <div>
                        <span className="text-accent text-[10px] font-bold uppercase tracking-widest block mb-1">
                          {product.category}
                        </span>
                        <span className="text-white text-sm font-bold leading-snug">{product.name}</span>
                      </div>
                      <Link to="/products">
                        <Button size="icon" className="rounded-full bg-accent text-white hover:bg-white hover:text-accent w-10 h-10 shrink-0 shadow-lg">
                          <ArrowUpRight size={18} />
                        </Button>
                      </Link>
                    </div>
                    {/* Category badge — visible always */}
                    <Badge className="absolute top-3 left-3 bg-white/95 text-primary border-none shadow-sm font-semibold text-[11px] py-1 px-2.5 rounded-lg">
                      {product.subCategory}
                    </Badge>
                  </div>

                  {/* Content */}
                  <div className="p-5 flex flex-col flex-grow">
                    <span className="text-[10px] font-bold text-accent uppercase tracking-widest mb-1.5">{product.category}</span>
                    <h4 className="text-base font-black text-primary mb-2 group-hover:text-accent transition-colors duration-200 leading-snug">
                      {product.name}
                    </h4>
                    <p className="text-xs text-slate-500 line-clamp-2 leading-relaxed flex-grow">{product.description}</p>
                    <Link
                      to={`/request-quote?category=${encodeURIComponent(product.category)}&product=${encodeURIComponent(product.name)}`}
                      className="mt-4 block"
                    >
                      <Button size="sm" className="w-full bg-primary hover:bg-accent text-white rounded-xl text-xs font-bold h-9 transition-colors duration-200">
                        Request Quote
                      </Button>
                    </Link>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedProducts;