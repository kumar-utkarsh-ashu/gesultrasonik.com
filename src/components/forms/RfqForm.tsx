"use client";

import React, { useState } from "react";
import { CheckCircle2, Send } from "lucide-react";
import { products } from "@/data/products";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

interface RfqFormProps {
  defaultProductSlug?: string;
  defaultInquiryType?: "quote" | "rental" | "technical";
}

export function RfqForm({
  defaultProductSlug = "",
  defaultInquiryType = "quote",
}: RfqFormProps) {
  const [inquiryType, setInquiryType] = useState(defaultInquiryType);
  const [fullName, setFullName] = useState("");
  const [companyName, setCompanyName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [selectedProduct, setSelectedProduct] = useState(defaultProductSlug);
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !phone.trim() || !email.trim()) return;
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-8 text-center space-y-3">
        <CheckCircle2 className="mx-auto h-12 w-12 text-emerald-600" />
        <h3 className="text-xl font-bold text-slate-900">
          Talebiniz Basariyla Alindi
        </h3>
        <p className="text-sm text-slate-600 max-w-md mx-auto">
          Sayin {fullName}, muhendislik ve satis ekibimiz talebinizi inceleyip
          en kisa surede {phone} veya {email} uzerinden size donus yapacaktir.
        </p>
        <Button
          type="button"
          variant="outline"
          onClick={() => {
            setSubmitted(false);
            setMessage("");
          }}
        >
          Yeni Talep Olustur
        </Button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-3 gap-2 rounded-lg bg-slate-100 p-1">
        {[
          { id: "quote", label: "Teklif Talebi" },
          { id: "rental", label: "Cihaz Kiralama" },
          { id: "technical", label: "Teknik Destek" },
        ].map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() =>
              setInquiryType(tab.id as "quote" | "rental" | "technical")
            }
            className={`rounded-md py-2 text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
              inquiryType === tab.id
                ? "bg-white text-slate-900 shadow-xs"
                : "text-slate-600 hover:text-slate-900"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="space-y-1.5">
          <label className="text-xs font-semibold text-slate-700">
            Adiniz Soyadiniz *
          </label>
          <Input
            required
            placeholder="Orn: Ahmet Yilmaz"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
          />
        </div>
        <div className="space-y-1.5">
          <label className="text-xs font-semibold text-slate-700">
            Firma Adi
          </label>
          <Input
            placeholder="Orn: Anadolu Gida A.S."
            value={companyName}
            onChange={(e) => setCompanyName(e.target.value)}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="space-y-1.5">
          <label className="text-xs font-semibold text-slate-700">
            Telefon / WhatsApp *
          </label>
          <Input
            required
            type="tel"
            placeholder="05XX XXX XX XX"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
          />
        </div>
        <div className="space-y-1.5">
          <label className="text-xs font-semibold text-slate-700">
            E-Posta Adresi *
          </label>
          <Input
            required
            type="email"
            placeholder="ad@firma.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>
      </div>

      <div className="space-y-1.5">
        <label className="text-xs font-semibold text-slate-700">
          Ilgilendiginiz Makine / Sistem
        </label>
        <select
          value={selectedProduct}
          onChange={(e) => setSelectedProduct(e.target.value)}
          className="flex h-10 w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DF2026]"
        >
          <option value="">Genel Bilgi / Secim Yapiniz</option>
          {products.map((p) => (
            <option key={p.id} value={p.slug}>
              {p.title}
            </option>
          ))}
        </select>
      </div>

      <div className="space-y-1.5">
        <label className="text-xs font-semibold text-slate-700">
          Proses / Kapasite Detaylari
        </label>
        <Textarea
          placeholder="Islemek istediginiz urun, saatlik kapasite veya ozel olcu bilgilerini yazabilirsiniz..."
          value={message}
          onChange={(e) => setMessage(e.target.value)}
        />
      </div>

      <Button type="submit" size="lg" className="w-full">
        <Send className="h-4 w-4" />
        Talebi Gonder
      </Button>
    </form>
  );
}
