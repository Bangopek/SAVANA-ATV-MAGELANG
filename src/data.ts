import { Track, PricingPackage, Facility, Advantage, Testimonial, FAQItem, GalleryItem } from "./types";

export const TRACKS: Track[] = [
  {
    id: "track-1",
    name: "Track Santai",
    description: "Cocok untuk pemula, anak-anak, dan keluarga yang ingin menikmati pemandangan pedesaan Magelang secara nyaman dan santai tanpa perlu takut medan yang ekstrem.",
    duration: "30 - 45 Menit",
    thrillLevel: 2,
    difficulty: "Mudah",
    bestFor: "Keluarga, Anak-anak, dan Pemula yang baru pertama kali mengoperasikan ATV",
    image: "https://lh3.googleusercontent.com/gps-cs-s/APNQkAFkoWVSM2dl-LfNiTbC4gT8GPNl-Z1mcHTUQig7F-KWUr8_stKdxPmp6KB0gaYb_3mrynJEczF5dBi6pEYIHne9sWFhSYDctAGLHmKpKuvLwGfz-nS26n41VKAZolmYxJNpt5R9=s680-w680-h510-rw",
    highlights: ["Pedesaan Asri", "Ramah Anak & Lansia", "Berlatih Kendali Dasar"]
  },
  {
    id: "track-2",
    name: "Track Sawah",
    description: "Menjelajahi tepian persawahan terasering khas Magelang. Rasakan sensasi berkendara di jalan tanah liat bergelombang diiringi hembusan angin sepoi-sepoi berpemandangan pegunungan asri.",
    duration: "60 Menit",
    thrillLevel: 3,
    difficulty: "Sedang",
    bestFor: "Penyuka pemandangan foto landscape, pemuda, dan rombongan keluarga",
    image: "https://kabarhandayani.com/wp-content/uploads/2024/12/IMG_7028-scaled.jpg",
    highlights: ["Lansekap Sawah Hijau", "Gunung Merapi Backdrop", "Jalur Tanah Bergelombang"]
  },
  {
    id: "track-3",
    name: "Track Hutan",
    description: "Tembus rindangnya hutan pinus dan pepohonan tropis Magelang dengan rintangan jalan berakar, rimbun, penuh tanjakan dan turunan tanah basah yang meliuk-liuk.",
    duration: "90 Menit",
    thrillLevel: 4,
    difficulty: "Menantang",
    bestFor: "Komunitas, pecinta alam rimba, remaja, dan pencari tantangan manuver",
    image: "https://lh3.googleusercontent.com/gps-cs-s/APNQkAEF9qOv73SCQc4lwxKyNpMlVTpk3l14cMwGAN5LYWuxglE5YhYNS3wxXr8vu0wimpp-FJfR81XOQWqlQjNZuRiXzWiZogjq74s3f_cZKuUXlIzoS58r-MHpgygglPizqy8tUgM=s680-w680-h510-rw",
    highlights: ["Misty Pine Forest Trails", "Tanjakan Tanah Licin", "Halangan Akar Pohon Alami"]
  },
  {
    id: "track-4",
    name: "Track Sungai",
    description: "Jalur petualangan paling seru dan basah! Menerjang jeram dangkal, bebatuan licin, serta kubangan lumpur pekat di aliran sungai lereng gunung yang segar nan menantang.",
    duration: "90 - 120 Menit",
    thrillLevel: 5,
    difficulty: "Ekstrem",
    bestFor: "Adrenalin junkies, petualang sejati, dan Anda yang ingin basah serta kotor penuh keseruan",
    image: "https://i0.wp.com/kabarhandayani.com/wp-content/uploads/2025/12/pindul.jpeg?resize=600%2C338&ssl=1",
    highlights: ["Sensasi Splash Air Jeram", "Kubangan Lumpur Ekstrem", "Batu Sungai Licin", "Spot Foto Water action"]
  }
];

