import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Sparkles, Mountain, Zap } from "lucide-react";

interface LoaderProps {
  onComplete: () => void;
}

export default function Loader({ onComplete }: LoaderProps) {
  const [progress, setProgress] = useState(0);
  const [showButton, setShowButton] = useState(false);

  useEffect(() => {
    const duration = 2400; // 2.4 seconds loading
    const intervalTime = 30;
    const step = 100 / (duration / intervalTime);

    const timer = setInterval(() => {
      setProgress((prev) => {
        const next = prev + step;
        if (next >= 100) {
          clearInterval(timer);
          setShowButton(true);
          return 100;
        }
        return next;
      });
    }, intervalTime);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-brand-dark overflow-hidden">
      {/* Background Cinematic Atmosphere */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(45,92,33,0.15)_0%,transparent_70%)]" />
      
      {/* Dynamic particles */}
      <div className="absolute inset-0 pointer-events-none opacity-45">
        <div className="absolute top-1/4 left-1/4 w-1 h-1 bg-brand-orange rounded-full animate-ping [animation-duration:3s]" />
        <div className="absolute top-2/3 right-1/3 w-1.5 h-1.5 bg-brand-green-accent rounded-full animate-ping [animation-duration:4s]" />
        <div className="absolute top-1/3 right-1/4 w-1 h-1 bg-brand-white rounded-full animate-ping [animation-duration:2.5s]" />
      </div>

      <div className="relative z-10 flex flex-col items-center text-center max-w-lg px-6">
        {/* Animated Brand Logo Mark */}
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="mb-6 flex p-4 rounded-full bg-brand-dark-light/80 border border-brand-green/30 shadow-[0_0_15px_rgba(45,92,33,0.2)]"
        >
          <div className="relative">
            <Mountain className="w-12 h-12 text-brand-green-accent animate-pulse" />
            <Zap className="w-6 h-6 text-brand-orange absolute -bottom-1 -right-1" />
          </div>
        </motion.div>

        {/* Title */}
        <motion.h1
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.8 }}
          className="text-3xl md:text-4xl font-display font-extrabold tracking-wider text-brand-white"
        >
          SAVANA <span className="text-brand-orange">ATV</span>
        </motion.h1>
        
        <motion.p
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 0.7 }}
          transition={{ delay: 0.4, duration: 0.8 }}
          className="text-xs tracking-widest uppercase text-brand-green-accent font-medium mt-1 mb-10"
        >
          Magelang Offroad Adventure
        </motion.p>

        {/* Loading Progress Bar & Counters */}
        <div className="w-64 md:w-80 flex flex-col items-center">
          <AnimatePresence mode="wait">
            {!showButton ? (
              <motion.div
                key="loading-percentage"
                initial={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="w-full"
              >
                {/* Visual Bar */}
                <div className="h-[3px] w-full bg-brand-dark-light rounded-full overflow-hidden border border-brand-white/5">
                  <motion.div
                    className="h-full bg-gradient-to-r from-brand-green-light via-brand-green-accent to-brand-orange-light"
                    style={{ width: `${progress}%` }}
                  />
                </div>
                
                {/* Bottom stats */}
                <div className="flex justify-between items-center text-[10px] text-brand-white/40 font-mono mt-3">
                  <span className="tracking-widest capitalize">Menghubungkan Mesin...</span>
                  <span>{Math.round(progress)}%</span>
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="start-trigger"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="flex flex-col items-center"
              >
                <button
                  id="btn-loader-start"
                  onClick={onComplete}
                  className="px-8 py-3 rounded-full bg-gradient-to-r from-brand-green-light to-brand-orange text-brand-white font-display font-bold text-sm tracking-widest uppercase shadow-[0_4px_20px_rgba(253,94,18,0.4)] hover:brightness-110 active:scale-95 transition-all outline-none border border-brand-white/10 flex items-center gap-2 cursor-pointer duration-300"
                >
                  <Sparkles className="w-4 h-4 text-brand-white" />
                  Gas Terobos Rintangan!
                </button>
                <span className="text-[10px] text-brand-white/50 tracking-wide mt-3 uppercase animate-pulse">
                  Klik untuk memulai petualangan
                </span>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Decorative Forest Silhouette at the very bottom */}
      <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-brand-dark to-transparent opacity-80 pointer-events-none">
        <div className="absolute bottom-0 w-full h-8 bg-brand-dark" />
      </div>
    </div>
  );
}
