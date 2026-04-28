# Case Study: Digitaal Ontwerp "De Technocraat"

Dit project is een digitale vertaling van de redactionele stijl en visuele identiteit van de krant **De Standaard**. Het doel was om drie artikel om te zetten in een digitale interface voor een krant. Hierbij moest er focus liggen op compositie en hiërachie voor online gebruik. 

## 1. Typografie: De Stem van de Krant
De keuze voor lettertypes is essentieel om het gevoel van "nieuws" en "betrouwbaarheid" over te brengen:
*   **Serif (broodtekst):** Voor de artikelen en lange teksten is gekozen voor een klassiek Serif-font. Hoewel serif meestal niet gebruikelijk is op scherm, heb ik hier bewust voor gekozen. Dit omdat het lettertype aansluit bij de betrouwbare en klassieke sfeer van een papiere krant, terwijl het lettertype nog steeds meer dan voldoende leesbaar blijft. 
*   **Sans-Serif (Koppen & UI):** Voor navigatie, tags en koppen is een zware, zwarte Sans-Serif gebruikt. De koppen zijn vaak *uppercase* met een *tight tracking* (kleine letterafstand) om impact en urgentie te creëren.

## 2. Kleurenpalet: "DS Red"
Het palet is minimalistisch gehouden om de inhoud centraal te stellen:
*   **Accentkleur (#e30613):** Het iconische rood van De Standaard wordt strategisch gebruikt voor de "Top Bar", belangrijke knoppen en actieve navigatiestaten.
*   **Achtergrond (#fcfcfc):** In plaats van puur wit is er gekozen voor een zeer lichte "off-white" tint. Dit is rustiger voor de ogen en doet denken aan het oude papier van een fysieke krant. Deze kleine knipoog geeft gebruikers een gevoel van betrouwbaarheid. 
*   **Contrast:** Teksten zijn uitgevoerd in `#1a1a1a` (diepgrijs) in plaats van puur zwart, wat de leeservaring verzacht terwijl het contrast hoog blijft.

## 3. Componenten & Layout
De interface is opgebouwd met modulaire componenten die de krantenstructuur weerspiegelen:
*   **Kranten-Grid:** De homepagina gebruikt een grid dat doet denken aan een voorpagina, waarbij visuele hiërarchie de lezer naar de belangrijkste verhalen leidt.
*   **Artikelelementen:** Artikelen bevatten specifieke stijlelementen zoals een cursieve inleiding met een grijze verticale lijn en gecentreerde figuren met bijschriften in hoofdletters. Belangrijk is dat de tekst bestaat uit 1 kolom waar de gebruiker naar beneden kan scrollen, dit verschilt met een fysieke krant die altijd bestaat uit verschillende kolommen. Verder is er een duidelijk onderscheid tussen titels, ondertitels en broodtekst door gebruik te maken van verschillende gewichten zoals beld of regular. 
*   **Formulieren:** De Contact- en Login-pagina's maken gebruik van strakke lijnen zonder afgeronde hoeken om de zakelijke en formele stijl van de krant te behouden.

## 4. Navigatie & UX
De navigatie is ontworpen voor een naadloze leesflow:
*   **Sticky Header:** De navigatiebalk bevat een subtiele *backdrop-blur* en een rode indicator die aangeeft welk artikel uit het drieluik ("Slop", "Vibecoding", "Keerpunt") momenteel wordt gelezen.
*   **Contextuele Links:** Onderaan elk artikel bevinden zich "Lees Ook"-secties die de lezer doorsturen naar de andere delen van de reeks.
*   **Leesbaarheid:** De maximale breedte van de tekstregels is beperkt tot een "prose"-breedte om optimaal leescomfort te garanderen, vergelijkbaar met een kolom in een krant.
