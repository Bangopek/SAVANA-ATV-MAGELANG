import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { MessageSquare, X, Compass, Calendar, Phone, Globe } from "lucide-react";
import { SOCIAL_LINKS } from "../data";

export default function FloatingCTA() {
  const [isOpen, setIsOpen] = useState(false);
  const [shouldPulse, setShouldPulse] = useState(true);

  // Stop aggressive pulse after user interacts
  const handleToggle = () => {
    setIsOpen(!isOpen);
    setShouldPulse(false);
  };

  return (
    <div className="fixed bottom-6 right-6 z-40 flex flex-col items-end">
      {/* Expanded Quick Options list */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 15, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 15, scale: 0.9 }}
            transition={{ duration: 0.3, type: "spring", stiffness: 300, damping: 25 }}
            className="mb-3 w-64 rounded-2xl bg-brand-dark-light/95 border border-brand-green/30 p-4 shadow-[0_10px_35px_rgba(0,0,0,0.8)] blur-glass flex flex-col gap-2.5"
          >
            {/* Widget header title */}
            <div className="border-b border-brand-white/5 pb-2 mb-1">
              <span className="text-[10px] font-mono tracking-widest text-brand-orange uppercase font-bold">Respon Kilat Admin</span>
              <h4 className="text-xs font-display font-black text-brand-white uppercase mt-0.5">Reservasi Mudah Sedia</h4>
              <p className="text-[9px] text-brand-white/50 leading-tight mt-0.5">Silahkan klik jalur kontak yang nyaman bagi Anda:</p>
            </div>

            {/* Link 1: WhatsApp Reservasi */}
            <a
              href={`${SOCIAL_LINKS.whatsapp}?text=Halo%20Savana%20ATV%20Magelang%2C%20saya%20ingin%20tanya%20mengenai%20info%20paket%20dan%20kuota%20booking%20terbaru...`}
              target="_blank"
              referrerPolicy="no-referrer"
              rel="noopener noreferrer"
              className="flex items-center gap-3 p-2.5 rounded-xl bg-brand-green-light/20 hover:bg-brand-green-light/45 border border-brand-green-accent/20 hover:border-brand-green-accent/50 text-brand-white transition-all text-xs"
            >
              <div className="p-1.5 rounded-lg bg-green-500 text-brand-white">
                <MessageSquare className="w-3.5 h-3.5 fill-current" />
              </div>
              <div>
                <span className="font-bold leading-none block font-display">Chat WhatsApp</span>
                <span className="text-[9px] text-brand-white/60 leading-none block mt-0.5">CS Fast Response (07.00 - 17.00)</span>
              </div>
            </a>

            {/* Link 2: Instagram Direct Message */}
            <a
              href={SOCIAL_LINKS.instagram}
              target="_blank"
              referrerPolicy="no-referrer"
              rel="noopener noreferrer"
              className="flex items-center gap-3 p-2.5 rounded-xl bg-purple-500/10 hover:bg-purple-500/25 border border-purple-500/20 hover:border-purple-500/40 text-brand-white transition-all text-xs opacity-90 hover:opacity-100"
            >
              <div className="p-1.5 rounded-lg bg-gradient-to-tr from-yellow-500 via-pink-500 to-purple-600 text-brand-white">
                <Globe className="w-3.5 h-3.5" />
              </div>
              <div>
                <span className="font-bold leading-none block font-display">Tanya Instagram DM</span>
                <span className="text-[9px] text-brand-white/60 leading-none block mt-0.5">@savanaatv_magelang</span>
              </div>
            </a>

            {/* Link 3: TikTok Video Portfolio */}
            <a
              href={SOCIAL_LINKS.tiktok}
              target="_blank"
              referrerPolicy="no-referrer"
              rel="noopener noreferrer"
              className="flex items-center gap-3 p-2.5 rounded-xl bg-brand-dark/40 hover:bg-brand-dark/70 border border-brand-white/5 text-brand-white transition-all text-xs opacity-95"
            >
              <div className="p-1.5 rounded-lg bg-red-500/20 text-brand-white border border-red-500/40 flex items-center justify-center font-bold text-[9px] w-6.5 h-6.5">
                🎵
              </div>
              <div>
                <span className="font-bold leading-none block font-display">Cek Video TikTok</span>
                <span className="text-[9px] text-brand-white/60 leading-none block mt-0.5">@atv savana - Video trek asli</span>
              </div>
            </a>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Action Trigger Button Circle */}
      <motion.button
        id="floating-cta-button"
        onClick={handleToggle}
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.92 }}
        className={`p-4 rounded-full text-brand-white shadow-[0_8px_30px_rgba(253,94,18,0.4)] cursor-pointer outline-none relative transition-all border border-brand-white/10 ${
          isOpen 
            ? "bg-brand-orange hover:bg-brand-orange-light rotate-90"
            : `bg-brand-orange hover:bg-brand-orange-light ${
                shouldPulse ? "animate-bounce" : ""
              }`
        }`}
        aria-label="Open Reservation Center"
      >
        {/* Pulsing glow ring when closed */}
        {!isOpen && shouldPulse && (
          <span className="absolute inset-0 rounded-full bg-brand-orange-light opacity-50 animate-ping" />
        )}
        
        {isOpen ? (
          <X className="w-6 h-6" />
        ) : (
          <MessageSquare className="w-6 h-6 fill-current" />
        )}
      </motion.button>
    </div>
  );
}
