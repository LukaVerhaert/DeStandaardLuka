import React from 'react';

export default function HomeOverzicht() {
  const artikelen = [
    {
      id: 1,
      titel: "Leidt AI-slop tot de dood van sociale media?",
      beschrijving: "Onze feeds worden overspoeld door generieke, door AI gemaakte rotzooi. Is er nog een weg terug voor het internet?",
      url: "/artikel-1",
      tag: "AI-Slop",
      auteur: "Dominique Deckmyn",
      afbeelding: "/cat_artikel1.jpeg"
    },
    {
      id: 2,
      titel: "Vibecoding: zo maak je zelf apps met AI",
      beschrijving: "Programmeren zonder een regel code te schrijven. De nieuwe golf van 'vibecoding' verandert hoe we technologie bouwen.",
      url: "/artikel-2",
      tag: "Technologie",
      auteur: "Dominique Deckmyn",
      afbeelding: "/spel_artikel2.jpg"
    },
    {
      id: 3,
      titel: "Was het verzet van Dario Amodei het “Ik ben Spartacus!”-moment van Silicon Valley?",
      beschrijving: "Het verzet tegen minister Hegseth lijkt een keerpunt. Waarom de tech-reuzen plotseling hun rug rechten.",
      url: "/artikel-3",
      tag: "Opinie",
      auteur: "Dominique Deckmyn",
      afbeelding: "/artikel3.jpg"
    }
  ];

  return (
    <div className="min-h-screen bg-[#fcfcfc] text-[#1a1a1a] antialiased font-serif">
      {/* Top Bar */}
      <div className="h-1.5 bg-[#e30613] w-full" />
      
      {/* Header / Logo */}
      <header className="bg-white border-b border-gray-100 py-10 px-6">
        <div className="max-w-5xl mx-auto text-center">
          <h1 className="font-sans font-black text-6xl md:text-8xl tracking-tighter uppercase text-[#e30613] mb-2">
            DS
          </h1>
          <p className="font-sans text-[10px] md:text-[12px] font-bold uppercase tracking-[0.4em] text-gray-500">
            Digitale Editie • 2026
          </p>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-6 py-16">
        {/* Sectie Titel */}
        <div className="flex items-center gap-4 mb-12 border-b-2 border-black pb-4">
          <h2 className="font-sans font-black text-xl uppercase tracking-wider">Topverhalen</h2>
          <div className="flex-1 h-[1px] bg-gray-200" />
        </div>

        {/* Artikelen Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {artikelen.map((art) => (
            <a key={art.id} href={art.url} className="group block">
              <article className="space-y-4">
                <div className="relative overflow-hidden aspect-[16/9] bg-gray-100 border border-gray-100 shadow-sm transition-transform duration-500 group-hover:shadow-md">
                  <img 
                    src={art.afbeelding} 
                    alt={art.titel} 
                    className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute top-0 left-0 bg-[#e30613] text-white px-3 py-1 font-sans text-[10px] font-bold uppercase tracking-widest">
                    {art.tag}
                  </div>
                </div>
                
                <div className="space-y-2">
                  <h3 className="text-2xl font-bold leading-tight group-hover:text-[#e30613] transition-colors duration-300 italic">
                    0{art.id}. {art.titel}
                  </h3>
                  <p className="text-gray-600 text-sm leading-relaxed line-clamp-3">
                    {art.beschrijving}
                  </p>
                  <div className="pt-2 flex items-center gap-2">
                    <span className="font-sans text-[10px] font-bold uppercase text-black">{art.auteur}</span>
                    <span className="text-gray-300">•</span>
                    <span className="font-sans text-[10px] font-bold uppercase text-[#e30613] group-hover:underline">Lees meer →</span>
                  </div>
                </div>
              </article>
            </a>
          ))}
        </div>

        {/* Extra Banner met werkende Abonneer-link */}
        <section className="mt-24 p-12 bg-black text-white text-center rounded-sm">
          <h2 className="font-sans font-black text-3xl mb-4 tracking-tight">Mis geen enkele update</h2>
          <p className="font-serif text-gray-400 italic mb-8 max-w-xl mx-auto">
            De technologische wereld verandert sneller dan ooit. Onze experts duiden de trends die er echt toe doen.
          </p>
          <a 
            href="https://www.standaard.be/abonnement" 
            target="_blank" 
            rel="noopener noreferrer"
            className="inline-block bg-[#e30613] hover:bg-white hover:text-black transition-all px-8 py-3 font-sans text-xs font-black uppercase tracking-[0.2em]"
          >
            Abonneer Nu
          </a>
        </section>
      </main>

      {/* Footer met werkende links */}
      <footer className="bg-white border-t border-gray-100 py-16 px-6">
        <div className="max-w-5xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="font-sans font-black text-2xl tracking-tighter uppercase text-[#e30613]">
            DS
          </div>
          <p className="font-sans text-[10px] text-gray-400 uppercase tracking-[0.2em]">
            © 2026 De Standaard • Een passie voor de feiten
          </p>
          <div className="flex gap-6 font-sans text-[10px] font-bold uppercase tracking-widest text-gray-600">
            <a href="https://help.standaard.be/overige/wat-is-mediahuis" target="_blank" rel="noopener noreferrer" className="hover:text-[#e30613]">Over ons</a>
            <a href="https://help.standaard.be/privacy-and-phishing" target="_blank" rel="noopener noreferrer" className="hover:text-[#e30613]">Privacy</a>
            <a href="https://help.standaard.be/contact" target="_blank" rel="noopener noreferrer" className="hover:text-[#e30613]">Contact</a>
          </div>
        </div>
      </footer>
    </div>
  );
}