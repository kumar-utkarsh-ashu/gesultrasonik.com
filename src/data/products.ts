import type { Product } from "@/types";

export const productCategories = [
  { id: "all", label: "Tum Urunler" },
  { id: "cleaning", label: "Ultrasonik Yikama" },
  { id: "welding-cutting", label: "Kesim ve Kaynak" },
  { id: "liquid-processing", label: "Sivi Isleme ve Sonikator" },
  { id: "sieving-spray", label: "Eleme ve Spray Dryer" },
  { id: "rental", label: "Cihaz Kiralama" },
] as const;

export const products: Product[] = [
  {
    id: "prod-1",
    slug: "ultrasonik-yikama",
    title: "Endustriyel Ultrasonik Yikama Makineleri",
    category: "cleaning",
    categoryLabel: "Ultrasonik Yikama",
    shortDescription:
      "Otomotiv, medikal, havacilik ve agir sanayi parcalari icin yuksek hassasiyetli kavitasyonlu yikama sistemleri.",
    fullDescription:
      "GES Ultrasonik endustriyel yikama sistemleri, karmaşık geometrili metal, plastik ve cam parcalardaki yag, karbon, talas ve polisaj kalintilarini parca yuzeyine zarar vermeden temizler. Hareketli sepet, filtreleme ve yag ayirici unitelerle tam otomasyon saglar.",
    image: "/images/yikama.png",
    videoTitle: "Hareketli Sepetli Ultrasonik Yikama Hatti Calisma Videosu",
    specs: [
      { label: "Ultrasonik Frekans", value: "28 kHz / 40 kHz" },
      { label: "Tank Kapasitesi", value: "50 L - 5000 L (Ozel Uretim)" },
      { label: "Govde Malzemesi", value: "AISI 316L / 304 Paslanmaz Celik" },
      { label: "Isitma Kontrolu", value: "Dijital PID (30 C - 85 C)" },
      { label: "Otomasyon", value: "PLC Dokunmatik Panel + Hareketli Asansor" },
    ],
    applications: [
      "Otomotiv motor bloklari, enjektor ve turbo parcalari",
      "Medikal cerrahi aletler ve implant temizligi",
      "Kuyumculuk, optik ve hassas kalip bakimi",
      "Gida sektoru ekipman ve filtre temizligi",
    ],
    advantages: [
      "Kimyasal tuketiminde %60'a varan tasarruf",
      "Kor noktalara ve mikro kanallara %100 erisim",
      "7/24 kesintisiz endustriyel calisma dayanimi",
    ],
    featured: true,
  },
  {
    id: "prod-2",
    slug: "ultrasonik-kesim",
    title: "Ultrasonik Gida ve Endustriyel Kesim Makineleri",
    category: "welding-cutting",
    categoryLabel: "Kesim ve Kaynak",
    shortDescription:
      "Pasta, baklava, peynir, sandvic ve teknik tekstillerde sifir ezilme ve puruzsuz kesim kalitesi.",
    fullDescription:
      "Yuksek frekansli titanyum bicaklar sayesinde yapiskan, yumusak veya cok katmanli urunlerde bicaga yapisma olmadan milimetrik kesim yapar. Gida guvenligine uygun hijyenik paslanmaz sase ile uretilir.",
    image: "/images/gida-kesim.png",
    videoTitle: "Ultrasonik Gida Kesim Makinesi Hat Uzeri Uygulama",
    specs: [
      { label: "Calisma Frekansi", value: "20 kHz / 35 kHz" },
      { label: "Bicak Malzemesi", value: "Grade 5 Titanyum Alasim" },
      { label: "Kesim Genisligi", value: "150 mm - 300 mm (Moduler)" },
      { label: "Sase Yapisi", value: "Gida Uyumlu AISI 304 Paslanmaz" },
      { label: "Konfigurasyon", value: "Masaustu, Yari Otomatik veya CNC Hat" },
    ],
    applications: [
      "Yas pasta, cheesecake, baklava ve helva kesimi",
      "Kasar, beyaz peynir ve donmus urun dilimleme",
      "Kauçuk, karbon fiber ve kompozit levha kesimi",
    ],
    advantages: [
      "Urunde ezilme, dagilma ve fireyi ortadan kaldirir",
      "Kendini temizleyen titresimli bicak yuzeyi",
      "Minimum bakim ve uzun bicak omru",
    ],
    featured: true,
  },
  {
    id: "prod-3",
    slug: "ultrasonik-bant-kaynak",
    title: "Ultrasonik Bant Kaynak ve Dikis Sistemleri",
    category: "welding-cutting",
    categoryLabel: "Kesim ve Kaynak",
    shortDescription:
      "Iplik, yapistirici veya sarf malzeme gerektirmeden hizli, sizdirmaz termoplastik ve teknik tekstil kaynagi.",
    fullDescription:
      "Ultrasonik bant kaynak, dikis ve rotary horn sistemlerimiz; filtre torbalari, medikal maske/onlukler, PP/PE konveyor bantlar ve ambalaj hatlarinda yuksek mukavemetli molekuler birlestirme saglar.",
    image: "/images/bant-kaynak.png",
    videoTitle: "Ultrasonik Bant Kaynak Makinesi Demo",
    specs: [
      { label: "Frekans Secenekleri", value: "20 kHz / 30 kHz / 35 kHz" },
      { label: "Jenerator Gucu", value: "1500 W - 3200 W Dijital" },
      { label: "Kaynak Hizi", value: "30 m/dk'ya kadar surekli dikis" },
      { label: "Horn Tipi", value: "Titanyum / Sertlestirilmis Celik Rotary" },
    ],
    applications: [
      "Nonwoven medikal tekstil ve koruyucu ekipman",
      "Endustriyel sivi ve toz filtre torbalari",
      "Termoplastik parca percinleme ve nokta kaynak",
    ],
    advantages: [
      "Yapistirici ve iplik maliyetini sifirlar",
      "Aninda kuruma ve yuksek cekme mukavemeti",
      "PLC kontrollu basinc ve enerji takibi",
    ],
    featured: true,
  },
  {
    id: "prod-4",
    slug: "endustriyel-sivi-isleme",
    title: "Endustriyel Sivi Isleme ve Laboratuvar Sonikatorleri",
    category: "liquid-processing",
    categoryLabel: "Sivi Isleme ve Sonikator",
    shortDescription:
      "Nano-emulsiyon, dispersiyon, homojenizasyon ve hucre parcalama icin yuksek guclu ultrasonik sonikatorler.",
    fullDescription:
      "Laboratuvar Ar-Ge olceginden saatte tonlarca kapasiteli hat uzeri akis reaktorlerine kadar tum sivi isleme surecleri icin tasarlanmistir. Pompali ve sogutma ceketli opsiyonlarla tam proses kontrolu sunar.",
    image: "/images/lab-sonikator.png",
    videoTitle: "Pompali ve Kavitasyonlu Sivi Isleme Reaktoru",
    specs: [
      { label: "Guc Araligi", value: "500 W (Lab) - 16.000 W (Endustriyel)" },
      { label: "Frekans", value: "20 kHz Otomatik Rezonans Takibi" },
      { label: "Akis Kapasitesi", value: "0.5 L/saat - 10.000 L/saat" },
      { label: "Reaktor Basinci", value: "5 Bar'a kadar basinca dayanikli" },
    ],
    applications: [
      "Murekkep, boya ve grafen dispersiyonu",
      "Sut, meyve suyu ve kozmetik homojenizasyonu",
      "Sivi gubre ve kimyasal reaksiyon hizlandirma",
    ],
    advantages: [
      "Mikron alti ve nano boyutlu partikul dagilimi",
      "Diger mekanik homojenizatorlere gore dusuk enerji sarfiyati",
      "Kolay olceklenebilir (Lab -> Pilot -> Seri Uretim)",
    ],
    featured: true,
  },
  {
    id: "prod-5",
    slug: "ultrasonik-spray-dryer",
    title: "Ultrasonik Spray Dryer ve Mikronize Elek Sistemleri",
    category: "sieving-spray",
    categoryLabel: "Eleme ve Spray Dryer",
    shortDescription:
      "Maksimum pulverizasyon ve tikanmasiz mikron alti toz eleme teknolojileri.",
    fullDescription:
      "Ultrasonik spray dryer nozullari, viskoz veya hassas sivilarin uniform damlacik boyutunda atomize edilmesini saglar. Ultrasonik mikronize elekler ise metal tozu, toz boya, kakao ve baharatlarda elek gozlerinin tikanmasini tamamen onler.",
    image: "/images/bitki-ekstraksiyon.png",
    videoTitle: "Ultrasonik Toz Eleme ve Spray Dryer Calisma Prensibi",
    specs: [
      { label: "Elek Goz Araligi", value: "20 Mikron - 500 Mikron" },
      { label: "Atomizasyon Frekansi", value: "40 kHz - 120 kHz" },
      { label: "Malzeme Uyumlulugu", value: "Metal Tozu, Gida, Ilac, Kimya" },
    ],
    applications: [
      "Metal tozu (3D baski), toz boya ve seramik eleme",
      "Kakao, baharat, sut tozu ve aromatik kurutma",
      "Ince film kaplama ve farmasotik mikro-enkapsulasyon",
    ],
    advantages: [
      "Elek kapasitesinde %300'e varan artis",
      "Tikanma ve topaklanma sorununu ortadan kaldirir",
      "Mevcut eleklere hizli retrofit uyumu",
    ],
    featured: true,
  },
  {
    id: "prod-6",
    slug: "ultrasonik-cihaz-kiralama",
    title: "Ultrasonik Cihaz Kiralama ve Pilot Deneme Hizmeti",
    category: "rental",
    categoryLabel: "Cihaz Kiralama",
    shortDescription:
      "Yatirim oncesi kendi tesisinizde proses dogrulamasi icin kisa ve uzun donemli cihaz kiralama.",
    fullDescription:
      "Ar-Ge projelerinizde veya sezonluk uretim artislarda yuksek yatirim maliyeti olmadan laboratuvar ve pilot olcekli ultrasonik sonikator, yikama ve kesim unitelerimizi kiralayabilirsiniz.",
    image: "/images/lab-sonikator.png",
    videoTitle: "Kiralik Pilot Ultrasonik Test Uniteleri",
    specs: [
      { label: "Kiralama Suresi", value: "Haftalik / Aylik / Proje Bazli" },
      { label: "Kapsam", value: "Kurulum + Operator Egitimi + Teknik Destek" },
      { label: "Mevcut Cihazlar", value: "Sonikator, Yikama Tanki, Kesim Unitesi" },
    ],
    applications: [
      "Universite ve Sanayi Ar-Ge laboratuvar testleri",
      "Ekstraksiyon ve biyogaz verim pilot denemeleri",
      "Satinalma oncesi fizibilite calismalari",
    ],
    advantages: [
      "Satin alma kararinda %100 risk azaltma",
      "Hizli sevkiyat ve yerinde devreye alma",
      "Satin alma durumunda kiralama bedelinden mahsup imkani",
    ],
    featured: true,
  },
];
