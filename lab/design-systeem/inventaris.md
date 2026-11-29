# Inventaris designsysteem De WilVis

Eerste inventaris op basis van de bestanden in deze repository, 28 november 2026. Dit beschrijft wat aanwezig is, geen definitief goedgekeurd systeem. Externe toepassingen en alle schermen of toestanden zijn niet volledig onderzocht.

## Pagina's en toepassingen

- **Home** (`index.html`): introductie, navigatie, grote visuele blokken, kaarten naar andere plekken en footer.
- **Drankkaart** (`drinks.html`): donkere variant, zoekveld, filters en drankgroepen. De home verwijst naar de afzonderlijke toepassing op drinks.dewilvis.be; die toepassing heeft eigen bestanden in `drinks-service/`.
- **Private** (`private.html`): aanmeldformulier, meldingen en kaarten naar privétoepassingen.
- **DeVisKar** (`DeVisKar/`) en **Portfolio** (`portfolio/`): eigen inhoud en onderdelen, met een gedeelde basis en plaatselijk eigen stijlen. De Lastec-case heeft ook een eigen stylesheet.
- **Lab** (`lab/`): overzicht van experimenten met aanvullende stijlen; Helena Search heeft een eigen prototype.
- **Instagram** (`instagram/`): eigen dashboard en stylesheet. **Boodschappen** (`prototypes/boodschappen-apple/`): afzonderlijk prototype. Oudere home- en testbestanden zijn aanwezig; hun actuele rol is niet vastgesteld.

## Bestaande visuele basis

De hoofdstylesheet `styles.css` definieert donkerblauw `#082f4a`, diepblauw `#03253b`, papier `#f8f4eb`, warm papier `#eee7da`, koraal `#f2bbc2`, mint `#a9cfc1`, boter `#f1d899` en wit `#fffdfa`. Er zijn ook variabelen voor scheidingslijnen, schaduw, lettertypes, tekstgroottes, hoeken en maximale inhoudsbreedte. De lettertypes zijn systeemafhankelijk: een schreefloos systeemlettertype met een schreefletter voor cursieve accenten.

De vormtaal gebruikt grote, compacte koppen, ruime secties, afgeronde kaarten en pilvormige knoppen. De navigatie gebruikt een doorschijnend, vervaagd oppervlak. Kleurvlakken en de walvisillustraties geven de site een herkenbaar karakter.

## Onderdelen en gedrag

- Navigatie: vaste afgeronde balk, menuknop en uitklapbaar schermvullend menu.
- Acties: primaire donkere knop, rustige omlijnde knop, lichte knop en tekstlink; hoverbeweging en focusindicator bestaan al.
- Inhoud: grote featureblokken, projectkaarten, kaarten naar plekken, statuslabels en voettekst.
- Formulieren: aanmeldvelden en meldingen in Private; zoeken en filters op de drankkaart; portfoliofilters met geselecteerde toestand.
- Aanpassing aan schermen: hoofdindeling verandert onder meer rond 700 en 1050 pixels; sommige navigatieonderdelen wijzigen op kleine schermen.
- Toegankelijkheid: onder meer een oversla-link, zichtbare focus, ondersteuning voor verminderde beweging en een instelling voor verhoogd contrast zijn aanwezig. Dit is geen volledige toegankelijkheidsaudit.

## Aandachtspunten voor verdere keuzes

- Verschillende toepassingen en prototypes hebben eigen stijlen. Onderzoek per toepassing welke verschillen bewust zijn voordat gedeelde onderdelen worden ingevoerd.
- Kleuren hebben technische namen, maar hun betekenis en toegestane combinaties zijn nog niet centraal afgesproken. Controleer contrast per combinatie en toestand.
- De bestaande knoppen, kaarten en velden hebben nog geen volledig centraal beschreven toestanden, toepassingsregels of afgesproken gedrag bij fouten en lange inhoud.
- Grote marketingkoppen passen niet automatisch bij compacte toepassingen; spreek afzonderlijke schaal en dichtheid af waar nodig.
- De testpagina toont bestaande vormen naast expliciet aangeduide voorstellen. Het formulier en de uitgeschakelde knop zijn demonstraties, geen vastgestelde standaard.
- Dit is een eerste inventaris op basis van code, geen vergelijking met de live website of volledige UX-, toegankelijkheids- en browseraudit.

## Voorstel voor vervolg

Bespreek eerst kleur, typografie, knoppen, velden en kaarten aan de hand van de testpagina. Leg beslissingen en uitzonderingen vast; werk daarna per onderdeel de toestanden, mobiele weergave en toegankelijkheid uit. Maak pas na goedkeuring gedeelde bouwstenen en vervang bestaande implementaties stap voor stap.

