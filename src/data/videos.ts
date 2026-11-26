import type { VideoItem } from "@/types";

export const videos: VideoItem[] = [
  {
    id: "vid-1",
    title: "Ultrasonik Gida Kesim Makinesi - Sifir Fire Dilimleme",
    category: "Gida Makineleri",
    duration: "01:45",
    description:
      "Titanyum ultrasonik bicagin yumusak ve katmanli urunleri ezmeden, bicaga yapismadan nasil kestigini izleyin.",
    thumbnail: "/images/gida-kesim.png",
    relatedProductSlug: "ultrasonik-kesim",
  },
  {
    id: "vid-2",
    title: "Hareketli Sepetli Endustriyel Ultrasonik Yikama Hatti",
    category: "Ultrasonik Yikama",
    duration: "02:15",
    description:
      "Agir sanayi ve otomotiv parcalarinin kavitasyonlu tank icinde yag ve kirlerden arindirilma sureci.",
    thumbnail: "/images/yikama.png",
    relatedProductSlug: "ultrasonik-yikama",
  },
  {
    id: "vid-3",
    title: "Ultrasonik Bant Kaynak ve Surekli Dikis Uygulamasi",
    category: "Kesim ve Kaynak",
    duration: "01:30",
    description:
      "Iplik ve yapistirici olmadan termoplastik ve nonwoven kumasta yuksek hizli molekuler kaynak.",
    thumbnail: "/images/bant-kaynak.png",
    relatedProductSlug: "ultrasonik-bant-kaynak",
  },
  {
    id: "vid-4",
    title: "Laboratuvar ve Pilot Tip Pompali Sonikator Calismasi",
    category: "Sivi Isleme",
    duration: "02:05",
    description:
      "Sivi dispersiyon ve bitkisel ekstraksiyon icin surekli akisli kavitasyon reaktoru demo goruntusu.",
    thumbnail: "/images/lab-sonikator.png",
    relatedProductSlug: "endustriyel-sivi-isleme",
  },
];
