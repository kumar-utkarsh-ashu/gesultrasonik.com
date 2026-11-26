"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, Phone, Mail, MessageCircle, ChevronDown } from "lucide-react";
import { siteConfig, getWhatsAppUrl } from "@/data/site";
import { Button } from "@/components/ui/button";
import { Sheet, SheetTrigger, SheetContent } from "@/components/ui/sheet";
import { cn } from "@/lib/utils";

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [openMobileGroup, setOpenMobileGroup] = useState<string | null>(null);

  return (
    <header className="sticky top-0 z-40 w-full border-b border-neutral-200 bg-white">
      {/* Top Contact Strip - Clean Neutral Charcoal */}
      <div className="bg-[#1A1A1A] text-neutral-200 text-xs">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-4 py-2 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center gap-5">
            <a
              href={`tel:${siteConfig.phonePrimary.replace(/\s+/g, "")}`}
              className="inline-flex items-center gap-1.5 hover:text-white transition-colors"
            >
              <Phone className="h-3.5 w-3.5 text-[#DF2026]" />
              <span>{siteConfig.phonePrimary}</span>
            </a>
            <a
              href={`mailto:${siteConfig.email}`}
              className="hidden sm:inline-flex items-center gap-1.5 hover:text-white transition-colors"
            >
              <Mail className="h-3.5 w-3.5 text-[#DF2026]" />
              <span>{siteConfig.email}</span>
            </a>
          </div>
          <div className="text-neutral-400 hidden md:block">
            Ikitelli OSB, Basaksehir / Istanbul
          </div>
        </div>
      </div>

      {/* Main Universal Navigation */}
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-3 shrink-0">
          <img
            src={siteConfig.logo}
            alt={siteConfig.companyName}
            className="h-12 w-auto object-contain"
          />
          <div className="hidden sm:block leading-tight">
            <span className="block text-sm font-extrabold tracking-tight text-[#1A1A1A]">
              GES ULTRASONIK
            </span>
            <span className="block text-[11px] font-medium text-neutral-500">
              Makine San. ve Tic. A.S.
            </span>
          </div>
        </Link>

        {/* Desktop Nav with Original Site Dropdowns */}
        <nav className="hidden lg:flex items-center gap-1">
          {siteConfig.navLinks.map((item) => {
            const isActive =
              item.href === "/"
                ? pathname === "/"
                : pathname.startsWith(item.href);

            if (item.children && item.children.length > 0) {
              return (
                <div key={item.label} className="relative group">
                  <Link
                    href={item.href}
                    className={cn(
                      "inline-flex items-center gap-1 px-3.5 py-2 text-sm font-semibold transition-colors border-b-2",
                      isActive
                        ? "border-[#DF2026] text-[#DF2026]"
                        : "border-transparent text-neutral-800 hover:text-[#DF2026]"
                    )}
                  >
                    {item.label}
                    <ChevronDown className="h-3.5 w-3.5 transition-transform group-hover:rotate-180" />
                  </Link>

                  {/* Dropdown Panel */}
                  <div className="invisible opacity-0 group-hover:visible group-hover:opacity-100 transition-all duration-150 absolute left-0 top-full pt-1 z-50">
                    <div className="w-64 max-h-96 overflow-y-auto rounded-md border border-neutral-200 bg-white py-2 shadow-lg">
                      {item.children.map((child) => (
                        <Link
                          key={child.label}
                          href={child.href}
                          className="block px-4 py-2 text-sm text-neutral-700 hover:bg-neutral-50 hover:text-[#DF2026] transition-colors"
                        >
                          {child.label}
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>
              );
            }

            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "px-3.5 py-2 text-sm font-semibold transition-colors border-b-2",
                  isActive
                    ? "border-[#DF2026] text-[#DF2026]"
                    : "border-transparent text-neutral-800 hover:text-[#DF2026]"
                )}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Desktop CTAs */}
        <div className="hidden lg:flex items-center gap-2.5">
          <Button asChild variant="whatsapp" size="sm">
            <a
              href={getWhatsAppUrl("Merhaba, urunleriniz hakkinda bilgi almak istiyorum.")}
              target="_blank"
              rel="noopener noreferrer"
            >
              <MessageCircle className="h-4 w-4" />
              WhatsApp
            </a>
          </Button>
          <Button asChild size="sm">
            <Link href="/#teklif">Teklif Al</Link>
          </Button>
        </div>

        {/* Mobile Menu Drawer */}
        <div className="flex lg:hidden items-center gap-2">
          <Button asChild size="sm">
            <Link href="/#teklif">Teklif Al</Link>
          </Button>
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <Button variant="outline" size="icon" aria-label="Menu">
                <Menu className="h-5 w-5" />
              </Button>
            </SheetTrigger>
            <SheetContent className="overflow-y-auto">
              <div className="mt-6 flex flex-col gap-1">
                <div className="mb-4 flex items-center gap-2 border-b border-neutral-200 pb-4">
                  <img
                    src={siteConfig.logo}
                    alt={siteConfig.shortName}
                    className="h-9 w-auto"
                  />
                  <span className="font-bold text-[#1A1A1A]">
                    {siteConfig.shortName}
                  </span>
                </div>

                {siteConfig.navLinks.map((item) => {
                  const hasChildren = item.children && item.children.length > 0;
                  const isExpanded = openMobileGroup === item.label;

                  if (!hasChildren) {
                    return (
                      <Link
                        key={item.href}
                        href={item.href}
                        onClick={() => setOpen(false)}
                        className="rounded px-3 py-2.5 text-base font-semibold text-neutral-800 hover:bg-neutral-100"
                      >
                        {item.label}
                      </Link>
                    );
                  }

                  return (
                    <div key={item.label} className="border-b border-neutral-100 pb-1">
                      <button
                        type="button"
                        onClick={() =>
                          setOpenMobileGroup(isExpanded ? null : item.label)
                        }
                        className="flex w-full items-center justify-between rounded px-3 py-2.5 text-base font-semibold text-neutral-800 hover:bg-neutral-100"
                      >
                        <span>{item.label}</span>
                        <ChevronDown
                          className={cn(
                            "h-4 w-4 transition-transform",
                            isExpanded && "rotate-180"
                          )}
                        />
                      </button>
                      {isExpanded && (
                        <div className="ml-3 flex flex-col gap-1 border-l-2 border-[#DF2026] pl-3 py-1">
                          {item.children?.map((child) => (
                            <Link
                              key={child.label}
                              href={child.href}
                              onClick={() => setOpen(false)}
                              className="py-1.5 text-sm text-neutral-600 hover:text-[#DF2026]"
                            >
                              {child.label}
                            </Link>
                          ))}
                        </div>
                      )}
                    </div>
                  );
                })}

                <div className="mt-4 flex flex-col gap-2 pt-2">
                  <Button asChild variant="whatsapp" className="w-full">
                    <a
                      href={getWhatsAppUrl()}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <MessageCircle className="h-4 w-4" />
                      WhatsApp Hizli Destek
                    </a>
                  </Button>
                  <Button asChild variant="outline" className="w-full">
                    <a href={`tel:${siteConfig.phonePrimary.replace(/\s+/g, "")}`}>
                      <Phone className="h-4 w-4" />
                      {siteConfig.phonePrimary}
                    </a>
                  </Button>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
