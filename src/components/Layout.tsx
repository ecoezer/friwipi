import { Search, User, Menu, Phone, MapPin, ArrowRight, ShieldCheck, Hexagon } from 'lucide-react';

export const Navbar = () => (
  <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-xl border-b border-black/[0.04] py-4">
    <div className="max-w-[1400px] mx-auto px-6 flex items-center justify-between">
      {/* Left: Logo + Nav */}
      <div className="flex items-center gap-12">
        <a href="#" className="flex items-center gap-2 group">
          <Hexagon size={24} className="text-gold" strokeWidth={2.5} />
          <span className="text-lg font-extrabold font-display tracking-tight text-neutral-900">
            FRIWI<span className="gold-gradient-text">PI</span>
          </span>
        </a>

        <div className="hidden lg:flex items-center gap-8 text-2xs font-semibold uppercase tracking-[1.5px] text-neutral-400">
          <a href="#" className="text-neutral-900 relative">
            Startseite
            <span className="absolute -bottom-1 left-0 w-full h-[1px] bg-gold" />
          </a>
          <a href="#" className="hover:text-neutral-900 transition-colors">Gold</a>
          <a href="#" className="hover:text-neutral-900 transition-colors">Silber</a>
          <a href="#" className="hover:text-neutral-900 transition-colors">Platin</a>
          <a href="#" className="hover:text-neutral-900 transition-colors">Kontakt</a>
        </div>
      </div>

      {/* Right: Actions */}
      <div className="flex items-center gap-4 text-neutral-400">
        <button className="hidden sm:block p-2 hover:text-neutral-900 transition-colors" aria-label="Suche">
          <Search size={16} />
        </button>
        <button className="hidden sm:block p-2 hover:text-neutral-900 transition-colors" aria-label="Konto">
          <User size={16} />
        </button>
        <button className="lg:hidden p-2 hover:text-neutral-900 transition-colors" aria-label="Menü">
          <Menu size={20} />
        </button>
      </div>
    </div>
  </nav>
);

export const HeroSection = () => (
  <section className="max-w-2xl fade-in">
    <div className="flex items-center gap-2 mb-4">
      <div className="h-[1px] w-6 bg-gold" />
      <span className="text-2xs font-semibold text-gold uppercase tracking-[2.5px]">Exklusiver Edelmetallhandel</span>
    </div>

    <h1 className="text-3xl md:text-[2.75rem] font-extrabold font-display leading-[1.1] tracking-tight text-neutral-900 mb-3">
      Goldankauf zum{' '}
      <span className="gold-gradient-text">aktuellen Börsenkurs</span>
    </h1>

    <p className="text-sm text-neutral-500 font-medium leading-relaxed max-w-md">
      Transparente Wertermittlung basierend auf KITCO-Echtzeitdaten. Sicher, diskret und professionell.
    </p>

    <div className="flex flex-wrap items-center gap-5 mt-7">
      <button className="px-8 py-4 bg-neutral-900 text-white font-semibold font-display rounded-full hover:bg-gold hover:shadow-lg hover:shadow-gold/15 transition-all duration-300 flex items-center gap-2.5 text-sm">
        Gold verkaufen <ArrowRight size={16} />
      </button>
      <div className="flex items-center gap-4 px-4 py-2 border border-black/[0.06] rounded-full text-neutral-400 font-semibold uppercase text-2xs tracking-widest bg-white">
        <div className="flex items-center gap-1.5">
          <ShieldCheck size={12} className="text-gold" />
          <span>Sicher</span>
        </div>
        <div className="h-3 w-[1px] bg-black/[0.06]" />
        <span>Geprüft</span>
      </div>
    </div>
  </section>
);

export const InfoSection = () => (
  <section className="mt-8">
    <div className="glass-card p-8 md:p-10">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
        {/* Öffnungszeiten */}
        <div className="flex flex-col gap-4">
          <div className="flex justify-center">
            <h2 className="text-xs font-display font-bold text-neutral-900 tracking-[1.5px] uppercase border border-black/[0.06] bg-neutral-50 px-4 py-1.5 rounded-full">Öffnungszeiten</h2>
          </div>
          <div className="space-y-2 text-sm text-neutral-500 font-medium leading-relaxed text-center">
            <p>Unser digitaler Shop hat täglich 24 Stunden – und das 7 Tage in der Woche – geöffnet.</p>
            <p>Wir versenden 2× wöchentlich am Montag und Donnerstag.</p>
            <p>Nach telefonischer Absprache kann gekaufte Ware gerne auch selbst abgeholt werden.</p>
          </div>
        </div>

        {/* Standort */}
        <div className="flex flex-col gap-4 relative">
          <div className="hidden md:block absolute -left-6 top-8 bottom-4 w-[1px] bg-black/[0.06]" />
          <div className="flex justify-center">
            <h2 className="text-xs font-display font-bold text-neutral-900 tracking-[1.5px] uppercase border border-black/[0.06] bg-neutral-50 px-4 py-1.5 rounded-full">Standort</h2>
          </div>
          <div className="space-y-2 text-sm text-neutral-500 font-medium leading-relaxed text-center">
            <p>
              <span className="text-neutral-900 font-semibold">Nur nach telefonischer Absprache</span> – Internet-Betrieb.
            </p>
            <div className="flex items-center justify-center gap-1.5">
              <MapPin size={13} className="text-gold flex-shrink-0" />
              <span>83132 Pittenhart Bahnhof, Am Gleis 7</span>
            </div>
            <p>Die Schmelzerei arbeitet täglich von Dienstag bis Freitag.</p>
          </div>
        </div>
      </div>
    </div>
  </section>
);

