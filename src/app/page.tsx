import Link from "next/link";
import { CheckCircle2, MessageCircle } from "lucide-react";
import { products } from "@/data/products";
import { processes } from "@/data/processes";
import { videos } from "@/data/videos";
import { siteConfig, getWhatsAppUrl } from "@/data/site";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { SectionHeader } from "@/components/common/SectionHeader";
import { ProductCard } from "@/components/products/ProductCard";
import { VideoCard } from "@/components/videos/VideoCard";
import { RfqForm } from "@/components/forms/RfqForm";

export default function HomePage() {
  return (
    <div className="flex flex-col">
      {/* 1. Full-Width Industrial Hero Banner */}
      <section className="relative min-h-[520px] lg:min-h-[600px] w-full overflow-hidden bg-[#1A1A1A] text-white flex items-center">
        <img
          src="/images/lab-sonikator.png"
          alt="GES Ultrasonik Endustriyel Makine Hatti"
          className="absolute inset-0 h-full w-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#111111]/95 via-[#111111]/80 to-[#111111]/25" />

        <div className="relative mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="max-w-2xl space-y-6">
            <div className="h-1.5 w-16 bg-[#DF2026]" />
            <h1 className="text-3xl font-extrabold tracking-tight sm:text-5xl lg:text-[52px] lg:leading-[1.12] text-white">
              Ultrasonik Kavitasyon ile Sivi Isleme ve Endustriyel Makine
              Cozumleri
            </h1>
            <p className="text-base text-neutral-200 sm:text-lg leading-relaxed max-w-xl">
              GES Ultrasonik Makine A.S.; ultrasonik yikama hatlari, gida kesim
              makineleri, bant kaynak sistemleri, sonikatorler ve bitkisel
              ekstraksiyon unitelerini kendi muhendisligi ile uretir.
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Button asChild size="lg">
                <Link href="/#urunler">Urunleri Incele</Link>
              </Button>
              <Button
                asChild
                variant="outline"
                size="lg"
                className="bg-white text-[#1A1A1A] border-white hover:bg-neutral-100"
              >
                <Link href="/#teklif">Hemen Teklif Al</Link>
              </Button>
              <Button asChild variant="whatsapp" size="lg">
                <a
                  href={getWhatsAppUrl(
                    "Merhaba, GES Ultrasonik makineleri hakkinda teknik bilgi almak istiyorum."
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <MessageCircle className="h-4 w-4" />
                  WhatsApp Destek
                </a>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Product Categories Grid */}
      <section
        id="urunler"
        className="bg-[#F4F5F7] py-16 lg:py-20 border-b border-neutral-200 scroll-mt-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end mb-10">
            <SectionHeader
              title="Endustriyel Ultrasonik Makineler"
              subtitle="Sektorunuze ozel tasarlanmis yuksek verimli ultrasonik sistemleri inceleyin."
            />
            <Button asChild variant="outline">
              <Link href="/#teklif">Katalog & Fiyat Iste</Link>
            </Button>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* 3. Industrial Processes & Applications */}
      <section
        id="prosesler"
        className="bg-white py-16 lg:py-20 border-b border-neutral-200 scroll-mt-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end mb-10">
            <SectionHeader
              title="Ultrasonik Proses Cozumleri"
              subtitle="Bitkisel ekstraksiyondan biyogaz verim artisina kadar kanitlanmis endustriyel uygulamalar."
            />
            <Button asChild variant="outline">
              <Link href="/#teklif">Proses Danismanligi Al</Link>
            </Button>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {processes.map((proc) => (
              <Card
                key={proc.id}
                className="flex flex-col sm:flex-row overflow-hidden rounded-md border-neutral-200 hover:border-neutral-400 transition-colors shadow-none"
              >
                <div className="sm:w-44 shrink-0 bg-[#F4F5F7] flex items-center justify-center p-4 border-b sm:border-b-0 sm:border-r border-neutral-200">
                  <img
                    src={proc.image}
                    alt={proc.title}
                    className="h-32 w-full object-contain"
                  />
                </div>
                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <span className="text-xs font-bold text-[#DF2026]">
                      {proc.sector}
                    </span>
                    <h3 className="mt-1 text-lg font-bold text-[#1A1A1A]">
                      {proc.title}
                    </h3>
                    <p className="mt-2 text-sm text-neutral-600 line-clamp-2">
                      {proc.summary}
                    </p>
                  </div>
                  <div className="mt-4">
                    <Link
                      href="/#teklif"
                      className="text-sm font-semibold text-[#DF2026] hover:underline"
                    >
                      Bu Proses Icin Teklif Al
                    </Link>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Video & Working Principle Showcase */}
      <section
        id="videolar"
        className="bg-[#1A1A1A] py-16 lg:py-20 text-white scroll-mt-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end mb-10">
            <div className="space-y-2.5 max-w-2xl">
              <div className="h-1 w-12 bg-[#DF2026]" />
              <h2 className="text-2xl font-extrabold tracking-tight sm:text-3xl text-white">
                Makinelerimizi Calisirken Izleyin
              </h2>
              <p className="text-neutral-300 text-base">
                Gida kesim, bant kaynak, yikama ve sivi isleme makinelerimizin
                gercek uretim performansini inceleyin.
              </p>
            </div>
            <Button
              asChild
              variant="outline"
              className="bg-transparent text-white border-neutral-600 hover:bg-neutral-800 hover:text-white"
            >
              <Link href="/#teklif">Canli Demo Talep Et</Link>
            </Button>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {videos.map((video) => (
              <VideoCard key={video.id} video={video} />
            ))}
          </div>
        </div>
      </section>

      {/* 5. Authorized Brands */}
      <section className="border-b border-neutral-200 bg-[#F4F5F7] py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <p className="text-sm font-bold text-[#1A1A1A]">
            Turkiye Ultrasonik Yetkili Markalar ve Standartlar
          </p>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
            {siteConfig.authorizedBrands.map((brand) => (
              <div
                key={brand}
                className="flex items-center justify-center rounded-md border border-neutral-200 bg-white px-4 py-3 text-xs font-semibold text-neutral-700"
              >
                {brand}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Quick RFQ & Consultation Section */}
      <section id="teklif" className="bg-white py-16 lg:py-20 scroll-mt-24">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="space-y-6 lg:col-span-5">
            <SectionHeader
              title="Projeniz Icin En Dogru Sistemi Birlikte Belirleyelim"
              subtitle="Urun numunenizi test etmek, cihaz kiralamak veya ozel hat tasarimi icin hemen teklif isteyin."
            />
            <ul className="space-y-3 text-sm text-neutral-700">
              {[
                "24 saat icinde teknik muhendislik geri donusu",
                "Istanbul Ikitelli OSB merkezimizde numune test imkani",
                "Anahtar teslim kurulum, egitim ve yedek parca garantisi",
              ].map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <CheckCircle2 className="h-5 w-5 shrink-0 text-[#DF2026]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <Card className="bg-[#F4F5F7] border-neutral-200 rounded-md shadow-none">
              <CardHeader className="pb-2">
                <CardTitle className="text-base text-[#1A1A1A]">
                  Dogrudan Muhendislik Hatti
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-2 text-sm text-neutral-700">
                <p>
                  <strong>Telefon:</strong> {siteConfig.phonePrimary}
                </p>
                <p>
                  <strong>WhatsApp / GSM:</strong> {siteConfig.gsm}
                </p>
                <p>
                  <strong>E-Posta:</strong> {siteConfig.email}
                </p>
              </CardContent>
            </Card>
          </div>

          <div className="lg:col-span-7">
            <Card className="p-6 sm:p-8 rounded-md border-neutral-200 shadow-sm">
              <RfqForm />
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
}
