/**
 * Innehåll för tjänst × ort-sidorna under /tjanster/[slug]/[ort].
 *
 * Bara kombinationer med eget, lokalt innehåll (minst ~300 ord) finns här.
 * Saknas en kombination renderas ingen sida (dynamicParams = false), och
 * tjänstesidan länkar bara till de ortvarianter som finns.
 *
 * Texterna är handskrivna per kombination – inte en mall med utbytt ortnamn.
 * Påståenden om företaget läggs in först när Jesper har bekräftat dem.
 *
 * De sex ursprungliga tjänsterna har sidor för Boden och Luleå sedan 2026-10-22.
 * Köksrenovering, totalrenovering och fasad lades till 2026-12-04 efter
 * Search Console-data (köksrenovering, totalrenovering/invändig renovering och
 * fasadbyte i Boden och Luleå). Nya kombinationer bara när det finns efterfrågan
 * och eget lokalt innehåll – se docs/SEO.md. Inga belopp i de nya texterna.
 */

import type { ServiceFaq, ServiceSection } from "@/lib/services-content";
import type { LocationSlug } from "@/lib/locations-content";

export type ServiceLocationPage = {
  service: string;
  location: LocationSlug;
  /** Hela <title>, max 60 tecken. */
  metaTitle: string;
  /** Max 155 tecken. */
  metaDescription: string;
  h1: string;
  lead: string;
  sections: ServiceSection[];
  faq: ServiceFaq[];
  updated: string;
};

