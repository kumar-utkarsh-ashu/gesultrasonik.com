import type { ProcessItem } from "@/types";

export const processes: ProcessItem[] = [
  {
    id: "proc-1",
    slug: "ultrasonik-bitki-ekstrakt",
    title: "Ultrasonik Bitki Ekstraksiyonu ve Propolis Ozutu",
    sector: "Gida, Kozmetik ve Ilac",
    summary:
      "Tibbi ve aromatik bitkilerden etken maddelerin dusuk sicaklikta, yuksek verimle hizli ekstraksiyonu.",
    problemSolved:
      "Geleneksel sicak ekstraksiyon yontemleri saatler surer ve isiya duyarli vitamin/fenolik bilesikleri bozar.",
    solutionDetails:
      "Ultrasonik kavitasyon, bitki hucre duvarlarini mekanik olarak parcalayarak cozucunun hucre icine aninda nufuz etmesini saglar. Ekstraksiyon suresi saatlerden dakikalara iner ve verim %40'a kadar artar.",
    relatedProductSlugs: ["endustriyel-sivi-isleme", "ultrasonik-cihaz-kiralama"],
    image: "/images/bitki-ekstraksiyon.png",
  },
  {
    id: "proc-2",
    slug: "ultrasonik-biyogaz-artisi",
    title: "Ultrasonik Biyogaz Verim Artisi ve Atik Su Aritma",
    sector: "Enerji ve Cevre",
    summary:
      "Biyogaz tesislerinde camur parcalama ile metan gaz uretiminde %25 - %50 artis.",
    problemSolved:
      "Organik atik ve aritma camurlarindaki mikrobiyal floklar anaerobik curutuculerde yavas parcalanir.",
    solutionDetails:
      "Hat uzeri ultrasonik parcalayici reaktorlerimiz curutucu oncesinde camur hucrelerini parcalayarak bakterilerin beslenmesini hizlandirir, biyogaz verimini artirir ve bertaraf edilecek camur hacmini azaltir.",
    relatedProductSlugs: ["endustriyel-sivi-isleme"],
    image: "/images/lab-sonikator.png",
  },
  {
    id: "proc-3",
    slug: "murekkep-dispersiyon",
    title: "Murekkep, Boya ve Nanomalzeme Dispersiyonu",
    sector: "Kimya ve Malzeme",
    summary:
      "Topaklanmis pigmentlerin ve nano partikullerin homojen ve kararli sekilde dagitilmasi.",
    problemSolved:
      "Mekanik karistiricilar nano olcekteki aglomeratlari kirmada yetersiz kalir ve renk/iletkenlik tutarsizligi yaratir.",
    solutionDetails:
      "Yuksek siddetli kavitasyon sok dalgalari partikuller arasi van der Waals baglarini kirarak uzun sure cokmeyen, ultra ince dispersiyonlar elde edilmesini saglar.",
    relatedProductSlugs: ["endustriyel-sivi-isleme", "ultrasonik-spray-dryer"],
    image: "/images/lab-sonikator.png",
  },
  {
    id: "proc-4",
    slug: "ultrasonik-kirec-onleme",
    title: "Ultrasonik Kirec Onleme ve Petrol-Su Ayristirma",
    sector: "Enerji ve Maden",
    summary:
      "Boru hatlari ve esanjorlerde kimyasalsiz kirec onleme ve hizli faz ayristirma.",
    problemSolved:
      "Kirec birikimi isi transferini dusurur, petrol-su emulsiyonlari ise geleneksel ayiricilarda zor cozulur.",
    solutionDetails:
      "Ultrasonik dalgalar kristal yapisini bozarak yuzeye tutunmayi engeller ve emulsiye fazlarin hizla birlesip ayrismasini destekler.",
    relatedProductSlugs: ["endustriyel-sivi-isleme"],
    image: "/images/yikama.png",
  },
];
