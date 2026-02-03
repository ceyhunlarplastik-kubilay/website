"use client";

import { useEffect, useRef } from "react";
import { useSearchParams } from "next/navigation";
import { toast } from "sonner";
import { HeroSection } from "@/components/home/HeroSection";
import { AboutSection } from "@/components/home/AboutSection";
import { ServicesSection } from "@/components/home/ServicesSection";
import { ProductsSection } from "@/components/home/ProductsMarquee";
import { QualitySection } from "@/components/home/QualitySection";
import { ProcessAndContactSection } from "@/components/home/ProcessAndContactSection";
import { Enviroment } from "@/components/home/Enviroment";

export default function Home() {
  const params = useSearchParams();
  const handledRef = useRef(false);

  useEffect(() => {
    const error = params.get("error");

    if (error === "admin-only" && !handledRef.current) {
      handledRef.current = true;

      // Kısa bir gecikme ekleyelim ki Toaster monte olmuş olsun
      setTimeout(() => {
        toast.error("Sadece admin kullanıcıları bu sayfaya erişebilir.", {
          duration: 3000,
          position: "top-center",
          richColors: true,
        });
      }, 100);

      // Query parametresini URL'den sessizce kaldır (sayfa yenilenmez/re-render olmaz)
      const newUrl = new URL(window.location.href);
      newUrl.searchParams.delete("error");
      window.history.replaceState({}, "", newUrl.toString());
    }
  }, [params]);
  return (
    <div className="min-h-screen pt-[80px]">
      <main className="max-w-8xl mx-auto">
        {/* <main className="max-w-8xl mx-auto pb-16 space-y-8"> */}
        {/* her child arasına 32px boşluk koyar. */}
        <HeroSection />
        <AboutSection />
        <ServicesSection />
        <ProductsSection />
        <QualitySection />
        <ProcessAndContactSection />
        <Enviroment />
      </main>
    </div>
  );
}
