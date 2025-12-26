import { AnimatedSection } from "@/components/ui/AnimatedSection";

const products = [
  "Profil Tapaları",
  "Enjeksiyon Parçalar",
  "Özel Kalıp Ürünleri",
  "Endüstriyel Bileşenler",
];

export function ProductsSection() {
  return (
    <AnimatedSection>
      <section className="py-24">
        <div className="mx-auto max-w-7xl px-6">
          <h2 className="text-3xl md:text-4xl font-bold mb-12">Ürünlerimiz</h2>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {products.map((p) => (
              <div
                key={p}
                className="rounded-xl border bg-white p-6 shadow-sm transition
                           hover:shadow-lg hover:-translate-y-1"
              >
                <h3 className="font-semibold text-lg">{p}</h3>
                <p className="mt-2 text-sm text-muted-foreground">
                  Yüksek kalite standartlarında üretilmiştir.
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </AnimatedSection>
  );
}
