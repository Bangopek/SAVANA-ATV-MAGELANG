import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Menu, X, Compass, Calendar, ChevronRight } from "lucide-react";
import { SOCIAL_LINKS } from "../data";

interface NavbarProps {
  onScrollToSection: (sectionId: string) => void;
}

export default function Navbar({ onScrollToSection }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      // Change opacity after 50px
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }

      // Compute scroll progress indicator
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (totalHeight > 0) {
        const progress = (window.scrollY / totalHeight) * 100;
        setScrollProgress(progress);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { title: "Tentang", id: "about" },
    { title: "Trek ATV", id: "tracks" },
    { title: "Fasilitas", id: "facilities" },
    { title: "Keunggulan", id: "advantages" },
    { title: "Galeri", id: "gallery" },
    { title: "FAQ", id: "faq" },
  ];

  return (
    <>
      {/* Scroll Progress Indicator Line */}
      <div className="fixed top-0 left-0 right-0 h-[3px] bg-brand-dark z-50 overflow-hidden">
        <div 
          className="h-full bg-gradient-to-r from-brand-green-accent via-brand-orange to-brand-orange-light transition-all duration-75"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      <motion.nav
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6 }}
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          isScrolled 
            ? "py-3 bg-brand-dark/90 border-b border-brand-green/20 shadow-[0_4px_30px_rgba(0,0,0,0.5)] shadow-brand-dark blur-glass" 
            : "py-5 bg-gradient-to-b from-brand-dark/80 to-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center">
            {/* Brand Logo & Title */}
            <div 
              onClick={() => onScrollToSection("hero")}
              className="flex items-center gap-2 cursor-pointer group"
            >
              <div className="flex p-0.5 rounded-lg bg-brand-green-light border border-brand-green-accent/30 shadow-[0_0_10px_rgba(45,92,33,0.3)] group-hover:bg-brand-orange transition-all duration-300 overflow-hidden">
                <img 
                  src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTVU8SuXSvq-CY9kXGHNluYEka4IF2BtbGZcQ&s" 
                  alt="Savana ATV logo" 
                  className="w-7 h-7 object-cover rounded-md" 
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="flex flex-col">
                <span className="font-display font-extrabold text-sm sm:text-base tracking-widest text-brand-white uppercase leading-none">
                  SAVANA <span className="text-brand-orange">ATV</span>
                </span>
                <span className="text-[9px] tracking-wider text-brand-green-accent uppercase font-mono font-bold leading-none mt-0.5">
                  Magelang Adventure
                </span>
              </div>
            </div>

            {/* Desktop Navigation Link Items */}
            <div className="hidden lg:flex items-center gap-7">
              {navLinks.map((link) => (
                <button
                  key={link.id}
                  onClick={() => onScrollToSection(link.id)}
                  className="relative text-xs font-semibold tracking-wider text-brand-white/70 hover:text-brand-orange transition-colors duration-300 uppercase cursor-pointer group py-1"
                >
                  {link.title}
                  <span className="absolute bottom-0 left-0 w-0 h-[2px] bg-brand-orange transition-all duration-300 group-hover:w-full" />
                </button>
              ))}
            </div>

            {/* CTA action Button for booking */}
            <div className="hidden sm:flex items-center gap-3">
              <button
                id="header-btn-booking"
                onClick={() => window.open(`${SOCIAL_LINKS.whatsapp}?text=Halo%20Savana%20ATV%20Magelang%2C%20saya%20ingin%20melakukan%20reservasi%20petualangan%20ATV...`, "_blank", "noopener,noreferrer")}
                className="px-5 py-2 rounded-full bg-brand-orange text-brand-white text-xs font-display font-bold tracking-widest uppercase shadow-[0_4px_15px_rgba(253,94,18,0.25)] hover:bg-brand-orange-light glow-orange-hover outline-none hover:scale-105 active:scale-95 transition-all cursor-pointer border border-brand-white/10 flex items-center gap-1.5"
              >
                <Calendar className="w-3.5 h-3.5" />
                Booking
              </button>
            </div>

            {/* Mobile/Tablet Menu Toggle Hamburger */}
            <div className="flex lg:hidden items-center gap-2">
              <button
                onClick={() => window.open(`${SOCIAL_LINKS.whatsapp}?text=Halo%20Savana%20ATV%20Magelang%2C%20saya%20ingin%20melakukan%20reservasi%20petualangan%20ATV...`, "_blank", "noopener,noreferrer")}
                className="sm:hidden px-3 py-1.5 rounded-full bg-brand-orange text-brand-white text-[10px] font-display font-extrabold tracking-widest uppercase shadow-md flex items-center gap-1 cursor-pointer"
              >
                Booking
              </button>
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="p-2 rounded-lg bg-brand-dark-light border border-brand-green/20 text-brand-white hover:bg-brand-green/10 transition-colors focus:outline-none cursor-pointer"
                aria-label="Toggle menu"
              >
                {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation Drawer / Slide-down Panel */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
              className="lg:hidden w-full bg-brand-dark-light/98 border-b border-brand-green/20 px-4 pt-2 pb-6 absolute top-full left-0 shadow-[0_10px_35px_rgba(0,0,0,0.8)] overflow-hidden"
            >
              <div className="flex flex-col gap-1.5 py-2">
                {navLinks.map((link) => (
                  <button
                    key={link.id}
                    onClick={() => {
                      setMobileMenuOpen(false);
                      // Slight delay to allow panel trigger close smoother
                      setTimeout(() => onScrollToSection(link.id), 100);
                    }}
                    className="flex items-center justify-between text-left text-xs sm:text-sm font-semibold tracking-wider text-brand-white/80 hover:text-brand-orange py-2.5 px-3 rounded-lg hover:bg-brand-green/5 transition-all text-left uppercase cursor-pointer"
                  >
                    <span>{link.title}</span>
                    <ChevronRight className="w-4 h-4 text-brand-green-accent" />
                  </button>
                ))}
                
                {/* Full Width CTAs inside Drawer */}
                <div className="grid grid-cols-2 gap-3 mt-4 pt-4 border-t border-brand-white/5 px-2">
                  <button
                    onClick={() => {
                      setMobileMenuOpen(false);
                      window.open(`${SOCIAL_LINKS.whatsapp}?text=Halo%20Savana%20ATV%20Magelang%2C%20saya%20ingin%20melakukan%20reservasi%20petualangan%20ATV...`, "_blank", "noopener,noreferrer");
                    }}
                    className="py-3 rounded-lg bg-brand-orange text-brand-white text-xs font-display font-bold text-center uppercase tracking-widest cursor-pointer hover:bg-brand-orange-light shadow-md"
                  >
                    Booking
                  </button>
                  <button
                    onClick={() => {
                      setMobileMenuOpen(false);
                      window.open(SOCIAL_LINKS.instagram, "_blank", "noopener,noreferrer");
                    }}
                    className="py-3 rounded-lg bg-brand-dark border border-brand-green-accent/30 text-brand-white text-xs font-display font-bold text-center uppercase tracking-widest cursor-pointer hover:bg-brand-green/10"
                  >
                    Instagram
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>
    </>
  );
}
