export interface NavChild {
  label: string;
  href: string;
}

export interface NavItem {
  label: string;
  href: string;
  children?: NavChild[];
}

export const siteConfig = {
  companyName: "GES ULTRASONIK MAKINE SAN. VE TIC. A.S.",
  shortName: "GES ULTRASONIK",
  logo: "/images/logo-3d.png",
  phonePrimary: "+90 850 303 22 77",
  phoneSecondary: "+90 212 438 45 90",
  gsm: "+90 532 782 79 35",
  whatsappNumber: "905327827935",
  whatsappBaseUrl: "https://wa.me/905327827935",
  email: "gesultrasonik@gesultrasonik.com",
  address:
    "Ikitelli OSB Ziya Gokalp Mah. Suleyman Demirel Bulvari, Mall Of Istanbul, The Office Kat: 17, No: 7/136, Basaksehir / Istanbul",
  workingHours: "Pazartesi - Cuma: 08:30 - 18:00 | Cumartesi: 09:00 - 14:00",
  navLinks: [
    { label: "Ana Sayfa", href: "/" },
    {
      label: "Urunler",
      href: "/#urunler",
      children: [
        { label: "Laboratuvar Tip Sonikator", href: "/#urunler" },
        { label: "Ultrasonik Nebulizator", href: "/#urunler" },
        { label: "Ultrasonik Cihaz Kiralama", href: "/#urunler" },
        { label: "Endustriyel Sivi Isleme", href: "/#urunler" },
        { label: "Ultrasonik Bant Kaynak", href: "/#urunler" },
        { label: "Ultrasonik Kesim", href: "/#urunler" },
        { label: "Ultrasonik Yikama", href: "/#urunler" },
        { label: "Ultrasonik Dikis", href: "/#urunler" },
        { label: "Ultrasonik Percinleme", href: "/#urunler" },
        { label: "Ultrasonik Mikronize Elek", href: "/#urunler" },
        { label: "Ultrasonik Rotary Horn", href: "/#urunler" },
        { label: "US Oto Enjektor Temizligi", href: "/#urunler" },
      ],
    },
    {
      label: "Prosesler",
      href: "/#prosesler",
      children: [
        { label: "Ultrasonik Bitki Ekstrakt", href: "/#prosesler" },
        { label: "Murekkep Dispersiyon", href: "/#prosesler" },
        { label: "Sivi Gubre Isleme", href: "/#prosesler" },
        { label: "Ultrasonik Biyogaz Artisi", href: "/#prosesler" },
        { label: "Atik Su Aritma Tesisleri", href: "/#prosesler" },
        { label: "Ultrasonik Propolis Ozutu", href: "/#prosesler" },
        { label: "Ultrasonik Kirec Onleme", href: "/#prosesler" },
        { label: "Bakteri Besleme Reaktoru", href: "/#prosesler" },
        { label: "US Maden Zenginlestirme", href: "/#prosesler" },
        { label: "Ultrasonik Sut Homojenize", href: "/#prosesler" },
        { label: "Petrol ve Su Ayristirma", href: "/#prosesler" },
      ],
    },
    {
      label: "Teknoloji",
      href: "/#prosesler",
      children: [
        { label: "Ultrasonik Atik Su Aritma", href: "/#prosesler" },
        { label: "Ultrasonik Spray Dryer", href: "/#urunler" },
        { label: "Hidrodinamik Kavitasyon", href: "/#prosesler" },
        { label: "Super Kritik Ekstraksiyon", href: "/#prosesler" },
        { label: "Ultrasonik Kavitasyon", href: "/#urunler" },
      ],
    },
    {
      label: "Daha Fazlasi",
      href: "/#videolar",
      children: [
        { label: "Endustriyel Makineler", href: "/#urunler" },
        { label: "Hat Uzeri Parcalayicilar", href: "/#urunler" },
        { label: "Ultrasonik Termo Fiksaj", href: "/#urunler" },
        { label: "Gida Makineleri", href: "/#urunler" },
        { label: "Video Galerisi", href: "/#videolar" },
      ],
    },
    { label: "Iletisim", href: "/#teklif" },
  ] as NavItem[],
  authorizedBrands: [
    "GES Ultrasonik OEM",
    "Sonochemistry Systems",
    "Hielscher Uyumlu Problar",
    "Endustriyel Piezo Transduserler",
    "Paslanmaz Proses Reaktorleri",
    "Avrupa CE Sertifikali Hatlar",
  ],
};

export function getWhatsAppUrl(message?: string): string {
  if (!message) return siteConfig.whatsappBaseUrl;
  return `${siteConfig.whatsappBaseUrl}?text=${encodeURIComponent(message)}`;
}
