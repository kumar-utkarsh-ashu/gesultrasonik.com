import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  CheckCircle2,
  FileDown,
  MessageCircle,
  PlayCircle,
} from "lucide-react";
import { products } from "@/data/products";
import { getWhatsAppUrl } from "@/data/site";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export function generateStaticParams() {
  return products.map((product) => ({ slug: product.slug }));
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = products.find((p) => p.slug === slug);

  if (!product) {
    notFound();
  }

  return (
    <div className="bg-white py-10 lg:py-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Breadcrumb */}
        <div>
          <Link
            href="/urunler"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-600 hover:text-[#DF2026]"
          >
            <ArrowLeft className="h-4 w-4" />
            Tum Urunlere Don
          </Link>
        </div>

        {/* Top Overview */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 items-start">
          <div className="lg:col-span-6 rounded-2xl border border-slate-200 bg-slate-50 p-8 flex items-center justify-center">
            <img
              src={product.image}
              alt={product.title}
              className="max-h-96 w-full object-contain"
            />
          </div>

          <div className="lg:col-span-6 space-y-6">
            <Badge>{product.categoryLabel}</Badge>
            <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
              {product.title}
            </h1>
            <p className="text-base text-slate-600 leading-relaxed">
              {product.fullDescription}
            </p>

            {/* Quick Advantages */}
            <div className="space-y-2.5 rounded-xl bg-slate-50 p-5 border border-slate-200">
              <h2 className="text-sm font-bold uppercase tracking-wider text-slate-900">
                One Cikan Avantajlar
              </h2>
              <ul className="space-y-2 text-sm text-slate-700">
                {product.advantages.map((adv) => (
                  <li key={adv} className="flex items-start gap-2">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-[#DF2026] mt-0.5" />
                    <span>{adv}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Action CTAs */}
            <div className="flex flex-wrap gap-3 pt-2">
              <Button asChild size="lg">
                <Link href={`/iletisim?type=quote&product=${product.slug}`}>
                  Bu Urun Icin Teklif Al
                </Link>
              </Button>
              <Button asChild variant="whatsapp" size="lg">
                <a
                  href={getWhatsAppUrl(
                    `Merhaba, "${product.title}" hakkinda teknik detay ve fiyat teklifi almak istiyorum.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <MessageCircle className="h-4 w-4" />
                  WhatsApp ile Bilgi Al
                </a>
              </Button>
              <Button asChild variant="outline" size="lg">
                <Link href="/videolar">
                  <PlayCircle className="h-4 w-4" />
                  Calisma Videosu
                </Link>
              </Button>
            </div>
          </div>
        </div>

        {/* Tabs: Specs, Applications, Video */}
        <Tabs defaultValue="specs" className="w-full">
          <TabsList className="w-full sm:w-auto overflow-x-auto">
            <TabsTrigger value="specs">Teknik Ozellikler</TabsTrigger>
            <TabsTrigger value="applications">Kullanim Alanlari</TabsTrigger>
            <TabsTrigger value="video">Video & Dokuman</TabsTrigger>
          </TabsList>

          <TabsContent value="specs">
            <Card>
              <CardHeader>
                <CardTitle>Teknik Spesifikasyon Tablosu</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="divide-y divide-slate-200 border border-slate-200 rounded-lg overflow-hidden">
                  {product.specs.map((spec) => (
                    <div
                      key={spec.label}
                      className="grid grid-cols-1 sm:grid-cols-3 bg-white even:bg-slate-50 p-4 text-sm"
                    >
                      <span className="font-semibold text-slate-900">
                        {spec.label}
                      </span>
                      <span className="sm:col-span-2 text-slate-700 mt-1 sm:mt-0">
                        {spec.value}
                      </span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="applications">
            <Card>
              <CardHeader>
                <CardTitle>Endustriyel Kullanim Alanlari</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {product.applications.map((app) => (
                    <li
                      key={app}
                      className="flex items-start gap-2.5 rounded-lg border border-slate-200 p-4 text-sm text-slate-700"
                    >
                      <CheckCircle2 className="h-5 w-5 shrink-0 text-[#DF2026]" />
                      <span>{app}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="video">
            <Card>
              <CardHeader>
                <CardTitle>{product.videoTitle}</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="rounded-xl bg-slate-950 p-8 text-center text-white space-y-3">
                  <PlayCircle className="mx-auto h-12 w-12 text-[#DF2026]" />
                  <p className="text-sm text-slate-300 max-w-lg mx-auto">
                    Canli WordPress surumunde bu alanda makinenin gercek calisma
                    videosu ve indirilebilir PDF teknik katalogu yer alacaktir.
                  </p>
                  <Button asChild variant="outline" className="bg-transparent text-white border-slate-600 hover:bg-slate-800">
                    <Link href="/iletisim?type=quote">
                      <FileDown className="h-4 w-4" />
                      PDF Teknik Katalog Talep Et
                    </Link>
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
