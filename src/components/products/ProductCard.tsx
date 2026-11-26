import Link from "next/link";
import { MessageCircle } from "lucide-react";
import type { Product } from "@/types";
import { getWhatsAppUrl } from "@/data/site";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  return (
    <Card className="group flex flex-col overflow-hidden rounded-md border-neutral-200 bg-white shadow-none transition-colors hover:border-neutral-400">
      <div className="relative h-56 w-full overflow-hidden bg-white border-b border-neutral-100">
        <img
          src={product.image}
          alt={product.title}
          className="h-full w-full object-contain p-4 transition-transform duration-300 group-hover:scale-105"
        />
      </div>

      <CardHeader className="pb-3">
        <span className="text-xs font-bold text-[#DF2026]">
          {product.categoryLabel}
        </span>
        <CardTitle className="line-clamp-2 text-lg text-[#1A1A1A] group-hover:text-[#DF2026] transition-colors">
          {product.title}
        </CardTitle>
        <CardDescription className="line-clamp-2 text-neutral-600">
          {product.shortDescription}
        </CardDescription>
      </CardHeader>

      <CardContent className="flex-1 pb-4">
        {product.specs[0] && (
          <div className="rounded bg-[#F4F5F7] px-3 py-2 text-xs text-neutral-700 border border-neutral-200">
            <span className="font-semibold text-[#1A1A1A]">
              {product.specs[0].label}:
            </span>{" "}
            {product.specs[0].value}
          </div>
        )}
      </CardContent>

      <CardFooter className="gap-2 border-t border-neutral-100 pt-4">
        <Button asChild className="flex-1" size="sm">
          <Link href="/#teklif">Teklif & Bilgi Al</Link>
        </Button>
        <Button asChild variant="outline" size="sm">
          <a
            href={getWhatsAppUrl(
              `Merhaba, "${product.title}" hakkinda bilgi ve fiyat teklifi almak istiyorum.`
            )}
            target="_blank"
            rel="noopener noreferrer"
            title="WhatsApp ile Sor"
          >
            <MessageCircle className="h-4 w-4 text-[#16A34A]" />
          </a>
        </Button>
      </CardFooter>
    </Card>
  );
}
