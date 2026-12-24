/**
 * ZAR STUDIO — PAKET DASAR (REPO: zar-paket-dasar)
 * ---------------------------------------------------
 * Cukup edit file ini untuk setiap pesanan baru.
 */
window.DASAR_CONFIG = {
  brand: {
    name: "ZAR STUDIO",
    tier: "Paket Dasar",
    instagram: "https://instagram.com/zar.studio.id",
    instagramHandle: "@zar.studio.id",
    whatsapp: "https://wa.me/6285709141350",
    email: "zakialfaridho7@gmail.com"
  },

  // MODE DEMO: true = ucapan hanya simulasi lokal di browser (tidak kirim ke SheetDB)
  // Ubah ke false saat membuat undangan asli untuk klien agar RSVP berjalan real-time
  demoMode: true,

  couple: {
    monogram: "F&L",
    shortTitle: "Farhan & Laila",
    dateDisplay: "18 . 07 . 2027",
    targetDateISO: "2027-07-18T09:00:00+07:00",
    coverPhoto: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=700&q=80",
    bride: {
      nick: "Laila",
      fullName: "Laila Nur Aini",
      childOrder: "Putri Pertama dari Bapak Ahmad & Ibu Siti",
      photo: "https://images.unsplash.com/photo-1591604466107-ec97de577aff?auto=format&fit=crop&w=600&q=80"
    },
    groom: {
      nick: "Farhan",
      fullName: "Farhan Malik Hakim",
      childOrder: "Putra Pertama dari Bapak Hasan & Ibu Aminah",
      photo: "https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=600&q=80"
    }
  },

  quote: {
    text: "“Dan di antara tanda-tanda kekuasaan-Nya ialah Dia menciptakan untukmu pasangan-pasangan dari jenismu sendiri, supaya kamu cenderung dan merasa tenteram kepadanya, dan dijadikan-Nya di antaramu rasa kasih dan sayang.”",
    source: "QS. Ar-Rum (30) : 21"
  },

  audioUrl: "assets/music.mp3",

  // 1 Lapisan latar tema ringan (cukup bg.webp di folder assets/)
  layers: {
    background: "assets/bg.webp"
  },

  events: [
    {
      title: "Akad Nikah",
      day: "Minggu",
      dateNum: "18",
      monthYear: "Juli 2027",
      time: "09:00 WIB - Selesai",
      venue: "Masjid Al-Ikhlas Bandar Lampung",
      address: "Jl. Pangeran Antasari, Bandar Lampung, Lampung",
      mapUrl: "https://maps.google.com/?q=Bandar+Lampung"
    },
    {
      title: "Resepsi",
      day: "Minggu",
      dateNum: "18",
      monthYear: "Juli 2027",
      time: "11:00 WIB - Selesai",
      venue: "Aula Serbaguna Bandar Lampung",
      address: "Jl. Pangeran Antasari, Bandar Lampung, Lampung",
      mapUrl: "https://maps.google.com/?q=Bandar+Lampung"
    }
  ],

  // 3 BINGKAI FOTO GALERI PAKET DASAR
  gallery: [
    { src: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=800&q=80", frame: "arch wide", caption: "Momen I" },
    { src: "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=700&q=80", frame: "rect", caption: "Momen II" },
    { src: "https://images.unsplash.com/photo-1522673607200-164d1b6ce486?auto=format&fit=crop&w=700&q=80", frame: "rect", caption: "Momen III" }
  ],

  gifts: [
    { bank: "BCA", accountNumber: "1234567890", accountName: "Farhan Malik Hakim" },
    { bank: "DANA", accountNumber: "085709141350", accountName: "Laila Nur Aini" }
  ],

  rsvpEndpoint: "https://sheetdb.io/api/v1/7t3g53jyyqrte",

  initialWishes: [
    {
      name: "ZAR STUDIO",
      attendance: "Hadir",
      message: "Selamat menempuh hidup baru Farhan & Laila. Semoga sakinah, mawaddah, warahmah!",
      time: "Baru saja"
    }
  ]
};