## Navigatieverkenning

De testpagina heeft nu een zwevende header die aansluit op de homepage: een doorschijnende capsule met blur, merk, primaire actie en menuknop. De Recipes-broncode gebruikt eveneens een glazen header met een primaire actie en ronde menuknop; de precieze actie hangt af van de toepassing. De voorbeeldpagina stelt voor om de actie ook op een klein scherm zichtbaar te houden als er voldoende plaats is.

Het uitklapmenu is een voorstel, geïnspireerd op het bestaande huis-menu. Je kunt wisselen tussen een algemene context en een voorbeeldcontext voor Recipes. Bij een module komt de lokale navigatie eerst, gevolgd door de andere plekken; zonder module staan alleen de plekken in beeld. De getoonde lokale menu-items zijn illustratief en niet gekoppeld aan Recipes. Volgorde, benaming, inhoud en gedrag moeten nog samen worden beoordeeld.

De header op de testpagina heeft een voorstel voor een zachte, warme waas boven en langs de afgeronde uiteinden van de zwevende capsule. Die vervaagt kort aan de onderrand, zodat voorbijscrollende inhoud minder afleidt zonder een harde rand. Beoordeel dit op lichte en donkere of kleurrijke achtergronden; de definitieve sterkte en toepassing op andere pagina's zijn nog niet afgesproken.

De contextkeuze staat op de testpagina zelf en maakt geen deel uit van het menu. Een submenu verschijnt alleen op pagina’s waarvoor lokale navigatie is voorzien; op de homepage wordt het weggelaten.

Het submenu is daarnaast als afzonderlijk voorbeeld op de designpagina opgenomen. Het open menu gebruikt een doorschijnend glasoppervlak zonder scheidingslijn onder de header; de waas rond de onderhoeken van de gesloten header is ruimer gemaakt. Deze verfijningen zijn nog te beoordelen in de browser.

## Bevestigde keuzes

De bestaande roze focus blijft behouden. De gebruiker koos voor een duidelijk gemarkeerde huidige subpagina, met scheidingslijnen buiten het kleurvlak; de modulevariant staat op de testpagina en is nog niet in afzonderlijke toepassingen ingevoerd. Het thuismenu opent sneller en kan direct worden gesloten. Primaire knoppen geven bij indrukken feedback, kaarten met één bestemming zijn volledig klikbaar, en Private gebruikt een compactere titel naast de uitgesproken presentatietypografie. De invoervelden zijn niet gewijzigd.

## Aanvullingen: kaarten, modules en weergave

De designpagina bevat nu voorbeelden voor een fotokaart met pijltje, een dranklijst met zoekveld, categoriepillen en knop naar boven, een receptenkaart met een afzonderlijke favorietactie, een kookmodus zonder roze kader rond de inhoud, en een Instagram Saver-kaart met bibliotheek/verwerking en twee zoekveldvormen. De actieve rubriek die meescrolt is alleen een werkend voorstel in de testpagina, geen bestaande functie van de drankkaart. De kookmodus is een voorstel, geen aanpassing van Recipes.

In het uitklapmenu staan contextafhankelijke voorbeeldknoppen en een weergavekeuze: licht (standaard), donker en systeem. De keuze wordt waar mogelijk lokaal op het toestel bewaard. De donkere variant is voorlopig alleen voor de designpagina uitgewerkt; afzonderlijke toepassingen volgen nog niet automatisch mee.

## Verdere keuzes

Voor geen resultaten koos de gebruiker de eenvoudige melding met een beknopte actie om alles te tonen. Filters behouden de huidige stijl zonder extra vinkje. De bewaaractie krijgt een tijdelijke laadtekst en daarna een bevestiging met vinkje. Voor invoervelden is de fouttoestand met duidelijke rand en uitleg gekozen. De zoekveldvoorbeelden hebben links een vergrootglas en een wisactie met zichtbare achtergrond bij aanwijzen. De weergavekeuze staat compact onderaan in het menu.

Alle knopvarianten op de designpagina krijgen een subtiele indrukreactie; bij de instelling voor minder beweging blijft de schaal ongewijzigd. Tekstinvoer, keuzelijsten en tekstvakken krijgen op de designpagina minimaal 16 CSS-pixels om automatisch inzoomen bij focus op iPhone te helpen voorkomen. Handmatig inzoomen blijft beschikbaar. De afzonderlijke toepassingen moeten nog apart worden gecontroleerd.

## Ruimte in pilknoppen

