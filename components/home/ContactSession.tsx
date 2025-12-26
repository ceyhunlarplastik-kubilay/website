import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { Button } from "@/components/ui/button";

export function ContactSection() {
  return (
    <AnimatedSection>
      <section className="py-24 bg-brand text-brand-foreground">
        <div className="mx-auto max-w-5xl px-6 text-center">
          <h2 className="text-3xl font-bold mb-6">Bizimle İletişime Geçin</h2>

          <Button size="lg" variant="secondary">
            Teklif Al
          </Button>
        </div>
      </section>
    </AnimatedSection>
  );
}
