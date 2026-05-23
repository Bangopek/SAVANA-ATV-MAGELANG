import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Clock, Users, Sparkles, X, ChevronRight, Flame, Heart } from "lucide-react";
import { Track } from "../types";
import { SOCIAL_LINKS } from "../data";

interface TrackCardProps {
  key?: string;
  track: Track;
}

export default function TrackCard({ track }: TrackCardProps) {
  const [isOpen, setIsOpen] = useState(false);

  // Difficulty color mapper
  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case "Mudah":
        return "bg-green-500/10 text-green-400 border border-green-500/20";
      case "Sedang":
        return "bg-blue-500/10 text-blue-400 border border-blue-500/20";
      case "Menantang":
        return "bg-brand-orange/10 text-brand-orange-light border border-brand-orange/20";
      case "Ekstrem":
        return "bg-red-500/10 text-red-400 border border-red-500/30 animate-pulse";
      default:
        return "bg-brand-white/10 text-brand-white border border-brand-white/10";
    }
  };

  return (
    <>
      {/* Primary interactive card wrapper */}
      <motion.div
        whileHover={{ y: -8, scale: 1.01 }}
        transition={{ type: "spring", stiffness: 300, damping: 20 }}
        onClick={() => setIsOpen(true)}
        className="group relative flex flex-col h-full rounded-2xl overflow-hidden bg-brand-dark-light border border-brand-white/5 glow-green-hover shadow-lg cursor-pointer"
      >
        {/* Track Image Area */}
        <div className="relative h-56 xl:h-64 overflow-hidden">
          {/* Zoom on hover */}
          <img
            src={track.image}
            alt={track.name}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
          />
          {/* Overlay gradient */}
          <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/95 via-brand-dark/30 to-transparent" />

          {/* Top category difficulty badging */}
          <div className="absolute top-4 left-4 flex gap-1.5 flex-wrap">
            <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${getDifficultyColor(track.difficulty)}`}>
              Trek {track.difficulty}
            </span>
            <span className="px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-brand-dark/80 text-brand-white border border-brand-white/5 blur-glass">
              ★ {track.thrillLevel + 1}/5 Seru
            </span>
          </div>
        </div>

        {/* Card Content parameters */}
        <div className="p-5 flex-grow flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-lg font-display font-extrabold text-brand-white uppercase tracking-wide group-hover:text-brand-orange transition-colors">
                {track.name}
              </h3>
              <div className="flex gap-0.5">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Flame
                    key={i}
                    className={`w-4.5 h-4.5 ${
                      i < track.thrillLevel 
                        ? "text-brand-orange fill-brand-orange drop-shadow-[0_0_3px_rgba(253,94,18,0.5)]" 
                        : "text-brand-white/10"
                    }`}
                  />
                ))}
              </div>
            </div>

            <p className="text-xs text-brand-white/70 line-clamp-3 mb-4 leading-relaxed font-sans font-light">
              {track.description}
            </p>
          </div>

          <div>
            {/* Split specifications */}
            <div className="grid grid-cols-2 gap-2 py-3 border-y border-brand-white/5 text-[11px] text-brand-white/60 mb-4 font-mono">
              <div className="flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5 text-brand-green-accent" />
                <span>⏱ {track.duration}</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Users className="w-3.5 h-3.5 text-brand-orange" />
                <span className="truncate" title={track.bestFor}>{track.difficulty === "Mudah" ? "Keluarga" : "Petualang"}</span>
              </div>
            </div>

            {/* Simulated CTA button inside Card */}
            <div className="flex items-center justify-between text-xs font-bold tracking-widest uppercase text-brand-green-accent group-hover:text-brand-orange transition-colors duration-300">
              <span>Detail Selengkapnya</span>
              <ChevronRight className="w-4 h-4 transform group-hover:translate-x-1.5 transition-transform duration-300" />
            </div>
          </div>
        </div>
      </motion.div>

      {/* Extended Details Dialog Pop-up (Lightbox modal modal-mode) */}
      <AnimatePresence>
        {isOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Background Backdrop filter */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="absolute inset-0 bg-brand-dark/95 backdrop-blur-sm"
            />

            {/* Card Content container scrollable */}
            <motion.div
              initial={{ scale: 0.95, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 20 }}
              transition={{ type: "spring", duration: 0.5 }}
              className="relative w-full max-w-2xl bg-brand-dark-light border border-brand-green-accent/20 rounded-2xl overflow-hidden shadow-[0_10px_50px_rgba(45,92,33,0.3)] z-10 max-h-[90vh] overflow-y-auto"
            >
              {/* Close Button Trigger */}
              <button
                onClick={() => setIsOpen(false)}
                className="absolute top-4 right-4 z-20 p-2 rounded-full bg-brand-dark/80 text-brand-white border border-brand-white/10 hover:bg-brand-orange hover:text-brand-white transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>

              {/* Large Image Header */}
              <div className="relative h-64 md:h-72 overflow-hidden">
                <img
                  src={track.image}
                  alt={track.name}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-dark-light via-transparent to-transparent" />
                
                {/* Visual badges */}
                <div className="absolute bottom-4 left-6 flex items-center gap-2">
                  <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${getDifficultyColor(track.difficulty)}`}>
                    Medan {track.difficulty}
                  </span>
                  <span className="px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-brand-dark-light border border-brand-green/30 text-brand-green-accent">
                    Estimasi: {track.duration}
                  </span>
                </div>
              </div>

              {/* Modal Details Section */}
              <div className="p-6 md:p-8">
                <div className="flex items-center justify-between border-b border-brand-white/5 pb-4 mb-4">
                  <div>
                    <span className="text-[10px] uppercase font-mono tracking-widest text-brand-orange font-bold">SAVANA ATV TRACK PREVIEW</span>
                    <h3 className="text-xl md:text-2xl font-display font-extrabold text-brand-white uppercase tracking-wider mt-1">
                      {track.name}
                    </h3>
                  </div>
                  <div className="flex flex-col items-end">
                    <span className="text-[10px] text-brand-white/40 uppercase mb-1">Rasio Adrenalin</span>
                    <div className="flex gap-0.5">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Flame
                          key={i}
                          className={`w-4 h-4 ${
                            i < track.thrillLevel 
                              ? "text-brand-orange fill-brand-orange drop-shadow-[0_0_2px_rgba(253,94,18,0.4)]" 
                              : "text-brand-white/15"
                          }`}
                        />
                      ))}
                    </div>
                  </div>
                </div>

                {/* Narrative description */}
                <div className="space-y-4">
                  <p className="text-xs sm:text-sm text-brand-white/80 leading-relaxed font-light">
                    {track.description}
                  </p>

                  <div className="bg-brand-dark/50 border border-brand-green/15 rounded-xl p-4 mt-6">
                    <h4 className="text-xs font-bold text-brand-white tracking-wider flex items-center gap-1.5 uppercase mb-2">
                      <Sparkles className="w-3.5 h-3.5 text-brand-green-accent" />
                      Rekomendasi Pengunjung
                    </h4>
                    <p className="text-xs text-brand-white/70 leading-relaxed font-mono">
                      {track.bestFor}
                    </p>
                  </div>

                  {/* Highlights Bulleting */}
                  <div className="pt-4">
                    <h4 className="text-xs font-bold text-brand-orange tracking-wider uppercase mb-3">
                      Highlight Jalur Track
                    </h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {track.highlights.map((hlt, idx) => (
                        <div key={idx} className="flex items-center gap-2 text-xs text-brand-white/80">
                          <div className="w-1.5 h-1.5 rounded-full bg-brand-orange" />
                          <span>{hlt}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Operational Warnings */}
                  <div className="pt-4 border-t border-brand-white/5 flex flex-col md:flex-row gap-4 justify-between items-start md:items-center text-[11px] text-brand-white/50">
                    <div className="flex items-center gap-1.5">
                      <Heart className="w-3.5 h-3.5 text-red-500 animate-pulse fill-red-500/20" />
                      <span>Gratis Foto & Video Dokumentasi</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <span>✓ Safety Equipment Termasuk</span>
                    </div>
                  </div>
                </div>

                {/* Footer Modal Action to close or jump straight to reservation */}
                <div className="mt-8 pt-6 border-t border-brand-white/5 flex justify-end gap-3">
                  <button
                    onClick={() => setIsOpen(false)}
                    className="px-4 py-2 rounded-lg bg-brand-dark hover:bg-brand-white/5 text-xs text-brand-white font-semibold transition-colors cursor-pointer border border-brand-white/5"
                  >
                    Tutup Preview
                  </button>
                  <a
                    href={`${SOCIAL_LINKS.whatsapp}?text=Halo%20Savana%20ATV%20Magelang%2C%20saya%20tertarik%20dengan%20trek%20${encodeURIComponent(track.name)}.%20Saya%20ingin%20reservasi%20petualangan%20ini...`}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => setIsOpen(false)}
                    className="px-6 py-2 rounded-lg bg-brand-orange hover:bg-brand-orange-light text-xs text-brand-white font-extrabold tracking-widest uppercase shadow-md hover:scale-[1.02] active:scale-[0.98] transition-all cursor-pointer border border-brand-white/10 flex items-center justify-center text-center"
                  >
                    Booking via WhatsApp
                  </a>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
