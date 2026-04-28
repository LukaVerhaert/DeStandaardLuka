import React from 'react';

export default function AboutPagina() {
  return (
    <div className="min-h-screen bg-[#fcfcfc] text-[#1a1a1a] antialiased font-serif">
      {/* Navigatie */}
      <div className="h-1 bg-[#e30613] w-full" />
      <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-lg border-b border-gray-100 px-6 py-4">
        <div className="max-w-5xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-4">
            <a href="/" className="font-sans font-black text-3xl tracking-tighter uppercase text-[#e30613] hover:opacity-80 transition">
              DS
            </a>
            <div className="hidden md:block h-6 w-[1px] bg-gray-200 mx-2" />
            <span className="hidden md:block font-sans text-[10px] font-bold uppercase tracking-[0.2em] text-gray-400">
              Over de krant
            </span>
          </div>
          <div className="flex items-center gap-6 font-sans text-[11px] font-bold uppercase tracking-widest">
            <a href="/" className="text-gray-400 hover:text-black transition">Home</a>
            <a href="/artikel-1" className="text-gray-400 hover:text-black transition">Artikels</a>
            <span className="relative text-[#e30613] after:content-[''] after:absolute after:-bottom-5 after:left-0 after:w-full after:h-1 after:bg-[#e30613]">Over ons</span>
          </div>
        </div>
      </nav>

      <article className="max-w-[1100px] mx-auto bg-white shadow-[0_0_50px_rgba(0,0,0,0.02)] min-h-screen">
        <header className="pt-20 pb-12 px-6 md:px-24 border-b border-gray-50 text-center">
          <h1 className="font-sans text-5xl md:text-7xl font-black leading-tight mb-6 tracking-tighter uppercase">
            Een passie voor <br/><span className="text-[#e30613]">de feiten.</span>
          </h1>
          <p className="max-w-2xl mx-auto text-xl text-gray-500 font-medium leading-relaxed">
            Sinds 1918 is De Standaard een baken van onafhankelijke journalistiek in Vlaanderen. In dit digitale tijdperk blijven we die missie trouw door technologie te duiden.
          </p>
        </header>

        <div className="px-6 md:px-24 py-20">
          <div className="max-w-prose mx-auto space-y-16">
            
            {/* Sectie 1: De Missie */}
            <section className="space-y-6">
              <h2 className="font-sans text-xs font-black uppercase tracking-[0.3em] text-[#e30613]">Onze Missie</h2>
              <h3 className="text-3xl font-bold italic">Waarom we schrijven over AI</h3>
              <p className="text-lg leading-[1.8] text-gray-800">
                In de rubriek <strong>De Technocraat</strong> fileert Dominique Deckmyn de invloed van technologie op onze maatschappij. Of het nu gaat over de wildgroei aan AI-slop, de opkomst van vibecoding of de politieke verschuivingen in Silicon Valley: wij zoeken de nuance in een wereld die vaak zwart-wit lijkt.
              </p>
            </section>

            {/* Sectie 2: Dominique Deckmyn */}
            <section className="bg-gray-50 p-10 border-l-4 border-[#e30613] flex flex-col md:flex-row gap-8 items-center">
              <img 
                src="/auteur_artikel1.jpg" 
                alt="Dominique Deckmyn" 
                className="w-32 h-32 rounded-full object-cover grayscale"
              />
              <div className="space-y-3">
                <h3 className="font-sans font-black text-xl uppercase">Dominique Deckmyn</h3>
                <p className="text-gray-600 leading-relaxed italic">
                  Technologiejournalist bij De Standaard. Deckmyn volgt de digitale revolutie al decennia op de voet en vertaalt complexe algoritmes naar menselijke verhalen.
                </p>
              </div>
            </section>

            {/* Sectie 3: Onafhankelijkheid */}
            <section className="space-y-6">
              <h2 className="font-sans text-xs font-black uppercase tracking-[0.3em] text-[#e30613]">Kwaliteitslabel</h2>
              <h3 className="text-3xl font-bold italic">Betrouwbaar en kritisch</h3>
              <p className="text-lg leading-[1.8] text-gray-800">
                Journalistiek bij De Standaard is gebaseerd op grondige research. In 2026, een tijd waarin AI-content alomtegenwoordig is, onderscheiden we ons door menselijke intelligentie, kritische zin en een onwrikbaar geloof in feitelijke juistheid.
              </p>
              <div className="grid grid-cols-2 gap-4 pt-4">
                <div className="p-6 border border-gray-100 text-center">
                  <div className="text-3xl font-black text-[#e30613] mb-1">100%</div>
                  <div className="font-sans text-[10px] font-bold uppercase tracking-widest text-gray-400">Menselijke redactie</div>
                </div>
                <div className="p-6 border border-gray-100 text-center">
                  <div className="text-3xl font-black text-[#e30613] mb-1">24/7</div>
                  <div className="font-sans text-[10px] font-bold uppercase tracking-widest text-gray-400">Feitencontrole</div>
                </div>
              </div>
            </section>

            {/* CTA naar contact */}
            <div className="pt-16 border-t border-gray-100 text-center">
              <p className="font-sans text-sm text-gray-500 mb-6 uppercase tracking-widest">Vragen of suggesties?</p>
              <a 
                href="https://help.standaard.be/contact" 
                target="_blank"
                className="inline-block bg-black text-white px-10 py-4 font-sans text-xs font-black uppercase tracking-widest hover:bg-[#e30613] transition-colors"
              >
                Neem contact op
              </a>
            </div>

          </div>
        </div>
      </article>
      
      <footer className="py-12 text-center font-sans text-[10px] text-gray-400 uppercase tracking-[0.2em]">
        © 2026 De Standaard • Een passie voor de feiten
      </footer>
    </div>
  );
}