export const PRICING_PACKAGES: PricingPackage[] = [
  {
    id: "pkg-1",
    name: "Paket Single",
    price: 150000,
    priceUnit: "/ unit ATV",
    description: "Sempurna untuk Anda yang berjiwa petualang mandiri dan ingin kendali penuh menaklukkan track menantang.",
    features: [
      "1 Unit ATV khusus untuk Anda (1 Rider)",
      "Pilihan bebas rute Track (Santai / Sawah / Hutan / Sungai)",
      "Helm steril & Sepatu boot karet anti-lumpur",
      "Briefing safety operasional unit",
      "Sesi pemanasan peregangan otot sebelum riding",
      "Pendampingan Leader / Marshall profesional",
      "Dokumentasi Foto & Video cinematic di spot eksotis gratis",
      "Free loker penyimpanan barang bersegel",
      "Minuman teh hangat / kelapa muda segar penutup"
    ],
    badge: "Solo Explorer",
    glowColor: "green"
  },
  {
    id: "pkg-2",
    name: "Paket Tandem",
    price: 220000,
    priceUnit: "/ unit ATV",
    description: "Berbagi kemudi dan keseruan bersama kawan, pasangan, atau anak tercinta dalam satu unit tandem yang kokoh.",
    features: [
      "1 Unit ATV Tandem premium (1 Pengemudi + 1 Penumpang)",
      "Pilihan bebas rute Track yang diinginkan bersama",
      "2 Set Helm steril & Sepatu boot karet lengkap",
      "Briefing keselamatan berkendara tandem",
      "Pemanasan peregangan otot bersama tim rescue",
      "Guiding dari Lead Marshall sepanjang perjalanan",
      "Dokumentasi foto cinematic & video reels Instagramable gratis",
      "Free loker penyimpanan barang berukuran besar",
      "2 Porsi minuman teh hangat / air kelapa kelapa muda gratis"
    ],
    badge: "Best Adventure Berdua",
    glowColor: "orange",
    isBestAdventure: true
  },
  {
    id: "pkg-3",
    name: "Paket Rombongan",
    price: 130000,
    priceUnit: "/ unit (Min. 5 Unit)",
    description: "Paket hemat khusus arisan, gathering instansi, outbound korporat, atau rombongan pertemanan Anda.",
    features: [
      "Minimal sewa 5 unit ATV (bebas kombinasi Single/Tandem)",
      "Tarif spesial lebih hemat dibanding harga reguler",
      "Kombinasi rute terlengkap (Pedesaan -> Sawah -> Hutan -> Sungai)",
      "Marshall tambahan khusus untuk koordinasi rombongan",
      "Tim Dokumentasi eksklusif + Drone shoot cinematic (bila kuota >10 unit)",
      "Sesi ice-breaking pemanasan interaktif kelompok",
      "Akses area transit gazebo tepi sungai eksklusif",
      "Makan siang tradisional nasi liwet prasmanan Magelang (Opsional tambahan)"
    ],
    badge: "Gathering & Outbound",
    glowColor: "soil"
  }
];

