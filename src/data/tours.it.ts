import type { Tour, TourFaq, Destination, DestinationFaq } from "./tours";
// Italian display name for a departure city (the departureCity value itself must stay identical to English). Mirrors cityLabel() in i18n.ts, which can't be imported here because scripts/validate-tours.mts loads this file directly.
const cityLabel = (city: string, _lang: "it") => (city === "Tangier" ? "Tangeri" : city);

// Italian translation of src/data/tours.ts — slugs and departureCity values are kept
// byte-identical to the English source since they drive /it/trip/:slug and
// /it/destinations/:slug routing (see the i18n architecture plan).

function standardIncludedIt(duneField: "Erg Chebbi" | "Erg Chigaga" = "Erg Chebbi"): string[] {
  return [
    "Trasporto privato (4x4 o minivan) con autista-guida che parla inglese",
    "Alloggio come specificato nell'itinerario (hotel, riad, kasbah)",
    "Una o più notti in un campo berbero nel deserto con cena e colazione",
    `Trekking in cammello tra le dune di ${duneField === "Erg Chigaga" ? "Erg Chigaga" : "Erg Chebbi"}`,
    "Tutte le attività e le visite guidate indicate nell'itinerario",
  ];
}

const genericExcludedIt = [
  "Voli internazionali",
  "Spese per il visto",
  "Pranzi e bevande non specificati",
  "Biglietti d'ingresso a monumenti e musei",
  "Assicurazione di viaggio e medica",
  "Mance e spese personali",
];

