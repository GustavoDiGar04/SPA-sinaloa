import { TopBar } from "@/components/TopBar";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { IntroSection } from "@/components/IntroSection";
import { ServiceOverview } from "@/components/ServiceOverview";
import { PriceList } from "@/components/PriceList";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col font-sans">
      <TopBar />
      <Navbar />
      <main className="flex-grow">
        <Hero />
        <IntroSection />
        <ServiceOverview />
        <PriceList />
      </main>
      <Footer />
    </div>
  );
}