export const SERVICE_LOCATION_PAGES: ServiceLocationPage[] = [
  // ---------------------------------------------------------------- Boden
  {
    service: "nybyggnation-tillbyggnad",
    location: "boden",
    metaTitle: "Tillbyggnad & nybyggnation i Boden | JJ Bygg",
    metaDescription:
      "Bygga till huset, nytt garage eller attefallshus i Boden? JJ Bygg grundlägger för tjäle, hjälper med bygglov hos Bodens kommun och lämnar fast offert.",
    h1: "Nybyggnation och tillbyggnad i Boden",
    lead:
      "Ett extra sovrum i Erikslund, ett varmgarage i Sävast eller ett attefallshus på tomten i Svartbyn. Vi bygger nytt och bygger till i hela Bodens kommun – dimensionerat för inlandets tjäle och snö.",
    sections: [
      {
        heading: "Vanliga byggprojekt i Boden",
        paragraphs: [
          "I de äldre villaområdena – Erikslund, Hedenbacken, Prästholmen – är husen ofta från 1950- till 70-talen och byggda efter den tidens behov. En tillbyggnad med ett större kök, ett extra badrum eller ett sovrum på markplan är det vanligaste sättet att få huset att fungera för en modern familj utan att flytta. I Sävast och på Sävastön, där husen är yngre, handlar det oftare om garage, carport, uterum och attefallshus.",
          "Ett garage i Boden är sällan bara en bilplats. Skoter, släpvagn, vinterdäck och en verkstadshörna behöver också få plats, och många vill ha det uppvärmt. Ett varmgarage ska isoleras som ett bostadshus och grundläggas därefter – vi hjälper dig att väga kostnaden mot nyttan innan du bestämmer storlek.",
        ],
      },
      {
        heading: "Grundläggning i Bodens inlandsklimat",
        paragraphs: [
          "Boden ligger i inlandet och vintrarna är kallare än vid kusten. Tjälen går djupt, och en grund som inte tar hänsyn till det kan lyfta och spricka. För tillbyggnader är det särskilt viktigt eftersom den nya delen ska sitta ihop med ett hus som redan har satt sig. Vi väljer grundläggning – platta på mark med tjälisolering, plintar under tjäldjup eller krypgrund – efter markförhållandena på just din tomt. På de sandiga åsarna runt Boden är förutsättningarna ofta goda, medan tomter nära Luleälven kan behöva mer förarbete.",
          "Gjutning och markarbeten planeras till barmarkssäsongen. Står stommen tät innan vintern kan invändiga arbeten fortsätta i kylan, så ett projekt som startar i maj kan ofta vara inflyttningsklart till vårvintern.",
        ],
      },
      {
        heading: "Bygglov hos Bodens kommun",
        paragraphs: [
          "Tillbyggnader och nya byggnader kräver i regel bygglov från Bodens kommun. Ansökan görs via kommunens e-tjänst på boden.se, där ärendet också kan följas. För en- och tvåbostadshus finns undantag: attefallshus upp till 30 kvadratmeter, attefallstillbyggnad upp till 15 kvadratmeter och friggebod kräver inte bygglov men oftast en anmälan och startbesked. Detaljplanen för ditt område kan dock begränsa vad som får göras – i Boden gäller detaljplan i tätorten men sällan i byarna.",
          "Vi hjälper dig att ta fram ritningar och underlag till ansökan i samband med offerten, och vid större projekt kan vi föreslå kontrollansvarig. Räkna med flera veckors handläggning, mer under våren när många söker samtidigt.",
        ],
      },
      {
        heading: "Pris och ROT för tillbyggnad i Boden",
        paragraphs: [
          "Priset styrs av storlek, grundläggning, hur tillbyggnaden ansluter till befintligt hus och vilka installationer som behövs. Vi lämnar offert efter kostnadsfritt hembesök. ROT-avdraget gäller om- och tillbyggnad av ditt befintliga hus – 30 procent av arbetskostnaden upp till 50 000 kronor per person och år enligt nuvarande regler – men inte helt nya byggnader som garage eller attefallshus. Kontrollera villkoren på skatteverket.se.",
        ],
      },
    ],
    faq: [
      {
        question: "Får jag bygga attefallshus på min tomt i Boden?",
        answer:
          "På de flesta tomter med en- eller tvåbostadshus, ja. Attefallshuset får vara upp till 30 kvadratmeter och kräver anmälan och startbesked från Bodens kommun innan bygget startar. Detaljplan och avstånd till grannar kan påverka.",
      },
      {
        question: "När på året bör en tillbyggnad i Boden starta?",
        answer:
          "Markarbeten och gjutning görs bäst från maj till oktober. Börja planera och söka bygglov under vintern så är handlingarna klara när tjälen går ur marken.",
      },
    ],
    updated: "2026-10-22",
  },
  {
    service: "renovering",
    location: "boden",
    metaTitle: "Renovering i Boden – kök, ytskikt & äldre hus | JJ Bygg",
    metaDescription:
      "Köksrenovering eller totalrenovering i Boden? JJ Bygg renoverar villor och fritidshus från 50–70-talen – med ROT-avdrag på fakturan. Gratis hembesök.",
    h1: "Renovering i Boden",
    lead:
      "Många hus i Boden byggdes för femtio–sjuttio år sedan och står nu inför sin andra eller tredje renovering. Vi hjälper dig att göra rätt saker i rätt ordning – från köksrenovering till totalrenovering.",
    sections: [
      {
        heading: "Bodens villor från 50-, 60- och 70-talen",
        paragraphs: [
          "Boden växte kraftigt som garnisonsstad under efterkrigstiden, och det syns i husbeståndet. Erikslund, Hedenbacken, Prästholmen och Sanden har kvarter efter kvarter med villor från 1950- till 70-talen – ofta med källare, originalkök och en planlösning med många små rum. De här husen är i grunden välbyggda, men har nått den ålder där ytskikt, fönster, el och badrum behöver ses över samtidigt.",
          "När vi renoverar ett äldre hus i Boden börjar vi med att titta på husets historia. Lager av tapeter och golv, gamla eternitfasader, isolering som sjunkit ihop och elinstallationer från flera decennier är vanliga fynd. Därför bokar vi in en kontrollpunkt efter rivning, så att uppbyggnaden kan anpassas efter vad som faktiskt finns bakom väggarna.",
        ],
      },
      {
        heading: "Renovera för ett kallare klimat",
        paragraphs: [
          "Uppvärmning är en stor del av boendekostnaden i Boden, och en renovering är det bästa tillfället att göra något åt det. När väggar och tak ändå öppnas kan vi tilläggsisolera, täta klimatskalet och byta fönster till energiglas. Det ger lägre kostnader varje vinter och ett jämnare inomhusklimat. Vi ser också över ventilationen – ett tätare hus behöver fungerande frånluft för att inte få fuktproblem.",
          "Invändiga renoveringar är ett utmärkt vinterprojekt. Medan altaner och tak väntar på barmark kan kök, golv, väggar och tak inomhus göras klart under de mörka månaderna, så att huset står färdigt när sommaren kommer.",
        ],
      },
      {
        heading: "Köksrenovering i Boden",
        paragraphs: [
          "Köket är det rum flest vill byta. I äldre hus i Boden innebär det ofta att en vägg mot vardagsrummet öppnas upp, att el och VVS dras om och att golvet jämnas av innan nya skåp monteras. Vi samordnar elektriker och rörmokare så att du har en kontakt, och kontrollerar att det kök du valt faktiskt får plats med rätt mått innan vi river.",
        ],
      },
      {
        heading: "Bygglov, pris och ROT",
        paragraphs: [
          "Invändiga renoveringar kräver normalt inget bygglov. Ändras fasad, fönster eller takform kan det krävas i områden med detaljplan – fråga Bodens kommun via e-tjänsten på boden.se. Priset beror på hur mycket som rivs, om installationer flyttas och vilka material du väljer; vi redovisar arbete och material separat i offerten. Som privatperson får du ROT-avdrag på arbetskostnaden, 30 procent upp till 50 000 kronor per person och år enligt nuvarande regler, direkt på fakturan.",
        ],
      },
    ],
    faq: [
      {
        question: "Kan ni renovera medan vi bor kvar i huset?",
        answer:
          "Oftast ja, när ett eller två rum renoveras i taget. Vid totalrenovering av ett helt hus är det enklare att bo någon annanstans under de tyngsta veckorna. Vi gör en tidplan tillsammans så att du vet vad som händer när.",
      },
      {
        question: "Vad är viktigast att renovera först i ett 60-talshus?",
        answer:
          "Det som skyddar huset: tak, fasad, dränering och fönster – och sedan badrum och el. Ytskikt och kök kommer sist. Vid hembesöket hjälper vi dig att prioritera utifrån husets skick.",
      },
    ],
    updated: "2026-11-26",
  },
  {
    service: "badrumsrenovering",
    location: "boden",
    metaTitle: "Badrumsrenovering i Boden – tätskikt & kakel | JJ Bygg",
    metaDescription:
      "Nytt badrum i Boden? JJ Bygg river, bygger nytt tätskikt, lägger kakel och samordnar VVS och el. Dokumenterat enligt branschregler, ROT-avdrag på fakturan.",
    h1: "Badrumsrenovering i Boden",
    lead:
      "Ett badrum från 60- eller 70-talet har gjort sitt. Vi renoverar badrum i hela Bodens kommun – från rivning till färdigt kakel – med tätskikt som håller och dokumentation du kan visa försäkringsbolaget.",
    sections: [
      {
        heading: "Badrummen i Bodens äldre hus",
        paragraphs: [
          "I villorna från 1950- till 70-talen i Erikslund, Hedenbacken och Prästholmen är badrummen ofta små, placerade i källaren eller mitt i huset, och byggda innan dagens tätskiktsregler fanns. Gjutna golv med gamla golvbrunnar, plastmatta som släppt i hörnen och avsaknad av fungerande frånluft är vanligt. Det syns sällan utifrån, men bakom kaklet kan fukten ha arbetat i åratal.",
          "Källarbadrum är särskilt känsliga. Här möts fukt från marken och fukt från duschen, och i ett hus med otillräcklig dränering kan ett nytt badrum snabbt få problem om underlaget inte åtgärdas först. Vi kontrollerar alltid underlag och fuktnivåer efter rivning innan något nytt byggs upp.",
        ],
      },
      {
        heading: "Tätskikt, golvbrunn och dokumentation",
        paragraphs: [
          "Det viktigaste i ett badrum är det som inte syns: tätskiktet. Vi bygger upp golv och väggar enligt branschreglerna för våtrum och använder VVS-installatörer som arbetar enligt Säker Vatten för rör och golvbrunn. Gamla gjutjärnsbrunnar byts nästan alltid – de är sällan kompatibla med moderna tätskikt. När badrummet är klart får du dokumentation över hur det byggts, vilket försäkringsbolaget kan fråga efter vid en skada och köparen vid en framtida försäljning.",
          "Golvvärme är nästan självklart i ett nytt badrum i Boden. Vintrarna är långa, och ett varmt golv gör dessutom att badrummet torkar snabbare efter dusch. Elektrisk golvvärme är enklast vid renovering; vattenburen passar om huset redan har det.",
        ],
      },
      {
        heading: "Planering och tid",
        paragraphs: [
          "Badrumsrenovering är ett bra vinterprojekt i Boden – allt arbete sker inomhus. Räkna med att badrummet är ur bruk i flera veckor eftersom varje lager måste torka innan nästa läggs på. Har huset bara ett badrum hjälper vi till att planera en tillfällig lösning. Välj kakel, blandare och porslin tidigt; leveranstider till Norrbotten kan vara längre än till södra Sverige.",
        ],
      },
      {
        heading: "Pris och ROT för badrum i Boden",
        paragraphs: [
          "Priset påverkas av badrummets storlek, om golvbrunn och rör behöver flyttas, och av materialval. Vi lämnar fast offert efter kostnadsfritt hembesök. ROT-avdraget ger dig 30 procent av arbetskostnaden upp till 50 000 kronor per person och år enligt nuvarande regler, direkt på fakturan. Kontrollera aktuella villkor på skatteverket.se.",
        ],
      },
    ],
    faq: [
      {
        question: "Behövs bygglov för badrumsrenovering i Boden?",
        answer:
          "Nej, inte för att renovera ett befintligt badrum. Bygger du ett nytt badrum där det inte funnits ett tidigare, eller ändrar avlopp och ventilation väsentligt, kan en anmälan till Bodens kommun krävas. Vi hjälper dig att reda ut det.",
      },
      {
        question: "Kan ni renovera ett källarbadrum?",
        answer:
          "Ja, men vi kontrollerar först fukt i golv och väggar och att dräneringen fungerar. Annars riskerar det nya badrummet att få problem underifrån.",
      },
    ],
    updated: "2026-10-22",
  },
  {
    service: "altan-uteplats",
    location: "boden",
    metaTitle: "Bygga altan i Boden – trädäck & uterum | JJ Bygg",
    metaDescription:
      "Altan, trädäck eller uterum i Boden? JJ Bygg grundlägger under tjäldjup och dimensionerar för Norrbottens snö. Vi reder ut bygglovet. Gratis offert.",
    h1: "Bygga altan i Boden",
    lead:
      "Sommaren i Boden är kort, ljus och värd varje minut utomhus. Vi bygger altaner, trädäck och uterum i hela kommunen – med plintar som står kvar efter vintern och tak som klarar snön.",
    sections: [
      {
        heading: "Plintar och tjäle – det som avgör i Boden",
        paragraphs: [
          "Det vanligaste felet på altaner i Boden är inte trallen utan grunden. Inlandets tjäle går djupt, och plintar som satts för grunt lyfts varje vinter och sätter sig varje vår. Efter några år lutar altanen, dörren tar i och räcket glappar. Vi grundlägger därför antingen under tjäldjup eller med isolerade plintar som hindrar marken under dem från att frysa, beroende på tomtens förutsättningar.",
          "På de sandiga markerna runt Boden dränerar marken bra, vilket gör jobbet enklare. Närmare Luleälven och i lägre partier kan det finnas finkornig jord som håller vatten – där tar vi extra höjd för tjällyft. En provgrop vid hembesöket säger ofta det mesta.",
        ],
      },
      {
        heading: "Snö från taket och snö på taket",
        paragraphs: [
          "Tänk på var snön från hustaket landar. En altan under takfoten utan snörasskydd på taket får ta emot stora mängder is och snö under vintern, och räcken och möbler kan skadas. Antingen placerar vi altanen med det i åtanke eller monterar snörasskydd på taket samtidigt.",
          "Vill du ha tak över altanen eller ett uterum måste det dimensioneras för snölasten i Boden, som är bland de högsta i Sverige. Det påverkar dimensionen på reglar och stolpar och är inget man kan ta från en standardritning gjord för södra Sverige. Ett uterum med isolerglas och värme förlänger säsongen rejält – april och september blir plötsligt användbara månader.",
        ],
      },
      {
        heading: "Midnattssol, mygg och läge",
        paragraphs: [
          "I Boden går solen knappt ner i juni, och en altan i väster- eller nordvästerläge fångar kvällssolen länge. Samtidigt är myggen en realitet nära älven och i skogskanten – ett uterum med nät eller glas gör att altanen används även de kvällar då det surrar som mest.",
        ],
      },
      {
        heading: "Bygglov för altan i Boden",
        paragraphs: [
          "Sedan 2019 får du bygga en altan utan bygglov om den är högst 1,8 meter över marken, ligger inom 3,6 meter från bostadshuset och minst 4,5 meter från tomtgränsen. Högre altaner, tak, inglasning och uterum kräver oftast bygglov eller anmälan hos Bodens kommun. Fråga kommunen via e-tjänsten på boden.se, eller låt oss reda ut det vid hembesöket. ROT-avdraget gäller altanbygge på befintligt hus.",
        ],
      },
    ],
    faq: [
      {
        question: "Hur djupt måste plintarna gå i Boden?",
        answer:
          "Antingen under tjäldjupet, som i Boden kan vara mot två meter i oisolerad mark, eller med isolerade plintar som hindrar tjälen från att gå under dem. Vi väljer metod efter din tomt.",
      },
      {
        question: "Kan ni bygga altanen på hösten?",
        answer:
          "Ja, september och oktober är ofta en lugnare period och altanen står klar till nästa säsong. Grundläggningen vill vi göra innan tjälen kommer.",
      },
    ],
    updated: "2026-10-22",
  },
  {
    service: "takbyte-platarbeten",
    location: "boden",
    metaTitle: "Takbyte i Boden – plåttak & snörasskydd | JJ Bygg",
    metaDescription:
      "Takläggare i Boden: JJ Bygg byter tak på villor och fritidshus, dimensionerat för inlandets snölast, med nya plåtdetaljer och snörasskydd. ROT-avdrag.",
    h1: "Takbyte i Boden",
    lead:
      "Taken i Boden bär några av landets tyngsta snölaster vinter efter vinter. Vi byter tak på villor, garage och fritidshus i hela kommunen – med underlag, plåt och snörasskydd gjorda för inlandsklimatet. Söker du takläggare eller plåtslagare i Boden kommer vi gärna ut och tittar på taket.",
    sections: [
      {
        heading: "Vad snön gör med taken i Boden",
        paragraphs: [
          "Boden ligger i inlandet, där snön kommer tidigt, stannar länge och sällan smälter bort mellan snöfallen. Ett tak kan bära över ett ton snö per tio kvadratmeter en vinter med mycket nederbörd. Det sliter på takstolar, råspont och infästningar, och gör att ett tak som är femtio år gammalt – vilket många i Erikslund, Hedenbacken och Prästholmen är – ofta har skador som inte syns förrän man river.",
          "Vid ett takbyte river vi gammal taktäckning, kontrollerar råspont och läkt och byter det som är mjukt eller fuktskadat. Nytt underlagstak läggs innan den nya täckningen monteras. Alla plåtdetaljer – fotplåt, vindskivor, ränndalar, genomföringar – byts samtidigt; det är där de flesta läckor börjar.",
        ],
      },
      {
        heading: "Plåttak eller pannor i Boden?",
        paragraphs: [
          "Plåttak är det vanligaste valet i Boden av goda skäl: snön glider av lättare, vikten är låg och underhållet litet. Betong- och tegelpannor fungerar också bra och ger ett traditionellt utseende, men håller kvar snön längre och väger mer, vilket ska stämmas av mot takstolarnas bärförmåga. Takets lutning avgör mycket – på flacka tak med låg lutning är plåt med god tätning i regel det säkrare valet.",
          "Oavsett material är snörasskydd över entréer, gångvägar och parkeringar en säkerhetsfråga, inte ett tillval. Takstege och glidskydd för sotaren hör också till ett komplett tak. Vi monterar dem i samband med bytet.",
        ],
      },
      {
        heading: "Isbildning, kallvind och ventilation",
        paragraphs: [
          "Istappar vid takfoten och is i hängrännorna beror oftast på att värme läcker upp från huset, smälter snön på taket och låter vattnet frysa igen vid den kalla takfoten. Lösningen är inte värmekabel utan bättre isolering och ventilation av vinden. Vid ett takbyte går vi igenom vindens isolering och luftning, så att det nya taket inte får samma problem som det gamla.",
        ],
      },
      {
        heading: "Bygglov, säsong och ROT",
        paragraphs: [
          "Sedan den 1 december 2025 krävs normalt varken bygglov eller anmälan för att byta taktäckning på ett småhus, även vid byte från pannor till plåt. Undantag gäller hus och områden med särskilt kulturhistoriskt värde eller utökad lovplikt – fråga Bodens kommun via e-tjänsten på boden.se om du är osäker. Takbyten görs från sen vår till tidig höst; vi planerar så att taket är tätt varje kväll. ROT-avdraget ger 30 procent på arbetskostnaden upp till 50 000 kronor per person och år enligt nuvarande regler.",
        ],
      },
    ],
    faq: [
      {
        question: "Måste jag skotta taket i Boden?",
        answer:
          "Ett tak som är dimensionerat för Bodens snölast ska klara en normal vinter utan skottning. Efter extremt snörika perioder, eller på äldre tak med okänd bärförmåga, kan det ändå behövas. Är du osäker – hör av dig så tittar vi.",
      },
      {
        question: "Hur lång tid tar ett takbyte på en villa i Boden?",
        answer:
          "Oftast en till ett par veckor beroende på takets storlek, väder och hur mycket av underlaget som behöver bytas. Du får en tidplan i offerten.",
      },
    ],
    updated: "2026-11-26",
  },
  {
    service: "totalentreprenad",
    location: "boden",
    metaTitle: "Totalentreprenad i Boden – en kontakt för bygget | JJ Bygg",
    metaDescription:
      "Totalentreprenad i Boden: JJ Bygg tar helhetsansvar för planering, bygglov, hantverkare och resultat. För villaägare, företag och föreningar.",
    h1: "Totalentreprenad i Boden",
    lead:
      "När flera yrkesgrupper ska samsas om ett bygge i Boden behöver någon hålla i helheten. Som totalentreprenör tar vi ansvar för planering, bygglov, samordning och resultat – du har en kontakt från första mötet till slutbesked.",
    sections: [
      {
        heading: "Därför efterfrågas totalentreprenad i Boden just nu",
        paragraphs: [
          "Boden växer för första gången på länge. Industrietableringen, nya bostadsområden och ett ökat intresse för att bo kvar och bygga om gör att både hantverkare och kommunens bygglovshandläggare har mycket att göra. I det läget är det en stor fördel att ha en entreprenör som planerar i god tid, bokar underentreprenörer tidigt och håller ihop tidplanen – i stället för att du själv ska jaga elektriker, rörmokare och markentreprenör som alla är fullbokade.",
          "Vi arbetar med lokala samarbetspartners i Boden och Luleå som vi anlitat tidigare, och vi vet vilka ledtider som gäller för material som ska fraktas till Norrbotten.",
        ],
      },
      {
        heading: "Det här ingår när vi tar helhetsansvar i Boden",
        paragraphs: [],
        list: [
          "Kostnadsfritt hembesök i Boden och genomgång av behov, budget och tidplan",
          "Underlag till bygglov eller anmälan hos Bodens kommun, och förslag på kontrollansvarig när det krävs",
          "Upphandling och samordning av el, VVS, mark, plåt och andra yrkesgrupper",
          "Tidplan anpassad efter Bodens byggsäsong – mark och tak på barmark, invändigt under vintern",
          "En fast kontaktperson, löpande avstämningar och skriftliga ändringsbesked",
          "Egenkontroller, dokumentation, slutbesiktning och hjälp att begära slutbesked",
        ],
      },
      {
        heading: "Typiska totalentreprenader i Bodens kommun",
        paragraphs: [
          "En tillbyggnad med nytt badrum i Erikslund där el, VVS, grund, stomme och tak ska samordnas. Ett fritidshus vid älven eller i Harads som ska rustas från grunden med nytt tak, nya fönster och nytt kök. Ett varmgarage i Sävast som kräver markarbete, gjutning, stomme, el och port. Eller en lokal i centrala Boden som ett företag vill bygga om. Gemensamt är att projekten har flera beroenden – och att resultatet blir bättre när en part planerar ordningen.",
        ],
      },
      {
        heading: "Avtal, pris och ROT",
        paragraphs: [
          "För privatpersoner använder vi Hantverkarformuläret som grund, och för företag och föreningar branschens allmänna bestämmelser som ABT. Avtalet anger omfattning, pris, tidplan och betalningsplan, och ändringar stäms alltid av skriftligt innan de utförs. Privatpersoner får ROT-avdrag på arbetskostnaden vid om- och tillbyggnad, 30 procent upp till 50 000 kronor per person och år enligt nuvarande regler. Vi lämnar offert efter hembesök.",
        ],
      },
    ],
    faq: [
      {
        question: "Hur tidigt ska jag kontakta er för ett större projekt i Boden?",
        answer:
          "Gärna ett halvår innan du vill börja bygga, särskilt om projektet kräver bygglov och ska starta på våren. Då hinner vi planera, söka lov och boka underentreprenörer.",
      },
      {
        question: "Tar ni totalentreprenader åt företag i Boden?",
        answer:
          "Ja, vi tar uppdrag från både privatpersoner, företag och föreningar. Beskriv projektet i offertformuläret så återkommer vi.",
      },
    ],
    updated: "2026-10-22",
  },
  {
    service: "koksrenovering",
    location: "boden",
    metaTitle: "Köksrenovering i Boden – byta kök & köksluckor | JJ Bygg",
    metaDescription:
      "Renovera kök eller byta köksluckor i Boden? JJ Bygg river, bygger om och monterar köket och samordnar el och rör. ROT på fakturan, gratis hembesök.",
    h1: "Köksrenovering i Boden",
    lead:
      "Ett originalkök från 60-talet i Erikslund, ett slitet kök i en villa på Sanden eller bara nya luckor på stommar som fortfarande håller. Vi renoverar kök i hela Bodens kommun – och hjälper dig att avgöra hur mycket som faktiskt behöver bytas.",
    sections: [
      {
        heading: "Köken i Bodens äldre villor",
        paragraphs: [
          "En stor del av villorna i Boden byggdes under efterkrigstiden, när staden växte som garnisonsstad. I Erikslund, Hedenbacken, Prästholmen och Sanden är köken ofta små, avskilda från vardagsrummet och byggda efter den tidens mått. Många har renoverats en gång på 80- eller 90-talet, och det är den renoveringen som nu börjar ta slut – luckor som har svällt vid diskbänken, bänkskivor med skarvar som släppt och vitvaror som inte passar i de gamla nischerna.",
          "Det vanligaste önskemålet är ett större och ljusare kök. Ofta betyder det att väggen mot vardagsrummet ska bort eller öppnas upp. Innan något rivs kontrollerar vi om väggen bär, och vad som går i den – el, ventilation och ibland rör. En bärande vägg kan ersättas med en balk, men det kräver en konstruktionslösning och kan behöva anmälas till kommunen.",
        ],
      },
      {
        heading: "Byta köksluckor eller hela köket?",
        paragraphs: [
          "Är stommarna hela, torra och sitter rakt kan det räcka att byta köksluckor, bänkskiva, handtag och stänkskydd. Det ger ett nytt kök på kort tid och med betydligt mindre rivning. Det som avgör är måtten. Äldre platsbyggda kök och kök från mindre tillverkare har inte alltid samma mått som dagens standardluckor, och då passar varken luckor eller gångjärn utan anpassning. Vi mäter stommarna vid hembesöket och säger rakt ut om det lönar sig att byta luckor eller om hela köket bör göras om.",
          "Ska köket bytas helt monterar vi det oavsett var du har köpt det. Skicka gärna ritningen till oss innan du beställer, så kontrollerar vi den mot rummet. I äldre hus i Boden är golv och väggar sällan helt raka, och det är bättre att upptäcka det på papperet än när skåpen ska hängas.",
        ],
      },
      {
        heading: "El, ventilation och ett kök för vintern",
        paragraphs: [
          "Ett modernt kök drar mer ström än det gamla – induktionshäll, ugn i arbetshöjd, diskmaskin och ibland en extra kyl. I hus från 50- till 70-talen behöver elen därför ofta ses över, och det gör en behörig elektriker som vi samordnar. Rörmokaren kommer när väggarna står öppna, så att vatten och avlopp hamnar rätt innan ytskikten läggs.",
          "Köksfläkten ska fungera ihop med husets ventilation. I ett hus där fönstren är stängda från oktober till april märks det snabbt om den inte gör det. Köksrenovering är samtidigt ett bra vinterprojekt i Boden: allt arbete sker inomhus, och köket kan stå klart när utesäsongen börjar. Tänk på att leveranstider för kök och bänkskivor till Norrbotten kan vara längre än man räknar med, så beställ i god tid.",
        ],
      },
      {
        heading: "Offert och ROT",
        paragraphs: [
          "Priset styrs av hur mycket som ändras bakom ytan, vilket kök och vilken bänkskiva du väljer och hur underlaget ser ut när det gamla är rivet. Vi lämnar offert efter kostnadsfritt hembesök i Boden, med arbete och material redovisade var för sig. Som privatperson får du ROT-avdrag på arbetskostnaden direkt på fakturan – avdraget gäller arbetet, inte själva köket och vitvarorna. Kontrollera aktuella villkor på skatteverket.se.",
        ],
      },
    ],
    faq: [
      {
        question: "Kan ni byta bara köksluckorna i Boden?",
        answer:
          "Ja, om stommarna är i gott skick och måtten passar de luckor du vill ha. Vi mäter vid hembesöket och säger om det fungerar eller om det blir bättre att byta hela köket.",
      },
      {
        question: "Behövs bygglov för att renovera köket?",
        answer:
          "Normalt inte för en invändig köksrenovering. Ska en bärande vägg tas bort eller ventilation och avlopp ändras väsentligt kan en anmälan krävas. Fråga Bodens kommun om vad som gäller för ditt hus – vi hjälper dig med underlaget.",
      },
      {
        question: "Hur länge är vi utan kök?",
        answer:
          "Det beror på hur mycket som görs om och på leveranstiden för kök och bänkskiva. Du får en tidplan där det framgår vilka veckor köket inte går att använda.",
      },
    ],
    updated: "2026-12-04",
  },
  {
    service: "totalrenovering",
    location: "boden",
    metaTitle: "Totalrenovering i Boden – invändig renovering | JJ Bygg",
    metaDescription:
      "Totalrenovering eller invändig renovering av hus i Boden? JJ Bygg planerar ordningen, river, bygger upp och samordnar el och rör. Kostnadsfritt hembesök.",
    h1: "Totalrenovering i Boden",
    lead:
      "Ett hus i Boden som har bytt ägare, ett föräldrahem som ska tas över eller en villa där allt verkar behöva göras på en gång. Vi gör totalrenoveringar och större invändiga renoveringar i hela Bodens kommun – planerat i den ordning som gör att inget behöver rivas upp igen.",
    sections: [
      {
        heading: "Invändig renovering eller totalrenovering?",
        paragraphs: [
          "Gränsen är inte skarp. En invändig renovering kan vara nya ytskikt, golv och innerdörrar i hela huset, eller ett plan i taget. När kök, badrum, el och rör också ska göras om – och kanske planlösningen – börjar arbetena påverka varandra, och då är det en totalrenovering. Skillnaden är viktig för planeringen: golvet i hallen kan inte läggas förrän köket är rivet och elen omdragen.",
          "I Boden är det vanligt att en totalrenovering startar när ett hus från 50-, 60- eller 70-talet har bytt ägare. I Erikslund, Hedenbacken, Prästholmen och Sanden står många hus med originalplanlösning, flera lager tapet och golv och installationer från olika decennier. Det är i grunden välbyggda hus, men de har nått åldern då det mesta behöver ses över samtidigt.",
        ],
      },
      {
        heading: "Ordningen i en invändig renovering",
        paragraphs: [
          "Vi går från det som inte syns till det som syns: rivning, ändringar i stommen, el och rör, isolering och skivor, våtrum, målning, golv och till sist kök, lister och dörrar. Efter rivningen stannar vi upp och går igenom huset tillsammans med dig. Det är först då man ser hur stommen mår, om det finns fukt i syllar eller bjälklag och hur gamla installationerna faktiskt är. Det som dyker upp bakom ytan stämmer vi av skriftligt innan vi går vidare.",
          "I äldre hus kan det finnas material som måste hanteras på särskilt sätt vid rivning. Är det osäkert vad en skiva eller matta innehåller tas prov innan den rivs. Rör och el från byggåret byts ofta samtidigt som kök och badrum, och det gör behöriga installatörer som vi samordnar – du har en kontakt genom hela bygget.",
        ],
      },
      {
        heading: "Varmare hus och vinter som byggsäsong",
        paragraphs: [
          "Uppvärmningen väger tungt i Bodens inlandsklimat. När väggar och vindsbjälklag ändå är öppna är det rätt tillfälle att tilläggsisolera och täta, men det måste göras så att fukt inte stängs in. Ett tätare hus behöver också fungerande ventilation, så den ser vi över i samma veva.",
          "Vintern är ingen nackdel för en invändig renovering. Så länge huset är tätt och uppvärmt arbetar vi inne året runt, och utvändiga delar som fönster och fasad läggs till barmarksperioden. En totalrenovering som startar på hösten kan ofta vara klar till sommaren.",
        ],
      },
      {
        heading: "Fritidshus som ska bli åretruntbostad",
        paragraphs: [
          "I byarna runt Boden – längs Luleälven, i Harads, Gunnarsbyn och Vittjärv – finns många stugor som ägarna vill kunna bo i året runt. Då handlar det om isolering, ledningar som klarar kylan och ofta vatten och avlopp. Ändringar av ett enskilt avlopp kan kräva tillstånd från kommunen. Fråga Bodens kommun tidigt om vad som gäller för fastigheten.",
        ],
      },
      {
        heading: "Bygglov, offert och ROT",
        paragraphs: [
          "Invändiga renoveringar kräver normalt inget bygglov, men att ta bort en bärande vägg eller väsentligt ändra ventilation, vatten och avlopp kan kräva en anmälan. Bodens kommun svarar på vad som gäller för ditt hus, och vi hjälper till med underlaget. Vi lämnar offert efter kostnadsfritt hembesök, gärna uppdelad i etapper. Som privatperson får du ROT-avdrag på arbetskostnaden direkt på fakturan; äger ni huset tillsammans kan var och en använda sitt avdrag. Kontrollera aktuella villkor på skatteverket.se.",
        ],
      },
    ],
    faq: [
      {
        question: "Gör ni invändig renovering av ett plan i taget?",
        answer:
          "Ja. Att ta ett plan i taget gör det ofta möjligt att bo kvar. Vi planerar etapperna så att det som blir klart först inte behöver rivas upp när nästa del görs.",
      },
      {
        question: "Kan vi bo kvar under en totalrenovering i Boden?",
        answer:
          "Under de tyngsta veckorna – rivning, och när kök och badrum är ur bruk samtidigt – är det oftast bättre att bo någon annanstans. Vi gör en tidplan tillsammans så att du vet vad som händer när.",
      },
      {
        question: "Vad ska man börja med i ett äldre hus?",
        answer:
          "Det som skyddar huset: tak, fasad, dränering och fönster, sedan el, rör och badrum. Ytskikt och kök kommer sist. Vid hembesöket hjälper vi dig att prioritera utifrån husets skick.",
      },
    ],
    updated: "2026-12-04",
  },
  {
    service: "fasad-tillaggsisolering",
    location: "boden",
    metaTitle: "Fasadbyte i Boden – ny panel & tilläggsisolering | JJ Bygg",
    metaDescription:
      "Fasadbyte eller fasadrenovering i Boden? JJ Bygg byter panel, lagar rötskador och tilläggsisolerar för inlandets kyla. ROT på fakturan, gratis hembesök.",
    h1: "Fasadbyte och fasadrenovering i Boden",
    lead:
      "Panelen på många villor i Boden har stått emot inlandets vintrar i femtio år eller mer. Vi byter fasad, lagar det som har tagit skada bakom den och tilläggsisolerar när väggen ändå är öppen – i hela Bodens kommun.",
    sections: [
      {
        heading: "Fasaderna på Bodens villor",
        paragraphs: [
          "De flesta villor i Boden har träfasad, och i områden som Erikslund, Hedenbacken och Prästholmen sitter ofta panelen från byggåret kvar, ibland med flera lager färg. Andra hus har fått en skivfasad under någon av de senare renoveringarna. Äldre fasadskivor kan innehålla asbest och får bara tas ner av den som har tillstånd för det – det reder vi ut innan något rivs.",
          "En träfasad som har fått underhåll håller länge. Skadorna kommer där vatten blir stående: nederst mot sockeln, under fönster, vid knutar och där en hängränna har läckt. Är skadorna begränsade räcker det ofta att byta de brädorna och åtgärda orsaken. Är panelen sprucken och färgen flagnar över stora ytor, eller saknas luftspalt bakom, lönar det sig sällan att lappa – då är ett fasadbyte det som håller i längden.",
        ],
      },
      {
        heading: "Snö mot väggen och sol på sydsidan",
        paragraphs: [
          "Inlandsklimatet sliter på ett särskilt sätt. Snö som skottas eller rasar från taket blir liggande mot fasaden långt in på våren, och de nedersta brädorna står fuktiga i veckor under snösmältningen. Därför avslutar vi panelen med ordentligt avstånd till mark och sockelplåt, så att den inte suger upp vatten. Sydsidan får i stället mest sol och torkar ut fortare, vilket gör att färgen spricker och flagnar tidigare där. Ofta är en eller två sidor av huset i sämre skick än resten, och då går det att ta fasadbytet i etapper.",
        ],
      },
      {
        heading: "Fasadbyte med tilläggsisolering",
        paragraphs: [
          "När den gamla panelen är riven ser vi över vindskydd, reglar och syll och byter det som är angripet. Ska väggen tilläggsisoleras läggs isoleringen utanpå den befintliga stommen. Det bryter köldbryggorna i reglarna och håller den gamla väggen varm och torr – och i Bodens klimat märks skillnaden både på uppvärmningen och på draget inomhus. Utanpå kommer vindskydd, luftspalt och ny panel.",
          "En tjockare vägg påverkar fönster, bleck och takfot. Är fönstren gamla är det klokt att byta dem samtidigt, så att de kan placeras rätt i den nya väggen och ställningen bara behöver resas en gång. Samma sak gäller ett takbyte som ändå planeras.",
        ],
      },
      {
        heading: "Säsong, bygglov, offert och ROT",
        paragraphs: [
          "Fasadarbeten gör vi från senvår till tidig höst. Panelen ska vara torr när den monteras och målas, och färgen kräver plusgrader. Hör av dig under vintern om fasaden ska bytas till sommaren. Att byta fasadmaterial eller kulör, eller göra väggen tjockare, kan kräva bygglov inom detaljplan. Fråga Bodens kommun via e-tjänsten på boden.se – vi stämmer av vad som gäller för ditt hus innan material beställs. Vi lämnar offert efter kostnadsfritt hembesök, och som privatperson får du ROT-avdrag på arbetskostnaden direkt på fakturan. Kontrollera aktuella villkor på skatteverket.se.",
        ],
      },
    ],
    faq: [
      {
        question: "Behövs bygglov för fasadbyte i Boden?",
        answer:
          "Det beror på om husets utseende ändras och vad detaljplanen säger. Byter du till likadan panel och kulör behövs det oftast inte, men fråga Bodens kommun om vad som gäller för ditt hus. Vi hjälper dig att reda ut det.",
      },
      {
        question: "Kan man byta fasad en sida i taget?",
        answer:
          "Ja. Ofta är de sidor som får mest sol eller fukt i sämst skick, och då kan resten vänta. Vi går runt huset vid hembesöket och visar vad vi ser.",
      },
      {
        question: "Hur vet jag om panelen behöver bytas?",
        answer:
          "Tryck med en skruvmejsel nederst på brädorna, under fönstren och vid knutarna. Går den lätt in är träet rötskadat. Färg som flagnar ända in till träet och brädor som spruckit är andra tecken.",
      },
    ],
    updated: "2026-12-04",
  },

  // ---------------------------------------------------------------- Luleå
  {
    service: "nybyggnation-tillbyggnad",
    location: "lulea",
    metaTitle: "Tillbyggnad & nybyggnation i Luleå | JJ Bygg",
    metaDescription:
      "Bygga till, nytt garage eller fritidshus i Luleå? JJ Bygg hjälper med bygglov och strandskydd, grundlägger för kustens mark och lämnar fast offert.",
    h1: "Nybyggnation och tillbyggnad i Luleå",
    lead:
      "Från en tillbyggnad på Bergnäset till ett nytt fritidshus i skärgården. Vi bygger nytt och bygger till i hela Luleå kommun – med grundläggning anpassad för kustens mark och ritningar som klarar snön.",
    sections: [
      {
        heading: "Byggprojekt i Luleås olika delar",
        paragraphs: [
          "I de äldre villaområdena – Bergnäset, Notviken, delar av Gammelstad – är tillbyggnader det vanligaste uppdraget: ett rum till, ett större kök eller ett badrum på markplan i ett hus från 1930- till 50-talen. På Hertsön, Björkskatan och Porsön, där husen är från 60- och 70-talen, handlar det ofta om garage, uterum och att öppna upp planlösningen. I Sunderbyn, Antnäs, Måttsund och längs kusten byggs det mycket nytt, och där efterfrågas garage, attefallshus och gäststugor på tomter som redan har ett modernt hus.",
          "Luleå har också en stor skärgård och många sjönära tomter. Fritidshus på öarna och längs Lule älv kräver planering av transporter och ofta särskild hänsyn till strandskydd, men är fullt möjliga att bygga och bygga till.",
        ],
      },
      {
        heading: "Mark och grundläggning vid kusten",
        paragraphs: [
          "Markförhållandena i Luleå varierar mer än i Boden. Mycket av staden ligger på gammal havsbotten med silt och lera som kan sätta sig, medan andra delar står på morän och berg. Landhöjningen gör dessutom att strandnära mark ofta är ung och lös. Innan vi gjuter en platta eller sätter plintar vill vi veta vad som finns under gräsmattan – en provgrop räcker ibland, i andra fall behövs en geoteknisk undersökning. Det kostar lite i början men förhindrar sprickor och sättningar senare.",
          "Tjälen går djupt även vid kusten, och snölasten är bland de högsta i landet. Grund, stomme och tak dimensioneras för Luleå, inte efter en typritning från söder.",
        ],
      },
      {
        heading: "Bygglov och strandskydd i Luleå kommun",
        paragraphs: [
          "Bygglov söks hos Luleå kommun via e-tjänsten på lulea.se, där du också kan begära förhandsbesked för tomter utanför detaljplan. Attefallshus, attefallstillbyggnad och friggebod är bygglovsbefriade för en- och tvåbostadshus men kräver i regel anmälan och startbesked. I Gammelstad, nära världsarvet, och i andra områden med kulturvärden ställer kommunen högre krav på utformning.",
          "Strandskyddet gäller normalt 100 meter från strandlinjen vid hav, sjöar och vattendrag, och Luleå har gott om strand. Nya byggnader inom strandskyddat område kräver dispens, och det gäller ofta även gäststugor och större altaner. Vi hjälper dig att ta reda på vad som gäller för din tomt innan vi ritar.",
        ],
      },
      {
        heading: "Pris och ROT",
        paragraphs: [
          "Vi lämnar offert efter kostnadsfritt hembesök i Luleå. ROT-avdraget gäller om- och tillbyggnad av ditt befintliga hus – 30 procent av arbetskostnaden upp till 50 000 kronor per person och år enligt nuvarande regler – men inte helt nya byggnader. Kontrollera villkoren på skatteverket.se.",
        ],
      },
    ],
    faq: [
      {
        question: "Kan ni bygga på en ö i Luleå skärgård?",
        answer:
          "Ja, om det går att få dit material och maskiner. Transporter planeras i god tid, ofta med båt på sommaren eller över is på vintern beroende på plats. Beskriv tomten i offertformuläret så ger vi besked.",
      },
      {
        question: "Behöver jag strandskyddsdispens för en tillbyggnad?",
        answer:
          "Ligger huset inom 100 meter från vatten kan det behövas, även för tillbyggnader och altaner. Luleå kommun prövar dispensen. Fråga tidigt – det påverkar både tidplan och utformning.",
      },
    ],
    updated: "2026-10-22",
  },
  {
    service: "renovering",
    location: "lulea",
    metaTitle: "Renovering i Luleå – villa, radhus & kök | JJ Bygg",
    metaDescription:
      "Köksrenovering eller totalrenovering i Luleå? JJ Bygg renoverar 70-talsvillor på Hertsön och äldre hus på Bergnäset. ROT-avdrag och gratis hembesök.",
    h1: "Renovering i Luleå",
    lead:
      "Luleås hus är lika olika som stadens delar – 70-talsradhus på Hertsön, sekelskifteshus på Bergnäset och nybyggda villor i Sunderbyn. Vi gör allt från köksrenovering och nya ytskikt till totalrenovering i hela kommunen, planerat i rätt ordning.",
    sections: [
      {
        heading: "Hertsön, Björkskatan och 70-talshusen",
        paragraphs: [
          "När Luleå växte med stålverket och universitetet byggdes hela stadsdelar på några få år. Hertsön, Björkskatan, Porsön och delar av Notviken har tusentals villor och radhus från 1960- och 70-talen, många med samma grundplan och samma material. Det betyder att vi ofta vet vad som väntar bakom väggarna: originalkök, badrum från byggåret, platsbyggda garderober och ibland material som kräver särskild hantering vid rivning.",
          "Det vanligaste önskemålet i de här husen är att öppna upp planlösningen – ta bort väggen mellan kök och vardagsrum och göra ett större, ljusare rum. Vi kontrollerar vilka väggar som bär innan vi river, och drar om el och ventilation så att det nya köket fungerar.",
        ],
      },
      {
        heading: "Äldre hus på Bergnäset och i Gammelstad",
        paragraphs: [
          "På Bergnäset, i Gammelstad och i de äldre delarna av centrum finns villor från 1920- till 50-talen med träfasad, torpargrund och ofta flera lager av tidigare renoveringar. Här handlar jobbet lika mycket om att förstå huset som att bygga nytt: var fukten samlas under golvet, vad som faktiskt bär och hur man tilläggsisolerar utan att stänga in fukt i konstruktionen. Nära kyrkstaden i Gammelstad, som är världsarv, kan ändringar av fasad och fönster kräva bygglov och anpassning till områdets karaktär.",
        ],
      },
      {
        heading: "Renovera för kustklimatet",
        paragraphs: [
          "Luleå är blåsigare och fuktigare än inlandet, och fasader, fönster och entréer får mer stryk. När vi renoverar invändigt passar vi på att titta på klimatskalet: fönster som släpper in drag, fasadpartier som behöver bytas och ventilation som inte räcker till. Tilläggsisolering och nya energiglas sänker uppvärmningskostnaden varje vinter, och en renovering är det billigaste tillfället att göra det.",
        ],
      },
      {
        heading: "Radhus, bostadsrätt, pris och ROT",
        paragraphs: [
          "Många radhus i Luleå ägs via bostadsrättsförening. Då behöver styrelsen oftast godkänna större ingrepp, och ROT gäller bara arbeten inne i den egna bostaden. I villa och äganderadhus gäller ROT på hela arbetskostnaden – 30 procent upp till 50 000 kronor per person och år enligt nuvarande regler, direkt på fakturan. Invändig renovering kräver normalt inget bygglov; fasad- och fönsterändringar kan kräva det i områden med detaljplan. Vi lämnar offert efter kostnadsfritt hembesök.",
        ],
      },
    ],
    faq: [
      {
        question: "Kan ni ta bort väggen mellan kök och vardagsrum i ett 70-talshus?",
        answer:
          "Oftast ja, men vi kontrollerar först om väggen är bärande. Är den det ersätts den med en balk som dimensioneras för lasten. Vi samordnar även el och ventilation som ofta går i väggen.",
      },
      {
        question: "Vad gäller för renovering i en bostadsrätt i Luleå?",
        answer:
          "Kontakta styrelsen innan du begär offert – många föreningar kräver godkännande för kök, badrum och ändrade väggar. ROT-avdraget gäller bara arbete inne i din egen bostad.",
      },
    ],
    updated: "2026-11-26",
  },
  {
    service: "badrumsrenovering",
    location: "lulea",
    metaTitle: "Badrumsrenovering i Luleå – villa, radhus & BRF | JJ Bygg",
    metaDescription:
      "Nytt badrum i Luleå? JJ Bygg renoverar badrum i villor, radhus och bostadsrätter – tätskikt enligt branschregler, dokumentation och ROT-avdrag.",
    h1: "Badrumsrenovering i Luleå",
    lead:
      "Tusentals badrum i Luleå är från 60- och 70-talen och har passerat sin livslängd. Vi renoverar badrum i villor, radhus och bostadsrätter i hela kommunen – med tätskikt som håller och dokumentation som försäkringsbolaget vill se.",
    sections: [
      {
        heading: "Badrummen på Hertsön, Björkskatan och Porsön",
        paragraphs: [
          "De stora villa- och radhusområdena som byggdes när Luleå växte som mest har ofta badrum från byggåret eller från en första renovering på 80- eller 90-talet. Plastmatta som släppt vid golvbrunnen, kakel på gipsskiva utan ordentligt tätskikt och golvbrunnar som inte går att ansluta till moderna tätskikt är vanliga fynd. Många hus har dessutom ett extra badrum eller en tvättstuga i samma skick.",
          "Eftersom husen i ett område ofta är byggda på samma sätt kan vi i regel ge en ganska träffsäker bild av vad som väntar redan vid hembesöket – men vi bokar alltid in en kontroll efter rivning innan uppbyggnaden börjar.",
        ],
      },
      {
        heading: "Radhus och bostadsrätt – vad gäller?",
        paragraphs: [
          "Luleå har många radhus och lägenheter som ägs via bostadsrättsförening. Badrummet är då oftast ditt ansvar som bostadsrättshavare, men stammar, avlopp och ventilation är föreningens. Styrelsen behöver i regel godkänna renoveringen i förväg, och vissa föreningar har krav på vilka branschregler som ska följas och vill ha dokumentation när arbetet är klart. Hör med din förening innan du begär offert, så kan vi anpassa upplägget efter deras regler. I radhus med gemensamma väggar planerar vi också bullrande arbeten så att grannarna vet när det sker.",
        ],
      },
      {
        heading: "Planering och badrumsdesign",
        paragraphs: [
          "Ett bra badrum börjar med planeringen. Många badrum i Luleås 60- och 70-talshus är små, och det är placeringen av dusch, toalett, handfat och golvbrunn som avgör hur rummet fungerar i vardagen. Vid hembesöket går vi igenom hur badrummet ska användas – av en person eller av en barnfamilj med morgonrusning – och vad som är praktiskt möjligt utifrån var avlopp och ventilation sitter. Att flytta golvbrunnen eller toaletten går ofta, men påverkar både arbete och tid. Har du en egen skiss eller ett förslag från en kakelbutik utgår vi från den. Vi tar också upp det som är lätt att glömma i badrumsdesignen: förvaring, belysning vid spegeln, eluttag, plats för tvättmaskin och duschväggar som går att hålla rena.",
        ],
      },
      {
        heading: "Tätskikt, ventilation och fukt vid kusten",
        paragraphs: [
          "Vi bygger badrum enligt branschreglerna för våtrum, med VVS-installatörer som arbetar enligt Säker Vatten. Gamla golvbrunnar byts, och tätskiktet dokumenteras med bilder och intyg som du kan visa försäkringsbolaget och en framtida köpare. Luleås fuktiga kustklimat gör ventilationen extra viktig: ett badrum med dålig frånluft får kondens som på sikt bryter ner fogar och tätskikt. Vi ser över frånluften i varje badrumsrenovering och föreslår golvvärme, som både ger komfort och torkar golvet snabbare.",
        ],
      },
      {
        heading: "Pris, tid och ROT",
        paragraphs: [
          "Räkna med att badrummet är ur bruk i flera veckor; varje lager behöver torka. Välj kakel och porslin tidigt eftersom leveranstider till Norrbotten kan vara långa. Priset styrs av storlek, om rör och golvbrunn flyttas och av materialval – vi lämnar fast offert efter kostnadsfritt hembesök i Luleå. ROT-avdraget ger 30 procent på arbetskostnaden upp till 50 000 kronor per person och år enligt nuvarande regler; i bostadsrätt bara för arbete inne i lägenheten.",
        ],
      },
    ],
    faq: [
      {
        question: "Får jag renovera badrummet i min bostadsrätt i Luleå?",
        answer:
          "I regel ja, men styrelsen ska oftast godkänna det först och kan ställa krav på utförande och dokumentation. Kontakta föreningen innan du begär offert.",
      },
      {
        question: "Får jag intyg på tätskiktet?",
        answer:
          "Ja, du får dokumentation över hur badrummet är byggt. Det är värdefullt både för försäkringen och vid försäljning.",
      },
    ],
    updated: "2026-12-04",
  },
  {
    service: "altan-uteplats",
    location: "lulea",
    metaTitle: "Bygga altan i Luleå – trädäck, uterum & sjönära | JJ Bygg",
    metaDescription:
      "Altan eller uterum i Luleå? JJ Bygg bygger trädäck och inglasade uterum som klarar kustens vind, snö och tjäle – och reder ut bygglov och strandskydd.",
    h1: "Bygga altan i Luleå",
    lead:
      "Kvällssol över Bottenviken, ett uterum som stänger ute vinden och ett trädäck som står kvar rakt efter vintern. Vi bygger altaner och uteplatser i hela Luleå kommun – från Hertsön till skärgården.",
    sections: [
      {
        heading: "Vind, salt och fukt – kustens krav på altanen",
        paragraphs: [
          "Luleå ligger vid havet, och en altan här får mer vind och fuktigare luft än en i Boden. Det påverkar både materialval och konstruktion. Trall och räcken behöver virke som tål fukt, infästningar som inte rostar och god luftning under däcket så att det torkar ut mellan regnen. Räcken och uterumsglas ska dessutom vara förankrade för blåst, inte bara för att se bra ut.",
          "Ett inglasat uterum är ofta ännu mer värt i Luleå än i inlandet. Vinden gör att en öppen altan är svår att använda många kvällar, medan ett uterum med skjutglas förlänger säsongen från april till oktober – och en isolerad variant ännu längre.",
        ],
      },
      {
        heading: "Tjäle, snö och mark i Luleå",
        paragraphs: [
          "Även vid kusten går tjälen djupt. Plintarna ska antingen ned under tjäldjupet eller isoleras så att marken under inte fryser, annars lyfter altanen varje vinter. Många tomter i Luleå ligger på gammal havsbotten med silt eller lera som rör sig mer än morän – där tar vi extra höjd i grundläggningen. Vi gräver gärna en provgrop vid hembesöket.",
          "Tak över altanen och uterumstak dimensioneras efter snölasten i Luleå, som är bland de högsta i landet. Tänk också på var snön från hustaket landar – ett snörasskydd på taket skyddar både altan och glas.",
        ],
      },
      {
        heading: "Sjönära tomt? Strandskydd och bygglov",
        paragraphs: [
          "Luleå har strand nästan överallt – hav, älv, sjöar och skärgård. Ligger tomten inom 100 meter från vatten gäller strandskyddet, och en altan eller ett uterum kan kräva dispens från Luleå kommun även om det annars vore bygglovsbefriat. Utanför strandskyddat område får en altan byggas utan lov om den är högst 1,8 meter över marken, inom 3,6 meter från huset och minst 4,5 meter från tomtgränsen. Tak, inglasning och uterum kräver oftast bygglov eller anmälan. Vi hjälper dig att reda ut vad som gäller för din tomt via kommunens e-tjänst på lulea.se.",
        ],
      },
      {
        heading: "Läge, säsong och ROT",
        paragraphs: [
          "Placera altanen efter kvällssolen och i lä för de vanligaste vindarna – på många tomter i Luleå betyder det en vinkel mot huset eller ett vindskydd på en sida. Vill du ha altanen klar till midsommar är vintern rätt tid att höra av sig. ROT-avdraget gäller altan och uterum på befintligt hus, 30 procent på arbetskostnaden upp till 50 000 kronor per person och år enligt nuvarande regler.",
        ],
      },
    ],
    faq: [
      {
        question: "Vilket virke håller bäst nära havet i Luleå?",
        answer:
          "Tryckimpregnerat virke i rätt klass fungerar bra om däcket luftas och underhålls. Det finns även underhållsfria alternativ som kostar mer. Vi går igenom för- och nackdelar vid hembesöket.",
      },
      {
        question: "Behöver jag strandskyddsdispens för en altan?",
        answer:
          "Ligger tomten inom 100 meter från vatten kan det behövas, beroende på var altanen placeras och om tomten redan är ianspråktagen. Luleå kommun prövar det. Fråga innan du bestämmer placering.",
      },
    ],
    updated: "2026-10-22",
  },
  {
    service: "takbyte-platarbeten",
    location: "lulea",
    metaTitle: "Takbyte i Luleå – plåttak för snö och kustvind | JJ Bygg",
    metaDescription:
      "Takläggare i Luleå: JJ Bygg byter tak och plåtdetaljer dimensionerade för Bottenvikens snölast och vind. Nya hängrännor och snörasskydd. ROT-avdrag.",
    h1: "Takbyte i Luleå",
    lead:
      "Taken i Luleå ska klara både tung snö och hårda vindar från Bottenviken. Vi byter tak på villor, radhus och fritidshus i hela kommunen – med infästningar, plåt och avvattning anpassade för kustklimatet. Behöver du en takläggare eller plåtslagare i Luleå börjar vi med ett kostnadsfritt hembesök.",
    sections: [
      {
        heading: "Snö och vind – dubbel belastning vid kusten",
        paragraphs: [
          "I Boden är det snön som styr takets dimensionering. I Luleå tillkommer vinden. Stormar från Bottenviken sliter i takplåt, vindskivor och nockplåt, och ett tak som är monterat med för få eller fel infästningar kan tappa plåtar i en höststorm. Vi monterar därför plåt och plåtdetaljer med infästningar dimensionerade för vindlasten i Luleå, och viker och tätar kanter så att vinden inte får grepp.",
          "Snölasten är ändå bland de högsta i landet. Råspont, läkt och takstolar kontrolleras vid rivning, och det som är fuktskadat eller försvagat byts innan det nya taket läggs. På de många 60- och 70-talshusen på Hertsön, Björkskatan och Porsön är det ofta första gången taket byts, och underlaget behöver då nästan alltid åtgärdas delvis.",
        ],
      },
      {
        heading: "Plåt, pannor och fuktig kustluft",
        paragraphs: [
          "Plåttak är vanligast i Luleå: snön glider av, vikten är låg och det tål vind bra när det är rätt monterat. Den fuktiga, ibland saltmättade luften från havet gör att plåtens ytbehandling och kvaliteten på skruvar och beslag spelar större roll än i inlandet – vi använder material avsedda för kustnära miljö. Betong- och tegelpannor fungerar också, men väger mer och håller kvar snö längre. Takets lutning, husets stil och eventuell detaljplan – särskilt nära Gammelstads kyrkstad – påverkar valet.",
        ],
      },
      {
        heading: "Hängrännor, stuprör och snörasskydd",
        paragraphs: [
          "Under snösmältningen ska stora mängder vatten bort från huset, och i Luleå tillkommer slagregn från sidan. Hängrännor med rätt dimension och lutning, stuprör som leder bort från grunden och ordentliga fotplåtar förhindrar att vatten rinner längs fasaden eller samlas vid husgrunden. Snörasskydd över entréer, gångvägar och parkering är en säkerhetsfråga, och takstege och glidskydd ingår i ett komplett tak. Vi byter alltid plåtdetaljerna vid ett takbyte i stället för att återanvända gamla – det är där läckor börjar.",
        ],
      },
      {
        heading: "Bygglov, säsong och ROT",
        paragraphs: [
          "Sedan den 1 december 2025 krävs normalt varken bygglov eller anmälan för att byta taktäckning på ett småhus, även vid byte från pannor till plåt. Undantag gäller hus och områden med särskilt kulturhistoriskt värde eller utökad lovplikt – fråga Luleå kommun via e-tjänsten på lulea.se om du är osäker. Takbyten görs från sen vår till tidig höst, och vi planerar så att taket är tätt varje kväll även om vädret vid kusten slår om. ROT-avdraget ger 30 procent på arbetskostnaden upp till 50 000 kronor per person och år enligt nuvarande regler.",
        ],
      },
    ],
    faq: [
      {
        question: "Tappar plåttak plåtar i storm?",
        answer:
          "Inte om de är monterade med infästningar dimensionerade för vindlasten och med tätade kanter. Skador uppstår oftast på äldre tak med för få eller rostiga skruvar. Vi kontrollerar och monterar för Luleås vindförhållanden.",
      },
      {
        question: "Kan ni byta tak på ett radhus i Luleå?",
        answer:
          "Ja. I radhus med gemensamt tak behöver grannar eller föreningen ofta vara med på beslutet, och arbetet planeras så att skarvarna mot grannarnas tak blir täta. Kontakta föreningen innan du begär offert.",
      },
    ],
    updated: "2026-11-26",
  },
  {
    service: "totalentreprenad",
    location: "lulea",
    metaTitle: "Totalentreprenad i Luleå – helhetsansvar | JJ Bygg",
    metaDescription:
      "Totalentreprenad i Luleå: JJ Bygg tar helhetsansvar från bygglov till slutbesked för villaägare, bostadsrättsföreningar och företag. Gratis offert.",
    h1: "Totalentreprenad i Luleå",
    lead:
      "Ett byggprojekt i Luleå involverar ofta många parter – kommunen, föreningen, elektriker, rörmokare, markentreprenör och grannar. Som totalentreprenör håller vi ihop allt och är din enda kontakt från första möte till slutbesked.",
    sections: [
      {
        heading: "Totalentreprenad i en stad där mycket byggs",
        paragraphs: [
          "Luleå är Norrbottens största stad, och här pågår stora industri- och bostadsprojekt parallellt. Det gör att hantverkare, maskiner och material är efterfrågade, och att kommunens bygglovshandläggning periodvis har långa köer. För dig som vill bygga till, bygga om eller rusta ett fritidshus betyder det att planering i god tid är avgörande. Som totalentreprenör bokar vi underentreprenörer tidigt, beställer material med marginal för leveranstider till Norrbotten och lägger en tidplan som tar hänsyn till Luleås byggsäsong.",
          "Vi har vår bas i Boden, en halvtimme från Luleå, och arbetar med samarbetspartners i båda städerna.",
        ],
      },
      {
        heading: "Det här ingår i vårt helhetsansvar i Luleå",
        paragraphs: [],
        list: [
          "Kostnadsfritt hembesök i Luleå och genomgång av behov, budget och tidplan",
          "Underlag till bygglov, anmälan eller strandskyddsdispens hos Luleå kommun, och kontrollansvarig när det krävs",
          "Kontakt med bostadsrättsförening eller samfällighet när projektet kräver deras godkännande",
          "Upphandling och samordning av el, VVS, mark, plåt och andra yrkesgrupper",
          "En fast kontaktperson, löpande avstämningar och skriftliga ändringsbesked",
          "Egenkontroller, dokumentation, slutbesiktning och hjälp att begära slutbesked",
        ],
      },
      {
        heading: "Typiska totalentreprenader i Luleå kommun",
        paragraphs: [
          "En totalrenovering av ett 70-talshus på Hertsön där kök, badrum, el, fönster och tak görs i ett sammanhang. En tillbyggnad på Bergnäset som ska anslutas till ett äldre hus med torpargrund. Ett fritidshus i skärgården eller längs Lule älv som ska rustas med nytt tak, nytt badrum och ny altan, där transporter och strandskydd ska lösas. Eller en lokalanpassning åt ett företag i centrala Luleå. Gemensamt är att projekten blir billigare och lugnare när en part äger ordningen och tidplanen.",
        ],
      },
      {
        heading: "Avtal, pris och ROT",
        paragraphs: [
          "Privatpersoner får avtal enligt Hantverkarformuläret; företag och föreningar enligt branschens allmänna bestämmelser som ABT. Omfattning, pris, tidplan och betalningsplan är tydliga från start, och ändringar stäms alltid av skriftligt innan de utförs. ROT-avdraget gäller privatpersoners om- och tillbyggnad av befintlig bostad, 30 procent på arbetskostnaden upp till 50 000 kronor per person och år enligt nuvarande regler. Offert lämnas efter hembesök.",
        ],
      },
    ],
    faq: [
      {
        question: "Tar ni uppdrag åt bostadsrättsföreningar i Luleå?",
        answer:
          "Ja. För föreningar använder vi avtal enligt ABT och kan ta helhetsansvar för till exempel takbyte, fönsterbyte eller renovering av gemensamma utrymmen. Beskriv projektet i offertformuläret.",
      },
      {
        question: "Hur lång tid tar bygglovet i Luleå?",
        answer:
          "Det varierar med årstid och ärendemängd; räkna med flera veckor och ibland längre under våren. Kompletta handlingar från start kortar tiden. Vi hjälper till med underlaget.",
      },
    ],
    updated: "2026-10-22",
  },
  {
    service: "koksrenovering",
    location: "lulea",
    metaTitle: "Köksrenovering i Luleå – nytt kök eller nya luckor | JJ Bygg",
    metaDescription:
      "Köksrenovering i Luleå? JJ Bygg byter kök eller köksluckor i villor, radhus och bostadsrätter och samordnar el och rör. ROT på fakturan, gratis hembesök.",
    h1: "Köksrenovering i Luleå",
    lead:
      "Ett 70-talskök på Hertsön, ett trångt radhuskök på Porsön eller ett kök i en äldre villa på Bergnäset. Vi renoverar kök i hela Luleå kommun – från att byta köksluckor till att riva och bygga upp rummet på nytt.",
    sections: [
      {
        heading: "Köken på Hertsön, Björkskatan och Porsön",
        paragraphs: [
          "När Luleå växte på 1960- och 70-talen byggdes hela stadsdelar på kort tid, och många villor och radhus fick samma grundplan. Det gäller köken också: ofta ett avlångt kök med fönster mot gatan och en vägg mot vardagsrummet. Eftersom husen liknar varandra vet vi ofta i förväg var rör och ventilation brukar gå, och vilka väggar som brukar vara bärande. Vi kontrollerar ändå alltid på plats innan något rivs.",
          "Det vanligaste önskemålet är att öppna upp mot vardagsrummet och få plats med en köksö eller ett större matbord. I radhus är ytan mer begränsad, och där handlar det oftare om att använda varje centimeter bättre – högskåp till taket, inbyggda vitvaror och en planlösning som fungerar när flera lagar mat samtidigt.",
        ],
      },
      {
        heading: "Byta köksluckor i Luleå",
        paragraphs: [
          "Alla kök behöver inte rivas. Är stommarna hela och planlösningen fungerar kan det räcka att byta köksluckor, bänkskiva, stänkskydd och handtag – det går fortare, ger mindre damm och passar bra i en bostadsrätt där man vill störa grannarna så lite som möjligt. Kök från de senaste decennierna har ofta standardmått, och då går det i regel bra. Äldre platsbyggda kök kräver mer anpassning. Vi mäter stommarna och gångjärnen vid hembesöket och säger om det lönar sig.",
        ],
      },
      {
        heading: "Bostadsrätt, radhus och äldre hus",
        paragraphs: [
          "Luleå har många radhus och lägenheter som ägs via bostadsrättsförening. Styrelsen behöver ofta godkänna en köksrenovering, särskilt om väggar flyttas eller avlopp och ventilation berörs. Föreningen kan också ha regler för vilken typ av köksfläkt som får anslutas till husets ventilation. Hör med föreningen innan du begär offert, så anpassar vi upplägget efter deras krav.",
          "På Bergnäset, i Gammelstad och i de äldre delarna av staden står villor från 1920- till 50-talen. Där är golv och väggar sällan raka, och ett kök med stenskiva och höga skåp ställer krav på ett stabilt underlag. Vi kontrollerar bjälklaget och riktar upp innan skåpen monteras, så att luckor och lådor går som de ska.",
        ],
      },
      {
        heading: "El, rör, tidplan och ROT",
        paragraphs: [
          "Vi gör snickeriet och monteringen själva och samordnar behöriga installatörer för el och rör. Ett modernt kök drar mer ström än ett från 70-talet, så elen behöver ofta ses över. Bänkskivor i sten måttas först när stommarna står på plats, och leveranstiden räknar vi in i tidplanen från början. Vi lämnar offert efter kostnadsfritt hembesök i Luleå. Som privatperson får du ROT-avdrag på arbetskostnaden direkt på fakturan – i bostadsrätt för arbete inne i lägenheten. Avdraget gäller arbetet, inte köket och vitvarorna. Kontrollera villkoren på skatteverket.se.",
        ],
      },
    ],
    faq: [
      {
        question: "Kan ni byta köksluckor utan att byta hela köket?",
        answer:
          "Ja, om stommarna är hela och måtten passar. Vi mäter vid hembesöket och säger om nya luckor och bänkskiva räcker eller om det blir bättre att byta köket.",
      },
      {
        question: "Får jag renovera köket i min bostadsrätt i Luleå?",
        answer:
          "I regel ja, men styrelsen behöver ofta godkänna det först, särskilt om väggar, avlopp eller ventilation berörs. Kontakta föreningen innan du begär offert.",
      },
      {
        question: "Monterar ni kök som jag har köpt själv?",
        answer:
          "Ja, oavsett var köket är köpt. Skicka gärna ritningen innan du beställer, så kontrollerar vi den mot rummet.",
      },
    ],
    updated: "2026-12-04",
  },
  {
    service: "totalrenovering",
    location: "lulea",
    metaTitle: "Totalrenovering i Luleå – renovera hela huset | JJ Bygg",
    metaDescription:
      "Totalrenovering eller invändig renovering i Luleå? JJ Bygg renoverar villor och radhus från grunden och samordnar el och rör. ROT på fakturan.",
    h1: "Totalrenovering i Luleå",
    lead:
      "En 70-talsvilla på Björkskatan som inte är rörd sedan byggåret, ett radhus på Hertsön eller ett äldre trähus på Bergnäset. Vi totalrenoverar hus och gör större invändiga renoveringar i hela Luleå kommun – med en kontakt och en tidplan för hela projektet.",
    sections: [
      {
        heading: "Totalrenovering av 60- och 70-talshus",
        paragraphs: [
          "Hertsön, Björkskatan, Porsön och delar av Notviken har tusentals villor och radhus från tiden då Luleå växte med stålverket och universitetet. Många av dem har nu nått den ålder då kök, badrum, el, rör och fönster behöver bytas ungefär samtidigt. Gör man det i ett sammanhang blir det både billigare och lugnare än att ta en sak i taget under tio år, eftersom väggar och golv bara behöver öppnas en gång.",
          "Husen i ett område är ofta byggda på samma sätt, så vi kan ge en ganska träffsäker bild av vad som väntar redan vid hembesöket. Efter rivningen går vi ändå igenom huset tillsammans med dig – det är först då man ser hur stommen mår och hur gamla installationerna faktiskt är. Det som dyker upp stämmer vi av skriftligt innan vi går vidare.",
        ],
      },
      {
        heading: "Invändig renovering – ett plan eller hela huset",
        paragraphs: [
          "Alla behöver inte göra allt. En invändig renovering kan vara nya ytskikt, golv, innerdörrar och lister i hela huset, ett nytt kök med öppen planlösning eller ett plan i taget medan familjen bor på det andra. Vi går från det som inte syns till det som syns: rivning, stomme, el och rör, isolering, våtrum, målning, golv och sist kök och snickerier. Byts ordningen får något rivas upp igen.",
          "I radhus och lägenheter som ägs via bostadsrättsförening behöver styrelsen oftast godkänna större ingrepp, och stammar och ventilation är föreningens. Hör med föreningen först, så lägger vi upp renoveringen efter deras regler.",
        ],
      },
      {
        heading: "Äldre hus på Bergnäset och i Gammelstad",
        paragraphs: [
          "Villorna från 1920- till 50-talen har ofta torpargrund, träfasad och flera lager av tidigare renoveringar. En totalrenovering av ett sådant hus handlar lika mycket om att förstå huset som att bygga nytt: var fukten samlas under golvet, vad som bär och hur man tilläggsisolerar utan att stänga in fukt i konstruktionen. I äldre hus kan det också finnas material som måste hanteras särskilt vid rivning – då tas prov först. Nära kyrkstaden i Gammelstad kan ändringar av fasad och fönster kräva bygglov; fråga Luleå kommun om vad som gäller för ditt hus.",
        ],
      },
      {
        heading: "Etapper, offert och ROT",
        paragraphs: [
          "Allt på en gång går fortast och ger minst dubbelarbete, men en totalrenovering kan också delas upp i etapper om de läggs i rätt följd. Invändigt arbetar vi året runt; fönster och fasad läggs till barmarksperioden. Att ta bort en bärande vägg eller väsentligt ändra ventilation och avlopp kan kräva en anmälan till Luleå kommun, och vi hjälper till med underlaget. Vi lämnar offert efter kostnadsfritt hembesök. Som privatperson får du ROT-avdrag på arbetskostnaden direkt på fakturan, och äger ni huset tillsammans kan var och en använda sitt avdrag. Kontrollera villkoren på skatteverket.se.",
        ],
      },
    ],
    faq: [
      {
        question: "Vad är skillnaden mellan invändig renovering och totalrenovering?",
        answer:
          "En invändig renovering gäller ytskikt, golv, väggar och ibland kök i delar av huset. Vid en totalrenovering görs det mesta om samtidigt, ofta även el, rör, badrum och planlösning. Vi hjälper dig att avgöra vad ditt hus behöver.",
      },
      {
        question: "Hur lång tid tar en totalrenovering av en villa i Luleå?",
        answer:
          "Räkna i månader snarare än veckor. Det beror på hur mycket som görs bakom ytskikten och på leveranstider för kök, fönster och badrumsinredning. Du får en tidplan med etapper tillsammans med offerten.",
      },
      {
        question: "Kan ni renovera ett radhus i en bostadsrättsförening?",
        answer:
          "Ja, när styrelsen har godkänt arbetet. ROT-avdraget gäller då arbete inne i bostaden, och stammar och ventilation är normalt föreningens ansvar.",
      },
    ],
    updated: "2026-12-04",
  },
  {
    service: "fasad-tillaggsisolering",
    location: "lulea",
    metaTitle: "Fasadbyte i Luleå – fasadrenovering vid kusten | JJ Bygg",
    metaDescription:
      "Fasadbyte i Luleå? JJ Bygg byter träpanel, lagar rötskador och tilläggsisolerar fasader för kustens vind och slagregn. ROT på fakturan, gratis hembesök.",
    h1: "Fasadbyte och fasadrenovering i Luleå",
    lead:
      "Vind och slagregn från Bottenviken sliter hårdare på en fasad i Luleå än i inlandet. Vi byter fasad på villor, radhus och fritidshus i hela Luleå kommun – med panel, luftspalt och detaljer som torkar ut mellan regnen.",
    sections: [
      {
        heading: "Kustklimatet och fasaden",
        paragraphs: [
          "Luleå ligger vid havet, och höst och vår bjuder på fuktig luft och regn som kommer från sidan. Det är framför allt slagregnet som avgör hur länge en träfasad håller. Vatten som trycks in i skarvar, vid fönster och bakom foder måste kunna torka ut igen, och därför är luftspalten bakom panelen och ett tätt vindskydd viktigare här än nästan något annat. Saknas luftspalt, vilket är vanligt på äldre hus, blir panelen fuktig inifrån och ruttnar snabbare.",
          "Den sida av huset som vetter mot de vanligaste vindarna är ofta i sämst skick. Det gör det möjligt att ta ett fasadbyte i etapper och börja där behovet är störst. Vi går runt huset vid hembesöket och visar vad vi ser.",
        ],
      },
      {
        heading: "Fasadbyte på Hertsön, Björkskatan och Porsön",
        paragraphs: [
          "På 60- och 70-talshusen sitter ofta originalpanelen kvar, ibland med en skivfasad på delar av huset. Äldre fasadskivor kan innehålla asbest och får bara tas ner av den som har tillstånd – det reder vi ut innan något rivs. När den gamla fasaden är borta ser vi över vindskydd, reglar och syll och byter det som är angripet.",
          "I radhus delar grannarna ofta fasadlinje, och då behöver arbetet samordnas så att anslutningarna mot grannens vägg blir täta och utseendet håller ihop. Ägs radhusen via bostadsrättsförening är fasaden normalt föreningens ansvar, och då är det föreningen som beställer arbetet.",
        ],
      },
      {
        heading: "Tilläggsisolering när väggen ändå är öppen",
        paragraphs: [
          "Ett fasadbyte är det bästa tillfället att göra huset varmare. Isoleringen läggs utanpå den befintliga stommen, vilket bryter köldbryggorna och håller den gamla väggen torr. Utanpå kommer vindskydd, luftspalt och ny panel. Väggen blir tjockare, så fönsterbleck, smygar och takfot måste anpassas – är fönstren gamla lönar det sig att byta dem samtidigt, så att ställningen bara behöver resas en gång.",
        ],
      },
      {
        heading: "Gammelstad, bygglov, säsong och ROT",
        paragraphs: [
          "Att byta fasadmaterial eller kulör, eller göra väggen tjockare, kan kräva bygglov inom detaljplan. I Gammelstad, nära världsarvet, och i andra områden med kulturvärden ställer kommunen högre krav på utformningen. Fråga Luleå kommun via e-tjänsten på lulea.se – vi stämmer av vad som gäller för ditt hus innan material beställs. Fasadarbeten gör vi från senvår till tidig höst, eftersom panelen ska vara torr och färgen kräver plusgrader. Vi lämnar offert efter kostnadsfritt hembesök i Luleå, och som privatperson får du ROT-avdrag på arbetskostnaden direkt på fakturan. Kontrollera villkoren på skatteverket.se.",
        ],
      },
    ],
    faq: [
      {
        question: "Behövs bygglov för fasadbyte i Luleå?",
        answer:
          "Det beror på om husets utseende ändras och vad detaljplanen säger, och i Gammelstad och andra kulturmiljöer är kraven högre. Fråga Luleå kommun om vad som gäller för ditt hus – vi hjälper dig att reda ut det.",
      },
      {
        question: "Vilken panel håller bäst nära havet?",
        answer:
          "Rätt monterad träpanel med luftspalt, målade ändträn och avstånd till sockeln håller länge även vid kusten. Vi går igenom panelval och färg vid hembesöket.",
      },
      {
        question: "Kan ni byta fasad på ett radhus?",
        answer:
          "Ja. I radhus med gemensam fasadlinje behöver grannar eller föreningen vara med på beslutet, och arbetet planeras så att anslutningarna blir täta.",
      },
    ],
    updated: "2026-12-04",
  },
];

export function getServiceLocationPage(service: string, location: string): ServiceLocationPage | undefined {
  return SERVICE_LOCATION_PAGES.find((page) => page.service === service && page.location === location);
}

export function serviceLocationPagesFor(service: string): ServiceLocationPage[] {
  return SERVICE_LOCATION_PAGES.filter((page) => page.service === service);
}

export function serviceLocationPagesIn(location: string): ServiceLocationPage[] {
  return SERVICE_LOCATION_PAGES.filter((page) => page.location === location);
}