export const toursIt: Tour[] = [
  {
    slug: "3-day-desert-tour-from-errachidia-to-fes",
    title: "Tour del Deserto di 3 Giorni da Errachidia a Fes",
    departureCity: "Errachidia",
    days: 3,
    nights: 2,
    featured: true,
    summary:
      "Un'avventura nel deserto che unisce bellezza naturale nel Sahara marocchino: la Valle dello Ziz, l'autentica cultura berbera, trekking in cammello a Erg Chebbi e osservazione delle stelle nei campi del deserto, prima di attraversare il Medio Atlante verso la storica Fes.",
    overview: [
      "Questo itinerario inizia all'aeroporto Moulay Ali Cherif di Errachidia e termina a Fes. Il giorno 1 è un viaggio lungo la Valle dello Ziz, bordata di palme, fino a Merzouga, con check-in in hotel e una tradizionale cena marocchina. Il giorno 2 è la giornata principale nel deserto: i sistemi di irrigazione di Hassi Labied, Khamlia e la sua musica Gnawa, le miniere di minerali di M'ifis, il tè alla menta con una famiglia nomade berbera e, nel pomeriggio, un trekking in cammello con sosta al tramonto e sandboarding facoltativo prima della notte in un campo nel deserto.",
      "Il giorno 3 si assiste all'alba, si torna a Merzouga a dorso di cammello o in 4x4 e si risale verso nord lungo la Valle dello Ziz con soste fotografiche e pranzo. Il pomeriggio attraversa il Medio Atlante: le foreste di cedri vicino ad Azrou, dove vivono i macachi di Barberia, e una pausa a Ifrane, prima di essere lasciati in tarda giornata al vostro hotel o riad a Fes.",
    ],
    highlights: [
      "Percorso panoramico attraverso la Valle dello Ziz",
      "Visite a villaggi berberi tradizionali e famiglie nomadi",
      "Trekking in cammello tra le dune di Erg Chebbi al tramonto",
      "Notte in campo tendato nel deserto sotto le stelle",
      "Attraversamento del Medio Atlante",
      "Bertucce selvatiche nelle foreste di cedri di Azrou",
      "Sosta nella città alpina di Ifrane, la \"Svizzera del Marocco\"",
      "Arrivo a Fes",
    ],
    itinerary: [
      {
        day: 1,
        title: "Arrivo a Errachidia – Trasferimento al Deserto di Merzouga",
        description:
          "Arrivo all'aeroporto Moulay Ali Cherif, seguito da un percorso panoramico attraverso la Valle dello Ziz, un rigoglioso corridoio di palme e villaggi tradizionali. Arrivo serale a Merzouga per il check-in in hotel e una cena tradizionale marocchina.",
      },
      {
        day: 2,
        title: "Esplorazione di Merzouga – Nomadi – Giro in Cammello – Campo nel Deserto",
        description:
          "Visita mattutina a Hassi Labied per scoprire i sistemi di irrigazione locali, poi il villaggio di Khamlia per ascoltare i discendenti dei coloni subsahariani eseguire la suggestiva musica gnawa. Esplorazione delle miniere minerarie di M'ifis e dei paesaggi desertici ricchi di fossili, poi visita a una famiglia berbera nomade per un tè alla menta in una tenda tradizionale. Nel pomeriggio, trekking in cammello tra le dune con una sosta al tramonto e sandboard facoltativo, seguiti da percussioni berbere dal vivo sotto un cielo pieno di stelle e una notte in tende in stile nomade.",
      },
      {
        day: 3,
        title: "Merzouga – Valle dello Ziz – Medio Atlante – Azrou – Ifrane – Fes",
        description:
          "Alba dorata sulle dune di prima mattina, poi ritorno a Merzouga in cammello o in 4x4. Viaggio verso nord lungo la panoramica Valle dello Ziz con soste fotografiche e pranzo. Nel pomeriggio, esplorazione della foresta di cedri per osservare le bertucce selvatiche nel loro habitat naturale, una sosta a Ifrane e, nel tardo pomeriggio, arrivo in hotel o riad a Fes.",
      },
    ],
    included: [
      "Trasporto privato (4x4 o minivan) con autista",
      "Alloggio (opzioni di lusso o standard)",
      "1 notte in campo nel deserto (standard o di lusso)",
      "Giro in cammello tra le dune di Merzouga",
      "Cena e colazione al campo nel deserto",
    ],
    excluded: ["Pranzi e bevande", "Biglietti d'ingresso ai monumenti", "Mance e spese personali"],
    meetingPoint: "Aeroporto Moulay Ali Cherif, Errachidia",
  },
  {
    slug: "desert-tour-from-errachidia-to-marrakech",
    title: "Tour del Deserto di 4 Giorni da Errachidia a Marrakech",
    departureCity: "Errachidia",
    days: 4,
    nights: 3,
    featured: true,
    summary:
      "Avventura e autenticità culturale da Errachidia a Marrakech, tra oasi, villaggi berberi, antiche kasbah e le dune del Sahara, con un giro in cammello a Erg Chebbi e una notte in un campo di lusso nel deserto.",
    highlights: [
      "Percorso panoramico nella Valle dello Ziz tra canyon orlati di palme",
      "Autentici incontri con nomadi davanti a un tè alla menta",
      "Giro in cammello tra le dune di Erg Chebbi al tramonto",
      "Campo nel deserto con tende private, musica e banchetto in stile berbero",
      "I mercati tradizionali di Rissani",
      "Le gole di Todra e Dades",
      "La Valle delle Rose e Kalaat M'Gouna",
      "Ouarzazate e gli Atlas Film Studios",
      "La kasbah di Ait Ben Haddou, Patrimonio dell'Umanità UNESCO",
      "Il passo di Tizi n'Tichka attraverso l'Alto Atlante",
    ],
    itinerary: [
      {
        day: 1,
        title: "Arrivo a Errachidia – Valle dello Ziz – Erfoud – Merzouga",
        description:
          "Incontro con l'autista a Errachidia, poi viaggio attraverso la verdeggiante Valle dello Ziz, uno dei canyon di palme più suggestivi del Marocco, con soste fotografiche panoramiche. Una breve sosta a Erfoud, nota per i fossili e i datteri, precede l'arrivo tra le maestose dune di Erg Chebbi vicino a Merzouga, con check-in in hotel, cena tradizionale e musica berbera sotto le stelle.",
      },
      {
        day: 2,
        title: "Esplorazione del Sahara – Nomadi – Khamlia – Trekking in Cammello – Campo nel Deserto",
        description:
          "L'esplorazione del deserto inizia a Khamlia, patria dei discendenti degli africani subsahariani noti per la musica gnawa. Un percorso fuoristrada conduce a famiglie nomadi in tende tradizionali per un tè alla menta, pane fresco e magari una pizza berbera fatta in casa per pranzo. Nel pomeriggio, trekking in cammello tra le dune illuminate dal tramonto, seguito da un campo di lusso nel deserto con tende private con bagno, cena a lume di candela e musica intorno al fuoco.",
      },
      {
        day: 3,
        title: "Merzouga – Rissani – Arfoud – Gole di Todgha – Valle di Dades",
        description:
          "Alba sulle dune, colazione e ritorno in cammello. Rissani, città mercato nel deserto ricca di storia e culla della dinastia alawita del Marocco, offre l'esplorazione del mercato nei giorni di souk. Una visita a un laboratorio di fossili ad Arfoud precede il viaggio attraverso palmeti fino alle Gole di Todgha, un sogno per i fotografi con le sue imponenti pareti di roccia rossa. La sinuosa Valle di Dades presenta le formazioni rocciose \"Dita di Scimmia\" prima del check-in serale in hotel.",
      },
      {
        day: 4,
        title: "Valle di Dades – Kalaat M'Gouna – Ouarzazate – Ait Ben Haddou – Marrakech",
        description:
          "Viaggio verso ovest attraverso la Valle delle Rose di Kalaat M'Gouna, famosa per i suoi prodotti profumati a base di rosa e il festival primaverile. I palmeti di Skoura conducono a Ouarzazate per una visita facoltativa agli Atlas Studios, poi la grande Kasbah di Ait Ben Haddou, con la sua architettura in terra cruda riconosciuta dall'UNESCO. Il viaggio attraversa l'Alto Atlante tramite il passo di Tizi-n-Tichka prima dell'arrivo a Marrakech e del pernottamento in un riad tradizionale.",
      },
    ],
    included: standardIncludedIt(),
    excluded: genericExcludedIt,
    meetingPoint: "Errachidia",
  },
  {
    slug: "erg-chebbi-desert-tour-from-errachidia",
    title: "Tour del Deserto di 3 Giorni Andata e Ritorno dall'Aeroporto di Errachidia",
    seoTitle: "Tour Deserto 3 Giorni da Errachidia a Erg Chebbi",
    departureCity: "Errachidia",
    days: 3,
    nights: 2,
    summary:
      "Un tour breve ma ricco nel cuore del Marocco meridionale: la Valle dello Ziz, antichi ksar e mercati locali, in rotta verso le dune di Erg Chebbi per giri in cammello, musica tradizionale e glamping sotto le stelle.",
    highlights: [
      "La rigogliosa Valle dello Ziz, un nastro verde che attraversa il deserto",
      "La capitale dei fossili, Erfoud, e i suoi antichi laboratori",
      "I souk tradizionali di Rissani",
      "Giro in cammello tra le dune dorate di Erg Chebbi al tramonto",
      "Autentica ospitalità del deserto in un campo berbero sotto le stelle",
      "Visite a famiglie nomadi per il tè e la tradizione",
      "Musica gnawa a Khamlia",
      "Sandboard, falò e osservazione delle stelle",
    ],
    itinerary: [
      {
        day: 1,
        title: "Errachidia – Valle dello Ziz – Erfoud – Rissani – Erg Chebbi",
        description:
          "Dopo l'arrivo a Errachidia e l'incontro con l'autista, viaggio verso sud in direzione del Sahara lungo un percorso panoramico tra i rigogliosi palmeti e le scogliere della Valle dello Ziz, con una sosta per un caffè e la visita a un laboratorio di fossili a Erfoud. Rissani, radicata nella storia del Marocco, si anima di colori nei giorni di mercato (domenica, martedì, giovedì); visita al Mausoleo di Moulay Ali Cherif e pranzo locale. Nel pomeriggio, i cammelli vi portano tra le ondulate dune di Erg Chebbi per il tramonto, seguiti da cena e musica berbera intorno al fuoco in un tradizionale campo di lusso nel deserto.",
      },
      {
        day: 2,
        title: "Giornata Intera nel Deserto di Erg Chebbi",
        description:
          "Un'avventura in 4x4 tra le pianure rocciose e i sentieri nascosti di Erg Chebbi, con visita a famiglie nomadi per un tè e uno sguardo sulla vita nel deserto. Si prosegue verso Khamlia, dove i discendenti degli schiavi africani preservano la loro eredità musicale attraverso i ritmi gnawa, poi ritorno al mercato di Rissani prima di un giro in cammello nel pomeriggio. Ci si raccoglie intorno a un fuoco sotto un manto di stelle per una cena berbera preparata dalle guide.",
      },
      {
        day: 3,
        title: "Erg Chebbi – Trasferimento all'Aeroporto di Errachidia",
        description:
          "Sveglia presto per un'alba mozzafiato sulle dune. Dopo la colazione al campo, provate il sandboard o semplicemente godetevi la quiete del deserto. Salite in sella al cammello per il ritorno al margine delle dune, dove l'autista vi riporta a Errachidia in tempo per il volo.",
      },
    ],
    included: standardIncludedIt(),
    excluded: genericExcludedIt,
    meetingPoint: "Errachidia",
  },
  {
    slug: "5-days-tour-from-ouarzazate-to-marrakech",
    title: "Tour di 5 Giorni da Ouarzazate a Marrakech",
    departureCity: "Ouarzazate",
    days: 5,
    nights: 4,
    featured: true,
    summary:
      "La via delle kasbah del Marocco meridionale in cinque giorni: Aït Benhaddou, la Valle delle Rose, la Gola di Todra e una notte tra le dune di Erg Chebbi prima del passo di Tizi n'Tichka verso Marrakech.",
    overview: [
      "Questo itinerario di cinque giorni parte da Ouarzazate e termina a Marrakech, e per la maggior parte segue la via delle kasbah. Il giorno 1 collega Aït Benhaddou, la Kasbah Amridil a Skoura, la Valle delle Rose e le Gole del Dadès, con pernottamento in un riad locale vicino alle Gole del Todra. Il giorno 2 si va verso est, attraverso Tinghir ed Erfoud, fino a Merzouga per il trekking in cammello e una notte in un campo nel deserto.",
      "Il giorno 3 si resta nella zona di Merzouga, con l'alba sulle dune, le oasi vicine, Khamlia (casa dei musicisti Gnawa) e una serata con una famiglia nomade: le dune non si vedono quindi per un solo tramonto. Il giorno 4 si torna a Ouarzazate passando per Rissani, Alnif, Nkob e la Valle del Draa. Il giorno 5 si visitano gli Atlas Studios, di nuovo Aït Benhaddou e la Kasbah di Telouet, un tempo residenza della famiglia Glaoui, prima di attraversare il passo del Tizi n'Tichka verso Marrakech.",
    ],
    highlights: [
      "Aït Benhaddou, patrimonio UNESCO, e la ben conservata Kasbah Amridil",
      "La profumata Valle delle Rose e le imponenti pareti della Gola di Dades",
      "Lo spettacolare canyon della Gola di Todra",
      "Giro in cammello tra le dune dorate di Erg Chebbi al tramonto",
      "Un tradizionale campo berbero nel deserto con musica dal vivo sotto la Via Lattea",
      "La Valle del Draa orlata di palme e le sue kasbah",
      "L'Alto Atlante attraverso il panoramico passo di Tizi n'Tichka",
    ],
    itinerary: [
      {
        day: 1,
        title: "Ouarzazate → Aït Benhaddou → Skoura → Valli delle Rose e di Dades → Gole di Todra",
        description:
          "L'avventura inizia a Ouarzazate con la visita alla leggendaria kasbah di Aït Benhaddou, patrimonio UNESCO, seguita dalla Kasbah Amridil a Skoura e dall'attraversamento della Valle delle Mille Kasbah e della profumata Valle delle Rose. Si raggiunge la Gola di Dades per le fotografie prima di sistemarsi vicino alla Gola di Todra, con pernottamento in un riad locale.",
      },
      {
        day: 2,
        title: "Gola di Todra → Erfoud → Dune di Merzouga",
        description:
          "Una passeggiata mattutina sotto le pareti a strapiombo della Gola di Todra, poi viaggio verso est attraverso Tinghir fino a Erfoud, nota per i laboratori di fossili e i sistemi di irrigazione tradizionali. L'arrivo pomeridiano a Merzouga include un trekking in cammello tra le dune, culminando con un soggiorno in campo nel deserto con cucina berbera e percussioni sotto le stelle.",
      },
      {
        day: 3,
        title: "Esplorazione di Merzouga",
        description:
          "Un'alba mozzafiato sulle dune apre la giornata, seguita da visite alle oasi vicine e a Khamlia, patria dei musicisti gnawa. In serata, incontro con una famiglia nomade e ritorno in cammello al campo per un'altra notte di musica e calore.",
      },
      {
        day: 4,
        title: "Merzouga → Rissani → Nkob → Valle del Draa → Ouarzazate",
        description:
          "Dopo l'alba e la colazione, viaggio verso Rissani, dove il souk tradizionale offre uno scorcio vivace sulla vita locale. Il percorso attraversa i pittoreschi villaggi di Alnif e Nkob, costeggiando la rigogliosa Valle del Draa orlata di palme, prima di arrivare a Ouarzazate in serata.",
      },
      {
        day: 5,
        title: "Ouarzazate → Atlas Studios → Aït Benhaddou → Telouet → Marrakech",
        description:
          "Esplorazione dei celebri set cinematografici degli Atlas Studios prima di tornare ad Aït Benhaddou per uno sguardo più approfondito, poi si raggiunge l'elegante Kasbah di Telouet, un tempo residenza della potente famiglia Glaoui. Un percorso panoramico sul passo di Tizi n'Tichka conduce a Marrakech, dove la vostra avventura nel deserto si conclude al riad o hotel.",
      },
    ],
    included: standardIncludedIt(),
    excluded: genericExcludedIt,
    meetingPoint: "Ouarzazate",
  },
  {
    slug: "4-days-desert-tour-from-ouarzazate",
    title: "Tour del Deserto di 4 Giorni da Ouarzazate con Giornata Intera a Merzouga",
    seoTitle: "Tour Deserto 4 Giorni da Ouarzazate a Merzouga",
    departureCity: "Ouarzazate",
    days: 4,
    nights: 3,
    summary:
      "Per esploratori, fotografi e amanti della cultura berbera: kasbah cinematografiche, dune dorate, autentica vita berbera, cucina tipica e una notte sotto le stelle in un campo di lusso nel deserto.",
    highlights: [
      "Il ksar di Ait Ben Haddou, Patrimonio dell'Umanità UNESCO",
      "La splendidamente conservata Kasbah Amridil a Skoura",
      "La Valle delle Rose e la Gola di Dades",
      "Le imponenti pareti delle Gole di Todra",
      "Rissani ed Erfoud, famose per datteri e fossili",
      "Trekking in cammello tra le dune di Erg Chebbi al tramonto",
      "Una notte in una tenda berbera sotto le stelle del Sahara",
      "Villaggi tradizionali del deserto e famiglie nomadi",
      "La Valle del Draa e villaggi remoti al ritorno",
    ],
    itinerary: [
      {
        day: 1,
        title: "Ouarzazate – Ait Ben Haddou – Skoura – Valle delle Rose – Valle di Dades – Gole di Todra",
        description:
          "Ritrovo a Ouarzazate e percorso panoramico fino al villaggio fortificato di Ait Ben Haddou, patrimonio UNESCO, esplorandone i vicoli tortuosi e l'architettura storica, seguito dall'oasi di palme di Skoura e dalla Kasbah Amridil. Il percorso segue la leggendaria Via delle Mille Kasbah attraverso la Valle delle Rose verso la Valle di Dades e le Gole di Todra, con pernottamento in un riad o hotel locale.",
      },
      {
        day: 2,
        title: "Gole di Todra – Tinjdad – Erfoud – Rissani – Deserto di Merzouga",
        description:
          "Esplorazione delle drammatiche pareti delle Gole di Todra, poi viaggio attraverso Tinghir, Tinjdad e l'Oasi di Tafilalet, con sosta agli antichi canali di irrigazione sotterranei (khettara). A Erfoud, visita ai laboratori di fossili dove l'antica vita marina viene trasformata in oggetti decorativi, poi si prosegue verso Rissani, storica sede della dinastia alawita, prima di raggiungere le dune di Merzouga per un'accoglienza calorosa con tè alla menta, un trekking in cammello sulle sabbie dorate, il tramonto su Erg Chebbi e una notte in una tenda berbera di lusso.",
      },
      {
        day: 3,
        title: "Esplorazione del Deserto di Merzouga e Dintorni",
        description:
          "Un tour in 4x4 esplora le due oasi gemelle di Merzouga e prosegue fino al villaggio di Khamlia, patria del popolo gnawa, discendenti degli schiavi africani noti per la loro musica spirituale. Le escursioni includono le miniere di Mifiss, visite a famiglie nomadi che vivono ancora nel deserto, e gli aridi paesaggi del deserto nero vicino a Tissardmine, seguiti da una serata rilassante.",
      },
      {
        day: 4,
        title: "Merzouga – Rissani – N'Kob – Valle del Draa – Agdez – Ouarzazate",
        description:
          "Sveglia presto per cogliere l'alba sulle dune, poi ritorno verso Ouarzazate attraverso i mercati tradizionali di Rissani e le remote città desertiche di Alnif e N'Kob. Il percorso segue i vasti palmeti della Valle del Draa, la valle fluviale più lunga del Marocco, esplorando antiche kasbah e coltivazioni di datteri, con pranzo ad Agdez prima del ritorno nel tardo pomeriggio.",
      },
    ],
    included: standardIncludedIt(),
    excluded: genericExcludedIt,
    meetingPoint: "Ouarzazate",
  },
  {
    slug: "10-day-desert-tour-from-agadir",
    title: "Tour del Deserto di 10 Giorni da Agadir",
    departureCity: "Agadir",
    days: 10,
    nights: 9,
    featured: true,
    summary:
      "Un itinerario privato per chi desidera esplorare le iconiche città imperiali del Marocco, Marrakech, Rabat, Fes e Meknes, vivendo al contempo la magia del Deserto del Sahara. Personalizzabile in base ai vostri interessi ed esigenze.",
    highlights: [
      "Il fascino atlantico di Essaouira e la sua storica medina",
      "Un tour guidato della città di Marrakech",
      "La Moschea Hassan II di Casablanca e la Kasbah degli Oudaya di Rabat",
      "La labirintica medina vecchia di Fes e l'artigianato tradizionale",
      "L'attraversamento del Medio e dell'Alto Atlante",
      "Un trekking in cammello e una notte in un campo di lusso nel Sahara",
      "Antiche kasbah e rigogliose valli di palme",
      "Tradizioni berbere a Taliouine e Taroudant",
      "La pittoresca Valle del Draa e Ait Benhaddou",
    ],
    itinerary: [
      { day: 1, title: "Agadir – Essaouira", description: "Esplorazione del lungomare, delle vedute sulla kasbah e dei souk di Agadir, poi viaggio verso Essaouira, un'affascinante città atlantica che unisce influenze fenicie, portoghesi, berbere e francesi, con una medina patrimonio UNESCO, bastioni, botteghe artigiane e il porto." },
      { day: 2, title: "Essaouira – Marrakech", description: "Dopo una mattinata sul mare, si prosegue verso l'interno in direzione di Marrakech attraverso foreste di argan punteggiate di capre che si arrampicano sugli alberi, con visita a cooperative femminili locali che producono olio di argan." },
      { day: 3, title: "Giornata Intera a Marrakech", description: "Visita alle ornate Tombe Saadiane, al Palazzo Bahia, alle rovine del Palazzo El Badi e alla Moschea Koutoubia, oltre al Quartiere Ebraico. Dopo il pranzo vicino a piazza Jemaa el-Fnaa, scoperta dei Giardini Majorelle e Menara con spettacoli di strada serali." },
      { day: 4, title: "Marrakech – Casablanca", description: "Viaggio verso la capitale commerciale del Marocco, con i suoi ampi viali e la costa atlantica. Visita alla Moschea Hassan II, una delle più grandi al mondo, prima di una rilassante passeggiata serale lungo la Corniche." },
      { day: 5, title: "Casablanca – Rabat – Meknes – Fes", description: "Visita alla Torre Hassan, al Mausoleo di Mohammed V e alla Kasbah degli Oudaya in stile andaluso a Rabat, poi viaggio verso l'interno fino a Meknes per le sue grandiose porte, le scuderie e il mausoleo di Moulay Ismail, prima di proseguire verso Fes." },
      { day: 6, title: "Fes – Azrou – Midelt – Imilchil", description: "Attraversamento delle foreste di cedri del Medio Atlante, passando per Ifrane, la \"Piccola Svizzera\" del Marocco. Sosta ad Azrou per incontrare le bertucce selvatiche e proseguimento verso Midelt e poi Imilchil, un remoto villaggio berbero famoso per i suoi laghi e le tradizioni tribali." },
      { day: 7, title: "Imilchil – Gole di Todgha – Deserto di Merzouga", description: "Viaggio attraverso paesaggi montani spettacolari fino alle drammatiche Gole di Todgha, poi verso sud-est fino a Erfoud e Merzouga, porta d'accesso al Sahara. Salita in cammello tra le dune di Erg Chebbi fino al campo di lusso nel deserto per una cena tradizionale e musica dal vivo sotto le stelle." },
      { day: 8, title: "Merzouga – Rissani – Valle del Draa – Ait Benhaddou", description: "Alba sul Sahara, poi ritorno in cammello al villaggio di Merzouga e visita al mercato tradizionale di Rissani prima di proseguire attraverso Alnif e N'kob verso la Valle del Draa, ammirando i palmeti e le kasbah lungo il percorso verso Ait Benhaddou, Patrimonio dell'Umanità UNESCO." },
      { day: 9, title: "Ait Benhaddou – Taliouine – Taroudant", description: "Visita alla kasbah nota per il suo ruolo in film come Il Gladiatore e Game of Thrones, proseguimento attraverso Taznakht, rinomata per i tappeti berberi, e sosta a Taliouine, la capitale marocchina dello zafferano, prima dell'arrivo a Taroudant, spesso chiamata \"Piccola Marrakech\"." },
      { day: 10, title: "Taroudant – Agadir (Fine del Tour)", description: "Esplorazione delle antiche mura di Taroudant, dei souk tradizionali e dell'atmosfera rilassata, poi ritorno ad Agadir attraverso la panoramica Valle del Souss, con arrivo nel pomeriggio a conclusione del tour." },
    ],
    included: standardIncludedIt(),
    excluded: genericExcludedIt,
    meetingPoint: "Agadir",
  },
  {
    slug: "6-days-desert-tour-from-agadir",
    title: "Tour del Deserto di 6 Giorni da Agadir via Marrakech e Merzouga",
    departureCity: "Agadir",
    days: 6,
    nights: 5,
    summary:
      "Dalle vivaci strade di Marrakech e le cime innevate dell'Alto Atlante alle dune dorate di Merzouga, un viaggio che unisce città iconiche e paesaggi desertici incantevoli.",
    highlights: [
      "Esplorazione culturale guidata di Marrakech",
      "Il panoramico passo montano di Tizi n'Tichka",
      "Il ksar di Ait Ben Haddou, patrimonio UNESCO",
      "Gli studi cinematografici e le antiche kasbah di Ouarzazate",
      "I paesaggi drammatici delle Gole di Dades e Todra",
      "Giri in cammello tra le dune di Merzouga",
      "Famiglie berbere nomadi e musicisti gnawa",
      "Il mercato di Rissani e i palmeti di Erfoud",
      "La Valle del Draa e l'Anti-Atlante",
      "La capitale dello zafferano Taliouine e la città artigiana di Taznakht",
    ],
    itinerary: [
      { day: 1, title: "Da Agadir a Marrakech – Alla Scoperta del Gioiello Imperiale", description: "Un percorso panoramico da Agadir a Marrakech, seguito da un tour guidato delle Tombe Saadiane e dell'ornato Palazzo Bahia, dei Giardini Majorelle e Menara, e di piazza Jemaa El-Fna, dove cantastorie, musicisti e bancarelle di cibo creano un'atmosfera vivace. Pernottamento in riad o hotel." },
      { day: 2, title: "Marrakech – Ait Ben Haddou – Ouarzazate – Valle di Dades", description: "Viaggio verso est attraverso l'Alto Atlante tramite il passo di Tizi n'Tichka, con sosta ad Ait Ben Haddou, patrimonio dell'umanità UNESCO noto per la sua architettura in terra cruda e la storia cinematografica. Visita agli Atlas Film Studios e alla Kasbah Taourirt di Ouarzazate, poi l'oasi di Skoura e la Valle delle Rose prima di raggiungere la Valle di Dades." },
      { day: 3, title: "Valle di Dades – Gola di Todra – Deserto di Merzouga", description: "Si inizia con le imponenti pareti rocciose della Gola di Todra, poi si prosegue attraverso Tinghir con pranzo nel villaggio di Touroug. Passaggio da Erfoud, nota per i laboratori di fossili e le palme da dattero, prima dell'arrivo a Merzouga vicino alle dune di Erg Chebbi." },
      { day: 4, title: "Giornata Intera nel Sahara – Cultura del Deserto e Trekking in Cammello", description: "Visita ai nomadi del deserto nelle loro tende ed esplorazione delle miniere di Mifis, poi viaggio al villaggio di Khamlia per uno spettacolo dal vivo di musica gnawa tradizionale. Nel pomeriggio, giro in cammello tra le dune per la cena, musica berbera e pernottamento in una tenda di lusso sotto le stelle." },
      { day: 5, title: "Merzouga – Rissani – Valle del Draa – Ouarzazate", description: "Sveglia presto per un magico tramonto... anzi, alba sul Sahara, poi esplorazione del mercato autentico di Rissani prima di proseguire attraverso l'Anti-Atlante fino ad Agdz, con visita all'antica Kasbah Tamnougalt e agli infiniti palmeti di datteri della Valle del Draa, terminando a Ouarzazate." },
      { day: 6, title: "Ouarzazate – Taznakht – Taliouine – Taroudant – Agadir", description: "Sosta a Taznakht per i tappeti berberi fatti a mano e a Taliouine, la capitale marocchina dello zafferano, poi proseguimento verso Taroudant, una città berbera fortificata spesso chiamata \"Piccola Marrakech\", prima del ritorno ad Agadir nel tardo pomeriggio." },
    ],
    included: standardIncludedIt(),
    excluded: genericExcludedIt,
    meetingPoint: "Agadir",
  },
  {
    slug: "3-days-tour-from-ouarzazate-to-merzouga",
    title: "Tour del Deserto di 3 Giorni Andata e Ritorno da Ouarzazate a Merzouga",
    seoTitle: "Tour Deserto 3 Giorni da Ouarzazate a Merzouga",
    departureCity: "Ouarzazate",
    days: 3,
    nights: 2,
    summary:
      "Una fuga nel deserto coinvolgente, con paesaggi drammatici, avventure fuoristrada e una ricca cultura berbera, alla scoperta di panoramici passi di montagna, remoti villaggi berberi, antiche kasbah e le iconiche dune di Erg Chebbi.",
    overview: [
      "Questo è un viaggio di andata e ritorno: si parte da Ouarzazate e vi si torna il giorno 3, con il deserto a metà strada. Il giorno 1 attraversa l'oasi di Skoura, la Valle delle Rose e la Valle del Dadès fino a una guesthouse locale vicino alle Gole del Todra. Il giorno 2 comprende il canyon del Todra, Tinjdad e l'oasi del Tafilalt, con sosta ai laboratori di fossili e marmo di Erfoud e ai tradizionali canali d'acqua sotterranei, prima di raggiungere l'Erg Chebbi per il tè alla menta, il trekking in cammello e una serata con musica berbera, cena e stelle.",
      "Il ritorno del giorno 3 è diverso dall'andata. Dopo l'alba sulle dune si percorre la strada tra gli altopiani rocciosi fino a Tazzarine, apparsa nel film Babel, si pranza a N'Kob tra antiche kasbah e si seguono le antiche piste carovaniere tra le palmeraie e i villaggi di fango della Valle del Draa fino a Ouarzazate.",
    ],
    highlights: [
      "La Valle delle Rose e la Valle di Dades",
      "Le drammatiche Gole di Todra e i palmeti",
      "Laboratori di fossili e antichi sistemi di irrigazione vicino a Erfoud",
      "Trekking in cammello tra le dune di Erg Chebbi al tramonto",
      "Musica e cucina tradizionale in un campo nel deserto a Merzouga",
      "La Valle del Draa e le antiche vie carovaniere al ritorno",
    ],
    itinerary: [
      { day: 1, title: "Ouarzazate – Oasi di Skoura – Valle delle Rose – Valle di Dades – Gole di Todra", description: "Ritiro mattutino dal vostro alloggio a Ouarzazate, poi viaggio attraverso l'oasi di palme di Skoura e la profumata Valle delle Rose. Strade panoramiche conducono alla Valle di Dades per il pranzo e l'esplorazione della gola, con la serata trascorsa in una guesthouse locale vicino alle Gole di Todra." },
      { day: 2, title: "Gole di Todra – Erfoud – Merzouga (Deserto del Sahara)", description: "Esplorazione del canyon di Todra, poi viaggio attraverso Tinjdad e l'Oasi di Tafilalt, con sosta ai laboratori di fossili e marmo di Erfoud e agli antichi canali d'acqua sotterranei, con pranzo berbero lungo il percorso. L'arrivo pomeridiano a Erg Chebbi include tè alla menta, trekking in cammello sulla sabbia e una serata di musica berbera, cena e osservazione delle stelle vicino al fuoco." },
      { day: 3, title: "Merzouga – Tazzarine – N'kob – Valle del Draa – Agdz – Ouarzazate", description: "Alba sulle dune, poi viaggio attraverso altipiani rocciosi fino a Tazzarine, location del film Babel. Il pranzo a N'Kob, circondata da antiche kasbah, precede il percorso panoramico lungo le antiche vie carovaniere attraverso i palmeti e i villaggi in terra cruda della Valle del Draa, di ritorno a Ouarzazate." },
    ],
    included: standardIncludedIt(),
    excluded: genericExcludedIt,
    meetingPoint: "Ouarzazate",
  },
  {
    slug: "5-days-tour-from-agadir-to-marrakech",
    title: "Tour di 5 Giorni da Agadir a Marrakech",
    departureCity: "Agadir",
    days: 5,
    nights: 4,
    summary:
      "Scoperta culturale, paesaggi suggestivi e tranquillità del deserto, con autentiche esperienze berbere, trekking in cammello, notti stellate intorno al fuoco e un campo di lusso nel deserto a Erg Chigaga.",
    highlights: [
      "Ritiro personalizzato e trasporto privato da Agadir",
      "Il fascino medievale e i vivaci mercati di Taroudant",
      "La rinomata cooperativa dello zafferano a Taliouine",
      "Il tradizionale mercato dei tappeti berberi a Taznakht",
      "Avventura fuoristrada tra le saline del Parco Nazionale di Ilki",
      "Pernottamenti in un campo di lusso nel deserto con servizi en-suite a Erg Chigaga",
      "Giri in cammello, sandboard e intrattenimento culturale berbero",
      "Villaggi nomadi e famiglie berbere locali",
      "Un percorso panoramico attraverso la Valle del Draa con soste a Zagora e Agdz",
      "Gli studi cinematografici e le kasbah di Ouarzazate e Aït Ben Haddou",
      "L'Alto Atlante attraverso il passo di Tizi n'Tichka",
    ],
    itinerary: [
      { day: 1, title: "Agadir – Taroudant – Foum Zguid – Erg Chigaga", description: "Partenza da Agadir per visitare la medina e i mercati di Taroudant, una cooperativa dello zafferano a Taliouine e il mercato dei tappeti fatti a mano di Taznakht, poi un'avventura fuoristrada tra le saline del Parco Nazionale di Ilki prima dell'arrivo al campo nel deserto per un giro in cammello al tramonto, cena a lume di candela e musica intorno al fuoco." },
      { day: 2, title: "Erg Chigaga – Attività nel Deserto ed Esplorazione Fuoristrada", description: "Si assiste all'alba sulle dune, poi trekking in cammello, sandboard o relax, con un trekking in cammello di un'intera giornata facoltativo e un pranzo al sacco tradizionale berbero, seguito dalla cena sotto un cielo stellato." },
      { day: 3, title: "Esperienza Estesa di Trekking in Cammello", description: "Continua l'esplorazione delle dune di Erg Chigaga in cammello, vivendo la solitudine e la bellezza del Sahara e l'ospitalità dei vostri ospiti berberi, con un'altra notte nella tenda di lusso nel deserto." },
      { day: 4, title: "Da M'Hamid a Zagora e Ouarzazate via la Valle del Draa", description: "Partenza in 4x4 verso M'Hamid, incontro con famiglie nomadi ed esplorazione di villaggi berberi, poi viaggio attraverso Zagora e la Valle del Draa orlata di palme fino a Ouarzazate per visite agli studi cinematografici e pernottamento in una kasbah di lusso vicino ad Aït Ben Haddou." },
      { day: 5, title: "Visite alle Kasbah e Attraversamento dell'Alto Atlante verso Marrakech", description: "Esplorazione dell'iconica kasbah di Aït Ben Haddou, location cinematografica patrimonio dell'umanità UNESCO, poi la Kasbah Glaoui, prima di attraversare l'Alto Atlante tramite il passo di Tizi n'Tichka con soste fotografiche nei villaggi berberi arroccati in montagna, concludendo a Marrakech." },
    ],
    included: standardIncludedIt("Erg Chigaga"),
    excluded: genericExcludedIt,
    meetingPoint: "Agadir",
  },
  {
    slug: "12-days-grand-tour-from-casablanca",
    title: "Grand Tour di 12 Giorni da Casablanca",
    departureCity: "Casablanca",
    days: 12,
    nights: 11,
    featured: true,
    summary:
      "Il meglio del Marocco in un grand tour privato che si estende dalla costa atlantica al cuore del Sahara e oltre, visitando quattro città imperiali, antiche kasbah, vaste oasi di palme e panoramici passi di montagna, con conclusione a Marrakech.",
    highlights: [
      "Ritiro e trasferimenti aeroportuali personalizzati",
      "La Moschea Hassan II e il Museo Slaoui a Casablanca",
      "Esplorazione guidata di Marrakech",
      "Attraversamento dell'Alto Atlante tramite il passo di Tizi n'Tichka",
      "Il sito UNESCO di Aït Ben Haddou e gli studi cinematografici di Ouarzazate",
      "Escursioni nella Valle di Dades e Gola di Todra",
      "Giri in cammello e soggiorni in campi berberi di lusso a Erg Chebbi",
      "Il deserto di Ramlia e la cultura berbera locale",
      "I siti fossili di Erfoud e la Valle dello Ziz",
      "Incontri con le bertucce nelle foreste di cedri",
      "Le medine di Fes e Meknes",
      "Soggiorno finale in hotel di lusso",
    ],
    itinerary: [
      { day: 1, title: "Arrivo a Casablanca", description: "L'autista-guida vi accoglie all'Aeroporto Internazionale Mohammed V, a circa 30 km a sud del centro città (~30 minuti), per il trasferimento in hotel. Il resto della giornata è libero per riposare dopo il volo o fare una breve passeggiata lungo la Corniche prima di una cena di benvenuto e la prima notte nella città più grande del Marocco." },
      { day: 2, title: "I Punti Salienti di Casablanca e Trasferimento a Marrakech", description: "Una visita mattutina alla Moschea Hassan II, una delle più grandi moschee al mondo, con un minareto che funge anche da faro sull'Atlantico, seguita dalla collezione d'arte e mobili marocchini del Museo Slaoui. Dopo il pranzo al Rick's Café, il viaggio verso sud fino a Marrakech copre circa 240 km (~2,5-3 ore) in autostrada, con arrivo in tempo per sistemarsi nel riad prima di cena." },
      { day: 3, title: "Tour Guidato di Marrakech", description: "Una giornata intera alla scoperta della medina di Marrakech con una guida locale: il Palazzo Bahia del XIX secolo con i suoi soffitti intagliati in cedro e i cortili, i giardini islamici restaurati del Jardin Secret e il labirinto di souk che vendono pelle, spezie e lanterne. La giornata si conclude in piazza Jemaa el-Fna mentre si riempie di bancarelle di cibo, musicisti e cantastorie al calar della sera." },
      { day: 4, title: "Da Marrakech a Ouarzazate via l'Alto Atlante", description: "Il viaggio da Marrakech a Ouarzazate (circa 200 km, ~4 ore) sale attraverso il passo di Tizi n'Tichka a 2.260 m, il passo stradale più alto del Nord Africa, con soste fotografiche nei villaggi berberi lungo il percorso. Poco prima di Ouarzazate, visita ad Aït Ben Haddou, un ksar in terra cruda patrimonio dell'umanità UNESCO che ha fatto da sfondo a Il Gladiatore e Game of Thrones, poi visita agli Atlas Film Studios dove quelle produzioni sono state effettivamente girate." },
      { day: 5, title: "Da Ouarzazate alla Valle di Dades", description: "Una giornata di viaggio più breve (circa 100 km, ~2 ore) attraverso l'oasi di palme di Skoura fino alla ben conservata Kasbah Amridil, poi proseguendo attraverso la Valle delle Rose — profumata di rose di Damasco ogni maggio — fino alla Valle di Dades, dove un'escursione guidata tra le formazioni rocciose rosse e piegate della gola, soprannominate \"Dita di Scimmia\", riempie il pomeriggio prima di un pernottamento in una guesthouse locale." },
      { day: 6, title: "Avventura Fuoristrada nel Deserto di Ramlia", description: "Una sosta mattutina alla Gola di Todra, dove scogliere calcaree si innalzano fino a 300 m sopra uno stretto canyon fluviale, poi un percorso fuoristrada in 4x4 (circa 150 km, ~4 ore) tra piste desertiche remote, dove i cammelli selvatici sono una vista comune, fino a un pranzo al sacco con famiglie nomadi. Arrivo alle meno frequentate dune di Ramlia in tempo per il tramonto, con un pernottamento in campo lontano dalla folla di Merzouga." },
      { day: 7, title: "Da Ramlia a Merzouga via la Via del Parigi-Dakar", description: "Il percorso verso nord fino a Merzouga segue piste un tempo utilizzate dal rally Parigi-Dakar (circa 120 km, ~3 ore), passando per canali di irrigazione khettara secolari ancora usati per irrigare i palmeti. Sosta per un tè con una famiglia berbera, visita al centro di alfabetizzazione per bambini di Ouzina e al villaggio di Khamlia per ascoltare i musicisti gnawa discendenti dei coloni subsahariani, prima di un trekking in cammello tra le dune di Erg Chebbi per la notte in un campo nel deserto." },
      { day: 8, title: "Da Merzouga a Midelt", description: "Salita mattutina sulle dune per l'alba sul Sahara, poi colazione e ritorno in cammello all'hotel. Il percorso verso Midelt (circa 280 km, ~5 ore) attraversa la città mercato di Rissani, i laboratori di fossili di Erfoud dove trilobiti di 400 milioni di anni vengono estratti dal calcare locale, e la Valle dello Ziz orlata di palme prima di salire verso i contrafforti del Medio Atlante." },
      { day: 9, title: "Da Midelt a Fes via il Medio Atlante", description: "Il viaggio verso Fes (circa 210 km, ~3,5 ore) attraversa le foreste di cedri del Medio Atlante, dove le bertucce selvatiche spesso si avvicinano alla strada, e passa per Ifrane, una città di chalet in stile alpino soprannominata la \"Svizzera del Marocco\" per la sua architettura e la neve invernale. Arrivo pomeridiano a Fes per il check-in nel riad." },
      { day: 10, title: "Tour Guidato di un'Intera Giornata a Fes", description: "Una giornata intera all'interno di Fes el Bali, una delle più grandi aree urbane senza auto al mondo, con una guida locale che naviga tra il labirinto di vicoli e souk. Visita a Al-Qarawiyyin, fondata nell'859 d.C. e riconosciuta dall'UNESCO come l'università più antica ancora in funzione, e alla Conceria Chouara, dove le pelli vengono tinte in vasche di pietra dall'XI secolo." },
      { day: 11, title: "Da Fes a Casablanca via Meknes", description: "Sulla strada per Casablanca (circa 300 km, ~3,5 ore totali con soste), sosta a Meknes, una delle quattro città imperiali del Marocco, per vedere le monumentali scuderie di Moulay Ismail, costruite per ospitare 12.000 cavalli, e l'ornata madrasa Bou Inania. Il viaggio di ritorno a Casablanca completa il circuito nel tardo pomeriggio." },
      { day: 12, title: "Partenza", description: "Una mattinata rilassata prima del trasferimento privato all'Aeroporto Internazionale Mohammed V, programmato in base al vostro volo — il tragitto dal centro di Casablanca richiede circa 30 minuti fuori dagli orari di punta." },
    ],
    included: [
      "Ritiro e trasferimenti aeroportuali",
      "Sistemazioni in hotel per tutto il percorso",
      "Cena e colazione quotidiane",
      "Tour guidati professionali",
      "Esperienze di trekking in cammello",
      "Soggiorni in campi nel deserto (campi berberi di lusso)",
      "Trasporto in veicolo per tutto il percorso",
    ],
    excluded: genericExcludedIt,
    meetingPoint: "Aeroporto di Casablanca",
  },
  {
    slug: "10-days-tour-from-casablanca",
    title: "Tour del Deserto di 10 Giorni da Casablanca via Chefchaouen e Fes",
    departureCity: "Casablanca",
    days: 10,
    nights: 9,
    summary:
      "Il classico nord-sud del Marocco in dieci giorni: Rabat, l'azzurra Chefchaouen, le rovine di Volubilis, la medina di Fes, una notte tra le dune di Erg Chebbi e le gole di Todra e Dades, con conclusione a Marrakech.",
    highlights: [
      "Ritiro e trasferimenti aeroportuali inclusi",
      "La Moschea Hassan II a Casablanca",
      "La Torre Hassan e la Kasbah degli Oudaya a Rabat",
      "Chefchaouen, la \"Perla Blu\" del Marocco",
      "Vedute panoramiche sulle montagne del Rif",
      "Le antiche rovine romane di Volubilis",
      "I monumenti imperiali di Meknes",
      "Tour guidati di Fes e Marrakech",
      "Il Medio Atlante e le foreste di cedri",
      "Le bertucce di Azrou",
      "Trekking in cammello e tramonti nel Deserto di Erg Chebbi",
      "Le gole di Todra e Dades",
      "Ouarzazate e la Kasbah di Aït Benhaddou",
      "L'Alto Atlante a 2.260 metri",
    ],
    itinerary: [
      { day: 1, title: "Arrivo a Casablanca e Trasferimento a Rabat", description: "L'autista vi accoglie all'Aeroporto Mohamed V e vi accompagna alla visita della Moschea Hassan II, prima di proseguire verso Rabat per la notte." },
      { day: 2, title: "Visita di Rabat e Viaggio a Chefchaouen via Ouazzane", description: "Tour dei monumenti di Rabat inclusa la Torre Hassan, poi attraversamento delle montagne del Rif verso Chefchaouen, con sosta per il pranzo a Ouazzane." },
      { day: 3, title: "Da Chefchaouen a Fes via Volubilis e Meknes", description: "Esplorazione delle strade blu di Chefchaouen, visita alle rovine romane di Volubilis e alle porte imperiali di Meknes, incluso Bab al-Mansour, prima di proseguire verso Fes." },
      { day: 4, title: "Tour Guidato di un'Intera Giornata a Fes", description: "Esplorazione della medina con una guida locale, visita all'Università Al-Qarawiyyin, la più antica università ancora esistente, alla fortezza di Borj Nord e alla Conceria Chouara." },
      { day: 5, title: "Da Fes a Merzouga via il Medio Atlante, Midelt, la Valle dello Ziz ed Erfoud", description: "Attraversamento del Medio Atlante con visita a Ifrane e alle foreste di cedri, proseguimento attraverso la Valle dello Ziz ed Erfoud fino a Merzouga per un trekking in cammello tra le dune dorate, il tramonto e una cena berbera tradizionale con musica." },
      { day: 6, title: "Escursione in 4×4 nel Deserto di Merzouga e Visita Culturale", description: "Esplorazione del Sahara in 4x4, visita a Khamlia, famosa per la sua eredità musicale gnawa, incontro con famiglie nomadi ed esplorazione dell'oasi del lago Srij, con ritorno per il tramonto." },
      { day: 7, title: "Da Merzouga alla Valle di Dades via la Gola di Todra", description: "Si assiste a uno spettacolare tramonto nel deserto, sosta al mercato di Rissani, poi viaggio verso la drammatica Gola di Todra per brevi escursioni e relax lungo il fiume, con pernottamento nella Valle di Dades." },
      { day: 8, title: "Dalla Valle di Dades a Marrakech via Ouarzazate e l'Alto Atlante", description: "Viaggio attraverso la Valle delle Rose, arrivo a Ouarzazate per visitare gli Atlas Studios, esplorazione della Kasbah di Aït Benhaddou e attraversamento dell'Alto Atlante tramite il passo di Tizi n'Tichka verso Marrakech." },
      { day: 9, title: "Tour Guidato di Marrakech", description: "Visita alla Moschea Koutoubia del XII secolo, esplorazione dei souk della medina, visita al Palazzo Bahia e al Giardino Majorelle, alle Tombe Saadiane, con conclusione in piazza Jemaa el-Fna." },
      { day: 10, title: "Trasferimento di Partenza da Marrakech o Casablanca", description: "Trasferimento in aeroporto per il viaggio di ritorno, a conclusione del tour memorabile." },
    ],
    included: [
      "Ritiro e trasferimenti aeroportuali",
      "Tutti i tour guidati e le visite ai siti culturali",
      "Trekking in cammello a Merzouga",
      "Alloggio in campo nel deserto con pasti",
      "Escursioni in 4×4 nel deserto",
      "Alloggio per tutta la durata del viaggio",
    ],
    excluded: genericExcludedIt,
    meetingPoint: "Aeroporto Mohamed V, Casablanca",
  },
  {
    slug: "7-days-tour-from-casablanca",
    title: "Tour del Marocco di 7 Giorni da Casablanca",
    departureCity: "Casablanca",
    days: 7,
    nights: 6,
    summary:
      "Le quattro città imperiali del paese, Rabat, Meknes, Fes e Marrakech, più antiche vie carovaniere attraverso il Deserto del Sahara con campeggio notturno, kasbah secolari e oasi nascoste.",
    highlights: [
      "La Moschea Hassan II con il suo minareto di 210 metri",
      "Gli edifici dipinti di blu e le stradine acciottolate di Chefchaouen",
      "La medina medievale, i souk e le concerie di Fes",
      "Dune del Sahara, oasi di palme, antiche kasbah",
      "Jemaa el-Fna, la piazza pubblica più frequentata d'Africa",
    ],
    itinerary: [
      { day: 1, title: "Casablanca → Chefchaouen via Rabat", description: "Esplorazione della Moschea Hassan II, della Necropoli di Chellah a Rabat, della Porta Bab Oudaia, della Torre Hassan e del Mausoleo di Mohamed V, poi proseguimento verso Chefchaouen per un'escursione al tramonto fino alla Moschea Spagnola abbandonata." },
      { day: 2, title: "Chefchaouen → Fes via Volubilis e Meknes", description: "Visita alle rovine romane di Volubilis, esplorazione della Porta Bab al-Mansour di Meknes e del Mausoleo di Moulay Ismail, poi salita alle Tombe Merinide per una vista sulla città al tramonto prima del pernottamento in un riad tradizionale a Fes." },
      { day: 3, title: "Esplorazione di un'Intera Giornata nella Medina di Fes", description: "Ingresso attraverso la Porta Bab Boujeloud, percorso lungo la via Talâa Kebira, visita alla Conceria Chouara, alla Madrasa Al Attarine del XIV secolo e all'Università Al-Qarawiyyin, con una lezione di cucina marocchina facoltativa." },
      { day: 4, title: "Viaggio verso il Sahara – Erfoud, Merzouga ed Erg Chebbi", description: "Viaggio attraverso il Medio Atlante e le foreste di cedri, sosta a Midelt, attraversamento della Valle dello Ziz, arrivo a Erfoud, poi Merzouga per un giro in cammello tra le dune di Erg Chebbi, cena al campo nel deserto e osservazione del tramonto." },
      { day: 5, title: "Villaggio del Deserto e Gola di Todra", description: "Sandboard all'alba, visita al villaggio di Khemliya per i musicisti gnawa, il mercato di Rissani, poi Tinghir per un'escursione alla Gola di Todra e relax lungo il fiume, passando per la Valle delle Mille Kasbah e gli studi cinematografici di Ouarzazate." },
      { day: 6, title: "Aït Benhaddou → Marrakech via l'Alto Atlante", description: "Visita al ksar di Aït Benhaddou, patrimonio UNESCO, salita all'Alto Atlante tramite il passo di Tizi n'Tichka con vedute sul Monte Toubkal, e serata a Marrakech in piazza Jemaa el-Fna." },
      { day: 7, title: "Immersione Culturale a Marrakech e Partenza", description: "Esplorazione della Moschea Koutoubia e dei suoi giardini, passeggiata nei labirintici souk, visita alla Madrasa Ben Youssef, poi trasferimento in aeroporto in serata." },
    ],
    included: standardIncludedIt(),
    excluded: genericExcludedIt,
    meetingPoint: "Casablanca",
  },
  {
    slug: "8-days-tour-from-casablanca",
    title: "Tour del Deserto Marocchino di 8 Giorni da Casablanca a Marrakech",
    departureCity: "Casablanca",
    days: 8,
    nights: 7,
    summary:
      "Gli svariati paesaggi del Marocco in otto giorni: le strade dipinte di blu di Chefchaouen, antiche rovine romane e città imperiali prima di concludere a Marrakech, unendo scoperta culturale, bellezza naturale e ospitalità tradizionale.",
    highlights: [
      "Tour architettonico della Moschea Hassan II a Casablanca",
      "Le stradine dipinte di blu di Chefchaouen",
      "Le rovine romane di Volubilis, patrimonio dell'umanità UNESCO",
      "Le porte imperiali di Meknes e il Mausoleo di Moulay Ismail",
      "Esplorazione della medina di Fes con una guida locale",
      "Trekking in cammello tra le dune di Erg Chebbi",
      "Escursione alla Gola di Todra e Valle di Dades",
      "Gli studi cinematografici di Ouarzazate e Aït Benhaddou",
      "I souk di Marrakech, la Moschea Koutoubia, il Giardino Majorelle e piazza Jemaa el-Fna",
    ],
    itinerary: [
      { day: 1, title: "Arrivo a Casablanca e Trasferimento a Chefchaouen", description: "Visita guidata alla Moschea Hassan II, poi verso nord fino a Chefchaouen, esplorandone gli edifici dipinti di blu, una kasbah del XV secolo, il tè alla menta e il tramonto dalla Moschea Spagnola abbandonata." },
      { day: 2, title: "Da Chefchaouen a Fes via Volubilis e Meknes", description: "Esplorazione mattutina di Chefchaouen, poi le rovine patrimonio UNESCO di Volubilis con i loro intricati mosaici, seguite dalla Porta Bab al-Mansour di Meknes e dal Mausoleo di Moulay Ismail prima del pernottamento in riad a Fes." },
      { day: 3, title: "Esplorazione Guidata di Fes", description: "Un tour della medina guidato da una guida locale tra mosaici elaborati e grandi palazzi, con visita alla Moschea e Università Al Quaraouiyine e alla Madrasa Bou Inania." },
      { day: 4, title: "Da Fes a Merzouga via il Medio Atlante", description: "Viaggio attraverso le foreste di cedri del Medio Atlante, avvistamento di bertucce, attraversamento dei palmeti della Valle dello Ziz, sosta a Erfoud, poi un trekking in cammello al tramonto tra le dune di Erg Chebbi fino al campo nel deserto." },
      { day: 5, title: "Da Merzouga alla Valle di Dades via la Gola di Todra", description: "Alba nel deserto e sandboard, visita al villaggio di Khemliya e al mercato di Rissani, poi la drammatica Gola di Todra prima di sistemarsi nella Valle di Dades." },
      { day: 6, title: "Viaggio a Marrakech via Ouarzazate e Aït Benhaddou", description: "Viaggio attraverso la Valle delle Mille Kasbah, passando per i giardini di rose di Kelâa M'Gouna, visita agli studi cinematografici di Ouarzazate, tour di Aït Benhaddou e attraversamento dell'Alto Atlante." },
      { day: 7, title: "Scoprire Marrakech con una Guida Locale", description: "Esplorazione della \"Città Rossa\" inclusa la Moschea Koutoubia, i colorati souk, il Palazzo Bahia, il Giardino Majorelle, le Tombe Saadiane e piazza Jemaa el-Fna." },
      { day: 8, title: "Partenza da Marrakech", description: "Un'ultima colazione seguita dal trasferimento in aeroporto, a conclusione del tour." },
    ],
    included: standardIncludedIt(),
    excluded: genericExcludedIt,
    meetingPoint: "Casablanca",
  },
  {
    slug: "5-days-tour-from-casablanca",
    title: "Tour del Deserto del Sahara di 5 Giorni da Casablanca via Fes",
    departureCity: "Casablanca",
    days: 5,
    nights: 4,
    summary:
      "Cinque giorni intensi da Casablanca attraverso Rabat e Fes fino a una notte tra le dune di Merzouga, poi la Gola di Todra e gli studi cinematografici di Ouarzazate prima di Marrakech.",
    highlights: [
      "I luoghi iconici di Casablanca",
      "L'eredità reale e il fascino costiero di Rabat",
      "La medina di Fes, le antiche concerie e l'Università Al-Qarawiyyin",
      "L'Atlante, le foreste di cedri e la ricca Midelt",
      "I laboratori di fossili di Erfoud e i vivaci mercati di Rissani",
      "Trekking in cammello e pernottamento nel campo del Sahara a Merzouga",
      "Il villaggio di Khamlia e un pranzo con una famiglia berbera",
      "La splendida Gola di Todra e la Valle di Dades",
      "Gli studi cinematografici di Ouarzazate",
      "Il passo montano di Tizi n'Tichka verso Marrakech",
    ],
    itinerary: [
      { day: 1, title: "Casablanca – Rabat – Fes", description: "Esplorazione dei monumenti di Casablanca, visita ai siti culturali di Rabat, poi immersione a Fes tra il Palazzo Reale, il Quartiere Ebraico, l'Università Al-Qarawiyyin, le rinomate concerie e il Mausoleo di Idriss, con cena e colazione in un riad tradizionale." },
      { day: 2, title: "Fes – Azrou – Midelt – Erfoud – Rissani – Merzouga", description: "Attraversamento delle montagne dell'Atlante, visita alle foreste di cedri e alle bertucce ad Azrou, proseguimento attraverso la ricca Midelt e la Valle dello Ziz, esplorazione delle industrie di fossili di Erfoud e dei mercati di Rissani, terminando la giornata a Merzouga." },
      { day: 3, title: "Deserto di Merzouga", description: "Visita al villaggio di Khamlia per i musicisti gnawa tradizionali, pranzo condiviso con una famiglia berbera, poi un trekking in cammello tra le dune di Merzouga fino al campo nel deserto per una notte sotto le stelle." },
      { day: 4, title: "Merzouga – Rissani – Gola di Todra – Gola di Dades", description: "Un giro in cammello di buon mattino per il ritorno a Merzouga, visita al souk di Rissani, escursione tra le pareti del canyon della Gola di Todra, con arrivo alla Gola di Dades per la notte." },
      { day: 5, title: "Gola di Dades – Ouarzazate – Ait Ben Haddou – Marrakech", description: "Visita agli studi cinematografici di Ouarzazate, percorso tramite il passo di Tizi n'Tichka con viste panoramiche sull'Atlante, e arrivo a Marrakech dove si conclude il tour privato." },
    ],
    included: standardIncludedIt(),
    excluded: genericExcludedIt,
    meetingPoint: "Casablanca",
  },
  {
    slug: "10-days-tour-from-tangier",
    title: "Tour del Deserto di 10 Giorni da Tangeri attraverso il Marocco",
    departureCity: "Tangier",
    days: 10,
    nights: 9,
    summary:
      "I paesaggi variegati, la cultura vibrante e i tesori storici del Marocco: dalla costiera Tangeri attraverso le montagne del Rif fino a Chefchaouen, le città imperiali di Meknes e Fes, il Deserto del Sahara, gole e valli, con conclusione a Marrakech.",
    highlights: [
      "Arrivo e tour della città di Tangeri con vedute panoramiche",
      "Le strade dipinte di blu e l'artigianato di Chefchaouen",
      "Le rovine romane patrimonio UNESCO di Volubilis e i monumenti imperiali di Meknes",
      "La storica medina di Fes, le concerie e l'Università Al-Qarawiyyin",
      "Trekking in cammello e campeggio notturno tra le dune di Erg Chebbi a Merzouga",
      "Escursioni in 4×4 nel deserto, incontri con la cultura gnawa e visite a villaggi nomadi",
      "Le splendide Gole di Todra e Dades",
      "Gli studi cinematografici di Ouarzazate e la Kasbah di Ait Benhaddou, patrimonio UNESCO",
      "L'Alto Atlante verso Marrakech",
      "Il Giardino Majorelle, le Tombe Saadiane e i vivaci souk di Marrakech",
    ],
    itinerary: [
      { day: 1, title: "Arrivo a Tangeri e Punti Salienti della Città", description: "Un caloroso benvenuto al porto o all'aeroporto, alla scoperta della storica Kasbah, della vivace medina e delle vedute panoramiche sullo Stretto di Gibilterra." },
      { day: 2, title: "Da Tangeri a Chefchaouen via le Montagne del Rif", description: "Viaggio attraverso rigogliose montagne, passando per Tétouan prima di raggiungere Chefchaouen, passeggiando per le sue tranquille strade blu e le botteghe artigiane." },
      { day: 3, title: "Da Chefchaouen a Fes con Soste a Volubilis e Meknes", description: "Viaggio verso Fes con soste alle rovine romane di Volubilis e ai monumenti di Meknes, inclusa la Porta Bab El Mansour e i granai del Sultano Moulay Ismail." },
      { day: 4, title: "Tour Guidato di un'Intera Giornata a Fes", description: "Navigazione nel labirinto della medina, visita all'Università Al-Qarawiyyin, osservazione della concia tradizionale della pelle, esplorazione del Quartiere Ebraico e vedute panoramiche." },
      { day: 5, title: "Da Fes al Deserto di Merzouga via Ifrane e Midelt", description: "Partenza attraverso Ifrane, le foreste di cedri di Azrou e Midelt verso la Valle dello Ziz orlata di palme, poi un trekking in cammello tra le dune di Erg Chebbi e una notte in un tradizionale campo berbero nel deserto." },
      { day: 6, title: "Esplorazione del Deserto di Merzouga e Avventura in 4×4", description: "Una magica alba nel deserto, seguita da escursioni in 4x4 con visite a villaggi gnawa, incontri con famiglie nomadi, esplorazione del mercato di Rissani, sandboard e osservazione delle stelle." },
      { day: 7, title: "Da Merzouga alle Gole di Dades via la Gola di Todra", description: "Viaggio attraverso Rissani ed Erfoud, proseguendo verso la drammatica Gola di Todra prima di un pernottamento circondati dalle Gole di Dades." },
      { day: 8, title: "Dalle Gole di Dades a Marrakech via Ait Benhaddou", description: "Viaggio attraverso le panoramiche Valli di Dades e delle Rose fino a Ouarzazate, visita alla Kasbah di Ait Benhaddou patrimonio UNESCO, poi attraversamento dell'Alto Atlante tramite il passo di Tizi n'Tichka verso Marrakech." },
      { day: 9, title: "Tour Guidato di Marrakech", description: "Scoperta dei Giardini Majorelle, della Moschea Koutoubia, delle Tombe Saadiane e del Palazzo Bahia, poi esplorazione dei souk e di piazza Jemaa el-Fnaa." },
      { day: 10, title: "Partenza da Marrakech", description: "Tempo libero prima del trasferimento all'aeroporto di Marrakech." },
    ],
    included: standardIncludedIt(),
    excluded: genericExcludedIt,
    meetingPoint: "Tangeri",
  },
  {
    slug: "6-days-tour-from-tangier",
    title: "Tour del Deserto Marocchino di 6 Giorni da Tangeri a Marrakech",
    departureCity: "Tangier",
    days: 6,
    nights: 5,
    summary:
      "Dal porto di Tangeri attraverso le montagne del Rif, medine storiche, avventura nel deserto e la catena dell'Atlante, con conclusione a Marrakech.",
    highlights: [
      "Un percorso panoramico attraverso le montagne del Rif fino a Chefchaouen",
      "Esplorazione guidata della storica medina di Fes",
      "Attraversamento del Medio Atlante fino al deserto di Merzouga",
      "Un trekking in cammello al tramonto tra le dune di Erg Chebbi e una notte in campo nel deserto",
      "Le Gole di Todra e la Valle di Dades",
      "La Kasbah di Ait Ben Haddou, patrimonio UNESCO",
      "L'Alto Atlante attraverso tradizionali villaggi berberi",
      "Arrivo nella vivace Marrakech",
    ],
    itinerary: [
      { day: 1, title: "Da Tangeri a Chefchaouen", description: "Viaggio verso la pittoresca città blu di Chefchaouen, con esplorazione della fortezza Kasbah, del Museo Etnografico e delle vedute panoramiche sulle montagne." },
      { day: 2, title: "Da Chefchaouen a Fes", description: "Visita al Palazzo Reale, al quartiere ebraico e alla Medina patrimonio dell'umanità UNESCO con la Moschea Al Quaraouiyine e le antiche concerie." },
      { day: 3, title: "Da Fes al Deserto di Merzouga", description: "Attraversamento del Medio Atlante, con visita a Ifrane e alle foreste di cedri, poi viaggio attraverso la Valle dello Ziz prima di una carovana di cammelli verso Erg Chebbi per un pernottamento in campo nel deserto." },
      { day: 4, title: "Da Merzouga a Ouarzazate", description: "Osservazione dell'alba e ritorno per la colazione, poi laboratori di fossili e le mozzafiato Gole di Todra prima di attraversare le Valli di Dades e delle Rose." },
      { day: 5, title: "Da Ouarzazate a Marrakech", description: "Visita facoltativa agli studi cinematografici, poi Ait Ben Haddou, un sito patrimonio dell'umanità UNESCO presente in numerosi film, prima di attraversare l'Alto Atlante tramite il passo di Tizi Ntichka verso Marrakech." },
      { day: 6, title: "Partenza da Marrakech", description: "Una mattinata rilassata a Marrakech prima del trasferimento in aeroporto." },
    ],
    included: standardIncludedIt(),
    excluded: genericExcludedIt,
    meetingPoint: "Tangeri",
  },
  {
    slug: "8-days-tour-from-tangier",
    title: "Tour del Marocco Andaluso di 8 Giorni da Tangeri",
    departureCity: "Tangier",
    days: 8,
    nights: 7,
    summary:
      "Un circuito settentrionale senza tappa nel deserto: il porto e la medina di Tangeri, Tétouan dall'influenza andalusa, le strade blu di Chefchaouen, le rovine romane di Volubilis e le città imperiali di Meknes, Fes e Rabat.",
    highlights: [
      "Un tour panoramico della città e scoperta culturale di Tangeri",
      "Tétouan, la città dal maggiore influsso andaluso del Marocco",
      "Le iconiche strade blu di Chefchaouen",
      "Meknes e la sua imponente porta Bab Mansour",
      "Le vaste rovine romane di Volubilis",
      "Un tour guidato di un'intera giornata nell'antica medina di Fes",
      "Rabat, la capitale del Marocco, con i suoi siti patrimonio UNESCO",
    ],
    itinerary: [
      { day: 1, title: "Arrivo a Tangeri", description: "Un giro panoramico della città per cogliere la sua atmosfera vivace prima di sistemarsi in hotel." },
      { day: 2, title: "Giornata Intera alla Scoperta di Tangeri", description: "Visita alla Kasbah, alla tomba del viaggiatore del XIV secolo Ibn Battuta, all'elegante Teatro Cervantes, alla piazza del Grand Socco e al Museo della Legazione Americana." },
      { day: 3, title: "Tangeri – Tétouan – Chefchaouen", description: "Scoperta delle influenze architettoniche andaluse, spagnole e moderne di Tétouan, poi proseguimento verso Chefchaouen con i suoi edifici bianchi e blu e i pittoreschi vicoli." },
      { day: 4, title: "Chefchaouen – Meknes – Volubilis – Fes", description: "Viaggio verso Fes con soste a Meknes, con le sue imponenti mura e porte, e a Volubilis, il sito archeologico più grande e meglio conservato del Marocco." },
      { day: 5, title: "Tour Guidato di un'Intera Giornata a Fes", description: "Si inizia dalla Porta Bab Boujloud con visita alla Madersa Bou Inania, ai vivaci souk, al Museo Nejjarine delle Arti e dei Mestieri del Legno e alla Moschea Al Quaraouiyine." },
      { day: 6, title: "Fes – Rabat", description: "Un percorso panoramico fino a Rabat per esplorare la Kasbah degli Oudaya, i Giardini Andalusi, la Torre Hassan e il Mausoleo di Mohammed V." },
      { day: 7, title: "Rabat – Tangeri", description: "Ritorno a Tangeri in autostrada, con check-in in hotel per una serata di riposo." },
      { day: 8, title: "Partenza da Tangeri", description: "Trasferimento all'aeroporto di Tangeri in base al vostro orario di volo." },
    ],
    included: [
      "Trasporto privato (4x4 o minivan) con autista-guida che parla inglese",
      "Alloggio come specificato nell'itinerario (hotel, riad)",
      "Tutte le attività e le visite guidate indicate nell'itinerario",
    ],
    excluded: genericExcludedIt,
    meetingPoint: "Tangeri",
  },
  {
    slug: "8-days-tour-from-fes",
    title: "Tour del Deserto del Sahara di 8 Giorni da Fes a Marrakech",
    departureCity: "Fes",
    days: 8,
    nights: 7,
    summary:
      "Un'esplorazione estesa del Deserto del Sahara da Fes a Marrakech: i paesaggi variegati del Marocco sud-orientale, le tradizioni dei nomadi berberi, antiche kasbah e una cultura vibrante.",
    overview: [
      "Questo itinerario di 8 giorni va in una sola direzione, da Fes a Marrakech, senza mai tornare sui propri passi. I giorni 1 e 2 sono dedicati a Fes: arrivo e cena il primo giorno, poi una giornata intera con guida nella medina, tra la Porta d'Oro del Palazzo Reale, il quartiere ebraico, le concerie, Al Quaraouiyine e i souk. Dal giorno 3 si attraversa il Medio Atlante passando per Ifrane e Azrou, dove la foresta di cedri è nota per i macachi di Barberia, e si segue la Valle dello Ziz fino a Merzouga.",
      "I giorni 3 e 4 ruotano attorno a Merzouga, il che lascia un'intera giornata sulle dune dell'Erg Chebbi: visita a una famiglia nomade berbera, passeggiata nell'oasi, trekking in cammello al tramonto e una serata con musica berbera, falò e stelle. Il ritorno verso ovest tocca Rissani, Erfoud, le Gole del Todra e la Valle del Dadès, poi la Valle delle Rose, Skoura, Ouarzazate e Aït Ben Haddou, prima che il passo del Tichka porti a Marrakech, dove al giorno 7 una guida locale vi accompagna in città.",
    ],
    highlights: [
      "Una giornata intera di esplorazione guidata della Medina di Fes, patrimonio UNESCO",
      "Il Medio Atlante con foreste di cedri e bertucce",
      "Trekking in cammello nel Deserto del Sahara tra le dune di Erg Chebbi al tramonto",
      "Un pernottamento in un tradizionale campo berbero nel deserto sotto le stelle",
      "La città mercato di Rissani e i laboratori di fossili di Erfoud",
      "Le Gole di Todra e la Valle di Dades",
      "La Valle delle Rose e l'oasi di Skoura",
      "Gli studi cinematografici di Ouarzazate e la Kasbah di Ait Ben Haddou, patrimonio UNESCO",
      "L'Alto Atlante attraverso il passo di Tichka",
      "La Moschea Koutoubia, le Tombe Saadiane, i Giardini Majorelle e i souk di Marrakech",
    ],
    itinerary: [
      { day: 1, title: "Arrivo a Fes", description: "Un caloroso benvenuto e trasferimento in hotel, con cena inclusa." },
      { day: 2, title: "Tour Guidato di un'Intera Giornata a Fes", description: "Esplorazione della Medina UNESCO, della Porta Dorata del Palazzo Reale, del quartiere ebraico, delle concerie, dell'università Al Quaraouiyine, di Piazza Nejjarine e dei souk." },
      { day: 3, title: "Da Fes a Merzouga via il Medio Atlante", description: "Un percorso panoramico attraverso il Medio Atlante passando per Ifrane, visita alla foresta di cedri di Azrou per le bertucce, e attraversamento dei palmeti della Valle dello Ziz prima dell'arrivo a Merzouga quasi al tramonto." },
      { day: 4, title: "Esplorazione del Deserto del Sahara", description: "Esplorazione delle imponenti dune di Erg Chebbi, visita a una famiglia nomade berbera, passeggiata in un'oasi del deserto, poi un trekking in cammello al tramonto e una serata di musica berbera, falò e osservazione delle stelle." },
      { day: 5, title: "Da Merzouga alla Gola di Dades via Rissani e le Gole di Todra", description: "Un'alba di buon mattino, poi viaggio verso la città mercato di Rissani, Erfoud, capitale dei fossili, e le drammatiche Gole di Todra, con pernottamento nella Valle di Dades." },
      { day: 6, title: "Dalla Valle di Dades a Marrakech via le Kasbah e Ouarzazate", description: "Viaggio attraverso la profumata Valle delle Rose e l'oasi di Skoura, visita agli studi cinematografici di Ouarzazate e alla Kasbah di Ait Ben Haddou, poi attraversamento del passo di Tichka attraverso l'Alto Atlante." },
      { day: 7, title: "Alla Scoperta di Marrakech", description: "Una guida locale vi accompagna alla Moschea Koutoubia, alle Tombe Saadiane, ai Giardini Majorelle, al Palazzo Bahia e in piazza Jemaa el-Fnaa." },
      { day: 8, title: "Partenza", description: "Trasferimento all'aeroporto di Marrakech per il viaggio di ritorno." },
    ],
    included: standardIncludedIt(),
    excluded: genericExcludedIt,
    meetingPoint: "Il tuo hotel o riad a Fes",
  },
  {
    slug: "6-days-tour-from-fes",
    title: "Tour del Marocco di 6 Giorni da Fes",
    departureCity: "Fes",
    days: 6,
    nights: 5,
    summary:
      "Un viaggio curato con attenzione che unisce storia, arte, gastronomia e bellezza paesaggistica: le tradizioni di Fes, i vicoli blu di Chefchaouen, le rovine romane di Volubilis ed esperienze di benessere come una lezione di cucina e un hammam.",
    highlights: [
      "Il fascino storico di Fes, una delle città più antiche del mondo arabo",
      "La magica città blu di Chefchaouen tra le montagne del Rif",
      "Le maestose rovine di Volubilis e la grandiosità imperiale di Meknes",
      "Una tradizionale lezione di cucina marocchina",
      "Un lussuoso hammam e massaggio",
      "Autentici riad marocchini",
      "Guide e autisti professionisti che parlano inglese",
    ],
    itinerary: [
      { day: 1, title: "Arrivo a Fes – Un Caloroso Benvenuto Marocchino", description: "Un caloroso benvenuto e trasferimento in un elegante riad, con una cena serale dai sapori aromatici e ricchi gusti locali." },
      { day: 2, title: "Giornata Intera a Fes – Svelando i Misteri della Medina", description: "Una scoperta guidata della Medina di Fes el-Bali, patrimonio UNESCO, della Madrasa Bou Inania, delle rinomate concerie e dei quartieri artigiani per pelletteria, ceramica e ottone." },
      { day: 3, title: "Escursione di un Giorno a Chefchaouen – La Perla Blu del Marocco", description: "Viaggio verso nord attraverso le montagne del Rif fino a Chefchaouen, passeggiando tra vicoli acciottolati, botteghe artigiane e un pranzo in un caffè tradizionale." },
      { day: 4, title: "Tour Storico a Meknes e Volubilis – Un Viaggio nel Tempo", description: "Esplorazione delle monumentali porte e dei granai reali di Meknes, poi Volubilis, un tempo fiorente città romana, con mosaici, colonne e terme." },
      { day: 5, title: "Lezione di Cucina Marocchina ed Esperienza Hammam – Un Giorno di Relax", description: "Un laboratorio pratico di cucina marocchina imparando piatti come tagine, pastilla o zuppa harira, seguito da un bagno hammam tradizionale e un massaggio." },
      { day: 6, title: "Partenza da Fes – Arrivederci Marocco", description: "Una mattinata rilassata prima del trasferimento in aeroporto con il vostro autista." },
    ],
    included: [
      "Trasporto privato (4x4 o minivan) con autista-guida che parla inglese",
      "Alloggio come specificato nell'itinerario (riad e hotel)",
      "Una lezione di cucina marocchina",
      "Una sessione di hammam e massaggio",
      "Tutte le visite guidate indicate nell'itinerario",
    ],
    excluded: genericExcludedIt,
    meetingPoint: "Il tuo hotel o riad a Fes",
  },
  {
    slug: "7-days-tour-from-fes",
    title: "Tour del Deserto del Sahara di 7 Giorni da Fes",
    departureCity: "Fes",
    days: 7,
    nights: 6,
    summary:
      "Dalla città alpina di Ifrane attraverso le vaste dune del Deserto del Sahara, vivaci souk, antiche kasbah e siti patrimonio dell'umanità UNESCO, con meraviglie naturali e scoperte culturali lungo tutto il percorso.",
    highlights: [
      "Percorsi panoramici tra le foreste di cedri di Ifrane e Azrou",
      "Un autentico pranzo regionale a Zaida",
      "Un pernottamento in montagna a Midelt",
      "Un giro in cammello al tramonto tra le dune di Erg Chebbi",
      "Una cena berbera tradizionale con musica dal vivo nel deserto",
      "Un trekking in cammello all'alba tra i palmeti del Tafilalet",
      "Escursioni a piedi nelle Gole di Todra",
      "La Valle delle Rose e la Valle di Dades",
      "L'antica Kasbah di Telouet e l'attraversamento dell'Alto Atlante",
      "La Moschea Hassan II di Casablanca",
      "La Kasbah degli Oudaya e la Torre Hassan di Rabat",
      "Il giro turistico di Meknes e le rovine romane di Volubilis",
    ],
    itinerary: [
      { day: 1, title: "Da Fes a Midelt", description: "Partenza attraverso i paesaggi panoramici di Ifrane e Azrou, avvistando scimmie selvatiche, con pranzo a Zaida prima dell'arrivo nella tranquilla città montana di Midelt." },
      { day: 2, title: "Da Midelt al Deserto di Merzouga", description: "Viaggio attraverso Errachidia e Rissani fino a Merzouga, incluso un giro in cammello tra le dune di Erg Chebbi al tramonto, con cucina locale e musica berbera." },
      { day: 3, title: "Da Merzouga alle Gole di Dades", description: "Un trekking in cammello all'alba per il ritorno dalle dune, poi un viaggio attraverso i palmeti del Tafilalet e una passeggiata tra le imponenti pareti delle Gole di Toudra prima di raggiungere le Gole di Dades." },
      { day: 4, title: "Dalle Gole di Dades a Ait Ben Haddou", description: "Viaggio attraverso le Valli delle Rose e di Dades e l'oasi di Skoura, spesso chiamata la Valle delle Mille Kasbah, fino al sito patrimonio dell'umanità UNESCO di Ait Ben Haddou." },
      { day: 5, title: "Da Ait Ben Haddou a Marrakech", description: "Nuova visita alla kasbah di Ait Ben Haddou, viaggio verso la Kasbah di Telouet, poi attraversamento dell'Alto Atlante tramite il passo di Tizi-n-Tichka verso Marrakech." },
      { day: 6, title: "Da Marrakech a Rabat via Casablanca", description: "Esplorazione di Casablanca inclusa Piazza Mohamed V e la Moschea Hassan II, poi proseguimento verso Rabat per visitare la Kasbah degli Oudaya e la Torre Hassan." },
      { day: 7, title: "Da Rabat a Fes via Meknes e Volubilis", description: "Ammirare le rovine romane di Volubilis, poi visita a Meknes per vedere il Mausoleo di Moulay Ismail e le monumentali porte come Bab El-Mansour." },
    ],
    included: standardIncludedIt(),
    excluded: genericExcludedIt,
    meetingPoint: "Il tuo hotel o riad a Fes",
  },
  {
    slug: "4-days-tour-from-fes-to-marrakech",
    title: "Tour del Deserto di 4 Giorni da Fes a Marrakech via Merzouga",
    departureCity: "Fes",
    days: 4,
    nights: 3,
    featured: true,
    summary:
      "Un affascinante connubio di città imperiali, paesaggi suggestivi e autentica cultura berbera, in viaggio da Fes a Marrakech attraverso il Deserto del Sahara.",
    highlights: [
      "Il percorso panoramico da Fes a Marrakech attraverso il Sahara marocchino",
      "Giri in cammello tra le magiche dune di Erg Chebbi",
      "Un tramonto dorato nel deserto e un campo in stile berbero sotto le stelle",
      "Incontri con i berberi locali e la vita nel deserto",
      "Iconiche kasbah in terra cruda e il sito UNESCO di Ait Ben Haddou",
      "L'Alto Atlante attraverso il passo di Tizi n'Tichka",
    ],
    itinerary: [
      { day: 1, title: "Fes → Ifrane → Azrou → Midelt → Valle dello Ziz → Merzouga", description: "Dopo la colazione nel vostro riad a Fes, l'autista-guida vi accompagna attraverso Ifrane, la \"Svizzera del Marocco\" in stile alpino, e i boschi di cedri di Azrou per osservare le bertucce. Dopo il pranzo a Midelt, il paesaggio si trasforma nei rigogliosi palmeti e villaggi in terra cruda della Valle dello Ziz, con arrivo a un lodge nel deserto di Merzouga nel tardo pomeriggio." },
      { day: 2, title: "Escursione a Merzouga → Giro in Cammello → Campo nel Deserto di Erg Chebbi", description: "Un'escursione nel deserto in 4x4 visita il villaggio di Khamlia, dove il popolo gnaoua condivide la propria musica e le proprie storie davanti a un tè, oltre alla ricerca di fossili e all'esplorazione delle dune. Il pomeriggio prevede un tranquillo trekking tra le dune di Erg Chebbi con vista del tramonto, cena sotto le stelle e tradizionali percussioni berbere intorno al fuoco." },
      { day: 3, title: "Merzouga → Rissani → Oasi di Tinghir → Gole di Todgha → Boumalne Dades", description: "I più mattinieri possono salire su una duna per l'alba sul Sahara. Il percorso include Rissani, un tempo centro commerciale e patria del fondatore della dinastia alawita, e Tinghir, un affascinante villaggio-oasi, prima di una passeggiata tra i palmeti fino ai canyon di Todgha, con pareti rocciose a strapiombo alte 400 metri." },
      { day: 4, title: "Boumalne Dades → Valle delle Rose → Skoura → Ait Ben Haddou → Marrakech", description: "Il viaggio attraversa la Valle delle Rose, profumata dalla fioritura primaverile delle rose di Damasco, con visita a una distilleria locale. L'Oasi di Skoura presenta la Kasbah Amridil del XVII secolo, e Ait Ben Haddou, patrimonio dell'umanità UNESCO, ha fatto da sfondo a film come Il Gladiatore e Game of Thrones. Il tour si conclude attraverso il tortuoso passo di Tizi n'Tichka, con arrivo a Marrakech nel tardo pomeriggio." },
    ],
    included: [
      "Servizi di autista-guida per tutta la durata",
      "Alloggio come specificato per ogni giorno",
      "Cena e colazione quotidiane",
      "Esperienze di trekking in cammello",
      "Escursioni in 4x4 nel deserto",
      "Visite guidate ai siti culturali",
    ],
    excluded: genericExcludedIt,
    meetingPoint: "Il tuo hotel o riad a Fes",
  },
  {
    slug: "5-days-tour-from-fes-to-marrakech",
    title: "Tour del Deserto del Sahara di 5 Giorni da Fes a Marrakech via le Gole di Dades e Todra",
    seoTitle: "Tour Sahara 5 Giorni da Fes a Marrakech via Dades",
    departureCity: "Fes",
    days: 5,
    nights: 4,
    summary:
      "Da Fes a Marrakech in cinque giorni attraverso il Sahara: le foreste di cedri del Medio Atlante, una notte in campo tra le dune di Erg Chebbi, le gole di Todra e Dades e Aït Ben Haddou.",
    highlights: [
      "Il panoramico Medio Atlante verso il Sahara",
      "Un trekking in cammello tra le dune di Erg Chebbi al tramonto",
      "Una notte in un tradizionale campo berbero nel deserto sotto le stelle",
      "Le imponenti pareti delle Gole di Todgha e la Valle di Dades",
      "La storica Ait Ben Haddou, patrimonio dell'umanità UNESCO",
      "Il passo di Tizi n'Tichka nell'Alto Atlante",
      "L'atmosfera vivace dei luoghi storici di Marrakech",
    ],
    itinerary: [
      { day: 1, title: "Fes – Ifrane – Azrou – Midelt – Errachidia – Erfoud – Deserto di Merzouga", description: "Viaggio attraverso il Medio Atlante verso Merzouga via Ifrane e la foresta di cedri di Azrou, con pranzo a Midelt, poi Erfoud e Merzouga, concludendo con un trekking al tramonto tra le dune di Erg Chebbi e cena al campo con musica berbera." },
      { day: 2, title: "Merzouga – Tinghir – Gole di Todgha – Boumalne Dades", description: "Viaggio attraverso paesaggi desertici fino a Tinghir, nota per i suoi palmeti e la sua oasi, poi le drammatiche Gole di Todgha con pareti calcaree alte 300 metri, prima di attraversare la Valle di Dades fino a Boumalne Dades." },
      { day: 3, title: "Boumalne Dades – Valle delle Rose – Ouarzazate", description: "Visita a cooperative che praticano la distillazione tradizionale dell'acqua di rose nella Valle delle Rose, poi Ouarzazate, la \"Hollywood d'Africa\", con i suoi Atlas Film Studios." },
      { day: 4, title: "Ouarzazate – Ait Ben Haddou – Alto Atlante – Marrakech", description: "Esplorazione di Ait Ben Haddou, uno storico ksar patrimonio UNESCO, poi attraversamento dell'Alto Atlante tramite il passo di Tizi n'Tichka, passando per villaggi berberi, prima dell'arrivo a Marrakech." },
      { day: 5, title: "Esplorazione di Marrakech – Fine del Tour", description: "Una guida locale conduce un tour culturale della città con visita a piazza Jemaa el-Fnaa, alla Moschea Koutoubia, al Giardino Majorelle, al Palazzo Bahia e alle Tombe Saadiane." },
    ],
    included: [
      "Tutti gli alloggi (campo nel deserto, hotel, riad)",
      "Tutti i pasti (cena e colazione quotidiane)",
      "Trekking in cammello ed esperienza del campo nel deserto",
      "Servizi di guida professionale",
      "Trasporto per tutta la durata del viaggio",
    ],
    excluded: genericExcludedIt,
    meetingPoint: "Il tuo hotel o riad a Fes",
  },
  {
    slug: "10-days-grand-tour-from-marrakech",
    title: "Grand Tour del Deserto del Marocco di 10 Giorni da Marrakech",
    departureCity: "Marrakech",
    days: 10,
    nights: 9,
    summary:
      "La celebre Via delle Kasbah: remoti villaggi berberi dell'Alto Atlante, le infinite dune del Sahara, antiche kasbah, siti UNESCO, città imperiali e Chefchaouen, unendo natura mozzafiato e profonda scoperta culturale.",
    overview: [
      "Questo circuito di 10 giorni parte e termina a Marrakech e unisce il deserto, le città imperiali e il nord. I giorni 2 e 3 seguono la via delle kasbah oltre il passo del Tizi n'Tichka fino ad Aït Ben Haddou e alla Valle del Dadès, poi le Gole del Todra e un trekking in cammello al tramonto nell'Erg Chebbi, con una notte in un campo nel deserto. Il giorno 4 si risale verso nord attraverso Rissani, la Valle dello Ziz, Midelt e le foreste di cedri vicino ad Azrou fino a Fes.",
      "Dopo una giornata con guida a Fes, l'itinerario prosegue per Volubilis e Chefchaouen, poi Rabat e Casablanca, per la Torre Hassan, la Kasbah degli Udayas e la Moschea Hassan II. Gli ultimi giorni riportano a Marrakech e si concludono con un tour guidato della città: Moschea della Koutoubia, Palazzo Bahia, Tombe Saadiane, souk, piazza Jemaa el-Fnaa e Giardino Majorelle. Solo i primi giorni servono a raggiungere le dune; il resto del percorso tocca città, i monti del Rif e la costa.",
    ],
    highlights: [
      "Attraversamento dell'Alto Atlante e del passo di Tizi n'Tichka",
      "Ait Ben Haddou, patrimonio dell'umanità UNESCO",
      "Un pernottamento nelle panoramiche Gole di Dades",
      "Un trekking in cammello al tramonto tra le dune di Erg Chebbi a Merzouga",
      "Sandboard e musica intorno al fuoco sotto le stelle",
      "Famiglie berbere nomadi",
      "I vicoli tortuosi di Fes e Chefchaouen",
      "Le rovine romane di Volubilis",
      "Siti imperiali a Rabat e Casablanca",
      "Essaouira e la vivace Marrakech",
    ],
    itinerary: [
      { day: 1, title: "Arrivo a Marrakech", description: "Ritiro in aeroporto e check-in nel vostro riad o hotel nella medina, con la serata libera per assorbire l'atmosfera della Città Rossa." },
      { day: 2, title: "Da Marrakech alla Valle di Dades", description: "Salita sull'Alto Atlante attraverso panoramici villaggi berberi e il passo di Tizi n'Tichka, esplorazione di Ait Ben Haddou, poi proseguimento attraverso Ouarzazate e la Valle delle Rose fino a Boumalne Dades." },
      { day: 3, title: "Da Dades al Deserto di Merzouga", description: "Visita alle drammatiche Gole di Todra, viaggio attraverso oasi di palme fino a Erfoud, poi un giro in cammello tra le dune di Erg Chebbi al tramonto e un campo nel deserto con cena e percussioni." },
      { day: 4, title: "Da Merzouga a Fes", description: "Un'alba di buon mattino, poi un viaggio verso nord attraverso Rissani e la Valle dello Ziz, pranzo a Midelt, e le foreste di cedri vicino ad Azrou prima dell'arrivo a Fes." },
      { day: 5, title: "Tour della Città di Fes", description: "Un'esplorazione guidata da una guida locale delle porte del Palazzo Reale, dell'antico quartiere ebraico, di moschee e madrase storiche, dell'Università Al-Qarawiyyin e della Conceria Chouara." },
      { day: 6, title: "Da Fes a Chefchaouen", description: "Viaggio verso nord-ovest fino a Volubilis, poi attraverso le montagne del Rif fino a Chefchaouen, nota per le sue strade dipinte di blu." },
      { day: 7, title: "Da Chefchaouen a Casablanca", description: "Direzione ovest verso Rabat per visitare la Torre Hassan e la Kasbah degli Oudaya, poi proseguimento verso Casablanca." },
      { day: 8, title: "Da Casablanca a Marrakech", description: "Visita alla Moschea Hassan II, poi viaggio verso la costa atlantica a Essaouira prima di tornare verso l'interno fino a Marrakech." },
      { day: 9, title: "Tour della Città di Marrakech", description: "Un'esplorazione guidata della Moschea Koutoubia, del Palazzo Bahia, delle Tombe Saadiane, dei souk della medina, di piazza Jemaa el-Fnaa e del Giardino Majorelle." },
      { day: 10, title: "Partenza", description: "Colazione nel vostro riad, poi trasferimento in aeroporto in base all'orario del volo." },
    ],
    included: [
      "Alloggi (riad/hotel)",
      "Pasti come specificato nell'itinerario",
      "Trekking in cammello",
      "Esperienza del campo nel deserto",
      "Tour guidati locali a Fes e Marrakech",
    ],
    excluded: genericExcludedIt,
    meetingPoint: "Marrakech",
  },
  {
    slug: "4-days-desert-tour-from-marrakech-to-fes",
    title: "Tour del Deserto di 4 Giorni da Marrakech a Fes con Giorno Libero a Merzouga",
    seoTitle: "Tour Deserto 4 Giorni da Marrakech a Fes via Merzouga",
    departureCity: "Marrakech",
    days: 4,
    nights: 3,
    featured: true,
    summary:
      "Da Marrakech a Fes in quattro giorni attraverso il deserto, con un giorno libero a Merzouga per scegliere le proprie attività — sandboard, quad o semplicemente riposare dopo le dune — prima di dirigersi a nord.",
    overview: [
      "Questo itinerario attraversa il Marocco da Marrakech a Fes in quattro giorni, con il deserto nel mezzo. Il giorno 1 sale sull'Alto Atlante lungo il passo del Tizi n'Tichka fino ad Aït Ben Haddou, con pranzo a Ouarzazate, poi Skoura e la Valle delle Rose prima della notte nella Valle del Dadès. Il giorno 2 passa per Tinghir e le Gole del Todra, Erfoud e Rissani fino a Merzouga, per una carovana di cammelli sulle dune dell'Erg Chebbi e una notte in un campo nel deserto.",
      "Ciò che lo distingue è il giorno 3, una giornata libera a Merzouga. Quad, sandboarding ed escursioni in 4x4 tra le dune sono facoltativi e pagati a parte, oppure ci si può semplicemente riposare; la notte si trascorre in un hotel o riad locale. Il giorno 4 si va verso nord attraverso la Valle dello Ziz, Midelt, le foreste di cedri del Medio Atlante e Ifrane, arrivando a Fes in prima serata.",
    ],
    highlights: [
      "Un percorso panoramico attraverso l'Alto Atlante tramite il passo di Tizi n'Tichka",
      "Una visita guidata ad Ait Ben Haddou, patrimonio dell'umanità UNESCO",
      "Gli studi cinematografici di Ouarzazate e antiche kasbah",
      "Giri in cammello a Zagora e tra le dune di Erg Chebbi a Merzouga",
      "La Valle di Dades e la Gola di Todra",
      "Un pernottamento in campo nel deserto con musica dal vivo e intrattenimento intorno al fuoco",
      "La Valle dello Ziz e le foreste di cedri del Medio Atlante",
      "Una sosta nella città in stile alpino di Ifrane in rotta verso Fes",
    ],
    itinerary: [
      { day: 1, title: "Marrakech – Ait Ben Haddou – Skoura – Valle di Dades", description: "Ritiro mattutino a Marrakech, poi viaggio attraverso l'Alto Atlante tramite il passo di Tizi n'Tichka fino al leggendario ksar di Ait Ben Haddou, seguito dal pranzo a Ouarzazate e dalla rigogliosa oasi di Skoura e dalla Valle delle Rose prima della Valle di Dades." },
      { day: 2, title: "Dades – Tinghir – Gola di Todra – Erfoud – Merzouga", description: "Sosta nella città berbera di Tinghir per una passeggiata nell'Oasi e nelle Gole di Todra, poi proseguimento attraverso paesaggi desertici fino a Erfoud e Rissani, con arrivo a Merzouga nel pomeriggio per una carovana di cammelli tra le dune di Erg Chebbi e un campo nel deserto con cena tradizionale e musica berbera." },
      { day: 3, title: "Giorno Libero a Merzouga – Attività e Relax", description: "Una giornata per vivere il deserto al proprio ritmo, con quad, sandboard o escursioni in 4x4 tra le dune facoltativi a proprie spese, seguiti da cena e pernottamento in un hotel/riad locale." },
      { day: 4, title: "Merzouga – Midelt – Ifrane – Fes", description: "Alba sulle dune, poi un percorso panoramico verso nord in direzione di Fes attraverso la Valle dello Ziz, pranzo a Midelt, le foreste di cedri del Medio Atlante e una sosta a Ifrane prima dell'arrivo a Fes nel tardo pomeriggio." },
    ],
    included: [
      "Cena e colazione in tutti gli alloggi notturni (Giorni 1–3)",
      "Esperienza del campo nel deserto con intrattenimento",
      "Visite guidate ai siti principali",
      "Alloggio per tutta la durata (hotel/guesthouse/campo nel deserto)",
      "Trasporto e giri in cammello",
    ],
    excluded: ["Attività facoltative nel deserto il Giorno 3 (quad, sandboard, escursioni in 4x4) a proprie spese"],
    meetingPoint: "Marrakech",
  },
  {
    slug: "3-days-desert-tour-from-fes-to-marrakech",
    title: "Tour del Deserto di 3 Giorni da Fes a Marrakech via Merzouga",
    departureCity: "Fes",
    days: 3,
    nights: 2,
    summary:
      "La bellezza naturale e il patrimonio culturale del Marocco, dalle verdi foreste di cedri del Medio Atlante alle dune dorate del Sahara e alle antiche kasbah del Marocco meridionale, con conclusione a Marrakech.",
    highlights: [
      "Bertucce e foreste di cedri nel Medio Atlante",
      "Trekking in cammello tra le dune di Erg Chebbi con vista del tramonto",
      "Una notte sotto le stelle in un campo nel Sahara a Merzouga",
      "I palmeti di Tinghir e le Gole di Todgha",
      "La Via delle Mille Kasbah e la Valle delle Rose",
      "Ait Ben Haddou, patrimonio UNESCO",
      "L'Alto Atlante attraverso il passo di Tizi n'Tichka",
    ],
    itinerary: [
      { day: 1, title: "Fes → Merzouga", description: "Partenza di buon mattino verso sud attraverso le fertili pianure di Saiss in direzione del Medio Atlante, con sosta nelle foreste di cedri di Ifrane e Azrou, pranzo a Midelt e passaggio attraverso la drammatica Valle dello Ziz. La serata prevede un trekking in cammello al tramonto e un pernottamento in campo con tè tradizionale, cena e percussioni dal vivo." },
      { day: 2, title: "Merzouga → Valle di Dades", description: "Osservazione dell'alba, colazione e ritorno in cammello, poi visita a Rissani, culla della dinastia alawita, e l'oasi verde di Tinghir con una passeggiata lungo il fiume Todgha fino a canyon spettacolari, proseguendo lungo la Via delle Mille Kasbah fino a una guesthouse nella Valle di Dades." },
      { day: 3, title: "Valle di Dades → Marrakech", description: "La panoramica Valle delle Rose con soste facoltative alle cooperative di rose, l'Oasi di Skoura e Ouarzazate, poi Ait Ben Haddou, un villaggio fortificato presente in film come Il Gladiatore e Game of Thrones, prima di attraversare l'Alto Atlante tramite il passo di Tizi n'Tichka verso Marrakech." },
    ],
    included: [
      "Autista-guida professionale che parla inglese",
      "Due notti di alloggio (un lodge nella Valle di Dades, un campo nel deserto)",
      "Cena e colazione entrambe le notti",
      "Esperienze di trekking in cammello",
    ],
    excluded: genericExcludedIt,
    meetingPoint: "Il tuo hotel o riad a Fes",
  },
  {
    slug: "8-days-tour-from-marrakech",
    title: "Tour del Deserto del Sahara di 8 Giorni da Marrakech a Fes e Chefchaouen",
    seoTitle: "Tour 8 Giorni da Marrakech a Fes e Chefchaouen",
    departureCity: "Marrakech",
    days: 8,
    nights: 7,
    summary:
      "Un'avventura di andata e ritorno dalle vivaci strade di Marrakech alle cime innevate dell'Alto Atlante, tra le dune dorate del Sahara e attraverso Fes prima di arrivare nell'incantevole città blu di Chefchaouen.",
    highlights: [
      "La storica medina di Marrakech, i colorati souk e i monumenti iconici",
      "Il panoramico Alto Atlante tramite il passo di Tizi n'Tichka",
      "La leggendaria Kasbah di Ait Ben Haddou, patrimonio dell'umanità UNESCO",
      "La Valle delle Rose e la Via delle Mille Kasbah",
      "Le drammatiche Gole di Todra e la sua rigogliosa oasi di palme",
      "Un trekking in cammello e una notte in un campo di lusso nel Sahara",
      "Bertucce nelle foreste di cedri vicino a Ifrane",
      "Il patrimonio culturale e spirituale di Fes",
      "La bellezza azzurra di Chefchaouen",
    ],
    itinerary: [
      { day: 1, title: "Arrivo a Marrakech", description: "Un autista privato vi accoglie all'aeroporto di Marrakech e vi accompagna al vostro riad o hotel." },
      { day: 2, title: "Alla Scoperta dei Tesori di Marrakech", description: "Esplorazione della città con una guida locale, visita ai Giardini Majorelle, alla Moschea Koutoubia, alle Tombe Saadiane, al Palazzo Bahia e alla Madrasa Ben Youssef, con una visita serale a piazza Djemaa El Fna." },
      { day: 3, title: "Marrakech – Alto Atlante – Ait Ben Haddou – Valle di Dades", description: "Attraversamento dell'Alto Atlante tramite il passo di Tizi n'Tichka, sosta ad Ait Ben Haddou, poi proseguimento attraverso l'Oasi di Skoura e la Valle delle Rose fino alla Valle di Dades." },
      { day: 4, title: "Dades – Gole di Todra – Sahara di Merzouga", description: "Una passeggiata verso le Gole di Todra, con drammatiche pareti calcaree che raggiungono i 300 metri, poi una carovana di cammelli tra le dune di Merzouga poco prima del tramonto, con un campo di lusso nel deserto per la notte." },
      { day: 5, title: "Merzouga – Valle dello Ziz – Midelt – Ifrane – Fes", description: "Un'alba nel deserto e il ritorno in cammello, poi viaggio attraverso la Valle dello Ziz, pranzo a Midelt, le foreste di cedri vicino ad Azrou e Ifrane, con arrivo a Fes in serata." },
      { day: 6, title: "Tour Guidato di Fes – Viaggio a Chefchaouen", description: "Un tour guidato mattutino di Fes inclusa la porta dorata del Palazzo Reale, i quartieri artigiani, l'Università Al Quaraouiyine, la Madrasa Bou Inania e le famose concerie, poi una partenza pomeridiana verso Chefchaouen." },
      { day: 7, title: "Chefchaouen – Mattinata Libera – Ritorno a Fes", description: "Una mattinata alla scoperta delle tranquille strade blu e dei caffè locali di Chefchaouen, con l'opzione di una breve escursione alla Moschea Spagnola, poi un ritorno pomeridiano a Fes." },
      { day: 8, title: "Trasferimento in Aeroporto – Partenza", description: "Un autista vi trasferisce all'aeroporto di Fes, o a Casablanca o Marrakech in base ai vostri piani di viaggio." },
    ],
    included: [
      "Alloggi: riad di lusso, guesthouse boutique e un campo di lusso nel deserto",
      "Cene e colazioni come specificato",
      "Tour guidati a Marrakech e Fes",
      "Trekking in cammello nel Sahara",
    ],
    excluded: genericExcludedIt,
    meetingPoint: "Aeroporto di Marrakech",
  },
  {
    slug: "5-days-morocco-tour-from-marrakech-to-fes",
    title: "Tour del Deserto Marocchino di 5 Giorni da Marrakech a Fes via le Gole di Dades e Todra",
    seoTitle: "Tour Deserto 5 Giorni da Marrakech a Fes via Dades",
    departureCity: "Marrakech",
    days: 5,
    nights: 4,
    summary:
      "Dalle colorate strade di Marrakech al cuore spirituale e culturale di Fes, attraversando l'Alto Atlante, antiche kasbah, trekking in cammello tra le dune di Erg Chebbi e campeggio sotto le stelle del Sahara.",
    highlights: [
      "Attraversamento dell'Alto Atlante tramite il passo di Tizi n'Tichka",
      "Il Ksar di Ait Ben Haddou, patrimonio UNESCO",
      "Gli studi cinematografici di Ouarzazate e la Kasbah Amridil",
      "La Valle delle Rose, la Valle di Dades e le Gole di Todra",
      "Un trekking in cammello a Erg Chebbi al tramonto",
      "Un pernottamento in un campo nel deserto di lusso o tradizionale con musica berbera dal vivo",
      "La Valle dello Ziz e le foreste di cedri",
      "Alla scoperta di Fes con una guida locale certificata",
    ],
    itinerary: [
      { day: 1, title: "Marrakech – Ait Ben Haddou – Ouarzazate", description: "Attraversamento dell'Alto Atlante tramite il passo di Tizi n'Tichka fino allo storico Ksar Ait Ben Haddou, patrimonio dell'umanità UNESCO, poi proseguimento verso Ouarzazate con visita facoltativa agli studi cinematografici." },
      { day: 2, title: "Ouarzazate – Kasbah Amridil – Valle di Dades – Gola di Todra – Merzouga", description: "Visita alla ben conservata Kasbah Amridil, viaggio attraverso la Valle delle Rose e la Valle di Dades, sosta alle Gole di Todra, poi arrivo a Merzouga." },
      { day: 3, title: "Regione di Merzouga – Villaggi del Deserto – Trekking in Cammello e Campo", description: "Esplorazione del villaggio gnawa di Khamlia, incontro con famiglie nomadi, pranzo a base di pizza berbera, visita al souk di Rissani, poi in sella ai cammelli per un viaggio al tramonto tra le dune di Erg Chebbi fino al vostro campo nel deserto." },
      { day: 4, title: "Merzouga – Valle dello Ziz – Midelt – Foresta di Azrou – Ifrane – Fes", description: "Osservazione dell'alba, poi passaggio da Erfoud ed Errachidia con un punto panoramico sulla Valle dello Ziz, proseguimento verso Midelt attraverso foreste di cedri avvistando bertucce, e visita a Ifrane prima dell'arrivo a Fes." },
      { day: 5, title: "Tour Guidato di un'Intera Giornata a Fes", description: "Un tour a piedi della vecchia medina protetta dall'UNESCO, con la Moschea e Università Karaouine e madrase storiche, le concerie, i quartieri artigiani e il Mellah." },
    ],
    included: [
      "Cena e colazione quotidiane",
      "Tour guidati e attività come descritto",
      "Esperienza di pernottamento in campo nel deserto",
      "Trekking in cammello",
    ],
    excluded: genericExcludedIt,
    meetingPoint: "Marrakech",
  },
  {
    slug: "3-days-private-desert-tour-from-marrakech-to-fes",
    title: "Tour Privato del Deserto di 3 Giorni da Marrakech a Fes via Merzouga",
    seoTitle: "Tour Privato Deserto 3 Giorni da Marrakech a Fes",
    departureCity: "Marrakech",
    days: 3,
    nights: 2,
    featured: true,
    summary:
      "I paesaggi più iconici del Marocco attraverso l'Alto Atlante, kasbah patrimonio UNESCO, valli, gole e il Deserto del Sahara, collegando le città imperiali di Marrakech e Fes.",
    highlights: [
      "Attraversamento dell'Alto Atlante tramite il passo di Tizi n'Tichka",
      "Il Ksar di Ait Ben Haddou, patrimonio UNESCO",
      "Ouarzazate e la Valle delle Rose",
      "Le Gole di Dades e Todra",
      "Un giro in cammello a Erg Chebbi al tramonto",
      "Un pernottamento in un campo berbero nel deserto",
      "Erfoud e la Valle dello Ziz",
      "Una sosta a Midelt e l'incontro con le bertucce",
      "Ifrane, la \"Svizzera del Marocco\"",
      "Conclusione nella città imperiale di Fes",
    ],
    itinerary: [
      { day: 1, title: "Marrakech – Ouarzazate – Ait Ben Haddou – Boumalne Dades", description: "Partenza mattutina da Marrakech, salita sul passo di Tizi n'Tichka attraverso l'Alto Atlante fino al Ksar di Ait Ben Haddou, patrimonio dell'umanità UNESCO, poi gli studi cinematografici di Ouarzazate, l'Oasi di Skoura e la Valle delle Rose prima della Gola di Dades." },
      { day: 2, title: "Boumalne Dades – Gole di Todra – Erfoud – Campo nel Deserto di Merzouga", description: "Viaggio verso Tinghir, poi le Gole di Todra, con pareti alte fino a 300 metri, seguite da Erfoud, la capitale marocchina dei fossili, e infine Merzouga, dove i cammelli vi portano tra le dune di Erg Chebbi per un trekking al tramonto e un campo nel deserto con musica berbera." },
      { day: 3, title: "Campo di Merzouga – Midelt – Ifrane – Fes", description: "Osservazione dell'alba sulle dune, colazione e ritorno in cammello, poi l'ampia Valle dello Ziz, pranzo a Midelt, una sosta nella foresta di cedri per incontrare le bertucce, e l'affascinante città di Ifrane prima dell'arrivo a Fes." },
    ],
    included: [
      "Cena e colazione nei Giorni 1–2",
      "Esperienze di trekking in cammello",
      "Alloggio in campo nel deserto",
      "Musica berbera tradizionale e intrattenimento intorno al fuoco",
      "Visite guidate ai siti principali",
    ],
    excluded: genericExcludedIt,
    meetingPoint: "Il vostro riad o hotel a Marrakech",
  },
  {
    slug: "3-days-desert-tour-from-marrakech-to-merzouga",
    title: "Tour del Deserto di 3 Giorni Andata e Ritorno da Marrakech a Merzouga",
    seoTitle: "Tour Deserto 3 Giorni da Marrakech a Merzouga",
    departureCity: "Marrakech",
    days: 3,
    nights: 2,
    featured: true,
    summary:
      "Un'avventura compatta ma coinvolgente attraverso l'Alto Atlante, kasbah cinematografiche, rigogliose valli, gole drammatiche e le dune dorate di Erg Chebbi.",
    highlights: [
      "Attraversamento dell'Alto Atlante tramite il passo di Tizi n'Tichka con soste panoramiche",
      "La kasbah di Ait Ben Haddou, patrimonio UNESCO",
      "Skoura e la Valle delle Rose",
      "Kelaat M'Gouna per i prodotti a base di rosa",
      "Le Gole di Todra con pareti del canyon alte 300 metri",
      "Un laboratorio di fossili a Erfoud",
      "Un trekking in cammello tra le dune di Erg Chebbi al tramonto",
      "Una notte in un tradizionale campo berbero nel deserto",
      "L'osservazione dell'alba nel deserto",
      "Rissani, Alnif e l'oasi della Valle del Draa",
    ],
    itinerary: [
      { day: 1, title: "Marrakech – Ait Ben Haddou – Gola di Dades", description: "Partenza di buon mattino da Marrakech, salita sull'Alto Atlante fino al Ksar Ait Ben Haddou, patrimonio dell'umanità UNESCO, poi lungo la Via delle Mille Kasbah attraverso Skoura e Kelaat M'Gouna fino alla Valle di Dades per la notte, con cucina berbera locale." },
      { day: 2, title: "Valle di Dades – Gole di Todra – Deserto di Merzouga", description: "Visita alle Gole di Todra, dove imponenti pareti rocciose si innalzano fino a 300 metri restringendosi in un canyon largo appena 30 metri, poi attraverso i palmeti di Jorf fino ai laboratori di fossili di Erfoud, con arrivo a Merzouga per un trekking in cammello tra le dune di Erg Chebbi prima del tramonto e un pernottamento in tenda nel deserto con musica tradizionale." },
      { day: 3, title: "Merzouga – Tizi N'Tfrkhine – Marrakech", description: "Sveglia presto per l'alba nel deserto, ritorno in cammello, poi viaggio attraverso la regione del Tafilalet e la storica città di Rissani, i remoti villaggi di Alnif, Tazarine e N'kob, l'Anti-Atlante e l'oasi orlata di palme della Valle del Draa, con una sosta pranzo a Ouarzazate prima dell'arrivo a Marrakech." },
    ],
    included: [
      "Cena e colazione il Giorno 1",
      "Pasti ed esperienza di musica tradizionale il Giorno 2",
      "Colazione il Giorno 3",
    ],
    excluded: genericExcludedIt,
    meetingPoint: "Marrakech",
  },
  {
    slug: "the-ultimate-10-day-morocco-tour-explore-ancient-medinas-timeless-landscapes",
    title: "Tour di 10 Giorni tra Città Imperiali Marocchine e Deserto del Sahara da Casablanca",
    seoTitle: "Tour 10 Giorni Città Imperiali e Sahara da Casablanca",
    departureCity: "Casablanca",
    days: 10,
    nights: 9,
    summary:
      "Il grande circuito del Marocco in dieci giorni: la Moschea Hassan II, i monumenti imperiali di Rabat, le strade blu di Chefchaouen, le rovine romane di Volubilis, la medina di Fes, una notte di trekking e campeggio in cammello tra le dune di Erg Chebbi, le gole di Todra e Dades, e la kasbah patrimonio UNESCO di Aït Benhaddou, con conclusione a Marrakech.",
    highlights: [
      "Giri in cammello tra le dune del Sahara",
      "Pernottamento in eleganti tende in stile beduino sotto le stelle",
      "Le montagne dell'Atlante",
      "Escursioni tra i fiori selvatici nei contrafforti montani",
      "Jemaa el-Fna, la piazza più frequentata d'Africa",
    ],
    itinerary: [
      { day: 1, title: "Benvenuti a Casablanca", description: "L'autista-guida vi accoglie all'arrivo per il trasferimento nella città più grande del Marocco. La Moschea Hassan II, arroccata su uno sperone roccioso sopra l'Atlantico con un minareto di 210 m, è il fulcro di un tour di mezza giornata che include anche gli stretti vicoli della Vecchia Medina, il guscio in stile Art Déco della Cattedrale di Casablanca e una passeggiata al tramonto lungo il Boulevard de la Corniche." },
      { day: 2, title: "Esplorazione di Rabat e Chefchaouen", description: "Rabat, la capitale politica del Marocco, si trova a circa 90 km a nord di Casablanca (~1 ora). Visita alle rovine romane e merinidi della Necropoli di Chellah, alla Kasbah degli Oudaya affacciata sulla foce del fiume e alla Torre Hassan incompiuta, poi proseguimento per circa 235 km (~4 ore) fino a Chefchaouen, la \"Città Blu\" dipinta d'azzurro ai piedi del Rif, cronometrata per raggiungere la Moschea Spagnola abbandonata al tramonto sulla medina." },
      { day: 3, title: "Rovine Romane di Volubilis e Città Imperiali", description: "Il percorso verso sud (circa 120 km, ~2,5 ore) passa per Volubilis, il sito romano meglio conservato del Marocco, con pavimenti a mosaico ancora visibili tra le colonne in piedi. Una breve deviazione fino a Meknes include l'imponente Porta Bab al-Mansour e il Mausoleo di Moulay Ismail, prima dell'ultimo tratto verso Fes." },
      { day: 4, title: "Esplorazione della Città Imperiale e della Medina Medievale di Fes", description: "Una giornata intera all'interno di Fes el Bali, attraversata dall'ornata Porta Bab Boujeloud. Tra i punti salienti, la Conceria Chouara, dove la pelle viene tinta in vasche di pietra sin dal Medioevo, e la Moschea e Università Al-Qarawiyyin, fondata nell'859 d.C. e riconosciuta dall'UNESCO come la più antica istituzione accademica ancora in funzione al mondo." },
      { day: 5, title: "Nel Deserto—Ifrane, Valle dello Ziz e Sahara", description: "Il viaggio verso Merzouga (circa 470 km, ~7-8 ore, la giornata più lunga del tour) sale attraverso il Medio Atlante e la città in stile alpino di Ifrane prima di scendere attraverso i ksar fortificati e i palmeti della Valle dello Ziz. Arrivo nel tardo pomeriggio a Erg Chebbi per un trekking in cammello tra le dune al tramonto e una notte in un campo nel deserto." },
      { day: 6, title: "Entusiasmanti Avventure nel Deserto intorno a Merzouga", description: "Una giornata intera basata a Merzouga: un'escursione in 4x4 tra le dune e le pianure rocciose per visitare famiglie nomadi, una sosta nel villaggio di Khamlia per ascoltare i musicisti gnawa discendenti dei coloni subsahariani, e l'opzione di sandboard sulle pareti delle dune o un giro in quad prima di una seconda notte nel deserto." },
      { day: 7, title: "Città del Deserto, Oasi, Gola di Todra e Valle di Dades", description: "Alba sulle dune, poi il viaggio verso la Valle di Dades (circa 300 km, ~5 ore) via il villaggio di Khamlia, la città mercato di Rissani e l'oasi di palme di Tinerhir. Una breve passeggiata nella Gola di Todra, dove le pareti rocciose si innalzano fino a 300 m sopra il fiume, interrompe il viaggio prima della tappa notturna." },
      { day: 8, title: "Valle di Dades, Ouarzazate, Aït Benhaddou e Marrakech", description: "Il percorso verso Marrakech (circa 320 km, ~6 ore con soste) attraversa la Valle delle Mille Kasbah fino a Ouarzazate, dove gli Atlas Film Studios hanno fatto da sfondo all'antica Roma e al Tibet in grandi produzioni, poi fino alla kasbah in terra cruda patrimonio UNESCO di Aït Ben Haddou prima della salita sul passo di Tizi n'Tichka verso Marrakech." },
      { day: 9, title: "Alla Scoperta della Città Rossa", description: "Una giornata guidata nella medina di Marrakech: la Moschea Koutoubia del XII secolo, gli stucchi intagliati della Madrasa Ben Youssef, i Giardini Majorelle orlati di cactus, le Tombe Saadiane, il Palazzo Bahia e le rovine del Palazzo El Badi, con conclusione a Jemaa el-Fna mentre si riempie di artisti di strada e bancarelle di cibo al calar della sera." },
      { day: 10, title: "Ritorno a Casablanca", description: "Un ultimo trasferimento a Casablanca (circa 240 km, ~2,5-3 ore) in tempo per il volo di ritorno." },
    ],
    included: [
      "Veicolo 4x4 o minivan con aria condizionata e carburante",
      "Guida/autista qualificato e poliglotta",
      "Assistenza completa per le visite turistiche",
      "8 notti in hotel/kasbah/riad",
      "1 notte in un campo di lusso nomade berbero nel deserto",
      "1 ora di giro in cammello (uno a persona)",
      "Pasti come indicato",
      "Sandboard (gratuito, facoltativo)",
      "Spettacolo di musica tradizionale dal vivo nel deserto",
    ],
    excluded: [
      "Volo internazionale",
      "Spese per il visto",
      "Assicurazione di viaggio e medica",
      "Spese personali (shopping, lavanderia)",
      "Servizi o attività non elencati",
      "Spese di emergenza",
    ],
  },
  {
    slug: "the-ultimate-moroccan-adventure-sea-mountains-deserts-in-10-days",
    title: "Tour di 10 Giorni tra Montagne dell'Atlante e Deserto del Sahara da Casablanca",
    seoTitle: "Tour 10 Giorni Atlante e Sahara da Casablanca",
    departureCity: "Casablanca",
    days: 10,
    nights: 9,
    summary:
      "Dieci giorni da Casablanca che toccano tutte e quattro le città imperiali, una notte di campeggio tra le dune di Erg Chebbi e l'Alto Atlante — il grande circuito completo per chi vuole vedere tutto in un solo viaggio.",
    highlights: [
      "Il raffinato artigianato della Moschea Hassan II",
      "Le brillanti strade blu di Chefchaouen",
      "Tutte e quattro le città imperiali: Rabat, Meknes, Fes e Marrakech",
      "Un giro in cammello tra le dune del Sahara",
      "Pernottamento sotto le stelle in un'elegante tenda in stile beduino",
      "Le montagne dell'Atlante",
      "Jemaa el-Fna, la piazza più frequentata d'Africa",
    ],
    itinerary: [
      { day: 1, title: "Benvenuti a Casablanca", description: "Arrivo e trasferimento in città, con un tour di mezza giornata che comprende il minareto della Moschea Hassan II affacciato sull'Atlantico, i vicoli della storica Vecchia Medina, il più recente quartiere di Hobous con la sua combinazione di architettura marocchina e Art Déco, e una passeggiata serale lungo il Boulevard de la Corniche." },
      { day: 2, title: "Esplorazione di Rabat e Chefchaouen", description: "Rabat si trova a circa 90 km da Casablanca (~1 ora): visita alla Necropoli di Chellah, alla Kasbah degli Oudaya e ai suoi Giardini Andalusi, e alla Torre Hassan, poi proseguimento per circa 235 km (~4 ore) verso nord fino a Chefchaouen, la \"Città Blu\" del Marocco dipinta d'azzurro e incastonata tra le montagne del Rif." },
      { day: 3, title: "Visita alle Rovine Romane di Volubilis e alle Città Imperiali di Meknes e Fes", description: "Un percorso verso sud di circa 120 km (~2,5 ore) conduce a Volubilis, una città romana protetta dall'UNESCO con mosaici ben conservati, poi a Meknes per passeggiare lungo le mura e la medina della Città Imperiale prima del breve tratto finale verso Fes." },
      { day: 4, title: "Giornata Intera per Esplorare la Città Imperiale e la Medina Medievale", description: "Una passeggiata guidata attraverso Fes el Bali, entrando dalla piastrellata Porta Bab Boujeloude in souk che vendono di tutto, dalle spezie ai manufatti in metallo lavorato a mano, con soste alla secolare Conceria Chouara e alla Biblioteca e Moschea Al-Qarawiyyin, fondata nell'859 d.C." },
      { day: 5, title: "Nel Deserto: Ifrane, Valle dello Ziz e Deserto del Sahara", description: "La giornata di viaggio più lunga (circa 470 km, ~7-8 ore) sale attraverso il Medio Atlante, con una sosta a Midelt — soprannominata la \"Città delle Mele\" per i suoi frutteti — prima di scendere attraverso i palmeti della Valle dello Ziz fino a Merzouga, dove un giro in cammello vi conduce a un campo in stile beduino per il tramonto sulle dune di Erg Chebbi." },
      { day: 6, title: "Entusiasmanti Avventure nel Deserto intorno a Merzouga", description: "Una giornata intera nel deserto: un tour in 4x4 tra i campi di dune e gli accampamenti nomadi di Erg Chebbi, una sosta alla Casa Gnawa nel villaggio di Khemliya per musica tradizionale, e l'opzione di sandboard o un giro in quad prima di una seconda notte sotto le tende." },
      { day: 7, title: "Città del Deserto, Rigogliose Oasi, Gola di Todra e Valle di Dades", description: "Il viaggio verso la Valle di Dades (circa 300 km, ~5 ore) passa per il villaggio di Khemliya, il mercato di Rissani e l'oasi di palme di Tinerhir, con una passeggiata fino al letto del fiume all'interno della Gola di Todra, dove pareti rocciose a strapiombo si innalzano fino a 300 m sopra di voi." },
      { day: 8, title: "Valle di Dades, Ouarzazate, Aït Benhaddou e Marrakech", description: "Una giornata di viaggio intensa (circa 320 km, ~6 ore con soste) attraverso la Valle delle Mille Kasbah fino agli studi cinematografici di Ouarzazate, alla Kasbah di Aït Benhaddou patrimonio UNESCO, e sul passo di Tizi n'Tichka con vedute verso il Monte Toubkal, la vetta più alta del Nord Africa, con una sosta a una cooperativa di olio di argan prima di Marrakech." },
      { day: 9, title: "Alla Scoperta della Città Rossa", description: "Un tour guidato della medina di Marrakech: la Moschea Koutoubia, la Madrasa Ben Youssef, i Giardini Majorelle, le Tombe Saadiane, il Palazzo Bahia, le rovine del Palazzo El Badi e l'antico quartiere ebraico del Mellah, con conclusione a Jemaa el-Fna mentre la piazza si anima al calar della sera." },
      { day: 10, title: "Ritorno a Casablanca", description: "Il viaggio di ritorno a Casablanca (circa 240 km, ~2,5-3 ore) include una sosta ristoro prima del volo di ritorno." },
    ],
    included: [
      "11 giorni di veicolo 4x4 o minivan con aria condizionata",
      "Guida/autista locale qualificato e poliglotta",
      "Assistenza completa per le visite turistiche",
      "8 notti in hotel/kasbah/riad",
      "1 notte in un campo di lusso nomade berbero nel deserto (tenda privata)",
      "1 ora di giro in cammello (una a persona)",
      "Pasti come specificato",
      "Sandboard (gratuito e facoltativo)",
      "Spettacolo di musica tradizionale dal vivo nel deserto",
    ],
    excluded: [
      "Volo internazionale",
      "Spese per il visto",
      "Assicurazione di viaggio e medica",
      "Spese personali come shopping e lavanderia",
      "Servizi non menzionati o promessi",
      "Spese di emergenza",
    ],
  },
  {
    slug: "immerse-yourself-in-morocco-9-days-of-history-culture-and-adventure",
    title: "Tour di 9 Giorni tra Città Imperiali Marocchine e Deserto del Sahara da Casablanca",
    seoTitle: "Tour 9 Giorni Città Imperiali e Sahara da Casablanca",
    departureCity: "Casablanca",
    days: 9,
    nights: 8,
    summary:
      "Una versione più compatta, di nove giorni, del classico grande circuito da Casablanca — le stesse quattro città imperiali e una notte tra le dune del Sahara, condensate per chi ha meno tempo a disposizione.",
    highlights: [
      "Il raffinato artigianato della Moschea Hassan II",
      "Le brillanti strade blu di Chefchaouen",
      "Tutte e quattro le città imperiali",
      "Trekking in cammello tra le dune del Sahara",
      "Pernottamento sotto le stelle in un'elegante tenda in stile beduino",
      "Le montagne dell'Atlante",
      "Jemaa el-Fna, la piazza più frequentata d'Africa",
    ],
    itinerary: [
      { day: 1, title: "Benvenuti a Casablanca", description: "Arrivo e tour di mezza giornata di Casablanca: la Moschea Hassan II sul suo promontorio atlantico, la Vecchia Medina, il quartiere di Hobous (Nuova Medina), la Cattedrale di Casablanca e una passeggiata serale lungo il Boulevard de la Corniche." },
      { day: 2, title: "Esplorazione di Rabat e Chefchaouen", description: "Rabat si trova a circa 90 km da Casablanca (~1 ora): visita alla Necropoli di Chellah, alla Kasbah degli Oudaya e alla Torre Hassan, poi proseguimento per circa 235 km (~4 ore) verso nord fino a Chefchaouen, la \"Città Blu\" dipinta d'azzurro tra le montagne del Rif." },
      { day: 3, title: "Rovine Romane di Volubilis e Città Imperiali", description: "Una breve deviazione verso sud (circa 120 km, ~2,5 ore) conduce a Volubilis, con i suoi mosaici romani conservati tra cui le Fatiche di Ercole, poi la Ville Impériale di Meknes e l'imponente Porta Bab al-Mansour, prima dell'ultimo tratto verso Fes." },
      { day: 4, title: "Giornata Intera alla Scoperta di Fes", description: "Ingresso nella medina dalla piastrellata Porta Bab Boujeloud su Talâa Kebira, l'arteria principale di Fes el Bali, con soste alle secolari vasche di tintura della Conceria Chouara e alla Biblioteca e Moschea Al-Qarawiyyin, fondata nell'859 d.C." },
      { day: 5, title: "Nel Deserto: Ifrane, Valle dello Ziz e Sahara", description: "Il viaggio più lungo del tour (circa 470 km, ~7-8 ore) si dirige a sud attraverso il Medio Atlante, con una sosta a Midelt, poi i palmeti della Valle dello Ziz ed Erfoud prima di raggiungere Merzouga per un trekking in cammello al tramonto fino a un campo in stile beduino." },
      { day: 6, title: "Città del Deserto, Oasi e Gola di Todra", description: "Alba sulle dune, poi sandboard facoltativo o un giro in quad prima del viaggio verso la Valle di Dades (circa 300 km, ~5 ore) via il villaggio di Khemliya, il mercato di Rissani, le comunità oasi di Tinerhir e una passeggiata nella Gola di Todra." },
      { day: 7, title: "Valle di Dades, Ouarzazate, Aït Benhaddou e Marrakech", description: "Una giornata intera di viaggio (circa 320 km, ~6 ore con soste) attraverso la Valle delle Mille Kasbah e i campi di rose di Kela'a M'gouna, con soste a Ouarzazate e alla Kasbah di Aït Benhaddou patrimonio UNESCO, prima di attraversare l'Alto Atlante tramite il passo di Tizi n'Tichka verso Marrakech." },
      { day: 8, title: "Alla Scoperta della Città Rossa", description: "Una giornata guidata a Marrakech: la Moschea Koutoubia, la Madrasa Ben Youssef, i Giardini Majorelle, le Tombe Saadiane, il Palazzo Bahia, le rovine del Palazzo El Badi e il Mellah, passeggiando per i souk della medina fino a Jemaa el-Fna." },
      { day: 9, title: "Ritorno a Casablanca", description: "Il viaggio di ritorno a Casablanca (circa 240 km, ~2,5-3 ore) include una sosta ristoro prima del volo di ritorno." },
    ],
    included: [
      "9 giorni di veicolo 4x4 o minivan con aria condizionata",
      "Guida/autista locale qualificato e poliglotta",
      "Assistenza completa per le visite turistiche",
      "8 notti in hotel/kasbah/riad",
      "1 notte in un campo di lusso nomade berbero nel deserto",
      "1 ora di giro in cammello (una a persona)",
      "Pasti come indicato",
      "Sandboard (gratuito e facoltativo)",
      "Spettacolo di musica tradizionale dal vivo nel deserto",
    ],
    excluded: [
      "Volo internazionale",
      "Spese per il visto",
      "Assicurazione di viaggio e medica",
      "Spese personali (shopping, lavanderia, ecc.)",
      "Servizi non menzionati o promessi dall'agenzia",
      "Spese di emergenza",
    ],
  },
  {
    slug: "10-day-morocco-desert-adventure-from-marrakech-to-casablanca",
    title: "Tour del Deserto Marocchino di 10 Giorni da Marrakech a Casablanca",
    seoTitle: "Tour Deserto 10 Giorni da Marrakech a Casablanca",
    departureCity: "Marrakech",
    days: 10,
    nights: 9,
    summary:
      "Viste, suoni, sapori ed esperienze a un ritmo adatto a tutte le età, con cucina pratica, souk vivaci, antiche medine, un volo in mongolfiera all'alba e sandboard.",
    highlights: [
      "Una simpatica caccia al tesoro per Marrakech",
      "Jemaa el-Fná, la piazza più frequentata d'Africa",
      "Sandboard sulle dune di Erg Chebbi",
      "Laboratori di ceramica e mosaico a Fes",
      "Cucina tradizionale con una famiglia locale",
    ],
    itinerary: [
      { day: 1, title: "Arrivo a Marrakech", description: "Un autista privato vi accoglie in aeroporto per il trasferimento in hotel, con esplorazione facoltativa di piazza Jemaa El Fna." },
      { day: 2, title: "Esplorazione della Città Rossa di Marrakech", description: "Tour di storiche madrase e grandiosi palazzi, visita ai souk, alla medina e a giardini come il Jardin Majorelle, con caffè sul tetto e tè alla menta in serata." },
      { day: 3, title: "Volo in Mongolfiera all'Alba e Lezione di Cucina", description: "Un volo in mongolfiera all'alba sopra villaggi e paesaggi desertici con dolcetti a metà volo, poi un laboratorio di cucina al Centro Amal per preparare un classico tajine di pollo." },
      { day: 4, title: "Trasferimento a Boumalne Dades via Aït Benhaddou e Ouarzazate", description: "Un viaggio attraverso l'Alto Atlante, una sosta a una cooperativa di olio di argan, la Kasbah di Aït Benhaddou e gli studi cinematografici di Ouarzazate, con conclusione a Boumalne Dades." },
      { day: 5, title: "Tinghir, Merzouga, Sandboard, Giro in Cammello e Glamping", description: "La Gola di Todra, un canyon di calcare rosso alto 300 metri, artigiani dei fossili a Erfoud, le dune di Erg Chebbi, sandboard facoltativo e un giro in cammello fino a un campo di lusso nel deserto con falò e osservazione delle stelle." },
      { day: 6, title: "Da Merzouga a Fes via la Valle dello Ziz e il Medio Atlante", description: "La panoramica Valle dello Ziz con oasi nascoste, pranzo a Midelt, e foreste di cedri con bertucce in rotta verso Fes." },
      { day: 7, title: "Esplorazione della Città Imperiale e della Medina Medievale", description: "Immersione nell'atmosfera storica di Fes, partecipazione a un laboratorio di ceramica e mosaico, ed esperienza di autentica cucina marocchina con una famiglia locale." },
      { day: 8, title: "Da Fes a Chefchaouen via Volubilis, Esplorazione della Città Blu", description: "Una sosta all'avamposto romano di Volubilis, poi arrivo a Chefchaouen per esplorare la medina senza auto e la piazza Outa El Hamam." },
      { day: 9, title: "Da Chefchaouen a Casablanca via Rabat, Tour della Moschea Hassan II", description: "Una rapida visita a Rabat, poi Casablanca per il tour della Moschea Hassan II, con cena con vista sull'oceano." },
      { day: 10, title: "Partenza dall'Aeroporto di Casablanca", description: "Un autista privato fornisce il trasferimento in aeroporto, con colazione facoltativa e tempo in spiaggia se possibile." },
    ],
    included: [
      "Veicolo 4x4 o minivan con aria condizionata per 10 giorni",
      "Guida/autista locale qualificato e poliglotta",
      "Assistenza completa per le visite turistiche",
      "9 notti in hotel/kasbah/riad",
      "1 ora di giro in cammello (uno a persona)",
      "Pasti specificati",
      "Sandboard (gratuito, facoltativo)",
      "Spettacolo di musica tradizionale dal vivo nel deserto",
    ],
    excluded: [
      "Volo internazionale",
      "Spese per il visto",
      "Assicurazione di viaggio e medica",
      "Spese personali (shopping, lavanderia, ecc.)",
      "Servizi non menzionati dall'agenzia",
      "Spese di emergenza",
    ],
    meetingPoint: "Marrakech",
  },
  {
    slug: "in-9-days-taste-see-and-experience-morocco-a-sensory-travel-experience",
    title: "Tour del Deserto Marocchino Enogastronomico e Culturale di 9 Giorni da Casablanca",
    seoTitle: "Tour 9 Giorni Gastronomia e Cultura da Casablanca",
    departureCity: "Casablanca",
    days: 9,
    nights: 8,
    summary:
      "Un viaggio sensoriale attraverso il Marocco costruito intorno a sapori, artigianato e vita quotidiana: souk, mercati delle spezie, un pasto cucinato in casa, laboratori artigiani e i paesaggi più memorabili del paese, dalla costa atlantica al Sahara.",
    highlights: [
      "La Moschea Hassan II e la Corniche di Casablanca",
      "I monumenti imperiali di Rabat",
      "I souk, i mercati delle spezie e i laboratori artigiani di Fes",
      "Un pasto marocchino cucinato in casa con una famiglia locale",
      "Le foreste di cedri del Medio Atlante",
      "Trekking in cammello e una notte in un campo nel Sahara",
      "Le gole di Todra e Dades",
      "La medina di Marrakech e Jemaa el-Fna",
    ],
    itinerary: [
      { day: 1, title: "Arrivo a Casablanca", description: "Ritiro in aeroporto e primo assaggio del Marocco: visita alla Moschea Hassan II, una delle moschee più grandi al mondo, e una passeggiata serale lungo la Corniche prima di cena." },
      { day: 2, title: "Da Casablanca a Rabat", description: "Il viaggio verso Rabat è breve (circa 90 km, ~1 ora), lasciando tempo per esplorare la Kasbah degli Oudaya sopra la foce del fiume, la Torre Hassan incompiuta e i Giardini Andalusi prima di proseguire verso Fes." },
      { day: 3, title: "Medina e Mercati di Fes", description: "Una passeggiata guidata tra i souk e i mercati delle spezie di Fes el Bali, la più grande area urbana senza auto del Marocco, con soste in laboratori artigiani dove pelle, ceramica e lavorazioni in metallo a mano vengono ancora realizzate con tecniche secolari." },
      { day: 4, title: "Esperienza di Cucina Casalinga a Fes", description: "Un pomeriggio con una famiglia locale imparando a cucinare piatti marocchini di tutti i giorni — tagine, zuppa harira e khobz fresco — seguito dalla condivisione del pasto insieme, una controparte più personale rispetto ai tour gastronomici incentrati sui ristoranti che vivono la maggior parte dei visitatori." },
      { day: 5, title: "Da Fes a Merzouga via il Medio Atlante", description: "Il viaggio verso Merzouga (circa 470 km, ~7-8 ore) è il più lungo del tour, attraversando le foreste di cedri vicino ad Azrou dove le bertucce sono spesso avvistate lungo la strada, poi scendendo attraverso i palmeti della Valle dello Ziz verso le dune." },
      { day: 6, title: "Campo nel Deserto di Merzouga", description: "Un trekking in cammello tra le dune di Erg Chebbi cronometrato per il tramonto, seguito da una cena tradizionale sotto le stelle e musica berbera intorno al fuoco al vostro campo nel deserto per la notte." },
      { day: 7, title: "Da Merzouga alla Valle di Dades via la Gola di Todra", description: "Un'alba sulle dune, poi il viaggio verso la Valle di Dades (circa 300 km, ~5 ore) via il mercato di Rissani e una passeggiata nella Gola di Todra, dove pareti calcaree si innalzano fino a 300 m sopra il fiume." },
      { day: 8, title: "Dalla Valle di Dades a Marrakech via Ouarzazate", description: "Il percorso verso Marrakech (circa 320 km, ~6 ore con soste) passa per la profumata Valle delle Rose, gli studi cinematografici di Ouarzazate e la kasbah patrimonio UNESCO di Aït Ben Haddou, prima di attraversare l'Alto Atlante tramite il passo di Tizi n'Tichka." },
      { day: 9, title: "Marrakech e Partenza", description: "Un'ultima passeggiata per la medina di Marrakech e piazza Jemaa el-Fna prima del trasferimento in aeroporto." },
    ],
    included: standardIncludedIt(),
    excluded: genericExcludedIt,
  },
    {
      "slug": "4-days-sahara-desert-tour-from-casablanca-to-marrakech",
      "title": "Tour del Deserto del Sahara di 4 Giorni da Casablanca a Marrakech",
      "departureCity": "Casablanca",
      "days": 4,
      "nights": 3,
      "summary": "Il modo più breve per passare una notte nel Sahara partendo da Casablanca: Rabat, Fes e l'Atlante, trekking in cammello e campo a Merzouga, poi la Gola di Todra, Ouarzazate e Ait Ben Haddou fino a Marrakech.",
      "highlights": [
        "L'eredità reale e il fascino costiero di Rabat",
        "La medina di Fes, le concerie e l'Università Al-Qarawiyyin",
        "Foreste di cedri e macachi di Barberia vicino ad Azrou",
        "Trekking in cammello e notte in un campo nel deserto di Merzouga",
        "Le pareti della Gola di Todra",
        "Gli studi cinematografici di Ouarzazate e la kasbah di Ait Ben Haddou",
        "Il passo del Tizi n'Tichka verso Marrakech"
      ],
      "itinerary": [
        {
          "day": 1,
          "title": "Casablanca – Rabat – Fes",
          "description": "Partenza da Casablanca verso Rabat (circa 90 km, circa un'ora) per vedere i suoi luoghi reali e costieri, poi proseguimento per Fes per una serata nella vecchia medina e la notte in un riad tradizionale."
        },
        {
          "day": 2,
          "title": "Fes – Azrou – Midelt – Erfoud – Merzouga",
          "description": "Attraversamento del Medio Atlante tra le foreste di cedri di Azrou, poi la Valle dello Ziz attraverso Midelt ed Erfoud fino a Merzouga. È il tragitto più lungo del viaggio, con soste rilassate. La sera, in cammello tra le dune di Erg Chebbi per la cena e la notte in un campo berbero."
        },
        {
          "day": 3,
          "title": "Merzouga – Rissani – Gola di Todra – Valle del Dadès",
          "description": "Alba sulle dune e rientro in cammello a Merzouga, poi il mercato di Rissani e una passeggiata nella Gola di Todra prima di proseguire per la Valle del Dadès, dove si pernotta."
        },
        {
          "day": 4,
          "title": "Valle del Dadès – Ouarzazate – Ait Ben Haddou – Marrakech",
          "description": "Lungo la Strada delle Mille Kasbah fino a Ouarzazate e ai suoi studi cinematografici, visita della kasbah di Ait Ben Haddou, patrimonio UNESCO, poi il passo del Tizi n'Tichka fino a Marrakech, dove termina il tour."
        }
      ],
      "included": standardIncludedIt(),
      "excluded": genericExcludedIt,
      "meetingPoint": "Casablanca"
    },
    {
      "slug": "5-days-imperial-cities-tour-from-casablanca",
      "title": "Tour delle Città Imperiali di 5 Giorni da Casablanca",
      "departureCity": "Casablanca",
      "days": 5,
      "nights": 4,
      "summary": "Un itinerario senza deserto per chi vuole le città del Marocco: la Moschea Hassan II, Rabat, Meknes, le rovine romane di Volubilis, una giornata intera a Fes e le strade blu di Chefchaouen, con rientro a Casablanca.",
      "highlights": [
        "La Moschea Hassan II a Casablanca",
        "La Kasbah degli Udayas a Rabat",
        "Meknes e le rovine romane di Volubilis",
        "Fes el Bali, la più grande area urbana pedonale del Marocco",
        "Le concerie e l'Università Al-Qarawiyyin",
        "La città vecchia blu di Chefchaouen",
        "Un percorso rilassato senza lunghi trasferimenti nel deserto"
      ],
      "itinerary": [
        {
          "day": 1,
          "title": "Casablanca – Rabat",
          "description": "Si parte dalla Moschea Hassan II a Casablanca, poi si guida fino a Rabat (circa 90 km, circa un'ora) per la Kasbah degli Udayas e i luoghi reali della città. Pernottamento a Rabat."
        },
        {
          "day": 2,
          "title": "Rabat – Meknes – Volubilis – Fes",
          "description": "Verso l'interno fino a Meknes per una passeggiata nella città imperiale, visita delle vicine rovine romane di Volubilis, poi Fes per la notte in un riad."
        },
        {
          "day": 3,
          "title": "La Medina di Fes",
          "description": "Una giornata intera a Fes el Bali con una guida locale: i suq, le concerie, l'Università Al-Qarawiyyin e il Mausoleo di Idriss, con tempo libero per esplorare da soli."
        },
        {
          "day": 4,
          "title": "Fes – Chefchaouen",
          "description": "Verso nord attraverso le pendici del Rif fino a Chefchaouen, con pomeriggio e serata nella sua città vecchia dipinta di blu."
        },
        {
          "day": 5,
          "title": "Chefchaouen – Rabat – Casablanca",
          "description": "Rientro a sud passando per Rabat fino a Casablanca, dove termina il tour."
        }
      ],
      "included": [
        "Trasporto privato (minivan o auto) con autista-guida che parla inglese",
        "Alloggio come specificato nell'itinerario (hotel e riad)",
        "Passeggiate guidate nelle medine come indicato nell'itinerario"
      ],
      "excluded": genericExcludedIt,
      "meetingPoint": "Casablanca"
    },
    {
      "slug": "4-days-round-trip-desert-tour-from-marrakech",
      "title": "Tour del Deserto di 4 Giorni con Partenza e Ritorno a Marrakech",
      "departureCity": "Marrakech",
      "days": 4,
      "nights": 3,
      "summary": "Un viaggio di andata e ritorno da Marrakech con tempo per respirare: Ait Ben Haddou, la Valle del Dadès e la Gola di Todra, trekking in cammello e campo a Merzouga, una giornata intera tra le dune e il ritorno per la Valle del Draa.",
      "highlights": [
        "L'attraversamento dell'Alto Atlante dal passo del Tizi n'Tichka",
        "La kasbah di Ait Ben Haddou, patrimonio UNESCO",
        "Le pareti della Gola di Todra",
        "Trekking in cammello e notte in un campo nel deserto di Merzouga",
        "Una giornata intera a Merzouga con i musicisti Gnawa di Khamlia",
        "L'oasi di palme della Valle del Draa al ritorno"
      ],
      "itinerary": [
        {
          "day": 1,
          "title": "Marrakech – Ait Ben Haddou – Valle del Dadès",
          "description": "Partenza presto da Marrakech e salita sull'Alto Atlante con sosta ad Ait Ben Haddou, poi la Strada delle Mille Kasbah fino alla Valle del Dadès per la notte."
        },
        {
          "day": 2,
          "title": "Valle del Dadès – Gola di Todra – Merzouga",
          "description": "Passeggiata nella Gola di Todra, proseguimento tra i palmeti verso Erfoud e arrivo a Merzouga per il trekking in cammello al tramonto tra le dune di Erg Chebbi e la notte in un campo nel deserto."
        },
        {
          "day": 3,
          "title": "Il Deserto di Merzouga",
          "description": "Una giornata più lenta nel Sahara: alba dalle dune, visita al villaggio di Khamlia per la musica Gnawa e pranzo con una famiglia berbera, tempo libero tra le dune e seconda notte a Merzouga."
        },
        {
          "day": 4,
          "title": "Merzouga – Valle del Draa – Ouarzazate – Marrakech",
          "description": "Rientro per Rissani, Alnif e la Valle del Draa costellata di palme, sosta a Ouarzazate e arrivo a Marrakech in serata."
        }
      ],
      "included": standardIncludedIt(),
      "excluded": genericExcludedIt,
      "meetingPoint": "Marrakech"
    },
    {
      "slug": "5-days-kasbahs-and-sahara-tour-from-marrakech",
      "title": "Tour delle Kasbah e del Sahara di 5 Giorni da Marrakech",
      "departureCity": "Marrakech",
      "days": 5,
      "nights": 4,
      "summary": "Un anello di cinque giorni da Marrakech attraverso Ait Ben Haddou, Skoura e la Valle del Dadès fino a un campo a Merzouga, poi il ritorno per la Valle del Draa, gli studi cinematografici di Ouarzazate e la kasbah di Telouet.",
      "highlights": [
        "Ait Ben Haddou e il palmeto di Skoura",
        "La Gola di Todra e la Valle del Dadès",
        "I laboratori di fossili di Erfoud",
        "Trekking in cammello e notte in un campo nel deserto di Merzouga",
        "Il villaggio di Khamlia e un pranzo con una famiglia berbera",
        "Gli studi cinematografici di Ouarzazate",
        "La kasbah di Telouet e il passo del Tizi n'Tichka"
      ],
      "itinerary": [
        {
          "day": 1,
          "title": "Marrakech – Ait Ben Haddou – Skoura – Valle del Dadès",
          "description": "Attraversamento dell'Alto Atlante, visita di Ait Ben Haddou, passaggio per il palmeto di Skoura e proseguimento lungo la Strada delle Mille Kasbah fino alla Valle del Dadès."
        },
        {
          "day": 2,
          "title": "Valle del Dadès – Gola di Todra – Erfoud – Merzouga",
          "description": "Passeggiata nella Gola di Todra, visita di un laboratorio di fossili a Erfoud e arrivo a Merzouga per il trekking in cammello al tramonto e la notte in un campo nel deserto."
        },
        {
          "day": 3,
          "title": "Il Deserto di Merzouga",
          "description": "Visita al villaggio di Khamlia per la musica Gnawa e pranzo con una famiglia berbera, con tempo libero tra le dune e seconda notte a Merzouga."
        },
        {
          "day": 4,
          "title": "Merzouga – Rissani – Valle del Draa – Ouarzazate",
          "description": "Attraverso Rissani e la Valle del Draa fino a Ouarzazate, con tempo agli studi cinematografici prima del pernottamento."
        },
        {
          "day": 5,
          "title": "Ouarzazate – Telouet – Marrakech",
          "description": "Percorso panoramico fino alla kasbah di Telouet, poi il passo del Tizi n'Tichka fino a Marrakech, dove termina il tour."
        }
      ],
      "included": standardIncludedIt(),
      "excluded": genericExcludedIt,
      "meetingPoint": "Marrakech"
    },
];