export const ContactCard = () => (
  <div className="glass-card p-5 flex items-center justify-between group cursor-pointer hover:border-gold/20 transition-all duration-300">
    <div className="flex items-center gap-3">
      <div className="w-9 h-9 rounded-lg bg-gold/[0.06] flex items-center justify-center group-hover:bg-gold/10 transition-colors">
        <Phone size={16} className="text-gold" />
      </div>
      <div>
        <h4 className="text-xs font-semibold text-neutral-900">WhatsApp Support</h4>
        <p className="text-2xs text-neutral-400 font-medium mt-0.5">Schnelle Wertermittlung</p>
      </div>
    </div>
    <ArrowRight size={14} className="text-neutral-300 group-hover:text-gold transition-colors" />
  </div>
);

export const Footer = () => (
  <footer className="bg-white/60 backdrop-blur-sm border-t border-black/[0.04] py-6 px-6">
    <div className="max-w-[1400px] mx-auto">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-6">
        {/* Brand */}
        <div className="space-y-3">
          <div className="flex items-center gap-2">
            <Hexagon size={20} className="text-gold" />
            <span className="text-base font-bold font-display tracking-tight text-neutral-900">FRIWIPI</span>
          </div>
          <p className="text-sm text-neutral-400 font-medium leading-relaxed">
            Ihr sicherer Partner für Edelmetall-Ankauf. Expertise seit über 10 Jahren.
          </p>
        </div>

        {/* Angebot */}
        <div className="space-y-3">
          <h4 className="text-2xs font-bold uppercase tracking-[1.5px] text-neutral-900">Angebot</h4>
          <nav className="flex flex-col gap-1.5 text-sm text-neutral-400 font-medium">
            <a href="#" className="hover:text-gold transition-colors">Gold & Silber</a>
            <a href="#" className="hover:text-gold transition-colors">Palladium</a>
            <a href="#" className="hover:text-gold transition-colors">Industrie Metalle</a>
          </nav>
        </div>

        {/* Hilfe */}
        <div className="space-y-3">
          <h4 className="text-2xs font-bold uppercase tracking-[1.5px] text-neutral-900">Hilfe</h4>
          <nav className="flex flex-col gap-1.5 text-sm text-neutral-400 font-medium">
            <a href="#" className="hover:text-gold transition-colors">Versand & Zahlung</a>
            <a href="#" className="hover:text-gold transition-colors">Ankaufspreise</a>
            <a href="#" className="hover:text-gold transition-colors">Zertifikate</a>
          </nav>
        </div>

        {/* Kontakt */}
        <div className="space-y-3">
          <h4 className="text-2xs font-bold uppercase tracking-[1.5px] text-neutral-900">Kontakt</h4>
          <div className="flex flex-col gap-1.5 text-sm text-neutral-400 font-medium">
            <div className="flex items-start gap-2">
              <MapPin size={14} className="text-gold mt-0.5" />
              <span>München, Deutschland</span>
            </div>
            <div className="flex items-center gap-2">
              <Phone size={14} className="text-gold" />
              <span>+49 (0) 89 123 456 78</span>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="pt-4 border-t border-black/[0.04] flex flex-col md:flex-row items-center justify-between gap-4 text-2xs font-semibold uppercase tracking-widest text-neutral-300">
        <p>© 2026 FRIWIPI GmbH.</p>
        <div className="flex gap-6">
          <a href="#" className="hover:text-gold transition-colors">Impressum</a>
          <a href="#" className="hover:text-gold transition-colors">AGB</a>
          <a href="#" className="hover:text-gold transition-colors">Datenschutz</a>
          <a href="#" className="hover:text-gold transition-colors">Kontakt</a>
        </div>
      </div>
    </div>
  </footer>
);
