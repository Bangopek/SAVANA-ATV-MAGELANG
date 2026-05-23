import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import * as Icons from "lucide-react";

// Component imports
import Loader from "./components/Loader";
import Navbar from "./components/Navbar";
import TrackCard from "./components/TrackCard";
import GalleryLightbox from "./components/GalleryLightbox";
import FaqSection from "./components/FaqSection";
import FloatingCTA from "./components/FloatingCTA";

// Static Data imports
import { 
  TRACKS, 
  FACILITIES, 
  ADVANTAGES, 
  TESTIMONIALS, 
  SOCIAL_LINKS 
} from "./data";

// Helper function to dynamically render Lucide icons by name string
function RenderIcon({ name, className }: { name: string; className?: string }) {
  const IconComponent = (Icons as any)[name];
  if (!IconComponent) return <Icons.Compass className={className} />;
  return <IconComponent className={className} />;
}

export default function App() {
  const [isLoading, setIsLoading] = useState(true);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      // Offset navbar height
      const offset = 80;
      const elementPosition = element.getBoundingClientRect().top + window.scrollY;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
    }
  };

  return (
    <div className="bg-brand-dark min-h-screen text-brand-white selection:bg-brand-orange selection:text-brand-white">
      {/* 1. Cinematic Premium Loading Screen */}
      <AnimatePresence>
        {isLoading && (
          <Loader onComplete={() => setIsLoading(false)} />
        )}
      </AnimatePresence>

      {/* Main Page Content */}
      {!isLoading && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="relative flex flex-col"
        >
          {/* 2. Responsive Floating Navigation */}
          <Navbar onScrollToSection={scrollToSection} />

          {/* 3. Immersive HERO SECTION */}
          <header id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16">
            {/* Background Image with referral policy constraint */}
            <div className="absolute inset-0 z-0">
              <img
                src="https://kabarhandayani.com/wp-content/uploads/2024/12/IMG_7028-scaled.jpg"
                alt="Savana ATV Magelang Hero Campaign"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
              {/* Complex overlay gradients for atmospheric effect and contrast */}
              <div className="absolute inset-0 bg-gradient-to-r from-brand-dark via-brand-dark/70 to-transparent" />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-dark via-transparent to-brand-dark/40" />
            </div>

            {/* Content Card layout */}
            <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-20 text-left">
              <div className="max-w-2xl lg:max-w-3xl space-y-6">
                {/* Floating Badge */}
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.2, duration: 0.6 }}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-brand-green/80 text-brand-green-accent text-[9px] font-mono tracking-widest uppercase border border-brand-green-accent/30 shadow-[0_4px_15px_rgba(45,92,33,0.3)] blur-glass"
                >
                  <Icons.Compass className="w-3.5 h-3.5 text-brand-orange animate-spin [animation-duration:10s]" />
                  <span>Hidden Gem Wisata Magelang, Jawa Tengah</span>
                </motion.div>

                {/* Hero Headlines (Dua Tagline dari User) */}
                <div className="space-y-2">
                  <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4, duration: 0.7 }}
                    className="text-base sm:text-lg md:text-xl font-mono text-brand-orange-light tracking-widest uppercase font-extrabold"
                  >
                    “Magelang Punya Wisata Tersembunyi”
                  </motion.h2>
                  <motion.h1
                    initial={{ opacity: 0, y: 25 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5, duration: 0.8 }}
                    className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-display font-black tracking-tight text-brand-white uppercase leading-[1.05]"
                  >
                    JELAJAHI MAGELANG <br className="hidden sm:inline" />
                    BERSAMA <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-orange to-brand-orange-light">SAVANA ATV</span>
                  </motion.h1>
                </div>

                {/* Subheadline */}
                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.7, duration: 0.8 }}
                  className="text-xs sm:text-sm md:text-base text-brand-white/85 leading-relaxed font-sans max-w-xl font-light"
                >
                  Sensasi adventure ATV terbaik di Magelang dengan track sawah, hutan, sungai, dan jalur santai yang cocok untuk semua kalangan. Rasakan ketenangan pedesaan Magelang yang menantang!
                </motion.p>

                {/* Action Buttons */}
                <motion.div
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.9, duration: 0.6 }}
                  className="flex flex-wrap gap-4 pt-4"
                >
                  <button
                    onClick={() => window.open(`${SOCIAL_LINKS.whatsapp}?text=Halo%20Savana%20ATV%20Magelang%2C%20saya%20ingin%20booking%20wisata%20petualangan%20ATV...`, "_blank", "noopener,noreferrer")}
                    className="px-6 py-3.5 rounded-xl bg-brand-orange hover:bg-brand-orange-light text-brand-white font-display font-extrabold text-xs tracking-wider uppercase transition-all shadow-[0_5px_25px_rgba(253,94,18,0.45)] cursor-pointer hover:scale-105 active:scale-95 border border-brand-white/10 flex items-center gap-2"
                  >
                    <Icons.CalendarRange className="w-4 h-4 text-brand-white" />
                    Booking Sekarang
                  </button>
                  <button
                    onClick={() => scrollToSection("tracks")}
                    className="px-6 py-3.5 rounded-xl bg-brand-dark-light/90 hover:bg-brand-green/20 text-brand-white font-display font-bold text-xs tracking-wider uppercase transition-all border border-brand-green-accent/30 cursor-pointer hover:scale-105 active:scale-95 flex items-center gap-2 blur-glass"
                  >
                    <Icons.Compass className="w-4 h-4 text-brand-green-accent" />
                    Lihat Track
                  </button>
                  <a
                    href={SOCIAL_LINKS.whatsapp}
                    target="_blank"
                    referrerPolicy="no-referrer"
                    rel="noopener noreferrer"
                    className="px-6 py-3.5 rounded-xl bg-brand-green-light hover:bg-brand-green-light/80 text-brand-white font-display font-bold text-xs tracking-wider uppercase transition-all cursor-pointer hover:scale-105 active:scale-95 flex items-center gap-1.5"
                  >
                    <Icons.Phone className="w-4 h-4 text-brand-white" />
                    Hubungi Admin
                  </a>
                </motion.div>
                
                {/* Instant pricing promo text */}
                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 0.8 }}
                  transition={{ delay: 1.1, duration: 0.6 }}
                  className="text-[10px] md:text-xs text-brand-white/60 font-mono italic"
                >
                  🌿 “Mulai dari 100 ribuan, rasakan sensasi ATV paling seru di Magelang.”
                </motion.p>
              </div>
            </div>

            {/* Bottom Section features overlay */}
            <div className="absolute bottom-0 left-0 right-0 h-28 bg-gradient-to-t from-brand-dark to-transparent z-10 pointer-events-none" />
            
            {/* Scroll indicator anchor */}
            <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 hidden md:flex flex-col items-center gap-2 cursor-pointer opacity-70 hover:opacity-100 transition-opacity" onClick={() => scrollToSection("about")}>
              <span className="text-[9px] uppercase font-mono tracking-widest text-brand-white/55">Scroll ke Bawah</span>
              <motion.div
                animate={{ y: [0, 6, 0] }}
                transition={{ repeat: Infinity, duration: 1.5 }}
                className="w-5 h-8 rounded-full border border-brand-green-accent/50 flex justify-center p-1"
              >
                <div className="w-1 h-2 bg-brand-orange rounded-full" />
              </motion.div>
            </div>
          </header>

          {/* 4. SECTION TENTANG SAVANA ATV (About) */}
          <section id="about" className="py-24 bg-brand-dark relative overflow-hidden">
            {/* Ambient decorative elements */}
            <div className="absolute top-1/4 left-0 w-80 h-80 bg-brand-green/10 rounded-full blur-[120px] pointer-events-none" />
            
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
                
                {/* Visual side of about section */}
                <div className="lg:col-span-5 space-y-6">
                  <div className="relative rounded-2xl overflow-hidden border border-brand-green-accent/20 shadow-2xl">
                    {/* Atmospheric Overlay */}
                    <div className="absolute inset-0 bg-brand-dark/20 z-10" />
                    <img
                      src="https://lh3.googleusercontent.com/gps-cs-s/APNQkAEF9qOv73SCQc4lwxKyNpMlVTpk3l14cMwGAN5LYWuxglE5YhYNS3wxXr8vu0wimpp-FJfR81XOQWqlQjNZuRiXzWiZogjq74s3f_cZKuUXlIzoS58r-MHpgygglPizqy8tUgM=s680-w680-h510-rw"
                      alt="Savana Desa Magelang"
                      referrerPolicy="no-referrer"
                      className="w-full aspect-4/3 object-cover hover:scale-105 transition-transform duration-700"
                    />
                    
                    {/* Immersive Tag overlay */}
                    <div className="absolute bottom-4 left-4 right-4 z-10 p-3 bg-brand-dark/90 rounded-xl border border-brand-white/10 blur-glass text-center">
                      <p className="text-[10px] text-brand-green-accent font-mono uppercase tracking-widest">
                        “Sisi Tersembunyi Magelang”
                      </p>
                    </div>
                  </div>

                  {/* Highlight stats grid */}
                  <div className="grid grid-cols-3 gap-3">
                    <div className="p-3 bg-brand-dark-light border border-brand-white/5 rounded-xl text-center">
                      <p className="text-xl md:text-2xl font-display font-black text-brand-orange leading-none">20+</p>
                      <p className="text-[9px] text-brand-white/40 uppercase mt-1 leading-tight">Unit ATV Prima</p>
                    </div>
                    <div className="p-3 bg-brand-dark-light border border-brand-white/5 rounded-xl text-center">
                      <p className="text-xl md:text-2xl font-display font-black text-brand-green-accent leading-none">4+</p>
                      <p className="text-[9px] text-brand-white/40 uppercase mt-1 leading-tight">Pilihan Trek</p>
                    </div>
                    <div className="p-3 bg-brand-dark-light border border-brand-white/5 rounded-xl text-center">
                      <p className="text-xl md:text-2xl font-display font-black text-brand-clay leading-none">100%</p>
                      <p className="text-[9px] text-brand-white/40 uppercase mt-1 leading-tight">Ulasan Puas</p>
                    </div>
                  </div>
                </div>

                {/* Content side */}
                <div className="lg:col-span-7 space-y-6">
                  <div>
                    <span className="text-xs uppercase font-mono tracking-widest text-brand-orange font-bold">
                      TENTANG SAVANA ATV
                    </span>
                    <h2 className="text-2xl sm:text-3xl md:text-4xl font-display font-black text-brand-white uppercase mt-1.5 leading-tight tracking-wide">
                      Bukan Sekadar Naik ATV, Tapi Pengalaman Menjelajahi Alam Magelang
                    </h2>
                  </div>

                  <p className="text-xs sm:text-sm text-brand-white/80 leading-relaxed font-sans font-light">
                    <strong>SAVANA ATV MAGELANG</strong> adalah wisata adventure ATV di Magelang yang menghadirkan pengalaman eksplorasi alam pedesaan dengan sensasi offroad yang aman, seru, dan cocok untuk pemula maupun pecinta adventure. Kami berdedikasi menyuguhkan pariwisata yang tak terlupakan di lereng pegunungan magis Magelang.
                  </p>

                  {/* Highlights section list */}
                  <div className="space-y-4 pt-2">
                    <p className="text-xs font-semibold text-brand-orange-light tracking-wide uppercase">
                      Savana ATV menawarkan pengalaman menjelajahi berbagai rute terrain:
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                      <div className="flex items-center gap-3 p-3 rounded-xl bg-brand-dark-light border border-brand-white/5">
                        <div className="w-5 h-5 rounded-full bg-brand-green-accent/10 flex items-center justify-center text-brand-green-accent font-bold">✓</div>
                        <div>
                          <p className="font-bold text-brand-white uppercase tracking-wider text-[11px]">Track Santai</p>
                          <p className="text-[10px] text-brand-white/55">Jalur aman beraspal desa</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3 p-3 rounded-xl bg-brand-dark-light border border-brand-white/5">
                        <div className="w-5 h-5 rounded-full bg-brand-green-accent/10 flex items-center justify-center text-brand-green-accent font-bold">✓</div>
                        <div>
                          <p className="font-bold text-brand-white uppercase tracking-wider text-[11px]">Track Sawah</p>
                          <p className="text-[10px] text-brand-white/55">Pesona terasering asri</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3 p-3 rounded-xl bg-brand-dark-light border border-brand-white/5">
                        <div className="w-5 h-5 rounded-full bg-brand-green-accent/10 flex items-center justify-center text-brand-green-accent font-bold">✓</div>
                        <div>
                          <p className="font-bold text-brand-white uppercase tracking-wider text-[11px]">Track Hutan</p>
                          <p className="text-[10px] text-brand-white/55">Melintasi pepohonan pinus teduh</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3 p-3 rounded-xl bg-brand-dark-light border border-brand-white/5">
                        <div className="w-5 h-5 rounded-full bg-brand-orange/20 border border-brand-orange/40 flex items-center justify-center text-brand-orange font-bold">★</div>
                        <div>
                          <p className="font-bold text-brand-orange-light uppercase tracking-wider text-[11px]">Track Sungai Ekstrem</p>
                          <p className="text-[10px] text-brand-white/55">Jeram basah berbatu liar</p>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Promosi quote */}
                  <div className="p-4 rounded-xl bg-brand-dark-light border-l-4 border-brand-orange text-xs text-brand-white/90 italic leading-relaxed font-sans mt-4">
                    “Bukan sekadar naik ATV, tapi pengalaman menjelajahi sisi tersembunyi Magelang.”
                  </div>
                </div>

              </div>
            </div>
          </section>

          {/* 5. SECTION TRACK ATV (Rute Rincian) */}
          <section id="tracks" className="py-24 bg-brand-dark-light/50 relative overflow-hidden">
            {/* Soft decorative background fog */}
            <div className="absolute bottom-1/4 right-0 w-96 h-96 bg-brand-orange/5 rounded-full blur-[150px] pointer-events-none" />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              {/* Section Header */}
              <div className="text-center max-w-2xl mx-auto mb-16 space-y-2">
                <span className="text-xs uppercase font-mono tracking-widest text-brand-orange font-bold">
                  SENSASI MEDAN VARIATIF
                </span>
                <h2 className="text-2xl sm:text-3xl md:text-5xl font-display font-black text-brand-white uppercase tracking-wider">
                  Pilihlah Lintasan Petualanganmu
                </h2>
                <div className="w-24 h-1 bg-brand-green-accent mx-auto mt-2" />
                <p className="text-xs sm:text-sm text-brand-white/65 font-light leading-relaxed pt-2">
                  Telah teruji presisi demi keamanan dan dipandu oleh marsekal lokal berpengalaman yang siap mengawal kemudi Anda.
                </p>
              </div>

              {/* Grid of Track Cards */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {TRACKS.map((track) => (
                  <TrackCard key={track.id} track={track} />
                ))}
              </div>
            </div>
          </section>



          {/* 8. SECTION FASILITAS */}
          <section id="facilities" className="py-24 bg-brand-dark relative overflow-hidden">
            <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-96 h-96 bg-brand-green/5 rounded-full blur-[150px] pointer-events-none" />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              {/* Header section titles */}
              <div className="text-center max-w-2xl mx-auto mb-16 space-y-2">
                <span className="text-xs uppercase font-mono tracking-widest text-brand-orange font-bold">
                  AKSES & PRASARANA
                </span>
                <h2 className="text-2xl sm:text-3xl md:text-5xl font-display font-black text-brand-white uppercase tracking-wider">
                  Fasilitas Wisatawan Lengkap
                </h2>
                <div className="w-24 h-1 bg-brand-green-accent mx-auto mt-2" />
                <p className="text-xs sm:text-sm text-brand-white/65 font-light pt-2 leading-relaxed">
                  Kami mengutamakan proteksi, higienitas kemudi, serta kenyamanan bilas pasca-riding basah.
                </p>
              </div>

              {/* Grid facilities bento */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {FACILITIES.map((fac) => (
                  <div
                    key={fac.id}
                    className="p-5 rounded-2xl bg-brand-dark-light border border-brand-white/5 hover:border-brand-green-accent/30 glow-green-hover shadow-lg transition-all group duration-300"
                  >
                    <div className="w-10 h-10 rounded-xl bg-brand-green/20 border border-brand-green-accent/15 flex items-center justify-center text-brand-green-accent font-bold mb-4 group-hover:bg-brand-orange group-hover:text-brand-white transition-colors">
                      <RenderIcon name={fac.iconName} className="w-5 h-5 shrink-0" />
                    </div>
                    <h3 className="text-xs font-display font-extrabold text-brand-white uppercase mb-2 tracking-wide group-hover:text-brand-orange-light">
                      {fac.name}
                    </h3>
                    <p className="text-[11px] text-brand-white/70 leading-relaxed font-sans font-light">
                      {fac.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* 9. SECTION KEUNGGULAN (Mengapa harus Savana?) */}
          <section id="advantages" className="py-24 bg-brand-dark-light/40 border-y border-brand-green/5 relative overflow-hidden">
            <div className="absolute bottom-10 left-10 w-80 h-80 bg-brand-orange/5 rounded-full blur-[120px] pointer-events-none" />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              {/* Header titles */}
              <div className="text-center max-w-2xl mx-auto mb-16 space-y-2">
                <span className="text-xs uppercase font-mono tracking-widest text-brand-orange font-bold font-black">
                  “Mengapa Harus Savana ATV?”
                </span>
                <h2 className="text-2xl sm:text-3xl md:text-5xl font-display font-black text-brand-white uppercase tracking-wider">
                  Keunggulan Savana ATV
                </h2>
                <div className="w-24 h-1 bg-brand-green-accent mx-auto mt-2" />
                <p className="text-xs sm:text-sm text-brand-white/65 font-light pt-2 leading-relaxed">
                  Satu-satunya penyedia wisata petualangan offroad yang menyeimbangkan keselamatan pengemudi dengan eksotisme lanskap alam pedesaan.
                </p>
              </div>

              {/* Bento or normal grid of advantages */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {ADVANTAGES.map((adv) => (
                  <div
                    key={adv.id}
                    className="p-6 rounded-2xl bg-brand-dark border border-brand-white/5 shadow-md flex items-start gap-4 transition-all hover:scale-[1.01] hover:border-brand-orange group duration-300"
                  >
                    <div className="p-3 rounded-xl bg-brand-dark-light border border-brand-white/5 group-hover:border-brand-orange/20 text-brand-orange group-hover:bg-brand-orange-light group-hover:text-brand-white transition-all shrink-0">
                      <RenderIcon name={adv.iconName} className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="text-xs font-display font-extrabold text-brand-white group-hover:text-brand-orange-light uppercase tracking-wider mb-1.5">
                        {adv.title}
                      </h3>
                      <p className="text-[11px] text-brand-white/70 leading-relaxed font-sans font-light">
                        {adv.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* 10. SECTION JAM OPERASIONAL & INFORMASI PENGUNJUNG */}
          <section id="operational" className="py-24 bg-brand-dark relative overflow-hidden">
            {/* Sunrise ambience background effects */}
            <div className="absolute inset-0 z-0">
              <div className="absolute top-0 right-0 w-[500px] h-[350px] bg-[radial-gradient(circle_at_top_right,rgba(253,94,18,0.12)_0%,transparent_70%)] pointer-events-none" />
              <div className="absolute bottom-0 left-0 w-[500px] h-[350px] bg-[radial-gradient(circle_at_bottom_left,rgba(106,168,87,0.1)_0%,transparent_70%)] pointer-events-none" />
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-brand-dark-light/85 border border-brand-orange/20 rounded-2xl p-6 md:p-10 blur-glass">
                
                {/* Visual orange sunrise and times */}
                <div className="lg:col-span-5 space-y-4">
                  <div className="inline-flex items-center gap-1 bg-brand-orange/15 text-brand-orange border border-brand-orange/30 px-3 py-1 rounded-full text-[9px] uppercase font-mono tracking-widest font-bold">
                    <Icons.Clock className="w-3 h-3 animate-pulse" />
                    Layanan Setiap Hari
                  </div>
                  <h3 className="text-xl sm:text-2xl font-display font-black text-brand-white uppercase tracking-wider">
                    Jam Operasional &amp; Reservasi
                  </h3>
                  
                  {/* Digital Clock Box layout */}
                  <div className="bg-brand-dark p-6 rounded-xl border border-brand-white/5 space-y-4 shadow-inner">
                    <div className="flex items-center gap-4">
                      <div className="p-3 rounded-lg bg-brand-orange text-brand-white font-mono">
                        🕖
                      </div>
                      <div>
                        <p className="text-xs text-brand-white/40 uppercase">Hari Layanan</p>
                        <p className="text-xs sm:text-sm text-brand-white font-bold tracking-wide uppercase">BUKA SETIAP HARI</p>
                      </div>
                    </div>

                    <div className="h-[1px] bg-brand-white/5" />

                    <div className="flex items-center gap-4">
                      <div className="p-3 rounded-lg bg-brand-green-light text-brand-white font-mono">
                        ⏰
                      </div>
                      <div>
                        <p className="text-xs text-brand-white/40 uppercase">Jam Buka - Tutup</p>
                        <p className="text-base sm:text-lg text-brand-orange-light font-mono font-black">07.00 WIB — 17.00 WIB</p>
                      </div>
                    </div>
                  </div>

                  <p className="text-[10px] text-brand-white/50 leading-relaxed font-mono italic">
                    *Nikmati pengalaman adventure ATV terbaik di Magelang mulai pagi hari hingga sore dengan suasana alam yang masih segar dan nyaman.
                  </p>
                </div>

                {/* Additional Guidelines / Info Pengunjung */}
                <div className="lg:col-span-7 space-y-6 lg:pl-6 border-t lg:border-t-0 lg:border-l border-brand-white/5 pt-6 lg:pt-0">
                  <h4 className="text-xs font-mono uppercase tracking-widest text-brand-green-accent font-black">
                    INFORMASI PENTING PENGUNJUNG
                  </h4>
                  
                  <div className="space-y-4 text-xs">
                    <div className="flex items-start gap-3">
                      <div className="w-6 h-6 rounded-full bg-brand-green/20 border border-brand-green-accent/10 flex items-center justify-center text-brand-green-accent text-[9px] shrink-0 font-bold">1</div>
                      <p className="text-brand-white/80 leading-relaxed font-light mt-0.5">
                        <strong className="text-brand-white font-bold block uppercase tracking-wide text-[10px] mb-0.5">Disarankan Datang Pagi</strong>
                        Udara persawahan Magelang sangat sejuk di pagi hari pk 07.00 - 09.00 WIB, dengan pemandangan gunung kembar bebas awan kabut mendung.
                      </p>
                    </div>

                    <div className="flex items-start gap-3">
                      <div className="w-6 h-6 rounded-full bg-brand-green/20 border border-brand-green-accent/10 flex items-center justify-center text-brand-green-accent text-[9px] shrink-0 font-bold">2</div>
                      <p className="text-brand-white/80 leading-relaxed font-light mt-0.5">
                        <strong className="text-brand-white font-bold block uppercase tracking-wide text-[10px] mb-0.5">Recreation Cocok untuk Semua</strong>
                        Jalur bersahabat dan bimbingan tim instruktur terlatih menjadikannya aman dikendarai anak-anak, komunitas motor, keluarga besar, maupun outbound instansi korporat.
                      </p>
                    </div>

                    <div className="flex items-start gap-3">
                      <div className="w-6 h-6 rounded-full bg-brand-green/20 border border-brand-green-accent/10 flex items-center justify-center text-brand-green-accent text-[9px] shrink-0 font-bold">3</div>
                      <p className="text-brand-white/80 leading-relaxed font-light mt-0.5">
                        <strong className="text-brand-white font-bold block uppercase tracking-wide text-[10px] mb-0.5">Area Istirahat &amp; Kantin Transit</strong>
                        Setelah menuntaskan track ekstrem sungai, Anda dapat transit memakan kelapa muda segar langsung di saung lesehan berlatar sungai gemercik.
                      </p>
                    </div>

                    <div className="flex items-start gap-3">
                      <div className="w-6 h-6 rounded-full bg-brand-orange/20 border border-brand-orange-light/20 flex items-center justify-center text-brand-orange text-[9px] shrink-0 font-bold">4</div>
                      <p className="text-brand-white/80 leading-relaxed font-light mt-0.5">
                        <strong className="text-brand-white font-bold block uppercase tracking-wide text-[10px] mb-0.5">Mandatory Safety Briefing</strong>
                        Setiap peserta wajib mengenakan perlengkapan proteksi standar dan mengikuti uji belokan sirkuit pendek sebelum bertolak ke rute hutan liat asli.
                      </p>
                    </div>
                  </div>
                </div>

              </div>
            </div>
          </section>

          {/* 11. SECTION GALERI (Masonry & Lightbox) */}
          <section id="gallery" className="py-24 bg-brand-dark-light/30 relative overflow-hidden text-center">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              {/* Titles header */}
              <div className="text-center max-w-2xl mx-auto mb-16 space-y-2">
                <span className="text-xs uppercase font-mono tracking-widest text-brand-orange font-bold">
                  SUDUT EKSPEDISI ESTETIK
                </span>
                <h2 className="text-2xl sm:text-3xl md:text-5xl font-display font-black text-brand-white uppercase tracking-wider">
                  Galeri Keseruan Wisatawan
                </h2>
                <div className="w-24 h-1 bg-brand-green-accent mx-auto mt-2" />
                <p className="text-xs sm:text-sm text-brand-white/65 font-light pt-2 leading-relaxed">
                  Real snapshot keceriaan tim penjelajah di sela persawahan Magelang, sungai ekstrem, dan rimbunnya hutan tropis lereng gunung.
                </p>
              </div>

              {/* Filtering Masonry Grid Lightbox widget */}
              <GalleryLightbox />
            </div>
          </section>

          {/* 12. SECTION TESTIMONI */}
          <section id="testimonials" className="py-24 bg-brand-dark relative overflow-hidden">
            <div className="absolute top-1/2 left-0 w-72 h-72 bg-brand-green/15 rounded-full blur-[130px] pointer-events-none" />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              {/* Titles */}
              <div className="text-center max-w-2xl mx-auto mb-16 space-y-2">
                <span className="text-xs uppercase font-mono tracking-widest text-brand-green-accent">
                  KOMENTAR JALUR ASLI
                </span>
                <h2 className="text-2xl sm:text-3xl md:text-5xl font-display font-black text-brand-white uppercase tracking-wider">
                  Ulasan Asli Pengunjung
                </h2>
                <div className="w-24 h-1 bg-brand-orange mx-auto mt-2" />
                <p className="text-xs sm:text-sm text-brand-white/65 font-light pt-2 leading-relaxed">
                  Biar bintang dan petualang terdahulu kami yang bercerita tentang kepuasan sirkuit Savana Magelang.
                </p>
              </div>

              {/* Grid feedback */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {TESTIMONIALS.map((test) => (
                  <div
                    key={test.id}
                    className="p-6 rounded-2xl bg-brand-dark-light border border-brand-white/5 shadow-md flex flex-col justify-between"
                  >
                    <div className="space-y-4">
                      {/* Rating stars */}
                      <div className="flex gap-0.5">
                        {Array.from({ length: 5 }).map((_, i) => (
                          <Icons.Star
                            key={i}
                            className="w-4 h-4 fill-brand-orange text-brand-orange drop-shadow-[0_0_2px_rgba(253,94,18,0.3)]"
                          />
                        ))}
                      </div>

                      {/* Quote narrative */}
                      <p className="text-xs sm:text-sm text-brand-white/80 leading-relaxed font-sans font-light italic">
                        “{test.quote}”
                      </p>
                    </div>

                    {/* Metadata profile reviewer */}
                    <div className="flex items-center gap-3.5 pt-6 mt-6 border-t border-brand-white/5">
                      <div className="w-10 h-10 rounded-full bg-brand-orange/25 border border-brand-orange/35 flex items-center justify-center text-sm font-bold text-brand-white font-display select-none">
                        {test.avatarSeed.substring(0, 1)}
                      </div>
                      <div>
                        <h4 className="text-xs font-display font-bold text-brand-white uppercase">
                          {test.name}
                        </h4>
                        <p className="text-[10px] text-brand-white/45">
                          {test.role}
                        </p>
                        <span className="inline-block px-1.5 py-0.5 bg-brand-green-light/30 border border-brand-green-accent/15 rounded text-[8px] text-brand-green-accent font-mono uppercase mt-1">
                          ✓ Rute: {test.trackUsed}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* 13. SECTION FAQ (Accordion) */}
          <section id="faq" className="py-24 bg-brand-dark-light/50 border-t border-brand-white/5 relative overflow-hidden">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              {/* Header section FAQs */}
              <div className="text-center max-w-2xl mx-auto mb-16 space-y-2">
                <span className="text-xs uppercase font-mono tracking-widest text-brand-orange font-bold font-black">
                  TANYA JAWAB UMUM
                </span>
                <h2 className="text-2xl sm:text-3xl md:text-5xl font-display font-black text-brand-white uppercase tracking-wider">
                  Mungkin Anda Bertanya-Tanya?
                </h2>
                <div className="w-24 h-1 bg-brand-green-accent mx-auto mt-2" />
                <p className="text-xs sm:text-sm text-brand-white/65 font-light pt-2 leading-relaxed">
                  Kompilasi detail hal operasional sirkuit keselamatan untuk ketersediaan reservasi Anda.
                </p>
              </div>

              {/* Interactive Accordion Layout */}
              <FaqSection />
            </div>
          </section>

          {/* 14. FOOTER (Informasi, Lokasi Maps & Sosmed) */}
          <footer className="bg-brand-dark border-t border-brand-green/20 relative pt-16 pb-8 z-10 overflow-hidden">
            <div className="absolute top-0 right-1/4 w-80 h-80 bg-brand-green/5 rounded-full blur-[150px] pointer-events-none" />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 pb-12 border-b border-brand-white/5">
                
                {/* Column 1: Brand Info */}
                <div className="lg:col-span-4 space-y-4">
                  <div className="flex items-center gap-2 group cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>
                    <div className="flex p-0.5 rounded-lg bg-brand-green border border-brand-green-accent/30 shadow-md overflow-hidden">
                      <img 
                        src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTVU8SuXSvq-CY9kXGHNluYEka4IF2BtbGZcQ&s" 
                        alt="Savana ATV logo" 
                        className="w-7 h-7 object-cover rounded-md" 
                        referrerPolicy="no-referrer"
                      />
                    </div>
                    <span className="font-display font-black text-base sm:text-lg tracking-widest text-brand-white uppercase leading-none">
                      SAVANA <span className="text-brand-orange">ATV</span>
                    </span>
                  </div>
                  <p className="text-xs text-brand-white/60 leading-relaxed font-sans font-light">
                    Penyedia petualangan eksplorasi alam pedesaan, sawah, hutan, dan sungai terpadu se-Magelang Jawa Tengah. Menyeimbangkan rasa aman berkemudi dengan tantangan rintangan paling bersahabat.
                  </p>
                  
                  {/* Social media card premium row styling */}
                  <div className="flex gap-2">
                    <a
                      href={SOCIAL_LINKS.instagram}
                      target="_blank"
                      referrerPolicy="no-referrer"
                      rel="noopener noreferrer"
                      className="p-2.5 rounded-lg bg-brand-dark-light hover:bg-brand-orange border border-brand-white/5 hover:text-brand-white text-brand-white/70 transition-colors cursor-pointer text-xs font-mono font-bold"
                      title="Instagram"
                    >
                      IG
                    </a>
                    <a
                      href={SOCIAL_LINKS.tiktok}
                      target="_blank"
                      referrerPolicy="no-referrer"
                      rel="noopener noreferrer"
                      className="p-2.5 rounded-lg bg-brand-dark-light hover:bg-brand-orange border border-brand-white/5 hover:text-brand-white text-brand-white/70 transition-colors cursor-pointer text-xs font-mono font-bold"
                      title="TikTok"
                    >
                      TikTok
                    </a>
                    <a
                      href={(SOCIAL_LINKS as any).blogPost}
                      target="_blank"
                      referrerPolicy="no-referrer"
                      rel="noopener noreferrer"
                      className="p-2.5 rounded-lg bg-brand-dark-light hover:bg-brand-orange border border-brand-white/5 hover:text-brand-white text-brand-white/70 transition-colors cursor-pointer text-xs font-mono font-bold"
                      title="Artikel Liputan Kabar Handayani"
                    >
                      Blog
                    </a>
                  </div>
                </div>

                {/* Column 2: Quick Links */}
                <div className="lg:col-span-3 space-y-4 text-xs">
                  <h4 className="font-display font-extrabold text-brand-white uppercase tracking-wider">Hubungi Kami</h4>
                  <ul className="space-y-3 font-light text-brand-white/70 font-mono">
                    <li className="flex items-start gap-2">
                      <Icons.MapPin className="w-4 h-4 text-brand-orange mt-0.5 shrink-0" />
                      <div>
                        <span className="block text-brand-white">Rt02, RW.05, Candi, Sidomulyo, Kec. Secang, Kabupaten Magelang, Jawa Tengah 56195</span>
                        <span className="block text-[10px] text-brand-white/50 mt-1">🚗 Lama Perjalanan: 16 mnt | Prov: Jawa Tengah</span>
                      </div>
                    </li>
                    <li className="flex items-start gap-2">
                      <Icons.Phone className="w-4 h-4 text-brand-green-accent mt-0.5 shrink-0" />
                      <div>
                        <a href={SOCIAL_LINKS.whatsapp} target="_blank" rel="noopener noreferrer" className="hover:text-brand-orange transition-colors font-bold text-brand-white">
                          0852-9188-8323
                        </a>
                        <span className="block text-[10px] text-brand-white/50 mt-1">Jam Layanan: Tutup · Buka pukul 07.00 WIB</span>
                      </div>
                    </li>
                    <li className="flex items-center gap-2">
                      <Icons.Send className="w-4 h-4 text-brand-orange shrink-0" />
                      <span>@savanaatv_magelang</span>
                    </li>
                  </ul>
                </div>

                {/* Column 3: Interactive Location Map and Address */}
                <div className="lg:col-span-5 space-y-4">
                  <h4 className="font-display font-extrabold text-brand-white uppercase tracking-wider text-xs">Peta Lokasi Sirkuit</h4>
                  
                  {/* Google maps visual overlay and real maps anchor */}
                  <div className="relative h-44 rounded-xl overflow-hidden border border-brand-green/20">
                    <iframe
                      title="Savana ATV Magelang Google Maps Location"
                      src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3959.845607316715!2d110.2458448!3d-7.3712175!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e7a85df7c7e3f81%3A0xe5a3c18b10e309be!2sSavana%20ATV%20Magelang!5e0!3m2!1sid!2sid!4v1716499999999!5m2!1sid!2sid"
                      width="100%"
                      height="100%"
                      style={{ border: 0 }}
                      allowFullScreen={true}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      className="absolute inset-0 z-0 grayscale opacity-80"
                    />
                    
                    <div className="absolute inset-x-0 bottom-0 bg-brand-dark/95 border-t border-brand-white/15 p-3 flex justify-between items-center z-10 blur-glass">
                      <div>
                        <p className="text-[9px] uppercase font-mono tracking-wider text-brand-green-accent">Savana ATV Magelang</p>
                        <p className="text-[10px] text-brand-white font-bold uppercase truncate">Secang, Kab. Magelang</p>
                      </div>
                      <a
                        href={SOCIAL_LINKS.googleMaps}
                        target="_blank"
                        referrerPolicy="no-referrer"
                        rel="noopener noreferrer"
                        className="px-3 py-1.5 rounded-lg bg-brand-orange text-brand-white text-[9px] font-bold uppercase hover:bg-brand-orange-light shrink-0 transition-colors"
                      >
                        Petunjuk Arah Maps
                      </a>
                    </div>
                  </div>
                </div>

              </div>
              
               {/* Copyright Row */}
              <div className="pt-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-[10px] text-brand-white/40 font-mono text-center">
                <p>© {new Date().getFullYear()} SAVANA ATV MAGELANG. Wisata Adventure ATV Magelang. All Rights Reserved.</p>
                <div className="flex gap-4">
                  <a href={SOCIAL_LINKS.instagram} className="hover:text-brand-orange" target="_blank" rel="noopener noreferrer">Instagram</a>
                  <span>•</span>
                  <a href={SOCIAL_LINKS.tiktok} className="hover:text-brand-orange" target="_blank" rel="noopener noreferrer">TikTok</a>
                  <span>•</span>
                  <a href={(SOCIAL_LINKS as any).blogPost} className="hover:text-brand-orange" target="_blank" rel="noopener noreferrer">Liputan Media</a>
                  <span>•</span>
                  <a href={SOCIAL_LINKS.whatsapp} className="hover:text-brand-orange" target="_blank" rel="noopener noreferrer">Reservasi</a>
                </div>
              </div>

            </div>
          </footer>

          {/* 15. FLOATING ACTION RESERVATION INSTANT CHANNELS WIDGET Bubble */}
          <FloatingCTA />
        </motion.div>
      )}
    </div>
  );
}