export function getTourBySlugIt(slug: string): Tour | undefined {
  return toursIt.find((tour) => tour.slug === slug);
}

export function getFeaturedToursIt(limit = 6): Tour[] {
  const featured = toursIt.filter((tour) => tour.featured);
  return (featured.length ? featured : toursIt).slice(0, limit);
}

export function getRelatedToursIt(tour: Tour, limit = 3): Tour[] {
  const sameCity = toursIt.filter((t) => t.slug !== tour.slug && t.departureCity === tour.departureCity);
  if (sameCity.length >= limit) return sameCity.slice(0, limit);

  const similarDuration = toursIt.filter(
    (t) => t.slug !== tour.slug && !sameCity.includes(t) && Math.abs(t.days - tour.days) <= 1,
  );
  return [...sameCity, ...similarDuration].slice(0, limit);
}

export function getTourFaqsIt(tour: Tour): TourFaq[] {
  return [
    {
      question: `Quanto dura "${tour.title}"?`,
      answer: `Questo itinerario dura ${tour.days} giorni e ${tour.nights} notti, con partenza da ${cityLabel(tour.departureCity, "it")}.`,
    },
    {
      question: "È un tour privato o di gruppo?",
      answer:
        "È privato. Viaggerete sul vostro veicolo con un autista-guida dedicato, senza unirvi a un gruppo fisso di sconosciuti.",
    },
    {
      question: "L'itinerario può essere modificato?",
      answer:
        "Sì — date, ritmo e tappe possono essere personalizzati in base ai vostri interessi. Inviateci una richiesta e adatteremo questo percorso su misura per voi.",
    },
    {
      question: "Cosa è incluso in questo tour?",
      answer:
        tour.included.length > 3
          ? `${tour.included.slice(0, 3).join("; ")}, oltre a tutto il resto elencato nelle inclusioni complete qui sotto.`
          : `${tour.included.join("; ")}. L'elenco completo è nelle inclusioni qui sotto; scrivici se hai bisogno di una conferma.`,
    },
    {
      question: "Dove inizia e finisce il tour?",
      answer: tour.meetingPoint
        ? `Il ritiro avviene presso ${tour.meetingPoint}. Comunicateci i dettagli del volo o dell'hotel e confermeremo l'orario esatto dell'incontro.`
        : `Questo tour inizia a ${cityLabel(tour.departureCity, "it")} — comunicateci i dettagli del volo o dell'hotel e confermeremo il punto e l'orario esatti del ritiro.`,
    },
  ];
}

