import { PriceTicker } from './components/PriceTicker';
import { Ankaufsrechner } from './components/Ankaufsrechner';
import { PriceTable } from './components/PriceTable';
import { Navbar, HeroSection, InfoSection, ContactCard, Footer } from './components/Layout';
import { useLivePrices } from './hooks/useLivePrices';

function App() {
  useLivePrices();

  return (
    <div className="min-h-screen flex flex-col">
      <PriceTicker />
      <Navbar />

      <main className="flex-grow pt-6 pb-10 md:pt-10 md:pb-16 px-6 bg-surface">
        <div className="max-w-[1400px] mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 md:gap-12 items-start">
            {/* Left: Hero + Price Table */}
            <div className="lg:col-span-8 flex flex-col gap-8">
              <HeroSection />
              <PriceTable />
            </div>

            {/* Right: Calculator + Contact */}
            <div className="lg:col-span-4 sticky top-32 flex flex-col gap-4">
              <Ankaufsrechner />
              <ContactCard />
            </div>
          </div>

          <InfoSection />
        </div>
      </main>

      <Footer />
    </div>
  );
}

export default App;
