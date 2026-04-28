import React from 'react';

export default function ArtikelDarioAmodei() {
  const categorieLinks = [
    { name: 'Cultuur en media', url: 'https://www.standaard.be/media-en-cultuur/' },
    { name: 'De Technocraat', url: 'https://www.standaard.be/tag/de-technocraat/' },
    { name: 'Artificiële intelligentie', url: 'https://www.standaard.be/tag/artificiele-intelligentie/' },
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
            <a href="/artikel-1" className="text-gray-400 hover:text-black transition">
              01. AI-Slop
            </a>
            <a href="/artikel-2" className="text-gray-400 hover:text-black transition">02. Vibecoding</a>
            <a href="/artikel-3" className="relative text-[#e30613] after:content-[''] after:absolute after:-bottom-5 after:left-0 after:w-full after:h-1 after:bg-[#e30613]">03. Keerpunt</a>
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
              Was het verzet van Dario Amodei tegen minister Hegseth het “Ik ben Spartacus!”- moment van Silicon Valley?
            </h1>
            
            <div className="flex items-center gap-4 mb-8 border-b border-gray-100 pb-8">
              <img 
                src="/auteur_artikel1.jpg" 
                alt="Dominique Deckmyn" 
                className="w-14 h-14 rounded-full object-cover border-2 border-gray-100"
              />
              <div className="flex flex-col">
                <span className="font-sans font-black text-xl leading-tight text-black">Dominique Deckmyn</span>
                <time className="font-sans text-gray-500 text-[11px] mt-2 uppercase tracking-[0.15em] font-bold antialiased">13 maart 2026 • 23:59</time>
              </div>
            </div>
          </div>
        </header>

        <div className="px-6 md:px-24 pb-24">
          <div className="max-w-prose mx-auto">
            {/* Inleiding */}
            <p className="text-2xl md:text-3xl leading-relaxed text-gray-800 mb-12 italic font-light border-l-2 border-gray-100 pl-6">
              Het verzet van Dario Amodei tegen minister van “Oorlog” Pete Hegseth, en de rechtszaak waar dat nu op uitdraait, lijkt steeds meer op een keerpunt. 
              Al keert Silicon Valley nooit meer terug naar vroeger.
            </p>

            {/* Afbeelding */}
            <figure className="my-16">
              <img src="/artikel3.jpg" alt="AI Kat" className="w-full h-auto rounded-sm shadow-sm" />
              <figcaption className="mt-4 text-[10px] font-sans text-gray-400 uppercase tracking-widest text-center italic font-bold">
                Dario Amodei neemt heel nadrukkelijk een ethisch standpunt in over AI. © Getty
              </figcaption>
            </figure>

            {/* Broodtekst */}
            <div className="text-lg md:text-xl leading-[1.85] space-y-10 text-gray-800">
              <p>
                Big tech schaarde zich deze week haast eenstemmig achter Dario Amodei, de bevlogen en
                tegendraadse oprichter van Anthropic die de confrontatie met Maga (Make America Great
                Again) aandurft. Wie had dat zien aankomen? Ze doen dat weliswaar niet via grote
                publieke verklaringen. En ze hoeden er zich voor om Trump frontaal aan te vallen. De
                kritiek zit, in advocatentaal omzwachteld, in een aantal zogenoemde amicus briefs,
                documenten waarin deze bedrijven hun steun uitspreken voor Anthropic in zijn juridische
                strijd tegen het Pentagon
              </p>

              <p>
                Toch staat er rake taal in. De strafmaatregel die minister van “Oorlog” Pete Hegseth
                Anthropic oplegt, namelijk het uitroepen tot “risico voor de toeleveringsketen”, creëert
                “een cultuur van dwang, medeplichtigheid en stilte waarbij het publiek begrijpt dat de
                regering alle middelen waarover het beschikt zal gebruiken om te straffen wie het
                aandurft het oneens te zijn”. En dat staat in een document dat – indirect – ondertekend is
                door Amazon, Google en Apple (via de belangengroep Chamber of Progress).
              </p>

              <p>
                Is dit nu het “Ik ben Spartacus!’” moment van Silicon Valley? Nee, daarvoor is het allemaal
                veel te voorzichtig. Chamber of Progress argumenteert vooral dat Anthropics recht op vrije
                meningsuiting wordt geschonden. Het is Anthropics goed recht om ethische bezwaren te
                formuleren, zeggen ze. Microsoft gaat, opmerkelijk, net iets verder: het spreekt zelfs
                voorzichtige steun uit voor die ethische bezwaren, met heel wat mitsen en maren.
                Opkomen voor het recht op vrije meningsuiting, daarmee steek je in de VS je nek niet te
                ver uit. Trump en zijn Maga-beweging hebben van dat begrip natuurlijk wel een heel eigen
                invulling: jaren hebben ze luid geklaagd dat big tech hun eigen meningsuiting beknot, nu
                verdragen ze amper tegenspraak. Maar in wat bredere conservatieve kringen is er best nog
                wel steun voor het idee dat iedereen zijn zegje mag hebben.
              </p>

              <p>
                Heeft big tech deze week echt een bocht genomen? Waarschijnlijk wel. Of dat is vanwege
                het inspirerende voorbeeld van Amodei, of omdat ze voelen dat de politieke wind stilaan
                van richting verandert: moeilijk te zeggen. Maar hoe dan ook: het wordt niet meer zoals
                vroeger. We zullen van deze ceo’s de komende jaren waarschijnlijk weinig politieke
                gevoelige uitspraken horen.
                Wanneer deze ceo’s zich in het verleden van hun progressiefste kant lieten zien, was dat
                (zoveel is ondertussen duidelijk) zelden vanuit een diepe overtuiging. Het was eerder
                omdat veel van hun waardevolste werknemers dat op prijs stellen. Zo kregen de
                werknemers van Google het bedrijf ooit zo ver dat het een uiterst lucratief contract met
                Defensie liet vallen.
              </p>

              <p>
                Tegenwoordig hebben de werknemers van Silicon Valley veel minder in de pap te brokken,
                en dat merk je. Met één uitzondering, weliswaar: de paar honderd AI-experts die de meest
                geavanceerde LLM’s kunnen bouwen. Die zijn zo in trek, en zo rijk, dat ze wél nog de luxe
                hebben om volgens hun overtuiging te handelen.
                Daarom is het waarschijnlijk geen toeval dat de technologiebedrijven net nu en in deze
                zaak beslissen hun rug te rechten: Amodei neemt heel nadrukkelijk en moedig een
                ethisch standpunt in over AI. Dat is bij die topontwikkelaars erg goed ontvangen.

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
                    <span className="font-sans text-[10px] font-bold uppercase text-gray-400 mb-1">Vorig Artikel</span>
                    <span className="text-xl font-bold italic group-hover:text-[#e30613]">02. Vibecoding: zo maak je in enkele minuten je eigen games, websites en apps met AI</span>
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