import { PriceTicker } from './components/PriceTicker';
import { Ankaufsrechner } from './components/Ankaufsrechner';
import { PriceTable } from './components/PriceTable';
import { useLivePrices } from './hooks/useLivePrices';
import { ShoppingBag, ShieldCheck, Phone, MapPin, Search, User, Menu, Hexagon, ArrowRight } from 'lucide-react';

function App() {
  useLivePrices(); // 30s updates

  return (
    <div className="min-h-screen flex flex-col selection:bg-gold/20 selection:text-gold-dark">
      <PriceTicker />
      
      {/* Navbar */}
      <nav className="sticky top-0 z-50 bg-white/70 backdrop-blur-xl border-b border-gray-100 py-4">
        <div className="max-w-[1440px] mx-auto px-6 flex items-center justify-between">
          <div className="flex items-center space-x-16">
            <div className="flex items-center space-x-2.5 group cursor-pointer">
              <Hexagon size={28} className="text-gold fill-gold/5" strokeWidth={2.5} />
              <span className="text-xl font-bold font-outfit tracking-tight text-gray-900">FRIWI<span className="text-gold">PI</span></span>
            </div>
            
            <div className="hidden lg:flex items-center space-x-10 text-[11px] font-bold uppercase tracking-[1.5px] text-gray-400">
              <a href="#" className="text-gray-900 group relative">
                Goldhaus
                <span className="absolute -bottom-1 left-0 w-full h-[1.5px] bg-gold scale-x-100 transition-transform"></span>
              </a>
              <a href="#" className="hover:text-gray-900 transition-colors">Gold Shop</a>
              <a href="#" className="hover:text-gray-900 transition-colors">Silber Shop</a>
              <a href="#" className="hover:text-gray-900 transition-colors">Platin Shop</a>
              <a href="#" className="hover:text-gray-900 transition-colors">Palladium Shop</a>
              <a href="#" className="hover:text-gray-900 transition-colors">Kontakt</a>
            </div>
          </div>

          <div className="flex items-center space-x-6 text-gray-400">
            <button className="hidden sm:block hover:text-gray-900 transition-colors"><Search size={18} /></button>
            <button className="hidden sm:block hover:text-gray-900 transition-colors"><User size={18} /></button>
            <div className="h-4 w-[1px] bg-gray-100 hidden sm:block" />
            <button className="relative p-2 hover:bg-gray-50 rounded-full transition-colors text-gray-800">
                <ShoppingBag size={20} />
                <span className="absolute top-0 right-0 bg-gold text-white text-[9px] w-4 h-4 rounded-full flex items-center justify-center font-bold border-2 border-white">0</span>
            </button>
            <button className="lg:hidden hover:text-gray-900 transition-colors"><Menu size={22} /></button>
          </div>
        </div>
      </nav>

      <main className="flex-grow pt-16 pb-24 md:pt-24 md:pb-32 px-6 bg-[#FAFAFA]">
        <div className="max-w-[1440px] mx-auto">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 md:gap-16 items-start">
            
            {/* Left Column: Welcome & Chart */}
            <div className="lg:col-span-8 flex flex-col space-y-16">
              <div className="max-w-2xl px-2">
                <div className="flex items-center space-x-2 mb-8">
                  <div className="h-[1.5px] w-8 bg-gold" />
                  <span className="text-[10px] font-bold text-gold uppercase tracking-[3px] font-outfit">Exklusiver Edelmetallhandel</span>
                </div>
                <h1 className="text-3xl md:text-5xl font-black font-outfit mb-6 leading-[1.1] tracking-tight text-gray-900">
                  Goldankauf zum <br /><span className="text-gold">aktuellen Börsenkurs</span>
                </h1>
                <p className="text-sm md:text-base text-gray-500 font-medium leading-relaxed max-w-lg">
                  Transparente Wertermittlung basierend auf KITCO-Echtzeitdaten. Sicher, diskret und professionell - wir sind für Sie da.
                </p>
                
                <div className="flex flex-wrap items-center gap-6 mt-12">
                    <button className="px-10 py-5 bg-gray-900 text-white font-bold font-outfit rounded-full hover:bg-gold hover:shadow-xl hover:shadow-gold/20 transition-all flex items-center gap-3 text-lg duration-300">
                        Gold Verkaufen <ArrowRight size={20} />
                    </button>
                    <div className="flex items-center space-x-6 px-4 py-2 border border-gray-100 rounded-full text-gray-400 font-bold uppercase text-[9px] tracking-widest shadow-sm shadow-black/5 bg-white">
                        <div className="flex items-center gap-2"><ShieldCheck size={14} className="text-gold" /> 100% Sicher</div>
                        <div className="h-3 w-[1px] bg-gray-100" />
                        <div className="flex items-center gap-2">Geprüfter Händler</div>
                    </div>
                </div>
              </div>

              <div className="mt-4">
                <PriceTable />
              </div>
            </div>

            {/* Right Column: Calculator */}
            <div className="lg:col-span-4 sticky top-32 flex flex-col items-center">
              <Ankaufsrechner />
              
              <div className="w-full mt-8 p-6 glass-card bg-white flex items-center justify-between border-gray-100 group cursor-pointer hover:border-gold/30 transition-all duration-300">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-gold/5 flex items-center justify-center group-hover:bg-gold/10 transition-colors">
                    <Phone size={18} className="text-gold" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-gray-900">WhatsApp Support</h4>
                    <p className="text-[10px] text-gray-400 font-medium mt-0.5">Schnelle Wertermittlung</p>
                  </div>
                </div>
                <ArrowRight size={16} className="text-gray-300 group-hover:text-gold transition-colors" />
              </div>
            </div>
          </div>

          {/* Info Section: Öffnungszeiten & Kontakt */}
          <section className="mt-32 pt-24 border-t border-gray-100">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-32">
              {/* Left Side: Öffnungszeiten */}
              <div className="space-y-10">
                <h2 className="text-3xl font-light font-outfit text-gray-900 tracking-tight">Öffnungszeiten</h2>
                <div className="space-y-8 text-sm text-gray-500 font-medium leading-relaxed uppercase tracking-widest">
                  <p>
                    Unser digitaler SHOP hat täglich 24 Stunden -und<br />
                    das 7 Tage in der Woche- geöffnet.
                  </p>
                  <p>
                    Wir versenden 2 x wöchentlich am Montag und<br />
                    Donnerstag.
                  </p>
                  <p>
                    Nach telef. Absprache kann gekaufte Ware gerne auch<br />
                    selbst abgeholt werden.
                  </p>
                </div>
              </div>

              {/* Right Side: Einfach Vorbei Schauen? */}
              <div className="space-y-10 relative">
                {/* Visual vertical divider for desktop */}
                <div className="hidden md:block absolute -left-16 top-0 bottom-0 w-[1px] bg-gray-100" />
                
                <h2 className="text-3xl font-light font-outfit text-gray-900 tracking-tight">Einfach Vorbei Schauen?</h2>
                <div className="space-y-8 text-sm text-gray-500 font-medium leading-relaxed uppercase tracking-widest">
                  <div className="space-y-2">
                    <p>Leider</p>
                    <p><span className="border-b-2 border-gold decoration-gold">NUR</span> NACH TELEF. ABSPRACHE denn wir sind<br />ein I-Net Betrieb.</p>
                  </div>
                  
                  <div className="space-y-2">
                    <p>83132 Pittenhart Bahnhof</p>
                    <p>Am Gleis 7</p>
                  </div>

                  <p>
                    Die Schmelzerei arbeitet<br />
                    täglich von Dienstag bis Freitag
                  </p>
                </div>
              </div>
            </div>
          </section>

        </div>
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-100 pt-24 pb-12 px-6">
        <div className="max-w-[1440px] mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-16 mb-24">
            <div className="space-y-8">
              <div className="flex items-center space-x-3">
                <Hexagon size={24} className="text-gold fill-gold/5" />
                <span className="text-lg font-bold font-outfit tracking-tight text-gray-900">FRIWIPI</span>
              </div>
              <p className="text-sm text-gray-400 leading-relaxed font-medium">
                Sicherer Partner für Edelmetall-Ankauf. <br />Expertise seit over 10 Jahren.
              </p>
            </div>
            
            <div className="space-y-8">
              <h4 className="text-[11px] font-bold uppercase tracking-[2px] text-gray-900">Angebot</h4>
              <nav className="flex flex-col space-y-4 text-sm text-gray-400 font-medium">
                <a href="#" className="hover:text-gold transition-colors">Gold & Silber</a>
                <a href="#" className="hover:text-gold transition-colors">Palladium</a>
                <a href="#" className="hover:text-gold transition-colors">Industrie Metalle</a>
              </nav>
            </div>

            <div className="space-y-8">
              <h4 className="text-[11px] font-bold uppercase tracking-[2px] text-gray-900">Hilfe</h4>
              <nav className="flex flex-col space-y-4 text-sm text-gray-400 font-medium">
                <a href="#" className="hover:text-gold transition-colors">Versand & Zahlung</a>
                <a href="#" className="hover:text-gold transition-colors">Ankaufspreise</a>
                <a href="#" className="hover:text-gold transition-colors">Zertifikate</a>
              </nav>
            </div>

            <div className="space-y-8">
              <h4 className="text-[11px] font-bold uppercase tracking-[2px] text-gray-900">Kontakt</h4>
              <div className="flex flex-col space-y-4 text-sm text-gray-400 font-medium">
                <div className="flex items-start gap-3">
                    <MapPin size={16} className="text-gold mt-1" />
                    <span>München, Deutschland</span>
                </div>
                <div className="flex items-center gap-3">
                    <Phone size={16} className="text-gold" />
                    <span>+49 (0) 89 123 456 78</span>
                </div>
              </div>
            </div>
          </div>

          <div className="pt-10 border-t border-gray-100 flex flex-col md:flex-row items-center justify-between gap-6 text-[10px] font-bold uppercase tracking-widest text-gray-300">
            <p>© 2026 FRIWIPI Gmbh.</p>
            <div className="flex space-x-10">
              <a href="#" className="hover:text-gold transition-colors">Impressum</a>
              <a href="#" className="hover:text-gold transition-colors">AGB</a>
              <a href="#" className="hover:text-gold transition-colors">Versand/Zahlung</a>
              <a href="#" className="hover:text-gold transition-colors">Kontakt</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default App
