import React from 'react';

export default function VolledigArtikelVibecoding() {
  const categorieLinks = [
    { name: 'Inspiratie', url: 'https://www.standaard.be/inspiratie/' },
    { name: 'De helpdesk', url: 'https://www.standaard.be/inspiratie/helpdesk/' },
    { name: 'Helpdesk', url: 'https://www.standaard.be/tag/helpdesk/' },
  ];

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
              Digitale Editie
            </span>
          </div>
          <div className="flex items-center gap-6 font-sans text-[11px] font-bold uppercase tracking-widest">
            <a href="/artikel-1" className="text-gray-400 hover:text-black transition">
              01. AI-Slop
            </a>
            <a href="/artikel-2" className="relative text-[#e30613] after:content-[''] after:absolute after:-bottom-5 after:left-0 after:w-full after:h-1 after:bg-[#e30613]">02. Vibecoding</a>
            <a href="/artikel-3" className="text-gray-400 hover:text-black transition">03. Keerpunt</a>
          </div>
        </div>
      </nav>

      <article className="max-w-[1100px] mx-auto bg-white shadow-[0_0_50px_rgba(0,0,0,0.02)] min-h-screen">
        <header className="pt-16 pb-8 px-6 md:px-24">
          <div className="max-w-3xl mx-auto">
            <div className="flex items-center gap-3 mb-6">
              <span className="bg-[#e30613] text-white px-2 py-0.5 font-sans font-bold text-[10px] uppercase tracking-wider">De Helpdesk</span>
              <p className="font-sans text-[#e30613] font-bold uppercase tracking-[0.2em] text-[10px]">Technologie</p>
            </div>
            
            <h1 className="font-sans text-4xl md:text-6xl font-black leading-[1.1] mb-12 tracking-tight text-gray-900">
              Vibecoding: zo maak je in enkele minuten je eigen games, websites en apps met AI
            </h1>
            
            <div className="flex items-center gap-4 mb-8 border-b border-gray-100 pb-8">
              <img 
                src="/auteur_artikel1.jpg" 
                alt="Dominique Deckmyn" 
                className="w-14 h-14 rounded-full object-cover border-2 border-gray-100"
              />
              <div className="flex flex-col">
                <span className="font-sans font-black text-xl leading-tight text-black">Dominique Deckmyn</span>
                <time className="font-sans text-gray-500 text-[11px] mt-2 uppercase tracking-[0.15em] font-bold antialiased">23 januari 2026 • 23:59</time>
              </div>
            </div>
          </div>
        </header>

        <div className="px-6 md:px-24 pb-24">
          <div className="max-w-prose mx-auto">
            <p className="text-2xl md:text-3xl leading-relaxed text-gray-800 mb-12 italic font-light border-l-2 border-gray-100 pl-6">
              Waarom zou je een app gebruiken die geld kost of een abonnement vereist, en toch niet helemaal doet wat je nodig hebt? Met vibecoding maak je een app op maat. Of liever: AI maakt die voor je.
            </p>

            <div className="text-lg md:text-xl leading-[1.85] space-y-10 text-gray-800">
              <p>
                Het is nog maar januari, maar 'vibecoding', ofwel coderen met AI, maakt al een goede kans om het woord van 2026 te worden. AI gebruiken om je eigen apps en websites te bouwen is eigenlijk al twee jaar in opmars. Maar de jongste weken lijkt het fenomeen in een stroomversnelling te zijn gekomen. Onder meer omdat de nieuwste versies van Claude, Gemini en ChatGPT zo betrouwbaar kunnen programmeren, dat je er zonder noemenswaardige voorkennis aan zou kunnen beginnen.
              </p>
              
              <p>
                Maar is dat zo? Wel: ja en nee. Ja: een simpel programma, zoals een spelletje dat je in je browser kunt spelen, dat kun je nu werkelijk in een-twee-drie maken met alleen maar een prompt. Denk aan "maak een spel waarbij je cocktails moet mixen". Al helpt het wel om eerst een paar handigheidjes te leren, wat we hieronder zullen doen.
              </p>

              <p>
                Wil je iets ambitieuzers ontwikkelen, zoals de gezinskalender-app die ik vorige week
                bouwde, dan moet je wel een beetje weten waar je mee bezig bent. Je hoeft niet te
                kunnen programmeren, je hoeft zelfs geen programmacode te kunnen lezen, wel moet
                je nadenken over wat je precies wilt bouwen en welke componenten daarvoor nodig
                zijn. Maar hier is het goede nieuws: je kunt klein beginnen en heel snel je grenzen
                verleggen.
              </p>

              <figure className="my-16">
                <img src="/spel_artikel2.jpg" alt="Dinosaur spel in Javascript" className="w-full h-auto rounded-sm border border-gray-100" />
                <figcaption className="mt-4 text-[11px] font-sans text-gray-400 uppercase tracking-widest text-center italic font-medium">
                  Dit spel in Javascript is gegenereerd door Gemini met één prompt: "Maak een spel waarbij een t-rex een bal moet koppen."
                </figcaption>
              </figure>

              <h2 className="font-sans text-3xl font-black mt-20 mb-6 tracking-tight uppercase text-gray-900">Een eenvoudig spel</h2>
              
              <p>
                Hoe klein? Wel, laten we beginnen met zo'n spelletje. Open een chatbot naar keuze: Gemini, ChatGPT, Copilot, Claude. De gratis versie volstaat. En vraag om een simpel spel. Ik probeerde bijvoorbeeld: "Schrijf een spel waarbij een dinosaurus een bal moet koppen."
              </p>

              {/* STAPPENPLAN DESIGN */}
              <div className="my-16 bg-slate-50 p-8 border border-slate-200 rounded-lg font-sans relative overflow-hidden shadow-inner">
                <div className="absolute top-0 right-0 p-3 opacity-10">
                  <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="16" y1="13" x2="8" y2="13"></line><line x1="16" y1="17" x2="8" y2="17"></line><polyline points="10 9 9 9 8 9"></polyline></svg>
                </div>
                <h3 className="text-[#e30613] font-black text-xs uppercase tracking-[0.2em] mb-6 underline decoration-slate-300 underline-offset-8">Handleiding: Zo speel je je eigen code (Windows)</h3>
                <ol className="space-y-4 text-sm font-medium text-gray-700">
                  <li className="flex gap-4 items-start">
                    <span className="bg-white border border-slate-300 w-6 h-6 flex-shrink-0 flex items-center justify-center rounded text-[10px] font-bold">1</span>
                    <span>Klik op de code die de chatbot genereerde (meestal op het 'copy'-knopje bovenaan of onderaan).</span>
                  </li>
                  <li className="flex gap-4 items-start">
                    <span className="bg-white border border-slate-300 w-6 h-6 flex-shrink-0 flex items-center justify-center rounded text-[10px] font-bold">2</span>
                    <span>Plak de code in een programma als Windows Kladblok of Macintosh TextEdit.</span>
                  </li>
                  <li className="flex gap-4 items-start">
                    <span className="bg-white border border-slate-300 w-6 h-6 flex-shrink-0 flex items-center justify-center rounded text-[10px] font-bold">3</span>
                    <span>Bewaar het bestand met een naam als <code className="bg-white px-1 font-mono text-[#e30613]">dinospel.html</code> op je computer.</span>
                  </li>
                  <li className="flex gap-4 items-start">
                    <span className="bg-white border border-slate-300 w-6 h-6 flex-shrink-0 flex items-center justify-center rounded text-[10px] font-bold">4</span>
                    <span>Dubbelklik op het bestand en het spel opent in je standaardbrowser. En spelen maar!</span>
                  </li>
                </ol>
                <p className="mt-6 text-[10px] text-gray-400 italic leading-relaxed">
                  Tip: Let op dat Kladblok er niet stiekem .txt achter zet. Gebruik je een smartphone? Mail de code naar jezelf en open de bijlage.
                </p>
              </div>

              <p>
                Zowel Gemini als ChatGPT doet dat meestal in een paar seconden. Beide produceren
                dan een hoop code in een combinatie van HTML (de opmaaktaal van het web) en de
                programmeertaal Javascript. Wat doe je met die code? Die bewaar je in een document
                met de extensie ‘.html’, bijvoorbeeld ‘Mijnspelletje.html’ op je computer.
              </p>

              <p>
                Als je Microsoft Kladblok gebruikt (dat op elke Windows-pc geïnstalleerd zou moeten
                zijn), moet je wel op één ding letten: het programma heeft de neiging om elk document
                te bewaren met de extensie “.txt”. Hou dus in de gaten dat hij er niet stiekem
                dinospel.html.txt van heeft gemaakt.
                Ik vibecode het liefst op mijn laptop, maar het kan ook op een smartphone. Wil ik het
                programma dat ik op mijn pc maakte op mijn smartphone spelen, dan kan ik het
                bijvoorbeeld naar mijzelf e-mailen en op mijn smartphone de bijlage bewaren.
              </p>

              <p>
                Lukt dat allemaal elke keer? Nee, maar meestal wel, eigenlijk. Soms begrijpt de chatbot je verkeerd, en moet je wat meer preciseren: "Schrijf het programma in Javascript en zet alles in één bestand." En je kunt ook aanwijzingen geven over de visuele stijl ('laat het eruitzien als een 8-bit computerspel') of de bediening.
              </p>

              <p>
                Vaak zit de eerste versie niet helemaal goed: er wordt geen score bijgehouden,
                bijvoorbeeld, of de voorwerpen in het spel bewegen te snel of juist te traag. Dan doe je
                een tweede ronde: je vraagt aan ChatGPT of Gemini om de nodige aanpassingen. En
                hop: een verbeterde versie verschijnt, die je op dezelfde manier op je harde schijf
                bewaart.
                Op die manier krijg je meestal spelletjes die sterk geïnspireerd zijn op wat al bestaat.
                Maar het is zeker ook mogelijk om meer originele spelletjes te bouwen, als je een meer
                gedetailleerde beschrijving geeft. Stap voor stap uitbreiden met extra functies of
                effecten (geluid!) kan ook.
                Zo bouwde ik in vijf stappen een ‘cocktailspel’, waarbij je in enkele seconden een
                cocktail moet mixen op basis van een recept. De eerste versie was wat saai, dus ik
                voegde er opties als ‘schudden’ en ‘parasolletje’ aan toe. Elke keer dat een programma een foutmelding geeft, kleef je die foutmelding in
                ChatGPT met de vraag om die fout te repareren. Dat lukt vaak meteen, soms moet je
                een paar keer proberen.
              </p>

              <figure className="my-16">
                <img src="/coctail_artikel2.jpg" alt="Cocktail Artist Mode" className="w-full h-auto rounded-sm border border-gray-100 shadow-xl" />
                <figcaption className="mt-4 text-[11px] font-sans text-gray-400 uppercase tracking-widest text-center italic font-medium">
                  ChatGPT schreef dit cocktailspel in een aantal stappen, na telkens een kleine bijsturing.
                </figcaption>
              </figure>

              <h2 className="font-sans text-3xl font-black mt-20 mb-6 tracking-tight uppercase text-gray-900">Ambitieuzer: een gezinskalender</h2>
              
              <p>
                Na een tijdje durfde ik iets meer complexe apps aan. Terwijl de AI voor grafische apps
                zoals spelletjes en websites meestal spontaan naar HTML en Javascript zal grijpen, kom
                je voor apps met meer tekst of cijfers eerder bij de programmeertaal Python uit. Dat is
                een prachtige taal om mee aan de slag te gaan, maar je moet wel eerst een werkende
                Python-omgeving op je computer hebben staan. Installeer gratis de recentste versie van
                Python via python.org.
                Wil je iets met Python uitproberen, dan kun je op dezelfde manier te werk gaan als met
                Javascript: ChatGPT of Gemini schrijft de code, je plakt die in Kladblok en bewaart hem
                op je harde schijf – maar nu met de extensie ‘.py’. Om hem uit te voeren, moet je dan,
                vanaf de opdrachtprompt, in de juiste map gaan staan en ‘python mijnprogramma.py’
                intikken. Beetje omslachtig, dus.              
                </p>

              <p>
                Voor mijn app Gezinskalender gebruikte ik toch maar Javascript. Het moest een app worden voor alle leden van een gezin. Eentje waarin ze elkaars activiteiten zien, maar bijvoorbeeld ook kunnen zien wie van de ouders het zoontje op dinsdagavond naar de voetbaltraining moet brengen. Dat is te ingewikkeld voor een programma van één bestand. De app bestaat dus,
                opnieuw, uit HTML en Javascript. De tabel met alle activiteiten moet toegankelijk zijn
                voor iedereen en moet dus ergens centraal worden bewaard. ChatGPT suggereerde een
                paar opties, ik koos daaruit Supabase, een cloud-database. Om iedereen toegang te
                geven tot dezelfde versie van het programma, heb ik het ‘gehost’ op een site die Vercel
                heet. Op beide sites maakte ik gratis accounts aan. Ik liet me elke stap in detail
                uitleggen door ChatGPT, het lukte zonder dat ik iets moest leren over Vercel of
                Supabase.
              </p>

              <p>
                ChatGPT stelde voor eerst een versie te maken met minimale functionaliteit. Die
                bestond al uit een viertal verschillende bestanden die ik telkens, met de juiste naam, in
                dezelfde map moest bewaren. Bij foutmeldingen plakte ik die melding opnieuw in
                ChatGPT, dat een verbeterde versie van de bestanden maakte. Ja, dat kan behoorlijk
                omslachtig worden.
                Met al dat knippen en plakken was ik zo al snel drie uur bezig. Het resultaat: een
                werkende app, maar wel een die er nogal belabberd uitzag en waar je, bijvoorbeeld, een
                activiteit wel kon toevoegen maar niet kon wissen of wijzigen.
              </p>

              <figure className="my-16">
                <img src="/Kalender_artikel2.jpg" alt="Gezinskalender App Interface" className="w-full h-auto rounded-sm border border-gray-100" />
                <figcaption className="mt-4 text-[11px] font-sans text-gray-400 uppercase tracking-widest text-center italic font-medium">
                  Deze gezinskalender draait op smartphone en pc, de gegevens worden in de "cloud" bewaard via Supabase en Vercel.
                </figcaption>
              </figure>

              <h2 className="font-sans text-3xl font-black mt-20 mb-6 tracking-tight uppercase text-gray-900">Echt agentic werken</h2>
              
              <p>
                Wie verder wil gaan dan dat – zonder zelf te gaan programmeren – moet ‘agentic’ gaan
                werken: met een AI-systeem dat zelfstandig aan de slag gaat en je programmabestanden
                kan zien en zelf kan wijzigen. Dan gaat alles veel sneller en kun je eigenlijk haast alles
                bouwen. Je kunt de werking en de vormgeving eindeloos verfijnen. Maar je moet wel
                een beetje begrijpen waar je mee bezig bent.
              </p>

              <p>
                Je hoort dezer dagen veel over Claude Code, maar ik opteerde voor het gelijkaardige
                ChatGPT Codex. Dat vereist de betaalversie van ChatGPT, ChatGPT Plus (23 euro per
                maand). Codex is een ‘agent’: je geeft nog altijd een instructie via een tekstprompt,
                maar dan gaat de AI zelfstandig verschillende stappen na elkaar zetten en zelf ook eigen
                wijzigingen voorstellen. Je moet alleen nog af en toe op ‘ja’ klikken.
                Er zijn ook talloze gespecialiseerde vibecoding-instrumenten, zoals Cursor, Replit en
                Lovable. Die laatste twee heb ik vrij uitgebreid uitgeprobeerd, ze werken minstens even
                goed als Codex en hebben een rijkere interface. Het probleem is dat je er doorgaans
                niet in slaagt om een app helemaal af te werken met de gratis versie van Replit of
                Lovable, dus je moet betalen – en dan betaal ik liever voor ChatGPT Plus of Gemini Pro,
                zodat ik én kan vibecoden én een betere chatbot ter beschikking heb.
              </p>

              <p>
                Mijn Gezinskalender besloot ik dus verder af te werken met ChatGPT Codex. Dat kan
                gewoon op het web, maar ik installeerde het programma ChatGPT Codex CLI. Zo had
                Codex rechtstreeks toegang tot de bestanden op mijn pc. En, simpel gezegd: wat toen
                gebeurde, lijkt wel toverij. Stap voor stap begon Codex mijn programma te verbeteren,
                op basis van mijn suggesties maar ook op eigen initiatief. Twintig minuten later leek de
                app eigenlijk klaar om in de app stores van Apple en Google aan te bieden (behalve dat
                het, strikt gesproken, geen echte app maar een Progressive Web App is: je kunt haar
                bewaren met een icoontje op je smartphone-scherm, maar je downloadt haar niet via
                de appstore).
                In totaal heeft mijn afgewerkte Gezinskalender mij een halve dag werk gekost. Maar in
                die tijd heb ik enorm veel geleerd en bijvoorbeeld ook accounts op Supabase en Vercel
                gemaakt. Ik weet zeker dat ik een app van deze complexiteit een volgende keer in de
                helft van die tijd in elkaar gestoken krijg.
              </p>

              <aside className="my-16 relative p-10 bg-gray-50 border-t-2 border-b-2 border-gray-100 text-center">
                <span className="block text-[#e30613] text-4xl font-serif mb-4 leading-none italic">“</span>
                <p className="font-serif text-2xl md:text-3xl font-medium leading-snug text-gray-900 mb-6 italic">
                  Wat zes maanden geleden uren werk kostte, komt nu in één keer uit ChatGPT gerold.
                </p>
                <footer className="font-sans text-[10px] uppercase tracking-[0.3em] text-gray-400 font-bold">— Dominique Deckmyn</footer>
              </aside>

              <h2 className="font-sans text-3xl font-black mt-20 mb-6 tracking-tight uppercase text-gray-900">Voorkennis</h2>

              <p>
                Nog een tip voor wie zijn weg zoekt in vibecoding: in plaats van Kladblok te gebruiken, heb ik intussen een ander gratis programma van Microsoft geïnstalleerd, VS Code. Met Codex, VS Code en Github, soms nog gecombineerd met Supabase en Vercel, kun je haast alles bouwen. Letterlijk zonder een lijn code te schrijven, of zelfs maar te lezen.
              </p>

              <p>
                Hoe groot je voorkennis is, maakt een verschil. Ik heb in mijn jeugd wat leren programmeren, in de programmeertaal Basic (op een Sinclair ZX-81, heus!). Net voldoende om een beetje te begrijpen wat er aan het gebeuren is als die chatbot code genereert. Dat heeft mij zeker geholpen, maar mensen zonder enige programmeerkennis slagen erin om gelijkaardige apps te vibecoden.
              </p>

              <p>
                Nog iets: agentic programmeren evolueert momenteel razendsnel. Wat zes maanden
                geleden uren werk kostte, komt nu in één keer uit ChatGPT gerold. Iets vrij complex als
                mijn Gezinskalender duurt nu enkele uren, maar kun je over een paar weken of
                maanden waarschijnlijk met twee-drie prompts genereren.
              </p>
            </div>

            {/* TAGS */}
            <section className="mt-20 flex flex-wrap gap-3">
              {categorieLinks.map((tag) => (
                <a key={tag.name} href={tag.url} className="px-5 py-2 border border-gray-200 font-sans text-[11px] font-bold uppercase tracking-wider text-gray-600 hover:border-[#e30613] hover:text-[#e30613] transition-all">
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

            {/* LEES OOK */}
            <section className="mt-20 pt-10 border-t-2 border-black">
              <h4 className="font-sans font-black text-xs uppercase tracking-[0.3em] mb-8 text-[#e30613]">Lees Ook</h4>
              <div className="space-y-4">
                <a href="/artikel-1" className="group flex justify-between items-center p-6 border border-gray-100 hover:border-[#e30613] transition-all duration-300 bg-slate-50/50">
                  <div className="flex flex-col">
                    <span className="font-sans text-[10px] font-bold uppercase text-gray-400 mb-1">Vorig Artikel</span>
                    <span className="text-xl font-bold italic group-hover:text-[#e30613]">01. Leidt AI-slop tot de dood van sociale media?</span>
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