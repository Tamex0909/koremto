import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Link, useSearchParams } from 'react-router-dom';
import { ShoppingBag, ChevronRight, Info, Search, HelpCircle, Inbox } from 'lucide-react';
import { Product, PRODUCTS, CATEGORIES } from '@/lib/data';

const Products = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<string[]>([]);
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [searchParams] = useSearchParams();
  const categoryParam = searchParams.get('category');

  useEffect(() => {
    // Load products from localStorage or fall back to static data
    const storedProducts = localStorage.getItem('koremto_products');
    if (storedProducts) {
      setProducts(JSON.parse(storedProducts));
    } else {
      setProducts(PRODUCTS);
    }
    
    const storedCats = localStorage.getItem('koremto_categories');
    if (storedCats) {
      setCategories(JSON.parse(storedCats));
    } else {
      setCategories(CATEGORIES as any);
    }
  }, []);

  useEffect(() => {
    if (categoryParam) {
      // Direct set active category from URL
      setActiveCategory(categoryParam);
    }
  }, [categoryParam]);

  // Filter products by category AND search query
  const filteredProducts = products.filter((product) => {
    const matchesCategory = activeCategory === 'All' || product.category === activeCategory;
    
    const query = searchQuery.toLowerCase().trim();
    if (!query) return matchesCategory;

    const matchesName = product.name.toLowerCase().includes(query);
    const matchesDescription = product.description.toLowerCase().includes(query);
    const matchesSubcat = product.subCategory.toLowerCase().includes(query);
    const matchesFeatures = product.features.some(f => f.toLowerCase().includes(query));

    return matchesCategory && (matchesName || matchesDescription || matchesSubcat || matchesFeatures);
  });

  return (
    <div className="pt-24 min-h-screen bg-slate-50/50">
      {/* ── Products Hero Header ── */}
      <section className="bg-[#081E3B] relative overflow-hidden">
        <div className="absolute inset-0 opacity-[0.04]"
          style={{ backgroundImage: 'repeating-linear-gradient(0deg,#fff 0,#fff 1px,transparent 1px,transparent 40px),repeating-linear-gradient(90deg,#fff 0,#fff 1px,transparent 1px,transparent 40px)' }}
        />
        <div className="absolute -top-16 -right-16 w-72 h-72 bg-[#1E7F38]/20 rounded-full blur-3xl" />

        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <div className="flex flex-col md:flex-row items-center justify-between gap-8 py-12">
            <div className="flex flex-col gap-4">
              <div className="flex items-center gap-2 text-white/40 text-[10px] font-bold uppercase tracking-widest">
                <span>Home</span><span>/</span>
                <span className="text-[#1E7F38]">Products</span>
              </div>
              <h1 className="text-3xl md:text-4xl font-extrabold text-white leading-tight tracking-tight">
                OUR <span className="text-[#1E7F38]">PRODUCTS</span> CATALOG
              </h1>
              <p className="text-white/60 text-sm font-semibold leading-relaxed max-w-lg">
                Premium imported waterproofing, plastic tiles, adhesives and household materials — sourced from trusted global manufacturers.
              </p>
              <div className="flex flex-wrap items-center gap-3 pt-1">
                <span className="inline-flex items-center gap-1.5 bg-[#1E7F38]/15 border border-[#1E7F38]/30 text-[#1E7F38] text-[10px] font-extrabold uppercase tracking-wider px-3 py-1.5 rounded-lg">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#1E7F38]" />15 Products Available
                </span>
                <span className="inline-flex items-center gap-1.5 bg-white/5 border border-white/10 text-white/70 text-[10px] font-extrabold uppercase tracking-wider px-3 py-1.5 rounded-lg">
                  <span className="w-1.5 h-1.5 rounded-full bg-white/50" />Official Sika Distributor
                </span>
                <span className="inline-flex items-center gap-1.5 bg-white/5 border border-white/10 text-white/70 text-[10px] font-extrabold uppercase tracking-wider px-3 py-1.5 rounded-lg">
                  <span className="w-1.5 h-1.5 rounded-full bg-white/50" />Korean Imported Quality
                </span>
              </div>
            </div>
            <div className="shrink-0 hidden md:flex gap-3 items-center">
              <div className="flex flex-col gap-3">
                <div className="w-28 h-28 rounded-xl overflow-hidden border-2 border-white/10 shadow-xl">
                  <img src="/sika ceram 50.jpg" alt="Sika Ceram 50" className="w-full h-full object-cover" />
                </div>
                <div className="w-28 h-28 rounded-xl overflow-hidden border-2 border-white/10 shadow-xl">
                  <img src="/tiles 2.jpg" alt="Plastic Tiles" className="w-full h-full object-cover" />
                </div>
              </div>
              <div className="flex flex-col gap-3 mt-6">
                <div className="w-28 h-28 rounded-xl overflow-hidden border-2 border-[#1E7F38]/40 shadow-xl ring-2 ring-[#1E7F38]/20">
                  <img src="/bucket 20.jpg" alt="Bucket" className="w-full h-full object-cover" />
                </div>
                <div className="w-28 h-28 rounded-xl overflow-hidden border-2 border-white/10 shadow-xl">
                  <img src="/sika super light.jpg" alt="Sika Super Light" className="w-full h-full object-cover" />
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="h-[3px] bg-gradient-to-r from-[#1E7F38] via-[#1E7F38]/50 to-transparent" />
      </section>

      {/* Catalog Main Content */}
      <section className="py-12">
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex flex-col gap-8">
            
            {/* ── Filter Bar ── */}
            <div className="bg-[#081E3B] rounded-2xl px-5 py-4 flex flex-col lg:flex-row gap-4 items-stretch lg:items-center justify-between shadow-lg">

              {/* Category Pills */}
              <div className="flex items-center gap-2 flex-wrap">
                <button
                  onClick={() => setActiveCategory('All')}
                  className={`px-4 py-2 rounded-lg text-[11px] font-extrabold uppercase tracking-wider transition-all duration-200 ${
                    activeCategory === 'All'
                      ? 'bg-[#1E7F38] text-white shadow-md shadow-[#1E7F38]/30'
                      : 'bg-white/10 text-white/70 hover:bg-white/20 hover:text-white'
                  }`}
                >
                  All Products
                </button>
                {categories.map(cat => (
                  <button
                    key={cat}
                    onClick={() => setActiveCategory(cat)}
                    className={`px-4 py-2 rounded-lg text-[11px] font-extrabold uppercase tracking-wider transition-all duration-200 whitespace-nowrap ${
                      activeCategory === cat
                        ? 'bg-[#1E7F38] text-white shadow-md shadow-[#1E7F38]/30'
                        : 'bg-white/10 text-white/70 hover:bg-white/20 hover:text-white'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>

              {/* Search */}
              <div className="relative w-full lg:w-64 shrink-0">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-white/40 w-4 h-4" />
                <input
                  type="text"
                  placeholder="Search products..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-9 pr-4 py-2.5 bg-white/10 border border-white/15 rounded-lg text-xs font-semibold text-white placeholder:text-white/40 focus:outline-none focus:border-[#1E7F38] focus:bg-white/15 transition-all"
                />
              </div>
            </div>

            {/* Products Grid */}
            {filteredProducts.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                <AnimatePresence mode="popLayout">
                  {filteredProducts.map((product) => (
                    <motion.div
                      key={product.id}
                      layout
                      initial={{ opacity: 0, y: 15 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      transition={{ duration: 0.3 }}
                    >
                      <Card className="h-full flex flex-col overflow-hidden group border-none shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 bg-white">
                        {/* Product Image */}
                        <div className="relative aspect-[16/10] overflow-hidden bg-white">
                          <img
                            src={product.image}
                            alt={product.name}
                            className="w-full h-full object-contain p-4 transition-transform duration-700 group-hover:scale-105"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/20 to-transparent" />
                          <div className="absolute top-4 left-4 flex gap-2">
                            <Badge className="bg-white/95 text-primary hover:bg-white/100 border-none font-bold shadow-sm py-1.5 px-3 rounded-lg text-xs tracking-wide">
                              {product.subCategory}
                            </Badge>
                            {product.isComingSoon && (
                              <Badge className="bg-amber-500 hover:bg-amber-600 text-white border-none font-bold shadow-sm py-1.5 px-3 rounded-lg text-xs tracking-wide">
                                Coming Soon
                              </Badge>
                            )}
                          </div>
                        </div>

                        {/* Content */}
                        <CardContent className="p-6 flex flex-col flex-grow">
                          <div className="flex-grow">
                            <h3 className="text-xl font-bold text-primary mb-3 leading-snug group-hover:text-accent transition-colors duration-200">
                              {product.name}
                            </h3>
                            <p className="text-sm text-slate-500 leading-relaxed mb-6 line-clamp-3">
                              {product.description}
                            </p>
                            
                            {/* Features list */}
                            <div className="mb-6">
                              <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-3">Key Attributes:</h4>
                              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-2">
                                {product.features.map((feature, idx) => (
                                  <li key={idx} className="flex items-center gap-2 text-xs font-semibold text-slate-600">
                                    <div className="w-1.5 h-1.5 rounded-full bg-accent shrink-0" />
                                    <span className="truncate">{feature}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          </div>

                          {/* Action CTA buttons */}
                          <div className="pt-5 border-t border-slate-100 flex items-center justify-between gap-4">
                            {product.isComingSoon ? (
                              <Button disabled className="flex-grow bg-slate-100 text-slate-400 font-bold h-11 rounded-xl shadow-none cursor-not-allowed">
                                Coming Soon
                              </Button>
                            ) : (
                              <Link 
                                to={`/request-quote?category=${encodeURIComponent(product.category)}&product=${encodeURIComponent(product.name)}`}
                                className="flex-grow"
                              >
                                <Button className="w-full bg-accent hover:bg-accent/90 text-white font-bold h-11 rounded-xl shadow-md hover:shadow-accent/20 cursor-pointer">
                                  Request Quote
                                </Button>
                              </Link>
                            )}
                            <Link
                              to={`/contact?inquiry=${encodeURIComponent(product.name)}`}
                              title="Ask support"
                            >
                              <Button variant="outline" size="icon" className="h-11 w-11 shrink-0 border-slate-200 text-slate-600 hover:bg-slate-50 rounded-xl cursor-pointer">
                                <Info size={18} />
                              </Button>
                            </Link>
                          </div>
                        </CardContent>
                      </Card>
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>
            ) : (
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="bg-white rounded-3xl border border-slate-100 p-16 text-center shadow-sm max-w-lg mx-auto mt-8 flex flex-col items-center gap-6"
              >
                <div className="w-16 h-16 bg-slate-50 rounded-2xl flex items-center justify-center text-slate-400 border border-slate-100">
                  <Inbox size={32} />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-primary mb-2">No Matching Materials</h3>
                  <p className="text-slate-500 font-medium text-sm leading-relaxed">
                    We couldn't find any products matching "{searchQuery}" under {activeCategory}. Please try checking your spelling or explore another category.
                  </p>
                </div>
                <Button 
                  onClick={() => { setSearchQuery(''); setActiveCategory('All'); }}
                  variant="outline" 
                  className="rounded-xl border-slate-200"
                >
                  Reset All Filters
                </Button>
              </motion.div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Products;