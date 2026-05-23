import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ChevronDown, HelpCircle } from "lucide-react";
import { FAQ_ITEMS } from "../data";

export default function FaqSection() {
  const [openId, setOpenId] = useState<string | null>("faq-1"); // Open first FAQ by default

  const toggleFAQ = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <div className="max-w-3xl mx-auto space-y-4">
      {FAQ_ITEMS.map((item, idx) => {
        const isOpen = openId === item.id;
        return (
          <div
            key={item.id}
            className={`rounded-xl border transition-all overflow-hidden ${
              isOpen 
                ? "bg-brand-green/10 border-brand-green-accent/30 shadow-[0_4px_20px_rgba(106,168,87,0.05)]" 
                : "bg-brand-dark-light border-brand-white/5 hover:border-brand-white/10"
            }`}
          >
            {/* Header / Click trigger */}
            <dt>
              <button
                type="button"
                onClick={() => toggleFAQ(item.id)}
                className="w-full flex justify-between items-center p-5 text-left text-brand-white font-semibold text-xs sm:text-sm tracking-wide hover:text-brand-orange-light focus:outline-none cursor-pointer duration-300"
                aria-expanded={isOpen}
              >
                <div className="flex items-start gap-3.5 pr-4">
                  <HelpCircle className={`w-5 h-5 mt-0.5 shrink-0 transition-colors ${
                    isOpen ? "text-brand-orange" : "text-brand-white/40"
                  }`} />
                  <span className="font-display font-bold leading-relaxed">{item.question}</span>
                </div>
                
                {/* Visual arrow toggle element */}
                <div className={`p-1.5 rounded-lg border transition-all shrink-0 ${
                  isOpen 
                    ? "bg-brand-orange/20 border-brand-orange text-brand-orange rotate-180" 
                    : "bg-brand-dark border-brand-white/10 text-brand-white/40"
                }`}>
                  <ChevronDown className="w-4 h-4" />
                </div>
              </button>
            </dt>

            {/* Content panel */}
            <AnimatePresence initial={false}>
              {isOpen && (
                <dd>
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: "easeInOut" }}
                  >
                    <div className="px-5 pb-5 pt-1 border-t border-brand-white/5 text-xs text-brand-white/80 leading-relaxed font-sans font-light">
                      {item.answer}
                    </div>
                  </motion.div>
                </dd>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
