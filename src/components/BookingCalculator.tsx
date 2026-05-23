import { useState, useMemo } from "react";
import { motion } from "motion/react";
import { Plus, Minus, Calendar, Check, Camera, Car, Utensils, Award, CreditCard, Send, Sparkles } from "lucide-react";
import { PRICING_PACKAGES, SOCIAL_LINKS } from "../data";
import { PricingPackage } from "../types";

export default function BookingCalculator() {
  const [selectedPackId, setSelectedPackId] = useState<string>("pkg-2"); // Default to best seller (Tandem)
  const [units, setUnits] = useState<number>(2);
  const [session, setSession] = useState<string>("Sore (14:00 - 17:00 WIB) - Sunset Vibes");
  const [bookingDate, setBookingDate] = useState<string>(() => {
    // Default tomorrow in YYYY-MM-DD
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    return tomorrow.toISOString().substring(0, 10);
  });

  // Addon list state
  const [addGoPro, setAddGoPro] = useState(false);
  const [addShuttle, setAddShuttle] = useState(false);
  const [addLunch, setAddLunch] = useState(false);

  // Core selected package object
  const selectedPackage = useMemo(() => {
    const pkg = PRICING_PACKAGES.find((p) => p.id === selectedPackId);
    if (!pkg) return PRICING_PACKAGES[1];

    // Enforce 5 units minimum for Rombongan
    if (pkg.id === "pkg-3" && units < 5) {
      setUnits(5);
    }
    return pkg;
  }, [selectedPackId]);

  // Handle increments
  const adjustUnits = (change: number) => {
    const minUnits = selectedPackId === "pkg-3" ? 5 : 1;
    setUnits((prev) => Math.max(minUnits, prev + change));
  };

  // On shifting package, adjust minimums if group packaging selected
  const handlePackageChange = (id: string) => {
    setSelectedPackId(id);
    if (id === "pkg-3") {
      setUnits(5);
    } else if (units > 10) {
      // Just keep it or adjust down
    }
  };

  // Perform Calculations
  const calculatedPricing = useMemo(() => {
    const basePrice = selectedPackage.price * units;
    
    // Addon rates
    const goProPrice = addGoPro ? 50000 : 0;
    const shuttlePrice = addShuttle ? 75000 : 0;
    // Lunch is per person (Single units represents 1 person, Tandem represents 2 persons)
    const multiplier = selectedPackage.id === "pkg-2" ? units * 2 : units;
    const lunchPrice = addLunch ? 25000 * multiplier : 0;

    const addonsTotal = goProPrice + shuttlePrice + lunchPrice;
    const total = basePrice + addonsTotal;

    return {
      base: basePrice,
      addons: addonsTotal,
      gopro: goProPrice,
      shuttle: shuttlePrice,
      lunch: lunchPrice,
      lunchMultiplier: multiplier,
      total: total
    };
  }, [selectedPackage, units, addGoPro, addShuttle, addLunch]);

  // Formatter for Indonesian currency
  const formatRupiah = (num: number) => {
    return new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      maximumFractionDigits: 0
    }).format(num);
  };

  // Dynamic Whatsapp Pre-filled generation Link
  const handleBookingRedirect = () => {
    const formattedDate = new Date(bookingDate).toLocaleDateString("id-ID", {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric"
    });

    const addonsList: string[] = [];
    if (addGoPro) addonsList.push("Sewa GoPro Hero + SD Card (+Rp50.000)");
    if (addShuttle) addonsList.push("Layanan Shuttle Pelabuhan/Borobudur (+Rp75.000)");
    if (addLunch) addonsList.push(`Makan Siang Traditional (${calculatedPricing.lunchMultiplier} orang - +${formatRupiah(calculatedPricing.lunch)} )`);

    const addonsText = addonsList.length > 0 
      ? `\n*Tambahan Extra Add-ons:* \n${addonsList.map(a => `  - ${a}`).join("\n")}`
      : "";

    const message = `Halo Savana ATV Magelang! 👋
Saya ingin melakukan pemesanan reservasi petualangan ATV. Berikut rincian pesanan saya:

*Paket Terpilih:* ${selectedPackage.name}
*Jumlah Unit:* ${units} Unit ATV
*Tanggal Booking:* ${formattedDate}
*Sesi Waktu:* ${session}${addonsText}

*Estimasi Total Pembayaran:* ${formatRupiah(calculatedPricing.total)} (Garansi No-Hidden Cost)

Mohon untuk informasi info ketersediaan slot penjelajahan. Terima kasih banyak!`;

    const encodedText = encodeURIComponent(message);
    const whatsappUrl = `${SOCIAL_LINKS.whatsapp}?text=${encodedText}`;
    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      {/* Selector Section */}
      <div className="lg:col-span-7 space-y-6">
        {/* Step 1: Package choosing tabs */}
        <div>
          <label className="block text-xs uppercase font-mono tracking-widest text-brand-orange font-bold mb-3">
            Langkah 1: Pilih Kategori Paket
          </label>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {PRICING_PACKAGES.map((pkg) => {
              const active = pkg.id === selectedPackId;
              return (
                <button
                  key={pkg.id}
                  onClick={() => handlePackageChange(pkg.id)}
                  className={`relative p-4 rounded-xl text-left border cursor-pointer outline-none transition-all ${
                    active
                      ? "bg-brand-green/30 border-brand-green-accent text-brand-white shadow-[0_4px_20px_rgba(106,168,87,0.15)]"
                      : "bg-brand-dark-light border-brand-white/5 text-brand-white/60 hover:border-brand-white/10 hover:bg-brand-green/5"
                  }`}
                >
                  {pkg.isBestAdventure && (
                    <span className="absolute -top-2.5 right-3 bg-brand-orange text-brand-white text-[8px] font-extrabold px-2 py-0.5 rounded-full uppercase tracking-widest shadow-sm">
                      Best Seller
                    </span>
                  )}
                  <h4 className="text-xs font-display font-extrabold uppercase tracking-wider text-brand-white">
                    {pkg.name}
                  </h4>
                  <p className="text-base font-display font-black text-brand-orange mt-1">
                    {formatRupiah(pkg.price)}
                    <span className="text-[10px] text-brand-white/40 font-normal">
                      {pkg.priceUnit.replace("/ unit", "")}
                    </span>
                  </p>
                  <p className="text-[10px] text-brand-white/50 mt-1 line-clamp-1">
                    {pkg.description}
                  </p>
                </button>
              );
            })}
          </div>
        </div>

        {/* Step 2: Unit counter adjust */}
        <div>
          <div className="flex justify-between items-center mb-3">
            <label className="block text-xs uppercase font-mono tracking-widest text-brand-orange font-bold">
              Langkah 2: Tentukan Jumlah Unit
            </label>
            {selectedPackId === "pkg-3" && (
              <span className="text-[10px] bg-brand-soil/40 border border-brand-soil font-mono text-brand-white px-2 py-0.5 rounded uppercase">
                Min. 5 Unit Rombongan
              </span>
            )}
          </div>
          
          <div className="flex items-center gap-4 bg-brand-dark-light border border-brand-white/5 p-4 rounded-xl justify-between">
            <div className="flex items-center gap-3">
              <Award className="w-5 h-5 text-brand-green-accent" />
              <div>
                <p className="text-xs font-bold text-brand-white uppercase">
                  {selectedPackage.name}
                </p>
                <p className="text-[10px] text-brand-white/50">
                  {selectedPackId === "pkg-2" ? "Berboncengan (2 orang/unit)" : "Satu pengendara (1 orang/unit)"}
                </p>
              </div>
            </div>

            {/* Counter units */}
            <div className="flex items-center gap-4">
              <button
                type="button"
                onClick={() => adjustUnits(-1)}
                className="w-10 h-10 rounded-lg bg-brand-dark hover:bg-brand-white/5 border border-brand-white/10 flex items-center justify-center text-brand-white cursor-pointer active:scale-90 transition-all"
              >
                <Minus className="w-4 h-4" />
              </button>
              <span className="w-12 text-center text-lg font-mono font-bold text-brand-white">
                {units}
              </span>
              <button
                type="button"
                onClick={() => adjustUnits(1)}
                className="w-10 h-10 rounded-lg bg-brand-dark hover:bg-brand-white/5 border border-brand-white/10 flex items-center justify-center text-brand-white cursor-pointer active:scale-90 transition-all"
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Step 3: Date and Session schedules */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs uppercase font-mono tracking-widest text-brand-orange font-bold mb-3">
              Langkah 3: Tanggal Petualangan
            </label>
            <div className="relative">
              <input
                type="date"
                value={bookingDate}
                min={new Date().toISOString().substring(0, 10)}
                onChange={(e) => setBookingDate(e.target.value)}
                className="w-full bg-brand-dark-light border border-brand-white/5 text-brand-white text-xs p-3.5 rounded-xl accent-brand-orange focus:outline-none focus:border-brand-green-accent transition-all font-mono"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs uppercase font-mono tracking-widest text-brand-orange font-bold mb-3">
              Langkah 4: Pilih Sesi Waktu
            </label>
            <select
              value={session}
              onChange={(e) => setSession(e.target.value)}
              className="w-full bg-brand-dark-light border border-brand-white/5 text-brand-white text-xs p-3.5 rounded-xl focus:outline-none focus:border-brand-green-accent transition-all appearance-none cursor-pointer font-mono"
            >
              <option value="Pagi Sejuk (07:00 - 10:00 WIB)">🟢 Pagi Sejuk (07:00 - 10:00 WIB) - Ambience segar</option>
              <option value="Siang Adventure (10:00 - 13:00 WIB)">🟡 Siang Seru (10:00 - 13:00 WIB) - Splash air maksimal</option>
              <option value="Sore Sunset (14:00 - 17:00 WIB)">🟠 Sore Sunset (14:00 - 17:00 WIB) - Aesthetic lighting</option>
            </select>
          </div>
        </div>

        {/* Step 4: Special adventure modular addons */}
        <div>
          <label className="block text-xs uppercase font-mono tracking-widest text-brand-orange font-bold mb-3">
            Langkah 5: Tambahan Fasilitas Extra (Opsional)
          </label>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {/* GoPro Addon */}
            <div
              onClick={() => setAddGoPro(!addGoPro)}
              className={`p-4 rounded-xl border text-center cursor-pointer transition-all ${
                addGoPro 
                  ? "bg-brand-green-light/20 border-brand-green-accent" 
                  : "bg-brand-dark-light border-brand-white/5 hover:border-brand-white/10"
              }`}
            >
              <div className="flex justify-center mb-1">
                <Camera className={`w-5 h-5 ${addGoPro ? "text-brand-orange" : "text-brand-white/40"}`} />
              </div>
              <h5 className="text-[11px] font-bold text-brand-white uppercase leading-tight">GoPro Hero + Memory</h5>
              <p className="text-[10px] text-brand-orange font-mono mt-1">+Rp50.000 / Booking</p>
              <span className={`inline-block mt-2 text-[8px] font-extrabold uppercase tracking-widest px-1.5 py-0.5 rounded ${
                addGoPro ? "bg-brand-green-accent text-brand-white" : "bg-brand-dark text-brand-white/30"
              }`}>
                {addGoPro ? "Dipilih" : "Tambahkan"}
              </span>
            </div>

            {/* Shuttle Addon */}
            <div
              onClick={() => setAddShuttle(!addShuttle)}
              className={`p-4 rounded-xl border text-center cursor-pointer transition-all ${
                addShuttle 
                  ? "bg-brand-green-light/20 border-brand-green-accent" 
                  : "bg-brand-dark-light border-brand-white/5 hover:border-brand-white/10"
              }`}
            >
              <div className="flex justify-center mb-1">
                <Car className={`w-5 h-5 ${addShuttle ? "text-brand-orange" : "text-brand-white/40"}`} />
              </div>
              <h5 className="text-[11px] font-bold text-brand-white uppercase leading-tight">Antar-Jemput Borobudur</h5>
              <p className="text-[10px] text-brand-orange font-mono mt-1">+Rp75.000 / Booking</p>
              <span className={`inline-block mt-2 text-[8px] font-extrabold uppercase tracking-widest px-1.5 py-0.5 rounded ${
                addShuttle ? "bg-brand-green-accent text-brand-white" : "bg-brand-dark text-brand-white/30"
              }`}>
                {addShuttle ? "Dipilih" : "Tambahkan"}
              </span>
            </div>

            {/* Buffet Lunch Addon */}
            <div
              onClick={() => setAddLunch(!addLunch)}
              className={`p-4 rounded-xl border text-center cursor-pointer transition-all ${
                addLunch 
                  ? "bg-brand-green-light/20 border-brand-green-accent" 
                  : "bg-brand-dark-light border-brand-white/5 hover:border-brand-white/10"
              }`}
            >
              <div className="flex justify-center mb-1">
                <Utensils className={`w-5 h-5 ${addLunch ? "text-brand-orange" : "text-brand-white/40"}`} />
              </div>
              <h5 className="text-[11px] font-bold text-brand-white uppercase leading-tight">Prasmanan Liwet Tradisional</h5>
              <p className="text-[10px] text-brand-orange font-mono mt-1">+Rp25.000 / Orang</p>
              <span className={`inline-block mt-2 text-[8px] font-extrabold uppercase tracking-widest px-1.5 py-0.5 rounded ${
                addLunch ? "bg-brand-green-accent text-brand-white" : "bg-brand-dark text-brand-white/30"
              }`}>
                {addLunch ? "Dipilih" : "Tambahkan"}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Instant pricing breakdown card */}
      <div className="lg:col-span-5 sticky top-24">
        <div className="rounded-2xl bg-brand-dark border-2 border-brand-green-accent/30 p-6 md:p-8 space-y-6 shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-[radial-gradient(circle_at_top_right,rgba(106,168,87,0.15)_0%,transparent_70%)] pointer-events-none" />
          
          <div>
            <span className="text-[9px] uppercase font-mono tracking-widest text-brand-green-accent bg-brand-green/20 px-2.5 py-1 rounded-full border border-brand-green/30">
              ⚡ LIVE ESTIMASI RESERVASI
            </span>
            <h3 className="text-lg md:text-xl font-display font-extrabold text-brand-white uppercase mt-3 tracking-wide">
              Kalkulator Petualangan
            </h3>
            <p className="text-[10px] text-brand-white/50 font-mono mt-1">
              Savana ATV Magelang, Jawa Tengah
            </p>
          </div>

          {/* Pricing detail items */}
          <div className="space-y-3.5 border-y border-brand-white/5 py-5 text-xs">
            {/* Core base sewa */}
            <div className="flex justify-between items-center text-brand-white/80">
              <span className="font-light">Sewa {selectedPackage.name} ({units} unit)</span>
              <span className="font-mono font-medium text-brand-white">
                {formatRupiah(calculatedPricing.base)}
              </span>
            </div>

            {/* GoPro addon line */}
            {addGoPro && (
              <div className="flex justify-between items-center text-brand-white/70">
                <span className="font-light">Sewa GoPro Hero + SD Card</span>
                <span className="font-mono text-brand-white">
                  {formatRupiah(calculatedPricing.gopro)}
                </span>
              </div>
            )}

            {/* Shuttle shuttle line */}
            {addShuttle && (
              <div className="flex justify-between items-center text-brand-white/70">
                <span className="font-light">Layanan Shuttle Antar-Jemput</span>
                <span className="font-mono text-brand-white">
                  {formatRupiah(calculatedPricing.shuttle)}
                </span>
              </div>
            )}

            {/* Buffet Lunch addon line */}
            {addLunch && (
              <div className="flex justify-between items-center text-brand-white/70">
                <span className="font-light">Makan Siang Nasi Liwet ({calculatedPricing.lunchMultiplier} org)</span>
                <span className="font-mono text-brand-white">
                  {formatRupiah(calculatedPricing.lunch)}
                </span>
              </div>
            )}

            {/* No addons placeholder */}
            {!addGoPro && !addShuttle && !addLunch && (
              <p className="text-[10px] text-brand-white/40 italic text-center py-1">
                Belum ada fasilitas ekstra tambahan dipilih
              </p>
            )}
          </div>

          {/* TOTAL INVOICING PRICE */}
          <div className="flex justify-between items-end">
            <div>
              <p className="text-[10px] uppercase font-mono tracking-widest text-brand-white/40"> Total Est. Biaya </p>
              <p className="text-2xl md:text-3xl font-display font-black text-brand-orange mt-1">
                {formatRupiah(calculatedPricing.total)}
              </p>
            </div>
            <div className="text-right text-[9px] text-brand-green-accent font-mono capitalize">
              <p>Garansi Harga Pas</p>
              <p className="text-brand-white/40">Bayar Langsung Di Lokasi</p>
            </div>
          </div>

          {/* WhatsApp Directing CTA Trigger */}
          <div className="space-y-3 pt-2">
            <button
              id="calc-btn-whatsapp"
              onClick={handleBookingRedirect}
              className="w-full py-4 rounded-xl bg-gradient-to-r from-brand-green-light to-brand-green-accent text-brand-white font-display font-bold text-sm tracking-widest uppercase shadow-[0_4px_25px_rgba(45,92,33,0.3)] hover:brightness-110 hover:scale-[1.01] active:scale-[0.99] transition-all outline-none flex items-center justify-center gap-2 cursor-pointer border border-brand-green-accent/20"
            >
              <Send className="w-4 h-4 text-brand-white fill-brand-white" />
              Kirim Pesanan Ke Admin
            </button>
            <p className="text-[9px] text-brand-white/40 text-center leading-relaxed">
              *Setelah menekan tombol, rincian pesanan Anda akan terformat dan terkirim otomatis ke WhatsApp Official Savana ATV untuk konfirmasi jadwal Anda.
            </p>
          </div>

          <div className="p-3 bg-brand-green/10 border border-brand-green-accent/10 rounded-xl flex items-center gap-2.5 text-[10px] text-brand-white/70 leading-relaxed font-sans">
            <Sparkles className="w-4 h-4 text-brand-orange shrink-0 animate-bounce" />
            <span><strong>Datang Pagi Lebih Asyik!</strong> Kami menyarankan waktu kunjungan pk 08:00 WIB agar suasana sawah masih berembun sejuk.</span>
          </div>
        </div>
      </div>
    </div>
  );
}
