import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { processes } from "@/data/processes";
import { SectionHeader } from "@/components/common/SectionHeader";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function ProcessesPage() {
  return (
    <div className="bg-slate-50 py-12 lg:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
        <SectionHeader
          eyebrow="Endustriyel Prosesler"
          title="Sektorlere Ozel Ultrasonik Proses Cozumleri"
          subtitle="Kimya, gida, enerji, cevre ve madencilik sektorlerinde verimliligi artiran ultrasonik proses uygulamalarimiz."
        />

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
          {processes.map((proc) => (
            <Card key={proc.id} className="overflow-hidden flex flex-col">
              <div className="h-56 bg-white border-b border-slate-200 p-6 flex items-center justify-center">
                <img
                  src={proc.image}
                  alt={proc.title}
                  className="h-full w-full object-contain"
                />
              </div>
              <CardHeader>
                <div className="mb-2">
                  <Badge>{proc.sector}</Badge>
                </div>
                <CardTitle className="text-xl">{proc.title}</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4 flex-1 flex flex-col justify-between">
                <div className="space-y-3 text-sm text-slate-600">
                  <p>
                    <strong className="text-slate-900">Problem:</strong>{" "}
                    {proc.problemSolved}
                  </p>
                  <p>
                    <strong className="text-slate-900">
                      GES Ultrasonik Cozumu:
                    </strong>{" "}
                    {proc.solutionDetails}
                  </p>
                </div>
                <div className="pt-4 flex flex-wrap gap-2 border-t border-slate-100">
                  {proc.relatedProductSlugs.map((slug) => (
                    <Button key={slug} asChild variant="outline" size="sm">
                      <Link href={`/urunler/${slug}`}>
                        Ilgili Makineyi Gor
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    </Button>
                  ))}
                  <Button asChild size="sm">
                    <Link href="/iletisim?type=quote">
                      Proses Danismanligi Al
                    </Link>
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