export const departureCitiesIt = Array.from(new Set(toursIt.map((tour) => tour.departureCity))).sort();

const destinationContentIt: Record<string, Pick<Destination, "tagline" | "intro" | "highlights">> = {
  Marrakech: {
    tagline: "La porta verso l'Alto Atlante e il Sahara",
    intro:
      "La medina murata di Marrakech e piazza Jemaa el-Fna ne fanno la città più visitata del Marocco, e la sua posizione appena a nord dell'Alto Atlante la rende il punto di partenza più comune per un tour nel deserto — la maggior parte dei percorsi raggiunge le prime dune entro un giorno e mezzo.",
    highlights: ["Jemaa el-Fna e i souk della medina", "Accesso rapido all'Alto Atlante via il passo di Tizi n'Tichka", "La scelta più ampia di voli e riad"],
  },
  Fes: {
    tagline: "La capitale imperiale marocchina dell'artigianato e della storia",
    intro:
      "Fes el Bali è una delle medine medievali meglio conservate del mondo arabo, e la sua posizione a nord del Medio Atlante ne fa un punto di partenza naturale per i percorsi che attraversano foreste di cedri e la Valle dello Ziz verso Merzouga.",
    highlights: ["Fes el Bali, una medina medievale senza auto", "Le foreste di cedri del Medio Atlante lungo il percorso verso il deserto", "Un inizio più tranquillo e tradizionale rispetto a Marrakech"],
  },
  Casablanca: {
    tagline: "La più grande città del Marocco e principale porta d'accesso internazionale",
    intro:
      "La maggior parte dei voli internazionali atterra a Casablanca, il che ne fa un punto di partenza pratico anche se la città stessa è più una capitale commerciale che una medina turistica. Le partenze da qui collegano tipicamente la Moschea Hassan II e Rabat a un circuito più lungo verso Fes, il deserto e Marrakech.",
    highlights: ["Il principale aeroporto internazionale del Marocco", "La Moschea Hassan II sull'Atlantico", "Più adatta a itinerari grand tour più lunghi"],
  },
  Tangier: {
    tagline: "La porta settentrionale del Marocco sullo Stretto di Gibilterra",
    intro:
      "Tangeri si trova dove il Mediterraneo incontra l'Atlantico, a breve distanza di traghetto dalla Spagna, il che la rende un punto di partenza naturale per i viaggiatori in arrivo dall'Europa — è anche la città di partenza più vicina alla medina blu di Chefchaouen.",
    highlights: ["Una breve traversata in traghetto dalla Spagna continentale", "La città di partenza più vicina a Chefchaouen", "Un percorso verso nord attraverso le montagne del Rif"],
  },
  Ouarzazate: {
    tagline: "La porta del deserto",
    intro:
      "Conosciuta localmente come la \"porta del deserto\", Ouarzazate si trova appena a sud dell'Alto Atlante sulla strada per Merzouga e Zagora, abbastanza vicina ad Aït Ben Haddou e agli Atlas Film Studios da poter includere entrambi nel primo giorno di un tour.",
    highlights: ["Uno dei percorsi più brevi verso le dune del Sahara", "Aït Ben Haddou e gli Atlas Film Studios nelle vicinanze", "Meno folla rispetto a Marrakech o Fes"],
  },
  Agadir: {
    tagline: "La città balneare atlantica del Marocco",
    intro:
      "Agadir è la principale città balneare del Marocco, ricostruita secondo una griglia moderna dopo il terremoto del 1960, e funziona bene come punto di partenza per i viaggiatori che desiderano qualche giorno sulla costa prima o dopo essersi diretti verso l'Anti-Atlante e il Sahara.",
    highlights: ["Spiagge atlantiche e un ritmo da città di villeggiatura", "Voli diretti da diverse città europee", "Un percorso attraverso l'Anti-Atlante verso il deserto"],
  },
  Errachidia: {
    tagline: "La porta tradizionale verso Merzouga",
    intro:
      "Errachidia si trova lungo la Valle dello Ziz, storicamente una delle principali vie d'accesso al Sahara, e rimane uno dei modi più rapidi per raggiungere Merzouga e le dune di Erg Chebbi — molti dei nostri tour del deserto più brevi partono da qui.",
    highlights: ["Il percorso più rapido verso Merzouga ed Erg Chebbi", "La Valle dello Ziz orlata di palme", "Ideale per brevi circuiti di 2-3 giorni nel deserto"],
  },
};

