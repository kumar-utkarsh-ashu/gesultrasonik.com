import type { TechnologyItem } from "@/types";

export const technologies: TechnologyItem[] = [
  {
    id: "tech-1",
    slug: "ultrasonik-kavitasyon",
    title: "Ultrasonik Kavitasyon Teknolojisi",
    summary:
      "20 kHz - 40 kHz ses dalgalarinin sivi icinde olusturdugu mikro kabarciklarin yuksek enerjiyle cokmesi prensibi.",
    workingPrinciple: [
      "Dijital jenerator sebeke elektrigini yuksek frekansli elektrik sinyaline donusturur.",
      "Piezo transduser bu sinyali mekanik titresime cevirir ve sonotrod (horn) uzerinden siviya aktarir.",
      "Sivida olusan milyonlarca mikroskobik vakum kabarcigi buyur ve aniden cokerek lokal yuksek basinc ve mikro jetler olusturur.",
    ],
    benefits: [
      "Kimyasal kullanmadan derinlemesine temizlik ve hucre parcalama",
      "Proses surelerinde %50 ila %80 kisalma",
      "Tekrarlanabilir, dijital olarak kontrol edilebilir sonuclar",
    ],
    image: "/images/lab-sonikator.png",
  },
  {
    id: "tech-2",
    slug: "hidrodinamik-kavitasyon",
    title: "Hidrodinamik Kavitasyon Sistemleri",
    summary:
      "Buyuk hacimli akiskanlarda pompa ve ozel geometrili nozullar ile surekli kavitasyon uretimi.",
    workingPrinciple: [
      "Sivi yuksek basinc altinda ozel tasarlanmis daralan-genisleyen nozullardan gecirilir.",
      "Basinc dususu ile olusan kavitasyon bulutu akis boyunca homojen enerji yayar.",
      "Atik su aritma, biyogaz ve sivi gubre homojenizasyonunda yuksek debili cozum sunar.",
    ],
    benefits: [
      "Saatte onlarca ton sivi isleme kapasitesi",
      "Hareketli parca icermeyen dusuk bakim maliyeti",
      "Mevcut boru hatlarina kolay entegrasyon",
    ],
    image: "/images/bitki-ekstraksiyon.png",
  },
  {
    id: "tech-3",
    slug: "super-kritik-ekstraksiyon",
    title: "Ultrasonik Destekli Super Kritik Ekstraksiyon",
    summary:
      "CO2 super kritik akiskan ile ultrasonik dalgalari birlestiren yeni nesil saf ekstraksiyon teknolojisi.",
    workingPrinciple: [
      "Yuksek basinc altindaki reaktor icerisine entegre ultrasonik problar yerlestirilir.",
      "Cozucu kalintisi birakmadan %100 saf bitkisel yag ve aktif bilesen elde edilir.",
      "Gida, farmasotik ve kozmetik standartlarina tam uyumludur.",
    ],
    benefits: [
      "Sifir kimyasal solvent kalintisi",
      "Daha dusuk calisma basinci ve enerji tasarrufu",
      "Yuksek saflikta premium son urun",
    ],
    image: "/images/bitki-ekstraksiyon.png",
  },
];