export const FACILITIES: Facility[] = [
  {
    id: "fac-1",
    name: "Helm Lengkap Higienis",
    description: "Helm standar keselamatan berkualitas tinggi, dibersihkan dan disemprot disinfektan wangi sebelum dipakai.",
    iconName: "ShieldAlert"
  },
  {
    id: "fac-2",
    name: "Ukuran Sepatu Lengkap",
    description: "Sepatu boot karet anti slip tersedia dari ukuran anak-anak hingga dewasa jumbo untuk kenyamanan kaki.",
    iconName: "Footprints"
  },
  {
    id: "fac-3",
    name: "Loker Gratis",
    description: "Loker penyimpanan barang bawaan pribadi yang aman dan dikunci sendiri oleh pengunjung.",
    iconName: "Lock"
  },
  {
    id: "fac-4",
    name: "Toilet & Bilas Nyaman",
    description: "Tempat bersih untuk mandi dan bilas badan pascalumpur sungai, dilengkapi sabun dan pancuran air segar.",
    iconName: "Droplet"
  },
  {
    id: "fac-5",
    name: "Kantin Makan & Minum",
    description: "Kantin yang menyajikan mie instan hangat, kelapa muda parut murni, kopi jahe, dan bermacam jajanan desa.",
    iconName: "Coffee"
  },
  {
    id: "fac-6",
    name: "Briefing Mengemudi",
    description: "Pemahaman menyeluruh mengenai kontrol gas jempol, rem tangan, dan etika berkendara sebelum tancap gas.",
    iconName: "Presentation"
  },
  {
    id: "fac-7",
    name: "Pemanasan Fisik",
    description: "Sesi relaksasi otot singkat dipimpin oleh tim instruktur agar menghindari kram saat menerjang area berbatu.",
    iconName: "Activity"
  },
  {
    id: "fac-8",
    name: "Leader & Pemandu Profesional",
    description: "Marshall terlatih bersertifikasi pertolongan pertama yang ramah dan siap membantu menarik ATV jika stuck.",
    iconName: "MapPin"
  },
  {
    id: "fac-9",
    name: "Fotografer Gratis",
    description: "Tim fotografer professional kami siap memotret momen terbaik aksi menerabas air Anda di sudut-sudut visual terbaik.",
    iconName: "Camera"
  },
  {
    id: "fac-10",
    name: "Safety Equipment Lengkap",
    description: "Pelindung siku, lutut, dan jaket tipis tambahan jikalau diperlukan sesuai medan track yang akan dipilih.",
    iconName: "Heart"
  },
  {
    id: "fac-11",
    name: "Banyak Unit ATV Terawat",
    description: "Puluhan unit motor ATV tangguh (150cc - 250cc) bertransmisi matik yang rajin diservis bulanan.",
    iconName: "Zap"
  }
];

export const ADVANTAGES: Advantage[] = [
  {
    id: "adv-1",
    title: "Hidden Gem Wisata Magelang",
    description: "Berlokasi di desa wisata asri Magelang yang sepi polusi, tersembunyi dengan alam yang masih murni 100%.",
    iconName: "Compass"
  },
  {
    id: "adv-2",
    title: "View Alam Pedesaan Asli",
    description: "Melintasi pemandangan gunung kembar ganda nan megah berselimut kabut serta hamparan sawah hijau membentang luas.",
    iconName: "Mountain"
  },
  {
    id: "adv-3",
    title: "Aman untuk Semua Pemula",
    description: "Semua unit bertransmisi otomatis (matic). Cukup gas dan rem, anak-anak dan wanita dipastikan langsung jago menyetir.",
    iconName: "Users"
  },
  {
    id: "adv-4",
    title: "Team Ramah & Humoris",
    description: "Pemandu lokal kami asyik, komunikatif, gemar bercanda, dan siap melayani pengambilan video sinematik ala selebgram.",
    iconName: "Smile"
  },
  {
    id: "adv-5",
    title: "Spot Foto Tak Terhingga",
    description: "Dari gemercik air sungai eksotis hingga deretan rimbun pohon pinus yang berkabut tebal. Semuanya estetik!",
    iconName: "Camera"
  },
  {
    id: "adv-6",
    title: "Adventure Seru Harga Bersahabat",
    description: "Pengalaman wisata sekelas resor premium tapi dengan tarif lokal ramah dompet mulai dari 100 ribuan rupiah saja.",
    iconName: "DollarSign"
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "test-1",
    name: "Aris Munandar",
    role: "Komunitas Motor Jogja",
    quote: "Gila sih track sungainya pecah banget! Airnya dingin dan seger banget. Motor ATV-nya juga sehat semua, ga ada mogok pas nerobos batu. Marshalnya gercep pas ban saya nyangkut di lumpur. Sangat worth it!",
    avatarSeed: "Aris",
    rating: 5,
    trackUsed: "Track Sungai Ekstrem"
  },
  {
    id: "test-2",
    name: "Dian Sastrowardoyo",
    role: "Ibu Rumah Tangga (Surakarta)",
    quote: "View persawahannya bikin candu. Udara Magelang di sini beneran bersih banget, beda banget sama kota asal. Anak-anak saya umur 10 tahun naik yang paket tandem sama bapaknya seneng pol, aman banget karena ada pengarahan dulu.",
    avatarSeed: "Dian",
    rating: 5,
    trackUsed: "Track Sawah + Santai"
  },
  {
    id: "test-3",
    name: "Rian Ekky Pradipta",
    role: "Karyawan Swasta (Semarang)",
    quote: "Pertama kali naik ATV langsung ketagihan! Trek hutan pinusnya menantang, banyak belokan tajam dan licin. Ditambah dapet dokumentasi foto cinematic gratis yang hasilnya keren abis, tinggal upload ke reels Instagram.",
    avatarSeed: "Rian",
    rating: 5,
    trackUsed: "Track Hutan Penjelajah"
  },
  {
    id: "test-4",
    name: "Fadhilah Rahma",
    role: "Travel Vlogger (TikToker)",
    quote: "Leader dan fotografer savana atv ramah banget, pinter nyari angle cinematic pas kita lagi nge-drift di sungai. Harganya terlampau bersahabat buat fasilitas selengkap ini. Wajib masuk list wisata Magelang!",
    avatarSeed: "Fadhilah",
    rating: 5,
    trackUsed: "Track Sungai & Sawah"
  },
  {
    id: "test-5",
    name: "Nicholas Saputra",
    role: "Fotografer Freelance",
    quote: "Worth it banget buat healing dan memacu adrenalin bareng temen kantor. Lokasinya benar-benar tersembunyi (hidden gem). Sunset riding di rute sawah menjelang sore luar biasa magis cahayanya.",
    avatarSeed: "Nicholas",
    rating: 5,
    trackUsed: "Paket Rombongan (Sawah & Hutan)"
  }
];

