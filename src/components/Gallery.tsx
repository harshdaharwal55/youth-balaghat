import { useState, MouseEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Maximize2, X, ChevronLeft, ChevronRight, Grid, Image as ImageIcon } from 'lucide-react';
import { GALLERY_IMAGES } from '../data';

export default function Gallery() {
  const [selectedImageIdx, setSelectedImageIdx] = useState<number | null>(null);
  const [categoryFilter, setCategoryFilter] = useState<string>('All');

  const categories = ['All', ...new Set(GALLERY_IMAGES.map((img) => img.category))];

  const filteredImages = categoryFilter === 'All'
    ? GALLERY_IMAGES
    : GALLERY_IMAGES.filter((img) => img.category === categoryFilter);

  const handleNext = (e: MouseEvent) => {
    e.stopPropagation();
    if (selectedImageIdx !== null) {
      setSelectedImageIdx((selectedImageIdx + 1) % filteredImages.length);
    }
  };

  const handlePrev = (e: MouseEvent) => {
    e.stopPropagation();
    if (selectedImageIdx !== null) {
      setSelectedImageIdx((selectedImageIdx - 1 + filteredImages.length) % filteredImages.length);
    }
  };

  return (
    <section id="gallery" className="py-24 bg-[#0a0a0a] relative overflow-hidden border-t border-neutral-900">
      <div className="absolute top-1/4 right-0 w-80 h-80 bg-saffron/5 rounded-full filter blur-[100px] pointer-events-none" />
      <div className="absolute bottom-1/4 left-0 w-80 h-80 bg-green-india/5 rounded-full filter blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-bold text-saffron tracking-widest uppercase bg-saffron/20 border border-saffron/30 px-3.5 py-1 rounded-full">
            Visual Records
          </span>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-black text-white mt-3 tracking-tight">
            Our Work in Action
          </h2>
          <div className="h-1.5 w-24 bg-gradient-to-r from-saffron to-green-india mx-auto mt-4 rounded-full" />
          <p className="mt-4 text-neutral-400 text-sm sm:text-base leading-relaxed">
            Real snapshots from our blood donor camps, cleanliness campaigns, village support drives, and patriotic youth conventions.
          </p>
        </div>

        {/* Gallery Categories */}
        <div className="flex flex-wrap justify-center gap-2 mb-10">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setCategoryFilter(cat)}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all border ${
                categoryFilter === cat
                  ? 'bg-saffron text-white border-saffron shadow-md shadow-saffron/15'
                  : 'bg-neutral-900 text-neutral-300 border-neutral-800 hover:bg-neutral-800'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Bento/Grid Layout */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {filteredImages.map((item, idx) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4 }}
                whileHover={{ y: -5 }}
                onClick={() => setSelectedImageIdx(idx)}
                className="group relative h-72 sm:h-80 rounded-3xl overflow-hidden border border-neutral-800 hover:border-neutral-700/85 cursor-pointer bg-neutral-900 shadow-md hover:shadow-xl"
              >
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-80 group-hover:opacity-75"
                  referrerPolicy="no-referrer"
                />

                {/* Grid Overlay with info */}
                <div className="absolute inset-0 bg-gradient-to-t from-neutral-950/90 via-neutral-950/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6 z-10" />
                
                {/* Always-on Tag */}
                <span className="absolute top-4 left-4 bg-neutral-950/90 text-white font-extrabold text-[9px] uppercase tracking-wider px-2.5 py-1.5 rounded-md border border-neutral-800/80 shadow-md z-10">
                  {item.category}
                </span>

                {/* Hover Details Card */}
                <div className="absolute inset-x-0 bottom-0 p-6 z-20 translate-y-4 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-300">
                  <h4 className="font-display text-white text-lg font-extrabold leading-tight">
                    {item.title}
                  </h4>
                  <p className="text-neutral-300 text-xs mt-2 line-clamp-2 leading-relaxed">
                    {item.description}
                  </p>
                  <div className="mt-4 flex items-center gap-1 text-[10px] font-black tracking-widest text-saffron uppercase">
                    <Maximize2 className="h-3 w-3" /> Click to Expand
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Lightbox Modal Overlay */}
        <AnimatePresence>
          {selectedImageIdx !== null && (
            <div
              className="fixed inset-0 bg-black/95 z-50 flex items-center justify-center p-4 sm:p-8"
              onClick={() => setSelectedImageIdx(null)}
            >
              {/* Close Button */}
              <button
                onClick={() => setSelectedImageIdx(null)}
                className="absolute top-6 right-6 p-2 rounded-full bg-white/5 hover:bg-white/10 text-white transition-colors z-50 border border-white/10"
                aria-label="Close Lightbox"
              >
                <X className="h-6 w-6" />
              </button>

              {/* Navigation controls */}
              <button
                onClick={handlePrev}
                className="absolute left-4 p-3 rounded-full bg-white/5 hover:bg-white/10 text-white transition-colors z-40 hidden sm:block border border-white/10"
                aria-label="Previous"
              >
                <ChevronLeft className="h-6 w-6" />
              </button>
              <button
                onClick={handleNext}
                className="absolute right-4 p-3 rounded-full bg-white/5 hover:bg-white/10 text-white transition-colors z-40 hidden sm:block border border-white/10"
                aria-label="Next"
              >
                <ChevronRight className="h-6 w-6" />
              </button>

              {/* Lightbox Body Container */}
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="max-w-4xl w-full bg-neutral-900 border border-neutral-800 rounded-3xl overflow-hidden shadow-2xl relative"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="aspect-video relative bg-black">
                  <img
                    src={filteredImages[selectedImageIdx].image}
                    alt={filteredImages[selectedImageIdx].title}
                    className="w-full h-full object-contain"
                    referrerPolicy="no-referrer"
                  />
                </div>

                <div className="p-6 sm:p-8 text-white bg-gradient-to-b from-neutral-900 to-neutral-950">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="bg-saffron text-white text-[9px] font-black uppercase tracking-wider px-2.5 py-1 rounded border border-saffron/30">
                      {filteredImages[selectedImageIdx].category}
                    </span>
                    <span className="text-neutral-500 text-xs font-mono">• Verified Snapshot</span>
                  </div>
                  
                  <h3 className="font-display text-xl sm:text-2xl font-black">
                    {filteredImages[selectedImageIdx].title}
                  </h3>
                  <p className="text-neutral-300 text-xs sm:text-sm mt-3 leading-relaxed">
                    {filteredImages[selectedImageIdx].description}
                  </p>

                  <div className="mt-6 flex justify-between items-center sm:hidden pt-4 border-t border-neutral-800">
                    <button
                      onClick={handlePrev}
                      className="px-4 py-2 rounded-xl bg-white/5 border border-white/10 text-white text-xs font-bold"
                    >
                      Prev
                    </button>
                    <button
                      onClick={handleNext}
                      className="px-4 py-2 rounded-xl bg-white/5 border border-white/10 text-white text-xs font-bold"
                    >
                      Next
                    </button>
                  </div>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}
