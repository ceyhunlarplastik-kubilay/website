import { AnimatedSection } from "@/components/ui/AnimatedSection";

export function SustainabilitySection() {
  return (
    <AnimatedSection>
      <section className="bg-green-50 py-24">
        <div className="mx-auto max-w-5xl px-6">
          <h2 className="text-3xl font-bold mb-6 text-green-700">
            Sürdürülebilirlik
          </h2>

          <p className="text-muted-foreground text-lg">
            Geri dönüştürülebilir malzemeler, enerji verimliliği ve çevre dostu
            üretim anlayışı ile geleceğe yatırım yapıyoruz.
          </p>
        </div>
      </section>
    </AnimatedSection>
  );
}
