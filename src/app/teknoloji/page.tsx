import Link from "next/link";
import { CheckCircle2, ArrowRight } from "lucide-react";
import { technologies } from "@/data/technologies";
import { SectionHeader } from "@/components/common/SectionHeader";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function TechnologyPage() {
  return (
    <div className="bg-white py-12 lg:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
        <SectionHeader
          eyebrow="Ar-Ge & Teknoloji"
          title="Ultrasonik ve Hidrodinamik Kavitasyon Teknolojisi"
          subtitle="Makinelerimizin temelini olusturan yuksek frekansli akustik enerji ve kavitasyon muhendisligi."
        />

        <div className="space-y-8">
          {technologies.map((tech, index) => (
            <Card key={tech.id} className="overflow-hidden">
              <div className="grid grid-cols-1 lg:grid-cols-12">
                <div className="lg:col-span-4 bg-slate-50 p-8 flex items-center justify-center border-b lg:border-b-0 lg:border-r border-slate-200">
                  <img
                    src={tech.image}
                    alt={tech.title}
                    className="max-h-56 w-full object-contain"
                  />
                </div>
                <div className="lg:col-span-8 p-6 sm:p-8 space-y-5">
                  <CardHeader className="p-0">
                    <span className="text-xs font-bold uppercase tracking-widest text-[#DF2026]">
                      Teknoloji 0{index + 1}
                    </span>
                    <CardTitle className="text-2xl">{tech.title}</CardTitle>
                  </CardHeader>
                  <CardContent className="p-0 space-y-5">
                    <p className="text-slate-600">{tech.summary}</p>
                    <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                      <div className="space-y-2">
                        <h4 className="text-sm font-bold text-slate-900">
                          Calisma Prensibi
                        </h4>
                        <ol className="space-y-1.5 text-sm text-slate-600 list-decimal list-inside">
                          {tech.workingPrinciple.map((step) => (
                            <li key={step}>{step}</li>
                          ))}
                        </ol>
                      </div>
                      <div className="space-y-2">
                        <h4 className="text-sm font-bold text-slate-900">
                          Endustriyel Kazanimlar
                        </h4>
                        <ul className="space-y-1.5 text-sm text-slate-600">
                          {tech.benefits.map((b) => (
                            <li key={b} className="flex items-start gap-2">
                              <CheckCircle2 className="h-4 w-4 shrink-0 text-[#DF2026] mt-0.5" />
                              <span>{b}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                    <div className="pt-2">
                      <Button asChild size="sm">
                        <Link href="/iletisim?type=technical">
                          Muhendislik Ekibimizle Gorusun
                          <ArrowRight className="h-4 w-4" />
                        </Link>
                      </Button>
                    </div>
                  </CardContent>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
