// import Image from "next/image";

"use client";

import { useEffect, useRef } from "react";
import { useSearchParams } from "next/navigation";
import { toast } from "sonner";
import { HeroSection } from "@/components/home/HeroSection";
import { AboutSection } from "@/components/home/AboutSection";
import { ServicesSection } from "@/components/home/ServicesSection";
import { ProductsSection } from "@/components/home/Marquee";
// import { ProductsSection } from "@/components/home/ProductsSection";
import { QualitySection } from "@/components/home/QualitySection";
import { SustainabilitySection } from "@/components/home/SustainabilitySection";
import { ContactSection } from "@/components/home/ContactSession";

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
    <div className="min-h-screen">
      <main className="max-w-8xl mx-auto pb-16">
        {/* <main className="max-w-8xl mx-auto pb-16 space-y-8"> */}
        {/* her child arasına 32px boşluk koyar. */}
        <HeroSection />
        <AboutSection />
        <ServicesSection />
        <ProductsSection />
        {/* <ProductsSection /> */}
        <QualitySection />
        <SustainabilitySection />
        <ContactSection />

        {/*         <section className="space-y-4">
          <h2 className="text-2xl font-semibold">Hakkımızda</h2>
          <p className="text-lg leading-relaxed text-gray-700">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do
            eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim
            ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut
            aliquip ex ea commodo consequat. Duis aute irure dolor in
            reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla
            pariatur.
          </p>
          <p className="text-lg leading-relaxed text-gray-700">
            Excepteur sint occaecat cupidatat non proident, sunt in culpa qui
            officia deserunt mollit anim id est laborum. Sed ut perspiciatis
            unde omnis iste natus error sit voluptatem accusantium doloremque
            laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore
            veritatis et quasi architecto beatae vitae dicta sunt explicabo.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-semibold">Ürünlerimiz</h2>
          <p className="text-lg leading-relaxed text-gray-700">
            Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut
            fugit, sed quia consequuntur magni dolores eos qui ratione
            voluptatem sequi nesciunt. Neque porro quisquam est, qui dolorem
            ipsum quia dolor sit amet, consectetur, adipisci velit, sed quia non
            numquam eius modi tempora incidunt ut labore et dolore magnam
            aliquam quaerat voluptatem.
          </p>
          <p className="text-lg leading-relaxed text-gray-700">
            Ut enim ad minima veniam, quis nostrum exercitationem ullam corporis
            suscipit laboriosam, nisi ut aliquid ex ea commodi consequatur? Quis
            autem vel eum iure reprehenderit qui in ea voluptate velit esse quam
            nihil molestiae consequatur, vel illum qui dolorem eum fugiat quo
            voluptas nulla pariatur?
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-semibold">Hizmetlerimiz</h2>
          <p className="text-lg leading-relaxed text-gray-700">
            At vero eos et accusamus et iusto odio dignissimos ducimus qui
            blanditiis praesentium voluptatum deleniti atque corrupti quos
            dolores et quas molestias excepturi sint occaecati cupiditate non
            provident, similique sunt in culpa qui officia deserunt mollitia
            animi, id est laborum et dolorum fuga.
          </p>
          <p className="text-lg leading-relaxed text-gray-700">
            Et harum quidem rerum facilis est et expedita distinctio. Nam libero
            tempore, cum soluta nobis est eligendi optio cumque nihil impedit
            quo minus id quod maxime placeat facere possimus, omnis voluptas
            assumenda est, omnis dolor repellendus.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-semibold">Kalite Politikamız</h2>
          <p className="text-lg leading-relaxed text-gray-700">
            Temporibus autem quibusdam et aut officiis debitis aut rerum
            necessitatibus saepe eveniet ut et voluptates repudiandae sint et
            molestiae non recusandae. Itaque earum rerum hic tenetur a sapiente
            delectus, ut aut reiciendis voluptatibus maiores alias consequatur
            aut perferendis doloribus asperiores repellat.
          </p>
          <p className="text-lg leading-relaxed text-gray-700">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
            eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim
            ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut
            aliquip ex ea commodo consequat.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-semibold">Sürdürülebilirlik</h2>
          <p className="text-lg leading-relaxed text-gray-700">
            Duis aute irure dolor in reprehenderit in voluptate velit esse
            cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat
            cupidatat non proident, sunt in culpa qui officia deserunt mollit
            anim id est laborum. Sed ut perspiciatis unde omnis iste natus error
            sit voluptatem accusantium doloremque laudantium.
          </p>
          <p className="text-lg leading-relaxed text-gray-700">
            Totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et
            quasi architecto beatae vitae dicta sunt explicabo. Nemo enim ipsam
            voluptatem quia voluptas sit aspernatur aut odit aut fugit, sed quia
            consequuntur magni dolores eos qui ratione voluptatem sequi
            nesciunt.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-semibold">İletişim</h2>
          <p className="text-lg leading-relaxed text-gray-700">
            Neque porro quisquam est, qui dolorem ipsum quia dolor sit amet,
            consectetur, adipisci velit, sed quia non numquam eius modi tempora
            incidunt ut labore et dolore magnam aliquam quaerat voluptatem. Ut
            enim ad minima veniam, quis nostrum exercitationem ullam corporis
            suscipit laboriosam.
          </p>
          <p className="text-lg leading-relaxed text-gray-700">
            Nisi ut aliquid ex ea commodi consequatur? Quis autem vel eum iure
            reprehenderit qui in ea voluptate velit esse quam nihil molestiae
            consequatur, vel illum qui dolorem eum fugiat quo voluptas nulla
            pariatur?
          </p>
        </section> */}
      </main>

      <footer className="bg-gray-100 mt-16 py-8">
        <div className="max-w-4xl mx-auto px-4 text-center text-gray-600">
          <p>© 2026 Ceyhunlar Plastik. Tüm hakları saklıdır.</p>
        </div>
      </footer>
    </div>
  );
}
