import FeaturesSectionDemo from "@/components/ui/features-section-demo-3";
import HeroSection from "@/components/HeroSection";

export default function Home() {
  return (
    <main>
      <HeroSection />

      <section id="nosotros" className="scroll-mt-28">
        <FeaturesSectionDemo />
      </section>
    </main>
  );
}
