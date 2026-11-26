import { MapPin, Phone, Mail, Clock, MessageCircle } from "lucide-react";
import { siteConfig, getWhatsAppUrl } from "@/data/site";
import { SectionHeader } from "@/components/common/SectionHeader";
import { RfqForm } from "@/components/forms/RfqForm";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{ type?: string; product?: string }>;
}) {
  const sp = await searchParams;
  const defaultType =
    sp.type === "rental" || sp.type === "technical" ? sp.type : "quote";

  return (
    <div className="bg-slate-50 py-12 lg:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
        <SectionHeader
          eyebrow="Iletisim & Teklif"
          title="GES Ultrasonik ile Iletisime Gecin"
          subtitle="Makine teklifi, cihaz kiralama veya teknik destek talepleriniz icin formu doldurun veya dogrudan WhatsApp uzerinden ulasin."
        />

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <Card className="p-6 sm:p-8">
              <RfqForm
                defaultProductSlug={sp.product || ""}
                defaultInquiryType={defaultType}
              />
            </Card>
          </div>

          <div className="lg:col-span-5 space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Merkez Ofis & Uretim Iletisim</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4 text-sm text-slate-700">
                <div className="flex items-start gap-3">
                  <MapPin className="h-5 w-5 shrink-0 text-[#DF2026] mt-0.5" />
                  <div>
                    <strong className="block text-slate-900">Adres</strong>
                    <span>{siteConfig.address}</span>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Phone className="h-5 w-5 shrink-0 text-[#DF2026] mt-0.5" />
                  <div>
                    <strong className="block text-slate-900">Telefonlar</strong>
                    <p>{siteConfig.phonePrimary}</p>
                    <p>{siteConfig.phoneSecondary}</p>
                    <p>GSM: {siteConfig.gsm}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Mail className="h-5 w-5 shrink-0 text-[#DF2026] mt-0.5" />
                  <div>
                    <strong className="block text-slate-900">E-Posta</strong>
                    <span>{siteConfig.email}</span>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Clock className="h-5 w-5 shrink-0 text-[#DF2026] mt-0.5" />
                  <div>
                    <strong className="block text-slate-900">
                      Calisma Saatleri
                    </strong>
                    <span>{siteConfig.workingHours}</span>
                  </div>
                </div>
                <div className="pt-2">
                  <Button asChild variant="whatsapp" className="w-full" size="lg">
                    <a
                      href={getWhatsAppUrl()}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <MessageCircle className="h-4 w-4" />
                      WhatsApp ile Hizli Gorusme Baslat
                    </a>
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
