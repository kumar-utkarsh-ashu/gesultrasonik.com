import Link from "next/link";
import { Phone, Mail, MapPin, Clock, MessageCircle } from "lucide-react";
import { siteConfig, getWhatsAppUrl } from "@/data/site";
import { Button } from "@/components/ui/button";

export function Footer() {
  return (
    <footer className="bg-[#1A1A1A] text-neutral-300 border-t border-neutral-800">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Column 1: Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <img
                src={siteConfig.logo}
                alt={siteConfig.shortName}
                className="h-11 w-auto bg-white rounded-md p-1"
              />
              <div>
                <h3 className="text-sm font-bold text-white">
                  {siteConfig.shortName}
                </h3>
                <p className="text-xs text-neutral-400">
                  Endustriyel Ultrasonik Cozumler
                </p>
              </div>
            </div>
            <p className="text-sm leading-relaxed text-neutral-400">
              Ultrasonik sivi isleme, yikama, gida kesim, bant kaynak ve
              ekstraksiyon sistemlerinde Turkiye ve Avrupa sanayisine ozel
              muhendislik cozumleri sunuyoruz.
            </p>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h4 className="mb-4 text-sm font-bold uppercase tracking-wider text-white">
              Kurumsal & Menu
            </h4>
            <ul className="space-y-2.5 text-sm">
              {siteConfig.navLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="hover:text-white transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Products & Processes */}
          <div>
            <h4 className="mb-4 text-sm font-bold uppercase tracking-wider text-white">
              One Cikan Sistemler
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link href="/#urunler" className="hover:text-white transition-colors">
                  Ultrasonik Yikama Makineleri
                </Link>
              </li>
              <li>
                <Link href="/#urunler" className="hover:text-white transition-colors">
                  Ultrasonik Gida Kesim
                </Link>
              </li>
              <li>
                <Link href="/#urunler" className="hover:text-white transition-colors">
                  Ultrasonik Bant Kaynak
                </Link>
              </li>
              <li>
                <Link href="/#urunler" className="hover:text-white transition-colors">
                  Endustriyel Sivi Isleme
                </Link>
              </li>
              <li>
                <Link href="/#urunler" className="hover:text-white transition-colors">
                  Ultrasonik Cihaz Kiralama
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Contact */}
          <div className="space-y-3 text-sm">
            <h4 className="mb-4 text-sm font-bold uppercase tracking-wider text-white">
              Iletisim Bilgileri
            </h4>
            <div className="flex items-start gap-2.5">
              <MapPin className="h-4 w-4 shrink-0 text-[#DF2026] mt-0.5" />
              <span className="text-neutral-400">{siteConfig.address}</span>
            </div>
            <div className="flex items-center gap-2.5">
              <Phone className="h-4 w-4 shrink-0 text-[#DF2026]" />
              <div className="flex flex-col">
                <a
                  href={`tel:${siteConfig.phonePrimary.replace(/\s+/g, "")}`}
                  className="hover:text-white"
                >
                  {siteConfig.phonePrimary}
                </a>
                <a
                  href={`tel:${siteConfig.phoneSecondary.replace(/\s+/g, "")}`}
                  className="hover:text-white text-xs text-neutral-400"
                >
                  {siteConfig.phoneSecondary}
                </a>
              </div>
            </div>
            <div className="flex items-center gap-2.5">
              <Mail className="h-4 w-4 shrink-0 text-[#DF2026]" />
              <a
                href={`mailto:${siteConfig.email}`}
                className="hover:text-white"
              >
                {siteConfig.email}
              </a>
            </div>
            <div className="flex items-start gap-2.5">
              <Clock className="h-4 w-4 shrink-0 text-[#DF2026] mt-0.5" />
              <span className="text-xs text-neutral-400">
                {siteConfig.workingHours}
              </span>
            </div>
            <div className="pt-2">
              <Button asChild variant="whatsapp" size="sm" className="w-full">
                <a
                  href={getWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <MessageCircle className="h-4 w-4" />
                  WhatsApp ile Ulasin
                </a>
              </Button>
            </div>
          </div>
        </div>

        <div className="mt-12 border-t border-neutral-800 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-neutral-500">
          <p>
            (c) {new Date().getFullYear()} {siteConfig.companyName}. Tum
            haklari saklidir.
          </p>
          <p>Ana Sayfa Onizleme Prototipi</p>
        </div>
      </div>
    </footer>
  );
}
