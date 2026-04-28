import React from 'react';

export default function ArtikelEen() {
  const categorieLinks = [
    { name: 'Cultuur en media', url: 'https://www.standaard.be/media-en-cultuur/' },
    { name: 'De Technocraat', url: 'https://www.standaard.be/tag/de-technocraat/' },
    { name: 'Artificiële intelligentie', url: 'https://www.standaard.be/tag/artificiele-intelligentie/' },
    { name: 'Mark Zuckerberg', url: 'https://www.standaard.be/tag/mark-zuckerberg/' }
  ];

  return (
    <div className="min-h-screen bg-[#fcfcfc] text-[#1a1a1a] antialiased font-serif">
      {/* Verbeterde Navigatie met Home-functie */}
      <div className="h-1 bg-[#e30613] w-full" />
      <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-lg border-b border-gray-100 px-6 py-4">
        <div className="max-w-5xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-4">
            <a href="/" className="font-sans font-black text-3xl tracking-tighter uppercase text-[#e30613] hover:opacity-80 transition" title="Naar hoofdscherm">
              DS
            </a>
            <div className="hidden md:block h-6 w-[1px] bg-gray-200 mx-2" />
            <span className="hidden md:block font-sans text-[10px] font-bold uppercase tracking-[0.2em] text-gray-400">
              Digitale Editie
            </span>
          </div>
          
          <div className="flex items-center gap-6 font-sans text-[11px] font-bold uppercase tracking-widest">
            <a href="/artikel-1" className="relative text-[#e30613] after:content-[''] after:absolute after:-bottom-5 after:left-0 after:w-full after:h-1 after:bg-[#e30613]">
              01. AI-Slop
            </a>
            <a href="/artikel-2" className="text-gray-400 hover:text-black transition">02. Vibecoding</a>
            <a href="/artikel-3" className="text-gray-400 hover:text-black transition">03. Keerpunt</a>
          </div>
        </div>
      </nav>

      <article className="max-w-[1100px] mx-auto bg-white shadow-[0_0_50px_rgba(0,0,0,0.02)] min-h-screen">
        {/* Header Sectie */}
        <header className="pt-16 pb-8 px-6 md:px-24">
          <div className="max-w-3xl mx-auto">
            <div className="flex items-center gap-3 mb-6">
              <span className="bg-[#e30613] text-white px-2 py-0.5 font-sans font-bold text-[10px] uppercase tracking-wider">
                Opinie
              </span>
              <p className="font-sans text-[#e30613] font-bold uppercase tracking-[0.2em] text-[10px]">
                De Technocraat
              </p>
            </div>
            
            <h1 className="font-sans text-4xl md:text-6xl font-black leading-[1.1] mb-12 tracking-tight text-gray-900">
              Leidt AI-slop tot de dood van sociale media?
            </h1>
            
            <div className="flex items-center gap-4 mb-8 border-b border-gray-100 pb-8">
              <img 
                src="/auteur_artikel1.jpg" 
                alt="Dominique Deckmyn" 
                className="w-14 h-14 rounded-full object-cover border-2 border-gray-100"
              />
              <div className="flex flex-col">
                <span className="font-sans font-black text-xl leading-tight text-black">Dominique Deckmyn</span>
                <time className="font-sans text-gray-500 text-[11px] mt-2 uppercase tracking-[0.15em] font-bold antialiased">2 januari 2026 • 23:59</time>
              </div>
            </div>
          </div>
        </header>

        <div className="px-6 md:px-24 pb-24">
          <div className="max-w-prose mx-auto">
            {/* Inleiding */}
            <p className="text-2xl md:text-3xl leading-relaxed text-gray-800 mb-12 italic font-light border-l-2 border-gray-100 pl-6">
              Sociale media slibben de jongste paar maanden angstwekkend snel dicht met AI-slop: 
              video's met mensen die niet bestaan en gebeurtenissen die zich niet hebben voorgedaan.
            </p>

            {/* Afbeelding */}
            <figure className="my-16">
              <img src="/cat_artikel1.jpeg" alt="AI Kat" className="w-full h-auto rounded-sm shadow-sm" />
              <figcaption className="mt-4 text-[10px] font-sans text-gray-400 uppercase tracking-widest text-center italic font-bold">
                Schattige katten, gegenereerd door AI. © De Standaard
              </figcaption>
            </figure>

            {/* Broodtekst */}
            <div className="text-lg md:text-xl leading-[1.85] space-y-10 text-gray-800">
              <p>
                De grootste technologische doorbraak van 2025, of toch die met de zichtbaarste gevolgen, 
                zijn de videogenerators als Sora en Veo. Hierdoor kan iedereen nu in enkele seconden een 
                realistisch uitziende video maken over elk onderwerp. De grote vraag voor 2026 is: 
                willen we daarnaar blijven kijken?
              </p>

              <p>
                Dat we zoveel AI-slop te zien krijgen, heeft niet alleen te maken met de enorm toegenomen productie, 
                maar ook met wat algoritmes ons aanbevelen. Bedrijven als Meta, Google en Bytedance 
                maken die keuzes voor ons. Op Youtube is inmiddels al 20 procent van de aanbevolen video's afkomstig van AI.
              </p>
              
              <aside className="my-16 relative p-10 bg-gray-50 border-t-2 border-b-2 border-gray-100 text-center">
                <span className="block text-[#e30613] text-4xl font-serif mb-4 leading-none italic">“</span>
                <p className="font-serif text-2xl md:text-3xl font-medium leading-snug text-gray-900 mb-6 italic">
                  AI-gegenereerde inhoud betekent een nieuw tijdperk in sociale media.
                </p>
                <footer className="font-sans text-[10px] uppercase tracking-[0.3em] text-gray-400 font-bold">
                  — Mark Zuckerberg • CEO van Meta
                </footer>
              </aside>

              <p>
                Tijdens het eerste tijdperk deelden we ons eigen leven op Facebook en Instagram, zei Zuckerberg. 
                Maar al snel bleek dat we ons liever vergapen aan de levens van celebrity's en influencers. 
                En nu komt er een stortvloed van AI-video's aan.
              </p>

              <p>
                Zuckerberg gaat ervan uit dat het niet uitmaakt of beelden echt zijn. Als ze maar tonen wat we graag zien. 
                U wilt kattenvideo's, u krijgt kattenvideo's die nog veel schattiger zijn dan in het echt. 
                Maar de sociale dimensie verdwijnt volledig.
              </p>

              <p>
                Zodra ik vermoed dat ChatGPT de auteur was of een video door AI is gemaakt, klik ik het weg. 
                In die zin zien we nu de dood van sociale media. Al lijkt Zuckerberg daar niet echt van wakker te liggen.
              </p>
            </div>

            {/* TAGS */}
            <section className="mt-20 flex flex-wrap gap-3">
              {categorieLinks.map((tag) => (
                <a 
                  key={tag.name}
                  href={tag.url} 
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-5 py-2 border border-gray-200 font-sans text-[11px] font-bold uppercase tracking-wider text-gray-600 hover:border-[#e30613] hover:text-[#e30613] transition-all duration-300"
                >
                  {tag.name}
                </a>
              ))}
            </section>

            {/* MELD FOUT */}
            <div className="mt-8 p-6 bg-gray-50 font-sans text-sm border-l-4 border-[#e30613]">
              <a href="https://help.standaard.be/contact" target="_blank" className="font-bold hover:text-[#e30613] transition-colors">
                Fout gezien? Meld het ons hier
              </a>
            </div>

            {/* LEES OOK (Terug naar de strakke verticale lijst) */}
            <section className="mt-20 pt-10 border-t-2 border-black">
              <h4 className="font-sans font-black text-xs uppercase tracking-[0.3em] mb-8 text-[#e30613]">Lees Ook</h4>
              <div className="space-y-4">
                <a href="/artikel-2" className="group flex justify-between items-center p-6 border border-gray-100 hover:border-[#e30613] transition-all duration-300 bg-slate-50/50">
                  <div className="flex flex-col">
                    <span className="font-sans text-[10px] font-bold uppercase text-gray-400 mb-1">Volgend Artikel</span>
                    <span className="text-xl font-bold italic group-hover:text-[#e30613]">02. Vibecoding: zo maak je in enkele minuten je eigen games, websites en apps met AI</span>
                  </div>
                  <span className="text-2xl text-gray-300 group-hover:text-[#e30613] group-hover:translate-x-2 transition-all">→</span>
                </a>
                
                <a href="/artikel-3" className="group flex justify-between items-center p-6 border border-gray-100 hover:border-[#e30613] transition-all duration-300 bg-slate-50/50">
                  <div className="flex flex-col">
                    <span className="font-sans text-[10px] font-bold uppercase text-gray-400 mb-1">Gerelateerd</span>
                    <span className="text-xl font-bold italic group-hover:text-[#e30613]">03. Was het verzet van Dario Amodei tegen minister Hegseth het “Ik ben Spartacus!”- moment van Silicon Valley?</span>
                  </div>
                  <span className="text-2xl text-gray-300 group-hover:text-[#e30613] group-hover:translate-x-2 transition-all">→</span>
                </a>
              </div>
            </section>

          </div>
        </div>
      </article>
      
      <footer className="py-12 text-center font-sans text-[10px] text-gray-400 uppercase tracking-[0.2em]">
        © 2026 De Standaard • Een passie voor de feiten
      </footer>
    </div>
  );
}