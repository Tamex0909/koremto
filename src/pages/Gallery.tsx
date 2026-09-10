import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { X, Maximize2, Image as ImageIcon, Sparkles } from 'lucide-react';
import { GALLERY_IMAGES } from '@/lib/data';

interface GalleryImage {
  url: string;
  title: string;
  category: string;
}

const Gallery = () => {
  const [galleryImages, setGalleryImages] = useState<GalleryImage[]>([]);
  const [selectedImage, setSelectedImage] = useState<GalleryImage | null>(null);
  const [activeFilter, setActiveFilter] = useState<string>('All');

  useEffect(() => {
    // Load from localStorage or fall back
    const storedGallery = localStorage.getItem('koremto_gallery');
    if (storedGallery) {
      setGalleryImages(JSON.parse(storedGallery));
    } else {
      setGalleryImages(GALLERY_IMAGES);
    }
  }, []);

  // Filter gallery items by category
  const filteredImages = activeFilter === 'All'
    ? galleryImages
    : galleryImages.filter(img => {
        const cat = img.category.toLowerCase().replace(/[^a-z0-9]/g, '');
        const filter = activeFilter.toLowerCase().replace(/[^a-z0-9]/g, '');
        
        return cat.includes(filter) || filter.includes(cat);
      });

  const filterTabs = [
    'All',
    'Plastic Tiles',
    'Sika Waterproofing',
    'Adhesives',
    'Plastic Household',
    'Industrial Packaging'
  ];

  return (
    <div className="pt-20 sm:pt-24 min-h-screen bg-slate-50/50">
      {/* Header section */}
      <section className="py-14 sm:py-20 bg-primary text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-full bg-accent/10 -skew-x-12 transform translate-x-1/3" />
        <div className="absolute -bottom-24 -left-24 w-48 h-48 bg-accent/20 rounded-full blur-3xl" />
        <div className="container mx-auto px-4 md:px-6 relative z-10 text-center max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <span className="inline-block py-1 px-3 rounded-full bg-white/10 text-accent text-xs font-bold uppercase tracking-wider mb-3 sm:mb-4 border border-white/5">
              Portfolio
            </span>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-black mb-4 sm:mb-6 tracking-tight">Our Project Gallery</h1>
            <p className="text-sm sm:text-lg text-white/70 leading-relaxed">
              Explore real-world applications and professional installations of our premium materials in residential, industrial, and commercial settings.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Filter Tabs Section */}
      <section className="pt-8 sm:pt-12 pb-4 sm:pb-6">
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1 sm:pb-0 sm:flex-wrap sm:justify-center bg-white p-2.5 sm:p-3 rounded-2xl border border-slate-100 shadow-xs max-w-2xl mx-auto">
            {filterTabs.map((filter) => (
              <button
                key={filter}
                onClick={() => setActiveFilter(filter)}
                className={`shrink-0 px-3.5 sm:px-5 py-2 sm:py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all duration-300 cursor-pointer whitespace-nowrap ${
                  activeFilter === filter
                    ? 'bg-accent text-white shadow-md shadow-accent/20'
                    : 'text-slate-600 hover:bg-slate-50 hover:text-primary'
                }`}
              >
                {filter}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Grid Section */}
      <section className="pb-16 sm:pb-24">
        <div className="container mx-auto px-4 md:px-6">
          {filteredImages.length > 0 ? (
            <div className="columns-1 sm:columns-2 lg:columns-3 gap-4 sm:gap-6 space-y-4 sm:space-y-6">
              <AnimatePresence mode="popLayout">
                {filteredImages.map((image, index) => (
                  <motion.div
                    key={index}
                    layout
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.3 }}
                    className="break-inside-avoid relative group cursor-pointer overflow-hidden rounded-2xl border border-slate-200 bg-white"
                    onClick={() => setSelectedImage(image)}
                  >
                    <img
                      src={image.url}
                      alt={image.title}
                      className="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-103"
                      loading="lazy"
                    />

                    {/* Mobile always-visible category badge */}
                    <div className="md:hidden absolute top-3 left-3 bg-slate-950/70 backdrop-blur-md text-white px-2.5 py-1 rounded-lg text-[10px] font-bold uppercase tracking-wider">
                      {image.category}
                    </div>

                    {/* Desktop & active hover overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-primary/95 via-primary/60 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-300 flex flex-col justify-end p-4 sm:p-6">
                      <div className="flex justify-between items-end">
                        <div>
                          <span className="text-accent text-[10px] font-bold uppercase tracking-widest block mb-1">
                            {image.category}
                          </span>
                          <h3 className="text-white font-bold text-base sm:text-lg leading-tight">
                            {image.title}
                          </h3>
                        </div>
                        <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-white/20 backdrop-blur-md flex items-center justify-center text-white shrink-0 group-hover:bg-accent transition-colors duration-300">
                          <Maximize2 size={16} />
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          ) : (
            <div className="text-center py-16 sm:py-20 bg-white rounded-3xl border border-slate-100 max-w-lg mx-auto shadow-sm">
              <ImageIcon className="w-12 h-12 text-slate-300 mx-auto mb-4" />
              <h3 className="text-lg font-bold text-primary mb-1">No installations uploaded</h3>
              <p className="text-slate-400 text-sm max-w-xs mx-auto mb-6">
                There are currently no photos uploaded for "{activeFilter}".
              </p>
              <Button onClick={() => setActiveFilter('All')} variant="outline" className="rounded-xl border-slate-200">
                Show All Photos
              </Button>
            </div>
          )}
        </div>
      </section>

      {/* Lightbox / Preview modal */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-slate-950/95 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6 md:p-10"
            onClick={() => setSelectedImage(null)}
          >
            <Button
              variant="ghost"
              size="icon"
              className="absolute top-4 right-4 sm:top-6 sm:right-6 text-white/70 hover:text-white hover:bg-white/10 rounded-xl cursor-pointer z-10"
              onClick={() => setSelectedImage(null)}
              aria-label="Close modal"
            >
              <X size={24} />
            </Button>
            
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              transition={{ type: 'spring', damping: 25 }}
              className="max-w-5xl w-full h-full flex flex-col items-center justify-center gap-4 sm:gap-6"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="relative max-h-[65vh] sm:max-h-[75vh] max-w-full overflow-hidden rounded-2xl border border-white/10 shadow-2xl bg-slate-900">
                <img
                  src={selectedImage.url}
                  alt={selectedImage.title}
                  className="max-h-[65vh] sm:max-h-[75vh] w-auto max-w-full object-contain"
                />
              </div>
              <div className="text-center text-white max-w-md px-4">
                <span className="text-accent font-bold uppercase tracking-wider text-[11px] mb-1 block">
                  {selectedImage.category}
                </span>
                <h2 className="text-lg sm:text-xl md:text-2xl font-black">{selectedImage.title}</h2>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Gallery;