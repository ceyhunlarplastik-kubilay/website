import { AnimatedSection } from "@/components/ui/AnimatedSection";

export function QualitySection() {
  return (
    <AnimatedSection>
      <section className="py-24">
        <div className="mx-auto max-w-5xl px-6">
          <h2 className="text-3xl font-bold mb-6">Kalite Politikamız</h2>

          <p className="text-lg text-muted-foreground leading-relaxed">
            ISO standartlarına uygun üretim süreçleri, sürekli iyileştirme
            yaklaşımı ve tam izlenebilirlik prensipleri ile kaliteyi garanti
            altına alıyoruz.
          </p>
        </div>
      </section>
    </AnimatedSection>
  );
}
