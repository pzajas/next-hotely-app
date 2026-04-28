import { ContactSection } from "./components/contact-section";
import { FeaturesStrip } from "./components/features-strip";
import { HeroBanner } from "./components/hero-banner";
import { HowItWorks } from "./components/how-it-works";
import { ProductHighlight } from "./components/product-highlight";
import { TopBar } from "./components/top-bar";
import { WebFooter } from "./components/web-footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-[#fdfdfd]">
      <TopBar />
      <main className="space-y-4 md:space-y-6">
        <HeroBanner />
        <FeaturesStrip />
        <ProductHighlight />
        <HowItWorks />
        <ContactSection />
      </main>
      <WebFooter />
    </div>
  );
}
