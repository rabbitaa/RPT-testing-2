import { useEffect, useRef } from "react";
import Lenis from "@studio-freight/lenis";
import Navigation from "./components/Navigation";
import HeroSection from "./sections/HeroSection";
import ResidentialSection from "./sections/ResidentialSection";
import ProductMatrix from "./sections/ProductMatrix";
import ResidentialProducts from "./sections/ResidentialProducts";
import CommercialProducts from "./sections/CommercialProducts";
import OEMSection from "./sections/OEMSection";
import EcosystemSection from "./sections/EcosystemSection";
import FooterSection from "./sections/FooterSection";

export default function App() {
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });
    lenisRef.current = lenis;

    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);

    return () => {
      lenis.destroy();
    };
  }, []);

  return (
    <div className="relative min-h-screen bg-ruipu-void">
      <Navigation />
      <main>
        <HeroSection />
        <ResidentialSection />
        <ProductMatrix />
        <ResidentialProducts />
        <CommercialProducts />
        <OEMSection />
        <EcosystemSection />
      </main>
      <FooterSection />
    </div>
  );
}
