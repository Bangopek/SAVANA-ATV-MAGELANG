import React, { useState, useMemo } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X, ChevronLeft, ChevronRight, Maximize2 } from "lucide-react";
import { GALLERY_ITEMS } from "../data";
import { GalleryItem } from "../types";

export default function GalleryLightbox() {
  const [selectedTag, setSelectedTag] = useState<string>("all");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  // Tags list
  const tags = [
    { value: "all", label: "Semua Foto" },
    { value: "sungai", label: "Track Sungai" },
    { value: "sawah", label: "Track Sawah" },
    { value: "hutan", label: "Track Hutan" },
    { value: "sunset", label: "Sunset Ride" },
    { value: "briefing", label: "Dokumentasi" },
    { value: "kantin", label: "Fasilitas & Kantin" }
  ];

  // Filter items matching tag
  const filteredGallery = useMemo(() => {
    if (selectedTag === "all") return GALLERY_ITEMS;
    return GALLERY_ITEMS.filter((item) => item.tag === selectedTag);
  }, [selectedTag]);

  // Navigate lightbox
  const showPrev = (e?: React.MouseEvent) => {
    e?.stopPropagation();
    if (lightboxIndex === null) return;
    setLightboxIndex((prev) => (prev === 0 ? filteredGallery.length - 1 : prev! - 1));
  };

  const showNext = (e?: React.MouseEvent) => {
    e?.stopPropagation();
    if (lightboxIndex === null) return;
    setLightboxIndex((prev) => (prev === filteredGallery.length - 1 ? 0 : prev! + 1));
  };

  return (
    <div>
      {/* Category filter buttons bar */}
      <div className="flex flex-wrap justify-center items-center gap-2 mb-8">
        {tags.map((tag) => (
          <button
            key={tag.value}
            onClick={() => setSelectedTag(tag.value)}
            className={`px-4 py-2 rounded-full text-xs font-semibold uppercase tracking-wider transition-all duration-300 pointer cursor-pointer ${
              selectedTag === tag.value
                ? "bg-brand-orange text-brand-white shadow-[0_4px_15px_rgba(253,94,18,0.3)] scale-105"
                : "bg-brand-dark-light hover:bg-brand-green/10 border border-brand-white/5 text-brand-white/75"
            }`}
          >
            {tag.label}
          </button>
        ))}
      </div>

      {/* Grid gallery */}
      <motion.div 
        layout
        className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4"
      >
        <AnimatePresence mode="popLayout">
          {filteredGallery.map((item, index) => {
            // Find its structural index inside filtered lists
            return (
              <motion.div
                layout
                key={item.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                whileHover={{ y: -4 }}
                onClick={() => setLightboxIndex(index)}
                className="group relative h-64 rounded-xl overflow-hidden bg-brand-dark-light border border-brand-white/5 shadow-md cursor-pointer glow-green-hover"
              >
                <img
                  src={item.image}
                  alt={item.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
                />
                
                {/* Visual hovering card elements */}
                <div className="absolute inset-0 bg-gradient-to-t from-brand-dark via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4">
                  <div className="flex justify-between items-end">
                    <div>
                      <span className="text-[9px] uppercase font-mono tracking-widest text-brand-orange font-bold">
                        Tag: {item.tag}
                      </span>
                      <h4 className="text-sm font-display font-extrabold text-brand-white uppercase tracking-wide leading-tight mt-0.5">
                        {item.title}
                      </h4>
                      <p className="text-[10px] text-brand-white/70 line-clamp-1 mt-1 font-light leading-snug">
                        {item.description}
                      </p>
                    </div>
                    <div className="p-2 rounded-lg bg-brand-orange/80 text-brand-white border border-brand-white/10 shrink-0">
                      <Maximize2 className="w-3.5 h-3.5" />
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </motion.div>

      {/* Full immersive lightbox overlays slider */}
      <AnimatePresence>
        {lightboxIndex !== null && (
          <div className="fixed inset-0 z-50 flex flex-col justify-center items-center p-4 md:p-10">
            {/* Background screen shadow */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setLightboxIndex(null)}
              className="absolute inset-0 bg-brand-dark/98"
            />

            {/* Lightbox content area */}
            <div className="relative max-w-5xl w-full flex flex-col items-center">
              {/* Top info and controllers */}
              <div className="absolute -top-12 left-0 right-0 flex justify-between items-center text-brand-white z-20 px-4">
                <span className="text-xs font-mono text-brand-white/70 uppercase">
                  Foto {lightboxIndex + 1} dari {filteredGallery.length}
                </span>
                <button
                  onClick={() => setLightboxIndex(null)}
                  className="p-2 rounded-full bg-brand-dark-light/80 hover:bg-brand-orange text-brand-white transition-colors cursor-pointer border border-brand-white/10"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Slider image section */}
              <div className="relative w-full aspect-video md:max-h-[70vh] rounded-2xl overflow-hidden border border-brand-green/20 shadow-2xl">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={filteredGallery[lightboxIndex].id}
                    src={filteredGallery[lightboxIndex].image}
                    alt={filteredGallery[lightboxIndex].title}
                    referrerPolicy="no-referrer"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.3 }}
                    className="w-full h-full object-contain bg-brand-dark-light"
                  />
                </AnimatePresence>

                {/* Left controls */}
                <button
                  onClick={showPrev}
                  className="absolute left-4 top-1/2 -translate-y-1/2 p-3 rounded-full bg-brand-dark-light/60 hover:bg-brand-orange text-brand-white border border-brand-white/15 cursor-pointer backdrop-blur transition-all active:scale-95"
                  aria-label="Previous Image"
                >
                  <ChevronLeft className="w-6 h-6" />
                </button>

                {/* Right controls */}
                <button
                  onClick={showNext}
                  className="absolute right-4 top-1/2 -translate-y-1/2 p-3 rounded-full bg-brand-dark-light/60 hover:bg-brand-orange text-brand-white border border-brand-white/15 cursor-pointer backdrop-blur transition-all active:scale-95"
                  aria-label="Next Image"
                >
                  <ChevronRight className="w-6 h-6" />
                </button>
              </div>

              {/* Bottom text descriptions panel */}
              <motion.div 
                key={filteredGallery[lightboxIndex].id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="w-full text-center mt-4 max-w-2xl px-4"
              >
                <span className="text-[10px] bg-brand-orange/15 border border-brand-orange/30 text-brand-orange-light font-bold py-0.5 px-3 rounded-full uppercase tracking-widest leading-none">
                  Kategori {filteredGallery[lightboxIndex].tag}
                </span>
                <h4 className="text-lg font-display font-extrabold text-brand-white uppercase mt-2 tracking-widest">
                  {filteredGallery[lightboxIndex].title}
                </h4>
                <p className="text-xs text-brand-white/70 font-light mt-1 max-w-xl mx-auto leading-relaxed">
                  {filteredGallery[lightboxIndex].description}
                </p>
              </motion.div>
            </div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