De testpagina past de geometrie uit de [Ariakit-reel](https://www.instagram.com/reel/DgQdaYhCFeA/) toe op de `.button`-voorbeelden: tekst krijgt extra ruimte voor de ronde uiteinden, pictogrammen van 1 regelhoogte krijgen een compenserende marge en pictogramknoppen blijven rond. Gebruik `.button-icon` voor een pictogram en `.button-icon-only` met een toegankelijke naam voor een knop zonder zichtbare tekst. De minimale hoogte blijft 3,15rem. Dit is een voorstel op de designpagina; de afzonderlijke toepassingen zijn niet aangepast.

## Keuzes na vergelijking

De bestaande focusstijl en beweging blijven behouden. Semantische kleurrollen maken de lichte en donkere variant beter herbruikbaar; de donkere weergave blijft vooralsnog beperkt tot de designpagina. De gedeelde ruimteschaal is 4, 8, 12, 16, 24 en 32 CSS-pixels, met ruimte voor grotere sectieafstanden.

Verplichte velden tonen na het verlaten een begrijpelijke fout en herstellen die tijdens het typen. Een bevestiging van geldige invoer is optioneel en wordt niet standaard getoond. Voor gegevensoppervlakken zijn laden, leeg, fout en gevuld uitgewerkt, met een passende vervolgstap. De drankkaart toont bij laden langer dan 300 ms een inhoudsvormige laadstatus en biedt bij een fout opnieuw laden.

## Breedte en beweging in Boodschappen

De hoofdnavigatie en hoofdinhoud volgen de shell van de homepagina: `min(1180px, 100% - 2rem)`, gecentreerd met 1rem ruimte aan weerszijden. Het navigatiemenu volgt dezelfde breedte; taakvensters blijven maximaal 560px breed.

Boodschappen gebruikt een indrukreactie binnen 70ms, een rustige opening van vensters in 250ms en een snellere sluiting in 150ms. Het openen van afgevinkte artikelen en het verschijnen van de scanknop krijgen een korte, subtiele overgang; de pijl draait mee. De instellingen voor verminderde beweging beperken de duur vrijwel tot nul en schakelen schaalfeedback uit. De sluitovergang gebruikt browserondersteuning voor discrete dialoogovergangen; anders sluit het venster direct.

## Voorstel voor dialooganimaties

De permanente designpagina bevat een uitprobeerbaar dialoogvenster en laat ook het navigatiemenu openen en sluiten met een korte overgang: 250 ms bij openen en 150 ms bij sluiten, met een kleine verplaatsing en een meebewegende achtergrond. Bij verminderde beweging verdwijnt de verplaatsing en duurt de overgang vrijwel nul. Het voorbeeld gebruikt een native dialoog met sluitknop en Escape. De sluitovergang gebruikt discrete dialoogovergangen; browsers zonder ondersteuning sluiten direct. Dit is een voorstel, geen automatisch ingevoerde afspraak voor alle toepassingen.

### Verkenning: positie en beweging

De designpagina vergelijkt drie voorstellen voor dialoogbeweging: een kleine opwaartse beweging, een duidelijkere beweging vanaf onder op mobiel en alleen vervagen. De voorbeelden blijven voorstellen totdat een keuze is gemaakt. Desktop toont het venster centraal; op mobiel staat het met ruimte aan de randen onderaan. Een invoerveld maakt het mogelijk om de reactie op het mobiele toetsenbord te beoordelen. De demonstratie volgt waar beschikbaar de visual viewport en laat de inhoud scrollen wanneer de ruimte beperkt is; dit moet nog op echte mobiele browsers worden getoetst.

### Verdere modalproef

De drie modalvoorstellen zijn aangepast naar ongeveer 350 ms openen en 220 ms sluiten. De eerste twee proberen groei vanaf de gekozen knop en een lichte nabeweging; voorstel B verkent op mobiel ook een gebogen baan. Het mobiele voorbeeld heeft een sleepbalk die het venster groter of kleiner maakt en ook met een tik of toetsenbord werkt. Dit blijft een proef, geen goedgekeurde afspraak. Een echt toestel is nodig om de sleepinteractie, het toetsenbord en de verschillende browsers te beoordelen.

### Gekozen modalbeweging

Optie A is gekozen voor het voorbeeld: rustig groeien vanuit de activerende knop, met openen in 350 ms en sluiten in 220 ms. Het venster heeft een sluitknop rechtsboven. Buiten het venster klikken sluit het alleen wanneer de verplichte velden geldig zijn; anders krijgt het eerste ongeldige veld aandacht. De sluitknop en Escape blijven beschikbaar om de taak te verlaten. Het mobiele sleepgedrag en toetsenbord moeten nog op echte toestellen worden gevalideerd.