export const destinationsIt: Destination[] = departureCitiesIt
  .map((city) => {
    const cityTours = toursIt.filter((tour) => tour.departureCity === city);
    const hero = cityTours.find((tour) => tour.featured) ?? cityTours[0];
    const content = destinationContentIt[city] ?? {
      tagline: "Un punto di partenza privato per il vostro tour in Marocco",
      intro: `Ogni itinerario in partenza da ${cityLabel(city, "it")} è privato e può essere adattato alle vostre date e ai vostri interessi.`,
      highlights: [],
    };
    return {
      city,
      slug: city.toLowerCase().replace(/\s+/g, "-"),
      tourCount: cityTours.length,
      heroSlug: hero.slug,
      ...content,
    };
  })
  .sort((a, b) => b.tourCount - a.tourCount);

export function getDestinationBySlugIt(slug: string): Destination | undefined {
  return destinationsIt.find((destination) => destination.slug === slug);
}

export function getDestinationFaqsIt(destination: Destination): DestinationFaq[] {
  const lengths = toursIt.filter((t) => t.departureCity === destination.city).map((t) => t.days);
  const range = Math.min(...lengths) === Math.max(...lengths) ? `da ${lengths[0]}` : `da ${Math.min(...lengths)} a ${Math.max(...lengths)}`;
  return [
    {
      question: `Quanti tour partono da ${cityLabel(destination.city, "it")}?`,
      answer: `${destination.tourCount} ${destination.tourCount === 1 ? "itinerario privato parte" : "itinerari privati partono"} da ${cityLabel(destination.city, "it")} su questo sito, tutti ${range} giorni.`,
    },
    {
      question: `Quanto dista ${cityLabel(destination.city, "it")} dal Deserto del Sahara?`,
      answer:
        "Dipende dal percorso. Ogni itinerario da questa città ha un programma giorno per giorno nella pagina del tour, con le tappe tra la partenza e le dune; inviateci una richiesta e confermeremo i tempi di guida per le vostre date.",
    },
    {
      question: "Posso iniziare in una città e finire in un'altra?",
      answer:
        "Sì — molti dei nostri itinerari iniziano e finiscono in città diverse. Comunicateci i vostri punti di arrivo e partenza e organizzeremo il percorso di conseguenza.",
    },
  ];
}