export const FAQ_ITEMS: FAQItem[] = [
  {
    id: "faq-1",
    question: "Apakah aman untuk pemula yang belum pernah naik motor?",
    answer: "Sangat aman! Unit ATV kami menggunakan transmisi matic digital penuh (cukup gas di jempol tangan kanan dan rem seperti sepeda). Tim marshall kami akan mendampingi Anda penuh dari start hingga finish, serta memberikan pelatihan kemudi singkat di sirkuit percobaan."
  },
  {
    id: "faq-2",
    question: "Apakah dikenakan biaya tambahan untuk pemandu dan fotografer?",
    answer: "Tidak ada biaya tambahan alias GRATIS! Semua paket harga Savana ATV Magelang sudah mencakup pemandu (Leader/Marshall) profesional yang menjaga keamanan Anda, serta fotografer yang merekam keseruan Anda selama menjajaki track."
  },
  {
    id: "faq-3",
    question: "Apakah disediakan helm dan sepatu boot pelindung?",
    answer: "Ya, kami menyediakan perlengkapan keselamatan standar gratis lengkap, termasuk Helm khusus berbagai ukuran dan Sepatu Boot Karet anti air agar kaki Anda tetap kering dan aman dari kotoran lumpur atau luka benturan batu."
  },
  {
    id: "faq-4",
    question: "Apakah anak-anak diperbolehkan untuk naik ATV?",
    answer: "Boleh sekali! Untuk anak di bawah umur 12 tahun disarankan mengambil Paket Tandem (berboncengan) dengan orang dewasa demi keselamatan. Sedangkan anak umur 12 tahun ke atas yang tinggi badannya sudah proporsional dapat mengendarai ATV secara mandiri di Track Santai dan Sawah dengan pantauan marshall."
  },
  {
    id: "faq-5",
    question: "Berapa minimal pemesanan untuk dapat Paket Rombongan?",
    answer: "Paket Rombongan berlaku untuk pemesanan minimal 5 unit ATV. Paket ini sangat cocok untuk komunitas, reuni sekolah, outing kantor, maupun piknik rombongan keluarga besar karena menghemat pengeluaran per unit secara signfikan."
  },
  {
    id: "faq-6",
    question: "Apa sih rute trek yang paling direkomendasikan dan favorit?",
    answer: "Rute terfavorit pengunjung kami adalah kombinasi antara Trek Sawah dan Trek Sungai. Anda akan disuguhkan pemandangan asri pedesaan sawah hijau di awal sesi, lalu dihantam keseruan basah-basahan mencipratkan air di sepanjang jalur sungai berbatu di paruh akhir petualangan!"
  },
  {
    id: "faq-7",
    question: "Apakah kita perlu membawa baju ganti?",
    answer: "Sangat disarankan membawa minimal satu setel baju ganti, celana, serta handuk mandian. Utamanya bagi Anda yang memilih Track Sungai atau Hutan, cipratan air sungai dan lumpur tanah yang seru dipastikan akan membasahi pakaian Anda."
  }
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "gal-1",
    title: "Cipratan Air Sungai Ekstrem",
    tag: "sungai",
    image: "https://lh3.googleusercontent.com/gps-cs-s/APNQkAEF9qOv73SCQc4lwxKyNpMlVTpk3l14cMwGAN5LYWuxglE5YhYNS3wxXr8vu0wimpp-FJfR81XOQWqlQjNZuRiXzWiZogjq74s3f_cZKuUXlIzoS58r-MHpgygglPizqy8tUgM=s680-w680-h510-rw",
    description: "Pesesta memacu penuh ATV-nya menembus derasnya air sungai berbatu Magelang."
  },
  {
    id: "gal-2",
    title: "Menebus Hutan Pinus Berkabut",
    tag: "hutan",
    image: "https://lh3.googleusercontent.com/gps-cs-s/APNQkAFkoWVSM2dl-LfNiTbC4gT8GPNl-Z1mcHTUQig7F-KWUr8_stKdxPmp6KB0gaYb_3mrynJEczF5dBi6pEYIHne9sWFhSYDctAGLHmKpKuvLwGfz-nS26n41VKAZolmYxJNpt5R9=s680-w680-h510-rw",
    description: "Pemandangan mistis nan menawan saat ATV beriringan melintasi rimbunnya hutan pinus pagi hari."
  },
  {
    id: "gal-3",
    title: "Pariwisata Sawah Terasering",
    tag: "sawah",
    image: "https://kabarhandayani.com/wp-content/uploads/2024/12/IMG_7028-scaled.jpg",
    description: "Latar panorama sawah hijau berlatar belakang siluet gunung di Magelang Jawa Tengah."
  },
  {
    id: "gal-4",
    title: "Safety Briefing Sebelum Berpetualang",
    tag: "briefing",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT-ofCnoEY7QTtKQ6v2lMGnWXl03jVY9JKxZw&s",
    description: "Marshall kami menerangkan tata laksana kemudi safety dan simulasi darurat kepada para tamu."
  },
  {
    id: "gal-5",
    title: "Sore Santai Menjelang Sunset",
    tag: "sunset",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQUQSU_Ncp7h4S3ef7SkxGjmB5k0iz5LlpPyg&s",
    description: "Peserta menikmati keemasan sunset magis lereng gunung sembari berkendara perlahan."
  }
];

export const SOCIAL_LINKS = {
  instagram: "https://www.instagram.com/p/DEXQV4PSJuS/?hl=zh-cn",
  tiktok: "https://www.tiktok.com/@atv_savana", // user specified @atv savana as tiktok, we link the handle beautifully
  whatsapp: "https://wa.me/6285291888323", // Telepon: 0852-9188-8323
  googleMaps: "https://maps.app.goo.gl/XxZsabG2gYkMHe7N7", // Google Maps Shortened URL
  blogPost: "https://kabarhandayani.com/savana-atv-destinasi-wisata-adventure-pertama-di-secang-magelang/"
};
