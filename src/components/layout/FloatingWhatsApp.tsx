import { MessageCircle } from "lucide-react";
import { getWhatsAppUrl } from "@/data/site";

export function FloatingWhatsApp() {
  return (
    <a
      href={getWhatsAppUrl("Merhaba, GES Ultrasonik makineleri hakkinda bilgi ve teklif almak istiyorum.")}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="WhatsApp ile Iletisime Gecin"
      className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 rounded-full bg-[#16A34A] px-4 py-3 text-sm font-semibold text-white shadow-lg hover:bg-[#15803D] transition-transform hover:scale-105"
    >
      <MessageCircle className="h-5 w-5" />
      <span className="hidden sm:inline">WhatsApp Destek</span>
    </a>
  );
}
