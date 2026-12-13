// =====================================================================
// I18N — traduzione interfaccia (IT/DE). I dati dell'archivio (aziende,
// prodotti, categorie, ingredienti) NON vengono tradotti: restano quelli
// originali inseriti da te.
// =====================================================================
let LANG = 'de';
const I18N = {
  it: {
    badge: "dati dal tuo archivio reale",
    title: "Ricerca aziende e prodotti per la gelateria",
    brandSub: "piattaforma indipendente, senza sponsorizzazioni",
    subtitle: "Scegli una categoria, poi confronta due prodotti — azienda, prodotto, caratteristiche e la tua valutazione, fianco a fianco.",
    gelatoinfoTagline: "GelatoInfo.app : il punto di accesso rapido al mondo della gelateria.",
    statAziendeLabel: "aziende",
    statProdottiLabel: "prodotti",
    statCategorieLabel: "categorie",
    statValutatiLabel: "già valutati da te",
    btnInstall: "📲 Installa come app",
    iosHint: 'Su iPhone/iPad: tocca l\'icona <strong>Condividi</strong> nel browser, poi <strong>"Aggiungi a Home"</strong> per installarla come app.',
    androidHint: 'Non vedi il bottone? Apri il menu <strong>⋮</strong> del browser e scegli <strong>"Installa app"</strong> o <strong>"Aggiungi a schermata Home"</strong>.',
    docTitle: "📄 Regole di igiene per la produzione di gelato",
    docHint: "Regole per la prevenzione dei batteri nella produzione di gelato artigianale — disponibile in italiano e in tedesco.",
    testimonialsTitle: "📬 Cosa ci scrivono i gelatieri",
    testimonialsQuote: "\"Facile da consultare, molto bello: finalmente un posto dove trovare tutto ciò che serve nel settore della gelateria artigianale. La richiesta di informazioni funziona davvero.\"",
    testimonialsNote: "Sono tanti i messaggi che riceviamo con complimenti e suggerimenti per migliorare il sito, oltre a richieste di chi vorrebbe scambiare un link con noi.",
    faqTitle: "❓ Domande frequenti",
    faq2Q: "Come posso confrontare due basi gelato di aziende diverse?",
    faq2A: "Nella sezione Confronta di questo sito puoi scegliere una categoria di prodotto e mettere a confronto un prodotto Base con due alternative (A e B): il sistema mostra affiancati azienda, caratteristiche tecniche e le tue valutazioni personali, così puoi vedere a colpo d'occhio le differenze reali tra i prodotti invece di affidarti solo alle schede commerciali.",
    faq5Q: "Qual è la differenza tra una base 50 e una base 100?",
    faq5A: "Il numero indica il dosaggio consigliato in grammi per litro di liquido. Una base 50 richiede più integrazione da parte del gelatiere (zuccheri, solidi del latte) e offre più controllo sulla ricetta finale; una base 100 è più strutturata e già bilanciata, quindi più semplice da usare ma con meno margine di personalizzazione.",
    faq6Q: "È possibile richiedere informazioni ai produttori tramite il sito?",
    faq6A: "Sì: nell'Archivio, accanto a ogni prodotto, trovi il tasto \"Richiedi informazioni\": si compila un modulo con i propri dati e la richiesta viene inoltrata direttamente all'azienda produttrice del prodotto selezionato.",
    faq7Q: "Il sito e gli strumenti di confronto sono gratuiti?",
    faq7A: "Sì, l'accesso al database, al confronto tra prodotti e agli strumenti di taratura è completamente gratuito e senza registrazione: il sito è pensato come una piattaforma indipendente e neutrale, che non vende materie prime ma mette a disposizione dati tecnici.",
    navConfronta: "⚖️ Confronta",
    navTaratura: "🧊 Taratura vetrina",
    navProvaRicetta: "🍓 Prova ricetta",
    navRicetteGelato: "🍨 Ricette gelato",
    navArchivio: "📚 Archivio",
    navDocumenti: "📄 Documenti",
    navChiSiamo: "👤 Chi sono",
    navTorteGelato: "🎂 Torte gelato",
    navGhiaccioli: "🍧 Ghiaccioli",
    torteGelatoTitle: "🎂 Torte gelato",
    torteGelatoText: "Negli anni ho realizzato tante torte gelato, tra decorazioni, forme e abbinamenti di gusti diversi. Qui trovi una piccola selezione dei miei lavori.",
    navAziende: "🏢 Aziende",
    aziendeTitle: "🏢 Aziende",
    aziendeText: "Le aziende produttrici di basi, paste e semilavorati presenti nell'archivio, con una breve scheda per ciascuna.",
    colFondazione: "Fondazione",
    colCategorie: "Categorie",
    colCertificazioni: "Certificazioni",
    colPresenzaDE: "Presenza in Germania",
    navNotizie: "📰 Notizie",
    navSpeciali: "🧪 Prodotti speciali",
    navFrutta: "🍓 Frutta surgelata",
    navAromi: "🌿 Aromi",
    navScatole: "📦 Scatole torte",
    navPackaging: "🥤 Packaging gelato",
    navIgiene: "🧼 Igiene e pulizia",
    featuredBadge: "⭐ In evidenza",
    navGrossisti: "🚚 Grossisti",
    navNewsletter: "📬 Newsletter",
    navMercatino: "🔄 Mercatino",
    archiveExpand: "⛶ Ingrandisci",
    archiveCollapse: "✕ Chiudi",
    homeTrust: "✔ Gratuito · ✔ Nessun prezzo · ✔ Nessuna vendita · ✔ Nessuna registrazione",
    catNote_vegane: "Basi senza ingredienti di origine animale, per gelati e sorbetti vegani.",
    catNote_senzalattosio: "Basi senza lattosio, per chi non può consumare latte e derivati.",
    catNote_basifrutta: "Basi per sorbetti e gelati alla frutta: danno struttura alla frutta o alla purea che si aggiunge.",
    catNote_baselatte: "Basi per gelati al latte e alla crema: in genere contengono già zuccheri, latte in polvere e stabilizzanti; si aggiungono acqua o latte e le paste.",
    catNote_neutri: "Preparati che stabilizzano e danno corpo al gelato senza aggiungere gusto: si usano con latte, zuccheri e paste o frutta.",
    catNote_addensanti: "Ingredienti che legano l'acqua e danno struttura e cremosità al gelato; si usano in piccole dosi.",
    catNote_paste: "Concentrati di gusto (nocciola, pistacchio, vaniglia e altri) da aggiungere alla base o alla miscela bianca.",
    catNote_variegati: "Salse e creme dense da inserire a strati nel gelato o da usare per guarnire.",
    catNote_cioccolato: "Cioccolato e cacao per i gusti al cioccolato, in polvere, scaglie o paste.",
    catNote_zuccheri: "Zuccheri e dolcificanti che regolano dolcezza, punto di congelamento e consistenza del gelato.",
    catNote_fibre: "Fibre solubili usate per dare corpo e ridurre gli zuccheri nelle ricette.",
    catNote_polveri: "Latte e panna in polvere: portano sostanza secca e grassi alla miscela.",
    catNote_frutta: "Frutta in purea o candita per sorbetti, gelati e decorazioni.",
    catNote_soft: "Miscele per gelato soft e frozen yogurt, da usare nelle macchine ad erogazione.",
    catNote_cremini: "Prodotti per preparare cremini e dolci gelato da banco.",
    catNote_proteine: "Prodotti ricchi di proteine per gelati proteici.",
    catNote_decorazioni: "Decorazioni per torte gelato e coppe.",
    catNote_yogurt: "Prodotti a base di yogurt o ricotta per gusti freschi.",
    catNote_coloranti: "Coloranti alimentari per dare colore a gelati, glasse e decorazioni.",
    gsKicker: "🍨 Campagna 2027",
    gsTitle: "Gelato sicuro per tutti",
    gsAlt: "Io mangio un gelato sicuro!",
    gsText: "Allergie e intolleranze non devono togliere il piacere del gelato. Cerca nell'archivio i prodotti senza glutine o senza lattosio e, se hai una gelateria, scarica il manifesto da appendere in vetrina: invita i clienti a chiedere.",
    gsBtnGlutine: "🌾 Prodotti senza glutine",
    gsBtnLattosio: "🥛 Prodotti senza lattosio",
    gsBtnPoster: "⬇️ Scarica il manifesto",
    gsNote: "L'informazione sugli allergeni resta obbligatoria per legge: il manifesto è un invito a chiedere, non una garanzia. I dati dell'archivio vanno verificati con il produttore.",
    navGuida: "🎓 Guida",
    navScelte: "🧭 Come scegliere",
    navCalc: "🧮 Calcolatore ricetta",
    navIoGelato: "🍨 Io sono il gelato",
    hdrVet: "🧊 Vetrina / Ricette",
    hdrTec: "⚙️ Tecnologia",
    hdrMap: "🗺️ Gelaterie / Mappa",
    hdrNina: "🎬 Storie di Nina",
    navLavoro: "💼 Lavoro",
    navApp: "📲 Le app",
    notizieTitle: "📰 Notizie",
    notizieText: "Presto qui troverai notizie e aggiornamenti dal mondo del gelato artigianale. Torna a trovarci!",
    btnShowExtraTools: "🧰 Mostra taratura vetrina, postazioni e documenti",
    btnHideExtraTools: "🧰 Nascondi taratura vetrina, postazioni e documenti",
    chiSiamoTitle: "👤 Chi sono",
    chiSiamoText: "Mi chiamo Marco e la mia storia nel gelato artigianale inizia nel 1995, in laboratorio. Ho imparato il mestiere sul campo, seguendo la produzione in diverse gelaterie — anche tra le più importanti — e nei primi anni ho avuto la fortuna di partecipare a corsi pratici organizzati direttamente da più aziende del settore, il che mi ha permesso di conoscere da vicino prodotti, basi e semilavorati di produttori diversi, confrontandoli sul campo e non solo sulla carta. Negli anni ho maturato esperienza anche nella produzione di torte gelato, e più avanti mi sono specializzato nella preparazione di gelati senza lattosio e vegani, un ambito che richiede una conoscenza tecnica specifica degli ingredienti.",
    chiSiamoText2: "Tre anni fa una disfunzione del sistema nervoso mi ha portato in carrozzina, e da allora non riesco più a lavorare in laboratorio a pieno regime. Ho deciso però di non lasciare che quell'esperienza andasse persa: gelateriaingredienti.com nasce per mettere a disposizione di chi lavora nel settore — gelatieri, laboratori, chiunque debba scegliere tra le tante basi e paste oggi sul mercato — la conoscenza pratica che ho accumulato in quasi trent'anni, confrontando davvero i prodotti di aziende diverse invece di limitarmi a elencarli.",
    chiSiamoCaption: "Marco Lestan al mantecatore, in laboratorio.",
    step1Title: "Scegli la categoria da confrontare",
    categoriaProdotto: "Categoria prodotto",
    step2Title: "Scegli i due prodotti da confrontare",
    colBase: "Base (riferimento)",
    colA: "Opzione A",
    colB: "Opzione B",
    labelAzienda: "Azienda",
    labelProdotto: "Prodotto",
    labelCercaProdotto: "Cerca azienda o prodotto",
    pickerSearchPh: "Es. Leagel, Base Neutra…",
    pickerNonTrovato: "Nessun prodotto trovato con questo nome in questa categoria — scegli un suggerimento dall'elenco.",
    btnConfronta: "⚖️ Confronta",
    pickerHintDefault: 'Scrivi il nome dell\'azienda o del prodotto in ciascun campo e scegli dai suggerimenti, poi premi "Confronta".',
    step3Title: "Confronto",
    step3Hint: 'Le righe <strong>Valutazione qualità</strong> e <strong>Note personali</strong> sono le uniche da compilare tu (tutto il resto viene da ricerca web pubblica, come nel tuo file originale) — scrivile qui durante il confronto: si salvano subito nell\'archivio sotto. Ricordati di <strong>esportare</strong> per non perderle.',
    archiveTitle: "📚 Archivio prodotti",
    cerca: "Cerca",
    cercaPh: "Azienda, prodotto, dettagli…",
    filtraCategoria: "Filtra categoria",
    tutte: "Tutte",
    solo: "Solo",
    tutti: "Tutti",
    giaValutati: "Già valutati",
    daValutare: "Da valutare",
    azzeraFiltri: "Azzera filtri",
    extraFiltersTitle: "🔎 Filtri ingredienti (extra)",
    cercaBtn: "🔍 Cerca",
    archiveEmptyHintExtra: "Nessun prodotto corrisponde a questa combinazione di filtri ingredienti. <a id=\"linkAzzeraExtra\">Azzera i filtri extra</a> e riprova.",
    extraFiltersNote: "Un prodotto senza spunta non significa che l'ingrediente sia confermato assente/presente — significa solo che non è stato ancora verificato.",
    colAttributiExtra: "Attributi",
    attr_glutine: "Senza glutine",
    attr_lattosio: "Senza lattosio",
    attr_carragenina: "Senza carragenina",
    attr_proteine_evolute: "Con proteine evolute",
    attr_grassi_animali: "Con grassi animali",
    attr_grassi_vegetali: "Con grassi vegetali",
    attr_panna_spray: "Con panna spray",
    attr_inulina: "Con inulina",
    attr_fibre: "Con fibre",
    attr_addensanti: "Con addensanti",
    attr_emulsionanti: "Con emulsionanti",
    attr_fruttosio: "Con fruttosio",
    addProductSummary: "➕ Aggiungi un prodotto all'archivio",
    aziendaReq: "Azienda *",
    categoriaReq: "Categoria *",
    prodottoReq: "Prodotto (nome/linea) *",
    campoLabel: "Campo",
    valutazioneQualita: "Valutazione qualità (1-5)",
    nonAncoraValutato: "— non ancora valutato —",
    fonteFacoltativo: "Fonte (link, facoltativo)",
    notePersonali: "Note personali",
    notePh: "Note di test diretto, contatti, condizioni di fornitura…",
    aggiungiAllArchivio: "Aggiungi all'archivio",
    taraturaTitle: "🧊 Taratura ricetta (vetrina)",
    taraturaIntro: 'Nata dal vecchio <a class="source-link" href="https://bilanciamentovetrina.com/" target="_blank" rel="noopener">bilanciamentovetrina.com</a> (oggi dedicato alla vetrina gelato): posizione/meteo → temperatura vetrina → ricetta con ingredienti → calcolo PAC/POD. I coefficienti degli zuccheri sotto sono presi da fonti pubbliche di gelato-scienza (vedi note in fondo); i valori di correzione per temperatura e la curva PAC/vetrina sono <strong>di partenza, da tarare con le tue prove dirette</strong> — esattamente come il foglio "da compilare" del sito originale.',
    tarStepA: "Posizione &amp; temperatura esterna",
    btnGeo: "📍 Rileva posizione e meteo",
    geoStatusDefault: "Usa il GPS del dispositivo + Open-Meteo (gratuito) per leggere la temperatura esterna attuale. In alternativa inseriscila a mano qui sotto.",
    tempEsterna: "Temperatura esterna (°C)",
    posizioneRilevata: "Posizione rilevata",
    tarStepB: "Vetrina &amp; tipo di prodotto",
    tempVetrinaAttuale: "Temperatura vetrina attuale (°C)",
    tipoProdotto: "Tipo prodotto",
    tipoCrema: "Gelato alla crema (target PAC 25–27, POD ~17)",
    tipoSorbetto: "Sorbetto alla frutta (target PAC 29–31, POD 28–35)",
    labelCrema: "Gelato alla crema",
    labelSorbetto: "Sorbetto alla frutta",
    tarStepC: "Ricetta &amp; ingredienti",
    nomeRicetta: "Nome ricetta/gusto (facoltativo)",
    colIngrediente: "Ingrediente",
    colGrammi: "Grammi",
    colPctTotale: "% sul totale",
    colPacCoeff: "PAC (coeff.)",
    colPodCoeff: "POD (coeff.)",
    ricettaCustomPh: "…oppure nome ingrediente personalizzato",
    btnAddIngrediente: "➕ Aggiungi riga",
    ricettaHint: "Scegli uno zucchero (PAC/POD da fonti pubbliche citate in fondo), un ingrediente base come acqua/latte/panna/yogurt/ricotta (PAC/POD stimati, da ricalibrare), un frutto specifico (PAC/POD stimati dal contenuto di zuccheri tipico), oppure una base/pasta/frutta già presente nel tuo archivio (azienda + prodotto, PAC/POD non tracciati lì quindi partono da 0), oppure scrivi un nome personalizzato. In ogni caso puoi sempre correggere PAC e POD a mano nella tabella qui sotto.",
    tarStepD: "Risultato bilanciamento",
    btnAssegnaPostazione: "📦 Assegna a mantecatore/vetrina",
    assegnaHint: "Manda gusto, PAC e temperatura vetrina qui sopra alla gestione mantecatori/vetrine, qui sotto.",
    curvaSummary: "📈 La tua curva di calibrazione PAC / temperatura vetrina (da costruire con le prove dirette)",
    curvaIntro: "Ogni volta che verifichi sul campo che una certa ricetta (con un certo PAC) tiene bene a una certa temperatura di vetrina, aggiungi una riga qui: nel tempo costruisci la TUA curva reale, più affidabile di qualsiasi valore standard da internet.",
    colTempVetrina: "Temp. vetrina (°C)",
    colPacTiene: "PAC che tiene bene",
    colNote: "Note",
    curvaTempPh: "Temp. vetrina °C",
    curvaNotePh: "Note (facoltativo)",
    btnAddCurva: "➕ Aggiungi punto",
    btnEsportaTaratura: "⬇️ Esporta ricetta + curva (JSON)",
    btnImporta: "⬆️ Importa (JSON)",
    postazioniTitle: "🧭 Gestione mantecatori &amp; vetrine",
    postazioniIntro: 'Nata dal vecchio <a class="source-link" href="https://bilanciamentovetrina.com/" target="_blank" rel="noopener">bilanciamentovetrina.com</a> (oggi dedicato alla vetrina gelato): un colpo d\'occhio su cosa c\'è in ogni mantecatore/vetrina in questo momento — gusto, PAC, temperatura e stato. È un registro manuale (tu aggiorni i dati), non un collegamento diretto alle macchine.',
    nuovaPostazione: "➕ Nuova postazione",
    nomePostazione: "Nome postazione *",
    tipo: "Tipo",
    mantecatore: "Mantecatore",
    vetrina: "Vetrina",
    gustoRicetta: "Gusto/ricetta",
    temperaturaC: "Temperatura (°C)",
    stato: "Stato",
    stMantecazione: "In mantecazione",
    stVetrina: "In vetrina / pronto",
    stRifornire: "Da rifornire",
    stEsaurito: "Esaurito",
    facoltativo: "Facoltativo",
    btnAddPostazione: "➕ Aggiungi postazione",
    postazioniAttive: "📋 Postazioni attive",
    colNome: "Nome",
    colTempC: "Temp (°C)",
    colAggiornato: "Aggiornato",
    btnEsportaPostazioni: "⬇️ Esporta postazioni (JSON)",
    newsletterTitle: "📬 Newsletter",
    newsletterText: "Iscriviti per ricevere aggiornamenti su nuovi prodotti, fornitori e novità del settore gelato artigianale.",
    contatti: "✉️ Contatti:",
    instagramLink: "📷 Seguici su Instagram",
    facebookLink: "📘 Seguici su Facebook",
    updatesLink: "📬 Ricevi aggiornamenti",
    magazineLink: "📖 Rivista di settore: Gelato Artigianale",
    navRivista: "📖 Rivista Gelato Artigianale",
    vetrinaSiteLink: "🍦 Vetrina gelato: igiene, sistemazione e allergeni — bilanciamentovetrina.com",
    mapSiteLink: "🗺️ Mappa delle gelaterie in Germania e Austria, con accessibilità in carrozzina — rollmatemobil.com",
    equipmentSiteLink: "🧊 Confronto attrezzature gelateria — gelateriaattrezzature.com",
    equipmentSiteBadge: "(sito in costruzione)",
    sisterDeSiteLink: "🇩🇪 Eissorten-Zutatenvergleich (Deutsch) — eisdieleinfo.com",
    legalStrong: '© <span id="copyYear"></span> Tutti i diritti riservati.',
    legalText: "Contenuti conformi alla normativa europea vigente (incl. Regolamento UE 2016/679 – GDPR). Il presente portale ha finalità esclusivamente informativa e consultiva: non è consentito alcun uso commerciale, riproduzione, distribuzione o sfruttamento dei contenuti senza autorizzazione scritta del titolare.",
    disclaimerText: "Il portale riunisce in un’unica ricerca ciò di cui la gelateria ha bisogno, con link diretti alle aziende produttrici. Avviso: i dati contenuti in questo portale sono riportati solo a scopo di conoscenza. Il confronto è puramente teorico e si basa sui dati rilasciati dalle aziende o disponibili sul web. Non sono indicati costi né altri parametri economici.",
    // stringhe generate via JS
    selectPlaceholder: "— seleziona —",
    selectAziendaPrima: "— seleziona prima l'azienda —",
    pickerHintIncomplete: "Scegli un prodotto valido (dai suggerimenti) per entrambe le colonne (Base e A) prima di confrontare.",
    pickerHintDone: 'Confronto generato. Cambia una selezione qualsiasi e premi di nuovo "Confronta" per aggiornarlo.',
    caratteristica: "Caratteristica",
    rowAzienda: "Azienda",
    rowProdotto: "Prodotto",
    rowFonte: "Fonte",
    rowCittaPaese: "Città / Paese azienda",
    rowFondazione: "Fondazione / Gruppo",
    rowCertificazioni: "Certificazioni note",
    rowRilevanzaDE: "Rilevanza mercato DE",
    rowPosizionamento: "Posizionamento / USP",
    rowValutazioneQualita: "Valutazione qualità (1-5)",
    rowNotePersonali: "Note personali",
    emptyVal: "n.d. — da completare",
    sourceLink: "🔗 apri fonte",
    nonValutato: "— non valutato —",
    daValutareStar: "da valutare",
    toastValutazioneSalvata: "Valutazione salvata ✓ (ricordati di esportare)",
    toastNotaSalvata: "Nota salvata ✓ (ricordati di esportare)",
    colCategoria: "Categoria",
    colValutazione: "Valutazione",
    colDettagli: "Dettagli",
    doppioClicSito: "Apri il sito ufficiale dell'azienda",
    videoAziendale: "▶ Guarda il video dell'azienda (social)",
    btnJoinUs: "🤝 Unisciti a noi",
    joinTitle: "🤝 Unisciti a noi",
    joinSubtitle: "Sei un'azienda produttrice o un grossista? Inserisci i tuoi prodotti nel portale — è gratuito e richiede due minuti.",
    joinLabelAzienda: "Nome azienda *",
    joinLabelEmail: "Email di contatto *",
    joinLabelTipo: "Siete",
    joinTipoAzienda: "Azienda produttrice",
    joinTipoGrossista: "Grossista o distributore",
    joinTipoAltro: "Altro",
    joinLabelMessaggio: "Messaggio (facoltativo)",
    joinMessaggioPh: "Prodotti che vorreste inserire, schede tecniche disponibili…",
    joinSubmit: "Invia richiesta",
    joinSubmitting: "Invio in corso…",
    toastJoinSuccess: "Grazie! Ti risponderemo al più presto.",
    toastJoinError: "Problema nell'invio. Scrivici direttamente a marcolestan@gelateriaingredienti.com",
    feedbackLink: "💬 Lascia un feedback",
    feedbackTitle: "💬 Lascia un feedback",
    feedbackSubtitle: "Cosa ne pensi del portale? Segnalaci un problema, un'idea o semplicemente dicci cosa ti piace — ci aiuta a migliorare.",
    feedbackLabelNome: "Nome (facoltativo)",
    feedbackLabelAzienda: "Azienda / gelateria (facoltativo)",
    feedbackLabelEmail: "Email (facoltativa, se vuoi una risposta)",
    feedbackLabelMessaggio: "Il tuo feedback *",
    feedbackMessaggioPh: "Cosa funziona bene, cosa migliorare, idee…",
    feedbackSubmit: "Invia feedback",
    feedbackSubmitting: "Invio in corso…",
    toastFeedbackSuccess: "Grazie mille per il tuo feedback!",
    toastFeedbackError: "Problema nell'invio. Scrivici direttamente a marcolestan@gelateriaingredienti.com",
    colCampione: "Info",
    colClick: "Click",
    btnRichiediCampione: "Richiedi informazioni",
    sampleTitle: "ℹ️ Richiedi informazioni",
    sampleSubtitle: "Compila i tuoi dati: giriamo la richiesta all'azienda produttrice del prodotto scelto.",
    sampleLabelGelateria: "Nome gelateria *",
    sampleLabelEmail: "Email di contatto *",
    sampleLabelTelefono: "Telefono (facoltativo)",
    sampleLabelNote: "Note (facoltativo)",
    sampleNotePh: "Dettagli della richiesta, quantità di interesse…",
    samplePrivacyLabel: "Ho letto e accetto l'<a href=\"#\" class=\"privacy-link\">informativa privacy</a> (obbligatorio) *",
    sampleSubmit: "Invia richiesta",
    sampleSubmitting: "Invio in corso…",
    toastSampleSuccess: "Richiesta inviata! Ti contatteremo appena possibile.",
    toastSampleError: "Problema nell'invio. Scrivici direttamente a marcolestan@gelateriaingredienti.com",
    colValutazionePubblica: "Valutazione pubblica",
    btnLasciaValutazione: "Lascia una valutazione",
    ratingTitle: "⭐ Lascia una valutazione pubblica",
    ratingSubtitle: "La tua valutazione aiuta altri gelatieri a scegliere questo prodotto. Arriva direttamente a noi, la pubblichiamo noi.",
    ratingLabelStelle: "La tua valutazione *",
    ratingLabelGelateria: "Nome gelateria *",
    ratingLabelEmail: "Email di contatto *",
    ratingLabelNote: "Commento (facoltativo)",
    ratingNotePh: "Cosa ti è piaciuto o cosa cambieresti…",
    ratingPrivacyLabel: "Ho letto e accetto l'<a href=\"#\" class=\"privacy-link\">informativa privacy</a> (obbligatorio) *",
    ratingSubmit: "Invia valutazione",
    ratingSubmitting: "Invio in corso…",
    ratingStelleRequired: "Seleziona da 1 a 5 stelle prima di inviare.",
    toastRatingSuccess: "Grazie! Valutazione inviata.",
    toastRatingError: "Problema nell'invio. Scrivici direttamente a marcolestan@gelateriaingredienti.com",
    cookieBannerText: "Usiamo Google Analytics e Microsoft Clarity per capire come viene usato il portale (dati anonimi e aggregati). Puoi accettare o rifiutare — consulta la <a href=\"#\" class=\"privacy-link\">informativa privacy</a>.",
    cookieAccept: "Accetta",
    cookieReject: "Rifiuta",
    joinPrivacyLabel: "Ho letto e accetto l'<a href=\"#\" class=\"privacy-link\">informativa privacy</a> (obbligatorio) *",
    footerPrivacyLink: "Informativa privacy",
    privacyTitle: "🔒 Informativa sulla privacy",
    privacyBody: "<p><strong>Titolare del trattamento:</strong> Marco Lestan, contattabile all'indirizzo <a href=\"mailto:marcolestan@gelateriaingredienti.com\">marcolestan@gelateriaingredienti.com</a>.</p><p><strong>Dati raccolti:</strong> nome dell'azienda, indirizzo email di contatto, tipo di attività e messaggio facoltativo, inseriti volontariamente tramite il modulo \"Unisciti a noi\".</p><p><strong>Richiesta informazioni:</strong> se utilizzate il modulo \"Richiedi informazioni\" su un prodotto, raccogliamo nome della gelateria, email di contatto, telefono e note facoltative (es. dettagli della richiesta), insieme al prodotto e all'azienda produttrice selezionati. Questi dati vengono comunicati all'azienda produttrice indicata, al solo scopo di gestire la richiesta di informazioni.</p><p><strong>Feedback:</strong> se utilizzate il modulo \"Lascia un feedback\", raccogliamo il messaggio inserito e, solo se li fornite volontariamente, nome, azienda/gelateria ed email di contatto.</p><p><strong>Finalità:</strong> rispondere alla richiesta di inserimento dei prodotti nel portale e gestire le comunicazioni necessarie a tale scopo.</p><p><strong>Base giuridica:</strong> esecuzione di misure precontrattuali richieste dall'interessato (art. 6, par. 1, lett. b, GDPR), attivate volontariamente con l'invio del modulo.</p><p><strong>Destinatari e trasferimento dei dati:</strong> il modulo è gestito tecnicamente tramite Netlify, Inc., fornitore del servizio di hosting del sito, che agisce come responsabile del trattamento. Il trattamento può avvenire anche su server situati negli Stati Uniti, nel rispetto delle clausole contrattuali standard approvate dalla Commissione Europea. I dati non vengono ceduti a terzi per finalità commerciali o di marketing.</p><p><strong>Conservazione:</strong> i dati sono conservati per il tempo necessario a gestire la richiesta e l'eventuale rapporto successivo con la vostra azienda.</p><p><strong>Diritti dell'interessato:</strong> potete richiedere in ogni momento accesso, rettifica, cancellazione o limitazione del trattamento dei vostri dati scrivendo all'indirizzo sopra indicato, e avete diritto di proporre reclamo al Garante per la protezione dei dati personali.</p><p><strong>Cookie di analisi (Google Analytics e Microsoft Clarity):</strong> se date il consenso tramite il banner dei cookie, il portale utilizza Google Analytics e Microsoft Clarity per raccogliere statistiche anonime e aggregate sulla navigazione (pagine visitate, provenienza del traffico, durata delle visite, mappe di calore e registrazioni anonime delle sessioni), al fine di migliorare il servizio. Questi dati sono trattati da Google Ireland Limited e da Microsoft Ireland Operations Limited, anche su server negli Stati Uniti, nel rispetto delle clausole contrattuali standard approvate dalla Commissione Europea. Potete revocare il consenso in qualsiasi momento tramite le impostazioni del browser o cancellando i cookie; se rifiutate o revocate il consenso, il portale continua a funzionare normalmente senza alcuna limitazione.</p>",
    archiveVoci: "voci",
    archiveDi: "di",
    archiveTotali: "totali",
    archiveMostrate400: "— mostrate le prime 5000, affina la ricerca",
    toastProdottoAggiunto: "Prodotto aggiunto all'archivio ✓",
    optZuccheri: "Zuccheri (PAC/POD già compilati)",
    optAcqua: "Acqua (per ogni tipo di ricetta)",
    optIngredientiBase: "Ingredienti base crema (latte, panna…)",
    optFrutta: "Frutta (PAC/POD stimati dal contenuto zuccheri)",
    optArchivioCat: "(dal tuo archivio — PAC/POD da inserire tu)",
    optStimaRicalibrare: "stima da ricalibrare",
    selectIngredientePh: "— scegli un ingrediente —",
    ricettaEmpty: "Nessun ingrediente ancora — aggiungine uno qui sopra.",
    toastProdottoNonTrovato: "Prodotto non trovato nell'archivio — riprova.",
    toastScegliIngrediente: "Scegli un ingrediente dall'elenco o scrivi un nome personalizzato.",
    pesoTotaleRicetta: "Peso totale ricetta",
    pacAssolutoCalcolato: "PAC assoluto calcolato",
    podAssolutoCalcolato: "POD assoluto calcolato",
    vetrinaImpostata: "Vetrina impostata",
    targetPrefix: "target",
    correttoSuffix: "corretto",
    soloInformativo: "solo a titolo informativo/di log",
    provaRicettaTitle: "🍓 Prova una tua ricetta (sorbetto alla frutta)",
    provaRicettaIntro: "Calcolatore di bilanciamento per sorbetti alla frutta — indipendente dalla temperatura vetrina qui sotto. Inserisci Frutta e Saccarosio: Destrosio e Acqua si calcolano da soli per centrare il Target PAC. Puoi scegliere tra Neutro frutta (stabilizzante, dose fissa ~5 g/kg, senza zuccheri) oppure Base frutta (pasta zuccherina, dose tipica 50-100 g/kg secondo il prodotto): con la Base i valori PAC/POD non sono più 0 e vanno inseriti dalla scheda tecnica del tuo prodotto — una dose troppo alta rende il gelato opaco e poco vendibile, resta nel range dichiarato dal produttore. Il POD che risulta è comunque una conseguenza della ricetta, non sempre centrabile insieme al PAC.",
    prTotale: "Totale ricetta (g)",
    prFruttaScelta: "Frutta scelta",
    prFruttaG: "Frutta (g)",
    prSaccarosio: "Saccarosio (g)",
    prGlucosio: "Glucosio DE32 (g) — facoltativo",
    prInulina: "Inulina (g) — facoltativo",
    prTipoSupporto: "Prodotto di supporto",
    prTipoNeutro: "Neutro frutta (stabilizzante, ~5 g/kg)",
    prTipoBase: "Base frutta (pasta zuccherina, 50-100 g/kg)",
    prDoseNeutro: "Dose neutro frutta (g per kg di miscela)",
    prDoseBase: "Dose base frutta (g per kg di miscela)",
    prDose50: "50 g/kg",
    prDose100: "100 g/kg",
    prBasePac: "PAC base frutta (per 100g)",
    prBasePod: "POD base frutta (per 100g)",
    prTargetPac: "Target PAC (%)",
    prHint: "I valori PAC/POD usati sono gli stessi della taratura vetrina qui sotto — se il tuo frutto non è elencato, i coefficienti restano a 0 (approssimazione grezza): usa un rifrattometro per un valore reale.",
    prBaseHint: "30/55 sono valori di esempio: sostituiscili con il PAC/POD dichiarati nella scheda tecnica della tua base frutta. La dose (50 o 100 g/kg) dipende dalla concentrazione del prodotto — verifica sempre l'etichetta: una dose troppo alta rispetto a quella dichiarata rende il gelato opaco e invendibile.",
    prResDestrosio: "Destrosio calcolato (g)",
    prResAcqua: "Acqua calcolata (g)",
    prResNeutro: "Neutro frutta (g)",
    prResBase: "Base frutta (g)",
    prResPac: "PAC assoluto ottenuto (%)",
    prResPod: "POD assoluto ottenuto (%)",
    prResPodNote: "conseguenza della ricetta, non impostabile a piacere",
    prResBrix: "Brix stimato (°Bx)",
    prResBrixNote: "stima approssimativa — per il valore reale usa un rifrattometro",
    prPodOk: "✅ dentro il range consigliato per il sorbetto alla frutta (28–35)",
    prPodOut: "⚠️ fuori dal range consigliato (28–35) — prova ad aumentare il Saccarosio (farà scendere il Destrosio necessario) o cambia frutta",
    prFeasibleWarn: "⚠️ Attenzione: quantità negativa — riduci frutta/saccarosio/glucosio/inulina oppure aumenta il totale ricetta",
    rcTitle: "🎯 Ottimizziamo la tua ricetta gratis",
    ctaOptimizeFree: "🎯 Ottimizza gratis la tua ricetta",
    rcIntro: "Scrivici quale base usi (marca e tipo) e ti aiutiamo a ottimizzare la ricetta per il tuo prodotto — senza nessun costo. Se vuoi, indicaci anche quali altri ingredienti usi: ci aiuta a darti un consiglio più preciso, ma non è obbligatorio — per noi conta soprattutto sapere la base.",
    rcAltText: "Puoi anche inviarci solo i dati della base o del neutro che usi: ti suggeriamo noi una ricetta completa.",
    rcLabelBase: "Marca e tipo di base *",
    rcBasePh: "Es. Aromitalia DBF Master 50 classic tuttovegetale C/F",
    rcLabelEmail: "Email di contatto *",
    rcLabelNome: "Nome (facoltativo)",
    rcIngredientiLabel: "Quali di questi usi? (facoltativo — il resto è indifferente)",
    rcIngDestrosio: "Destrosio",
    rcIngGlucosio: "Glucosio",
    rcIngZuccheroInvertito: "Zucchero invertito",
    rcIngMaltodestrine: "Maltodestrine",
    rcIngEmulsionanti: "Emulsionanti",
    rcIngFruttosio: "Fruttosio",
    rcIngLatte: "Latte fresco pastorizzato o latte intero",
    rcIngLatteGrassoPolvere: "Latte grasso in polvere",
    rcIngLatteMagroPolvere: "Latte magro in polvere",
    rcIngPannaSpray: "Panna spray in polvere (aggiustatore di cremosità)",
    rcLabelNote: "Note aggiuntive (facoltativo)",
    rcNotePh: "Altri dettagli utili sulla tua ricetta o produzione…",
    rcPrivacyLabel: "Ho letto e accetto l'<a href=\"#\" class=\"privacy-link\">informativa privacy</a> (obbligatorio) *",
    rcSubmit: "Invia richiesta",
    rcSubmitting: "Invio in corso…",
    rcOrEmail: "Preferisci scriverci direttamente? Scrivici a <a href=\"mailto:marcolestan@gelateriaingredienti.com\">marcolestan@gelateriaingredienti.com</a>.",
    rcOrCalc: "Vuoi comunque provare tu stesso il calcolatore di bilanciamento sorbetti? <a href=\"/calcolatore-ricetta-sorbetto\">Aprilo in una pagina dedicata →</a>",
    rcLanding: "Come funziona il calcolatore, cosa è gratuito e domande frequenti: <a href=\"/ricetta-gelato-calcolatore.html\">leggi la pagina dedicata →</a>",
    rcPro: "Ricette professionali in grammi per 1 kg (fiordilatte, sorbetto al limone): <a href=\"/ricetta-gelato-professionale.html\">vedi le ricette →</a>",
    toastRicettaCtaSuccess: "Richiesta inviata! Ti risponderemo appena possibile con i consigli per la tua ricetta.",
    toastRicettaCtaError: "Invio non riuscito. Riprova o scrivici direttamente via email.",
    verdictOk: "✓ Nel target",
    verdictNessunIngrediente: "Aggiungi ingredienti alla ricetta per vedere il risultato.",
    verdictPacBassoPre: "⚠ PAC basso: rischia di risultare troppo duro/ghiacciato in vetrina (mancano",
    verdictPacBassoPost: "punti dal minimo)",
    verdictPacAltoPre: "⚠ PAC alto: rischia di risultare troppo morbido/sciolto (",
    verdictPacAltoPost: "punti sopra il massimo)",
    correzioneNotePre: "per",
    correzioneNotePost: "°C sopra i 20°C (fattore",
    correzioneNoteEnd: "/°C, da tarare)",
    geoNotSupported: "Geolocalizzazione non supportata da questo browser — inserisci la temperatura a mano.",
    geoInProgress: "Rilevamento posizione in corso…",
    geoTempRilevataPre: "Temperatura esterna rilevata:",
    geoTempRilevataPost: "°C (Open-Meteo, ora attuale).",
    geoMeteoError: "Non sono riuscito a leggere il meteo — inserisci la temperatura a mano.",
    geoFetchError: "Errore nel recupero meteo (connessione?) — inserisci la temperatura a mano.",
    geoPermessoNegato: "Permesso di posizione negato — inserisci la temperatura a mano.",
    curvaEmpty: "Nessun punto ancora registrato.",
    toastInserisciTempPac: "Inserisci temperatura vetrina e PAC.",
    toastPuntoAggiunto: "Punto aggiunto alla tua curva ✓",
    toastRicettaEsportata: "Ricetta e curva esportate ✓",
    toastTaraturaImportata: "Taratura importata ✓",
    toastErroreFile: "Errore nel file importato:",
    cruscottoEmpty: "Nessuna postazione ancora registrata — aggiungine una qui sotto.",
    postazioniEmpty: "Nessuna postazione ancora registrata.",
    toastInserisciNomePostazione: 'Inserisci il nome della postazione (es. "Mantecatore 1").',
    toastPostazioneAggiunta: "Postazione aggiunta ✓",
    ricettaSenzaNome: "Ricetta senza nome",
    toastDatiPrecompilati: "Dati precompilati qui sotto — scrivi il nome della postazione e conferma ✓",
    toastPostazioniEsportate: "Postazioni esportate ✓",
    toastPostazioniImportate: "Postazioni importate ✓",
    toastAppInstallata: "App installata ✓",
    localeCode: "it-IT",
  },
  de: {
    badge: "Daten aus deinem echten Archiv",
    title: "Suche nach Unternehmen und Produkten für die Eisdiele",
    brandSub: "unabhängige Plattform, ohne Sponsoring",
    subtitle: "Wähle eine Kategorie und vergleiche dann zwei Produkte — Firma, Produkt, Eigenschaften und deine Bewertung, Seite an Seite.",
    gelatoinfoTagline: "GelatoInfo.app: der schnelle Zugang zur Welt der Eisdiele.",
    statAziendeLabel: "Firmen",
    statProdottiLabel: "Produkte",
    statCategorieLabel: "Kategorien",
    statValutatiLabel: "von dir bereits bewertet",
    btnInstall: "📲 Als App installieren",
    iosHint: 'Auf iPhone/iPad: Tippe im Browser auf das Symbol <strong>Teilen</strong>, dann auf <strong>"Zum Home-Bildschirm"</strong>, um sie als App zu installieren.',
    androidHint: 'Siehst du den Button nicht? Öffne das Menü <strong>⋮</strong> des Browsers und wähle <strong>"App installieren"</strong> oder <strong>"Zum Startbildschirm hinzufügen"</strong>.',
    docTitle: "📄 Hygieneregeln für die Speiseeisherstellung",
    docHint: "Regeln zur Vermeidung von Bakterien bei der handwerklichen Speiseeisherstellung — verfügbar auf Italienisch und Deutsch.",
    testimonialsTitle: "📬 Was uns Eisdielen-Betreiber schreiben",
    testimonialsQuote: "„Einfach zu bedienen, wirklich schön gemacht — endlich ein Ort, an dem man alles findet, was man in der Eisdielen-Branche braucht. Die Informationsanfrage funktioniert wirklich.\"",
    testimonialsNote: "Wir erhalten viele Nachrichten mit Lob und Verbesserungsvorschlägen, außerdem Anfragen von Seiten, die gerne einen Link-Austausch mit uns hätten.",
    faqTitle: "❓ Häufig gestellte Fragen",
    faq2Q: "Wie kann ich zwei Eisbasen unterschiedlicher Hersteller vergleichen?",
    faq2A: "Im Bereich Vergleichen dieser Website können Sie eine Produktkategorie wählen und ein Basisprodukt mit zwei Alternativen (A und B) vergleichen: Das System zeigt Hersteller, technische Eigenschaften und Ihre persönlichen Bewertungen nebeneinander an, sodass Sie die tatsächlichen Unterschiede zwischen den Produkten auf einen Blick sehen, statt sich nur auf die Produktbeschreibungen zu verlassen.",
    faq5Q: "Was ist der technische Unterschied zwischen einer Basis 50 und einer Basis 100?",
    faq5A: "Die Zahl gibt die empfohlene Dosierung in Gramm pro Liter Flüssigkeit an. Eine Basis 50 erfordert mehr Zugabe durch den Eismacher (Zucker, Milchtrockenmasse) und bietet mehr Kontrolle über das endgültige Rezept; eine Basis 100 ist strukturierter und bereits bilanziert, also einfacher in der Anwendung, bietet aber weniger Spielraum für Anpassungen.",
    faq6Q: "Kann ich über die Website Informationen bei den Herstellern anfordern?",
    faq6A: "Ja: Im Archiv finden Sie neben jedem Produkt die Schaltfläche „Informationen anfordern\": Sie füllen ein Formular mit Ihren Daten aus, und die Anfrage wird direkt an das Herstellerunternehmen des ausgewählten Produkts weitergeleitet.",
    faq7Q: "Sind die Website und die Vergleichstools kostenlos?",
    faq7A: "Ja, der Zugang zur Datenbank, zum Produktvergleich und zu den Kalibrierungstools ist vollständig kostenlos und ohne Registrierung: Die Website versteht sich als unabhängige, neutrale Plattform, die keine Rohstoffe verkauft, sondern technische Daten zur Verfügung stellt.",
    navConfronta: "⚖️ Vergleichen",
    navTaratura: "🧊 Vitrinen-Abstimmung",
    navProvaRicetta: "🍓 Rezept testen",
    navRicetteGelato: "🍨 Eisrezepte",
    navArchivio: "📚 Archiv",
    navDocumenti: "📄 Dokumente",
    navChiSiamo: "👤 Über mich",
    navTorteGelato: "🎂 Eistorten",
    navGhiaccioli: "🍧 Eis am Stiel",
    torteGelatoTitle: "🎂 Eistorten",
    torteGelatoText: "Im Laufe der Jahre habe ich viele Eistorten hergestellt, mit unterschiedlichen Dekorationen, Formen und Geschmackskombinationen. Hier findest du eine kleine Auswahl meiner Arbeiten.",
    navAziende: "🏢 Firmen",
    aziendeTitle: "🏢 Firmen",
    aziendeText: "Die Hersteller von Basen, Pasten und Halbfertigprodukten im Archiv, mit einem kurzen Profil für jede.",
    colFondazione: "Gegründet",
    colCategorie: "Kategorien",
    colCertificazioni: "Zertifizierungen",
    colPresenzaDE: "Präsenz in Deutschland",
    navNotizie: "📰 News",
    navSpeciali: "🧪 Spezialprodukte",
    navFrutta: "🍓 Tiefkühlfrüchte",
    navAromi: "🌿 Aromen",
    navScatole: "📦 Kartons für Torten",
    navPackaging: "🥤 Eisverpackungen",
    navIgiene: "🧼 Hygiene und Reinigung",
    featuredBadge: "⭐ Hervorgehoben",
    navGrossisti: "🚚 Großhändler",
    navNewsletter: "📬 Newsletter",
    navMercatino: "🔄 Börse",
    archiveExpand: "⛶ Vergrößern",
    archiveCollapse: "✕ Schließen",
    homeTrust: "✔ Kostenlos · ✔ Keine Preise · ✔ Kein Verkauf · ✔ Keine Registrierung",
    catNote_vegane: "Basen ohne tierische Zutaten, für vegane Eis- und Sorbetsorten.",
    catNote_senzalattosio: "Laktosefreie Basen für alle, die Milchzucker nicht vertragen.",
    catNote_basifrutta: "Basen für Sorbets und Fruchteis: geben der zugesetzten Frucht oder dem Püree Struktur.",
    catNote_baselatte: "Basen für Milch- und Cremeeis: enthalten meist schon Zucker, Milchpulver und Stabilisatoren; man gibt Wasser oder Milch und die Pasten dazu.",
    catNote_neutri: "Zubereitungen, die das Eis stabilisieren und Körper geben, ohne Geschmack hinzuzufügen: man nutzt sie mit Milch, Zucker und Pasten oder Frucht.",
    catNote_addensanti: "Zutaten, die Wasser binden und dem Eis Struktur und Cremigkeit geben; sie werden in kleinen Mengen eingesetzt.",
    catNote_paste: "Geschmackskonzentrate (Haselnuss, Pistazie, Vanille und andere) für die Basis oder die weiße Mischung.",
    catNote_variegati: "Dicke Soßen und Cremes, die man schichtweise ins Eis gibt oder zum Garnieren nutzt.",
    catNote_cioccolato: "Schokolade und Kakao für Schokoladensorten, als Pulver, Flocken oder Pasten.",
    catNote_zuccheri: "Zucker und Süßungsmittel, die Süße, Gefrierpunkt und Konsistenz des Eises steuern.",
    catNote_fibre: "Lösliche Ballaststoffe, die Körper geben und den Zuckeranteil in Rezepten senken helfen.",
    catNote_polveri: "Milch- und Sahnepulver: liefern Trockenmasse und Fett für die Mischung.",
    catNote_frutta: "Fruchtpüree oder kandierte Früchte für Sorbets, Eis und Dekoration.",
    catNote_soft: "Mischungen für Softeis und Frozen Yogurt für Eismaschinen mit Ausgabe.",
    catNote_cremini: "Produkte für Cremini und Eisdesserts aus der Theke.",
    catNote_proteine: "Proteinreiche Produkte für Protein-Eis.",
    catNote_decorazioni: "Dekorationen für Eistorten und Eisbecher.",
    catNote_yogurt: "Produkte auf Joghurt- oder Ricottabasis für frische Sorten.",
    catNote_coloranti: "Lebensmittelfarben für Eis, Glasuren und Dekoration.",
    gsKicker: "🍨 Kampagne 2027",
    gsTitle: "Sicheres Eis für alle",
    gsAlt: "Ich esse ein sicheres Eis!",
    gsText: "Allergien und Unverträglichkeiten sollen den Eisgenuss nicht nehmen. Suche im Archiv nach glutenfreien oder laktosefreien Produkten – und wenn du eine Eisdiele hast, lade das Plakat herunter und häng es ins Schaufenster: Es lädt Gäste ein, nachzufragen.",
    gsBtnGlutine: "🌾 Glutenfreie Produkte",
    gsBtnLattosio: "🥛 Laktosefreie Produkte",
    gsBtnPoster: "⬇️ Plakat herunterladen",
    gsNote: "Die Allergeninformation bleibt gesetzlich Pflicht: Das Plakat ist eine Einladung zum Nachfragen, keine Garantie. Die Angaben im Archiv sollten beim Hersteller überprüft werden.",
    navGuida: "🎓 Leitfaden",
    navScelte: "🧭 Entscheidungshilfe",
    navCalc: "🧮 Rezeptrechner",
    navIoGelato: "🍨 Ich bin das Eis",
    hdrVet: "🧊 Vitrine / Rezepte",
    hdrTec: "⚙️ Technik",
    hdrMap: "🗺️ Eisdielen / Karte",
    hdrNina: "🎬 Nina-Geschichten",
    navLavoro: "💼 Stellenmarkt",
    navApp: "📲 Apps",
    notizieTitle: "📰 News",
    notizieText: "Hier findest du bald Neuigkeiten und Updates aus der Welt des handwerklichen Eises. Schau bald wieder vorbei!",
    btnShowExtraTools: "🧰 Vitrinen-Abstimmung, Stationen und Dokumente anzeigen",
    btnHideExtraTools: "🧰 Vitrinen-Abstimmung, Stationen und Dokumente ausblenden",
    chiSiamoTitle: "👤 Über mich",
    chiSiamoText: "Ich heiße Marco, und meine Geschichte im handwerklichen Eis beginnt 1995, im Labor. Ich habe das Handwerk direkt vor Ort gelernt, indem ich die Produktion in verschiedenen Eisdielen begleitet habe — auch bei einigen der bekanntesten — und in den ersten Jahren hatte ich das Glück, an praktischen Kursen teilzunehmen, die direkt von mehreren Unternehmen der Branche organisiert wurden. Das hat mir ermöglicht, Produkte, Basen und Halbfertigprodukte verschiedener Hersteller aus nächster Nähe kennenzulernen und sie in der Praxis zu vergleichen, nicht nur auf dem Papier. Im Laufe der Jahre habe ich auch Erfahrung in der Herstellung von Eistorten gesammelt, und später habe ich mich auf die Zubereitung von laktosefreiem und veganem Eis spezialisiert — ein Bereich, der spezifisches technisches Wissen über die Zutaten erfordert.",
    chiSiamoText2: "Vor drei Jahren hat mich eine Erkrankung des Nervensystems in den Rollstuhl gebracht, und seitdem kann ich nicht mehr mit voller Kraft im Labor arbeiten. Ich habe aber beschlossen, diese Erfahrung nicht verloren gehen zu lassen: gelateriaingredienti.com entstand, um allen, die in der Branche arbeiten — Gelatieri, Labore, alle, die zwischen den vielen heute auf dem Markt erhältlichen Basen und Pasten wählen müssen — das praktische Wissen zur Verfügung zu stellen, das ich in fast dreißig Jahren gesammelt habe, indem ich die Produkte verschiedener Unternehmen wirklich vergleiche, statt sie nur aufzulisten.",
    chiSiamoCaption: "Marco Lestan am Gelato-Bereiter, im Labor.",
    step1Title: "Wähle die zu vergleichende Kategorie",
    categoriaProdotto: "Produktkategorie",
    step2Title: "Wähle die zwei zu vergleichenden Produkte",
    colBase: "Basis (Referenz)",
    colA: "Option A",
    colB: "Option B",
    labelAzienda: "Firma",
    labelProdotto: "Produkt",
    labelCercaProdotto: "Firma oder Produkt suchen",
    pickerSearchPh: "Z.B. Leagel, Neutralbasis…",
    pickerNonTrovato: "Kein Produkt mit diesem Namen in dieser Kategorie gefunden — wähle einen Vorschlag aus der Liste.",
    btnConfronta: "⚖️ Vergleichen",
    pickerHintDefault: 'Gib in jedem Feld den Namen der Firma oder des Produkts ein und wähle einen Vorschlag, dann klicke auf "Vergleichen".',
    step3Title: "Vergleich",
    step3Hint: 'Die Zeilen <strong>Qualitätsbewertung</strong> und <strong>Persönliche Notizen</strong> sind die einzigen, die du ausfüllst (alles andere stammt aus öffentlicher Web-Recherche, wie in deiner Originaldatei) — trage sie hier während des Vergleichs ein: sie werden sofort im Archiv unten gespeichert. Denk daran, sie zu <strong>exportieren</strong>, damit sie nicht verloren gehen.',
    archiveTitle: "📚 Produktarchiv",
    cerca: "Suche",
    cercaPh: "Firma, Produkt, Details…",
    filtraCategoria: "Kategorie filtern",
    tutte: "Alle",
    solo: "Nur",
    tutti: "Alle",
    giaValutati: "Bereits bewertet",
    daValutare: "Noch zu bewerten",
    azzeraFiltri: "Filter zurücksetzen",
    extraFiltersTitle: "🔎 Zutaten-Filter (Extra)",
    cercaBtn: "🔍 Suchen",
    archiveEmptyHintExtra: "Kein Produkt entspricht dieser Kombination von Zutaten-Filtern. <a id=\"linkAzzeraExtra\">Extra-Filter zurücksetzen</a> und erneut versuchen.",
    extraFiltersNote: "Ein nicht markiertes Produkt bedeutet nicht, dass dieser Stoff bestätigt fehlt oder enthalten ist — es wurde bisher nur nicht überprüft.",
    colAttributiExtra: "Merkmale",
    attr_glutine: "Glutenfrei",
    attr_lattosio: "Laktosefrei",
    attr_carragenina: "Ohne Carrageen",
    attr_proteine_evolute: "Mit modifizierten Proteinen",
    attr_grassi_animali: "Mit tierischen Fetten",
    attr_grassi_vegetali: "Mit pflanzlichen Fetten",
    attr_panna_spray: "Mit Sprühsahne",
    attr_inulina: "Mit Inulin",
    attr_fibre: "Mit Ballaststoffen",
    attr_addensanti: "Mit Verdickungsmitteln",
    attr_emulsionanti: "Mit Emulgatoren",
    attr_fruttosio: "Mit Fruktose",
    addProductSummary: "➕ Produkt zum Archiv hinzufügen",
    aziendaReq: "Firma *",
    categoriaReq: "Kategorie *",
    prodottoReq: "Produkt (Name/Linie) *",
    campoLabel: "Feld",
    valutazioneQualita: "Qualitätsbewertung (1-5)",
    nonAncoraValutato: "— noch nicht bewertet —",
    fonteFacoltativo: "Quelle (Link, optional)",
    notePersonali: "Persönliche Notizen",
    notePh: "Notizen zu direkten Tests, Kontakten, Lieferbedingungen…",
    aggiungiAllArchivio: "Zum Archiv hinzufügen",
    taraturaTitle: "🧊 Rezept-Kalibrierung (Vitrine)",
    taraturaIntro: 'Entstanden aus der früheren Seite <a class="source-link" href="https://bilanciamentovetrina.com/" target="_blank" rel="noopener">bilanciamentovetrina.com</a> (heute der Eisvitrine gewidmet): Standort/Wetter → Vitrinentemperatur → Rezept mit Zutaten → PAC/POD-Berechnung. Die Zuckerkoeffizienten unten stammen aus öffentlichen Quellen der Eiswissenschaft (siehe Hinweise unten); die Temperaturkorrekturwerte und die PAC/Vitrinen-Kurve sind <strong>Ausgangswerte, die du mit deinen eigenen Tests kalibrieren musst</strong> — genau wie das "auszufüllende" Blatt der Originalseite.',
    tarStepA: "Standort &amp; Außentemperatur",
    btnGeo: "📍 Standort und Wetter erkennen",
    geoStatusDefault: "Nutzt das GPS des Geräts + Open-Meteo (kostenlos), um die aktuelle Außentemperatur abzulesen. Alternativ hier unten manuell eingeben.",
    tempEsterna: "Außentemperatur (°C)",
    posizioneRilevata: "Erkannter Standort",
    tarStepB: "Vitrine &amp; Produktart",
    tempVetrinaAttuale: "Aktuelle Vitrinentemperatur (°C)",
    tipoProdotto: "Produktart",
    tipoCrema: "Cremeeis (Ziel PAC 25–27, POD ~17)",
    tipoSorbetto: "Fruchtsorbet (Ziel PAC 29–31, POD 28–35)",
    labelCrema: "Cremeeis",
    labelSorbetto: "Fruchtsorbet",
    tarStepC: "Rezept &amp; Zutaten",
    nomeRicetta: "Rezept-/Sortenname (optional)",
    colIngrediente: "Zutat",
    colGrammi: "Gramm",
    colPctTotale: "% der Gesamtmenge",
    colPacCoeff: "PAC (Koeff.)",
    colPodCoeff: "POD (Koeff.)",
    ricettaCustomPh: "…oder eigenen Zutatennamen eingeben",
    btnAddIngrediente: "➕ Zeile hinzufügen",
    ricettaHint: "Wähle einen Zucker (PAC/POD aus den unten genannten öffentlichen Quellen), eine Grundzutat wie Wasser/Milch/Sahne/Joghurt/Ricotta (geschätzte PAC/POD, neu zu kalibrieren), eine bestimmte Frucht (PAC/POD geschätzt aus dem typischen Zuckergehalt) oder eine Basis/Paste/Frucht, die bereits in deinem Archiv vorhanden ist (Firma + Produkt, PAC/POD dort nicht erfasst, starten daher bei 0), oder gib einen eigenen Namen ein. In jedem Fall kannst du PAC und POD in der Tabelle unten immer manuell korrigieren.",
    tarStepD: "Bilanzierungsergebnis",
    btnAssegnaPostazione: "📦 Einer Rührmaschine/Vitrine zuweisen",
    assegnaHint: "Sendet Sorte, PAC und Vitrinentemperatur von oben an die Verwaltung der Rührmaschinen/Vitrinen unten.",
    curvaSummary: "📈 Deine PAC-/Vitrinentemperatur-Kalibrierungskurve (mit direkten Tests aufzubauen)",
    curvaIntro: "Jedes Mal, wenn du vor Ort feststellst, dass ein bestimmtes Rezept (mit einem bestimmten PAC) bei einer bestimmten Vitrinentemperatur gut hält, füge hier eine Zeile hinzu: mit der Zeit baust du DEINE eigene, echte Kurve auf — zuverlässiger als jeder Standardwert aus dem Internet.",
    colTempVetrina: "Vitrinentemp. (°C)",
    colPacTiene: "PAC, der gut hält",
    colNote: "Notizen",
    curvaTempPh: "Vitrinentemp. °C",
    curvaNotePh: "Notizen (optional)",
    btnAddCurva: "➕ Punkt hinzufügen",
    btnEsportaTaratura: "⬇️ Rezept + Kurve exportieren (JSON)",
    btnImporta: "⬆️ Importieren (JSON)",
    postazioniTitle: "🧭 Verwaltung Rührmaschinen &amp; Vitrinen",
    postazioniIntro: 'Entstanden aus der früheren Seite <a class="source-link" href="https://bilanciamentovetrina.com/" target="_blank" rel="noopener">bilanciamentovetrina.com</a> (heute der Eisvitrine gewidmet): ein Überblick darüber, was gerade in jeder Rührmaschine/Vitrine ist — Sorte, PAC, Temperatur und Status. Es ist ein manuelles Register (du aktualisierst die Daten), keine direkte Verbindung zu den Maschinen.',
    nuovaPostazione: "➕ Neue Station",
    nomePostazione: "Stationsname *",
    tipo: "Typ",
    mantecatore: "Rührmaschine",
    vetrina: "Vitrine",
    gustoRicetta: "Sorte/Rezept",
    temperaturaC: "Temperatur (°C)",
    stato: "Status",
    stMantecazione: "In der Rührmaschine",
    stVetrina: "In der Vitrine / fertig",
    stRifornire: "Nachzufüllen",
    stEsaurito: "Aufgebraucht",
    facoltativo: "Optional",
    btnAddPostazione: "➕ Station hinzufügen",
    postazioniAttive: "📋 Aktive Stationen",
    colNome: "Name",
    colTempC: "Temp (°C)",
    colAggiornato: "Aktualisiert",
    btnEsportaPostazioni: "⬇️ Stationen exportieren (JSON)",
    newsletterTitle: "📬 Newsletter",
    newsletterText: "Melde dich an, um Updates zu neuen Produkten, Lieferanten und Neuigkeiten aus der Welt des handwerklichen Eises zu erhalten.",
    contatti: "✉️ Kontakt:",
    instagramLink: "📷 Folge uns auf Instagram",
    facebookLink: "📘 Folge uns auf Facebook",
    updatesLink: "📬 Updates erhalten",
    magazineLink: "📖 Fachzeitschrift (Italien): Gelato Artigianale",
    navRivista: "📖 Zeitschrift Gelato Artigianale",
    vetrinaSiteLink: "🍦 Eisvitrine: Hygiene, Anordnung und Allergenkennzeichnung — bilanciamentovetrina.com",
    mapSiteLink: "🗺️ Karte der Eisdielen in Deutschland und Österreich, mit Rollstuhl-Infos — rollmatemobil.com",
    equipmentSiteLink: "🧊 Eismaschinen-Vergleich — gelateriaattrezzature.com",
    equipmentSiteBadge: "(Website im Aufbau)",
    sisterDeSiteLink: "🇩🇪 Eissorten-Zutatenvergleich (Deutsch) — eisdieleinfo.com",
    legalStrong: '© <span id="copyYear"></span> Alle Rechte vorbehalten.',
    legalText: "Inhalte gemäß geltendem EU-Recht (einschl. Verordnung (EU) 2016/679 – DSGVO). Dieses Portal dient ausschließlich zu Informations- und Beratungszwecken: Jede kommerzielle Nutzung, Vervielfältigung, Verbreitung oder Verwertung der Inhalte ohne schriftliche Genehmigung des Inhabers ist untersagt.",
    disclaimerText: "Das Portal bündelt in einer einzigen Suche alles, was die Eisdiele braucht, mit direkten Links zu den Herstellern. Hinweis: Die auf diesem Portal enthaltenen Daten dienen ausschließlich der Information. Der Vergleich ist rein theoretisch und beruht auf den von den Unternehmen veröffentlichten bzw. im Web verfügbaren Daten. Es werden weder Kosten noch andere wirtschaftliche Parameter angegeben.",
    selectPlaceholder: "— auswählen —",
    selectAziendaPrima: "— zuerst die Firma auswählen —",
    pickerHintIncomplete: "Wähle ein gültiges Produkt (aus den Vorschlägen) für beide Spalten (Basis und A), bevor du vergleichst.",
    pickerHintDone: 'Vergleich erstellt. Ändere eine beliebige Auswahl und klicke erneut auf "Vergleichen", um zu aktualisieren.',
    caratteristica: "Merkmal",
    rowAzienda: "Firma",
    rowProdotto: "Produkt",
    rowFonte: "Quelle",
    rowCittaPaese: "Stadt / Land der Firma",
    rowFondazione: "Gründung / Gruppe",
    rowCertificazioni: "Bekannte Zertifizierungen",
    rowRilevanzaDE: "Relevanz DE-Markt",
    rowPosizionamento: "Positionierung / USP",
    rowValutazioneQualita: "Qualitätsbewertung (1-5)",
    rowNotePersonali: "Persönliche Notizen",
    emptyVal: "k.A. — noch auszufüllen",
    sourceLink: "🔗 Quelle öffnen",
    nonValutato: "— nicht bewertet —",
    daValutareStar: "noch zu bewerten",
    toastValutazioneSalvata: "Bewertung gespeichert ✓ (denk ans Exportieren)",
    toastNotaSalvata: "Notiz gespeichert ✓ (denk ans Exportieren)",
    colCategoria: "Kategorie",
    colValutazione: "Bewertung",
    colDettagli: "Details",
    doppioClicSito: "Öffnet die offizielle Website des Unternehmens",
    videoAziendale: "▶ Firmenvideo ansehen (Social Media)",
    btnJoinUs: "🤝 Werden Sie Partner",
    joinTitle: "🤝 Werden Sie Partner",
    joinSubtitle: "Sind Sie ein Herstellerunternehmen oder Großhändler? Tragen Sie Ihre Produkte kostenlos in das Portal ein — es dauert nur zwei Minuten.",
    joinLabelAzienda: "Firmenname *",
    joinLabelEmail: "Kontakt-E-Mail *",
    joinLabelTipo: "Sie sind",
    joinTipoAzienda: "Herstellerunternehmen",
    joinTipoGrossista: "Großhändler oder Vertriebspartner",
    joinTipoAltro: "Sonstiges",
    joinLabelMessaggio: "Nachricht (optional)",
    joinMessaggioPh: "Produkte, die Sie eintragen möchten, verfügbare technische Datenblätter…",
    joinSubmit: "Anfrage senden",
    joinSubmitting: "Wird gesendet…",
    toastJoinSuccess: "Vielen Dank! Wir melden uns bald bei Ihnen.",
    toastJoinError: "Problem beim Senden. Bitte schreiben Sie uns direkt an marcolestan@gelateriaingredienti.com",
    feedbackLink: "💬 Feedback geben",
    feedbackTitle: "💬 Feedback geben",
    feedbackSubtitle: "Was halten Sie vom Portal? Melden Sie uns ein Problem, eine Idee oder einfach, was Ihnen gefällt — das hilft uns, uns zu verbessern.",
    feedbackLabelNome: "Name (optional)",
    feedbackLabelAzienda: "Unternehmen / Eisdiele (optional)",
    feedbackLabelEmail: "E-Mail (optional, falls Sie eine Antwort möchten)",
    feedbackLabelMessaggio: "Ihr Feedback *",
    feedbackMessaggioPh: "Was gut funktioniert, was verbessert werden könnte, Ideen…",
    feedbackSubmit: "Feedback senden",
    feedbackSubmitting: "Wird gesendet…",
    toastFeedbackSuccess: "Vielen Dank für Ihr Feedback!",
    toastFeedbackError: "Problem beim Senden. Bitte schreiben Sie uns direkt an marcolestan@gelateriaingredienti.com",
    colCampione: "Info",
    colClick: "Klicks",
    btnRichiediCampione: "Informationen anfordern",
    sampleTitle: "ℹ️ Informationen anfordern",
    sampleSubtitle: "Geben Sie Ihre Daten ein: wir leiten die Anfrage an den Hersteller des gewählten Produkts weiter.",
    sampleLabelGelateria: "Name der Eisdiele *",
    sampleLabelEmail: "Kontakt-E-Mail *",
    sampleLabelTelefono: "Telefon (optional)",
    sampleLabelNote: "Notizen (optional)",
    sampleNotePh: "Details zur Anfrage, gewünschte Menge…",
    samplePrivacyLabel: "Ich habe die <a href=\"#\" class=\"privacy-link\">Datenschutzerklärung</a> gelesen und akzeptiere sie (Pflichtfeld) *",
    sampleSubmit: "Anfrage senden",
    sampleSubmitting: "Wird gesendet…",
    toastSampleSuccess: "Anfrage gesendet! Wir melden uns so bald wie möglich.",
    toastSampleError: "Problem beim Senden. Bitte schreiben Sie uns direkt an marcolestan@gelateriaingredienti.com",
    colValutazionePubblica: "Öffentliche Bewertung",
    btnLasciaValutazione: "Bewertung abgeben",
    ratingTitle: "⭐ Öffentliche Bewertung abgeben",
    ratingSubtitle: "Ihre Bewertung hilft anderen Eisdielen bei der Wahl dieses Produkts. Sie geht direkt an uns, wir veröffentlichen sie.",
    ratingLabelStelle: "Ihre Bewertung *",
    ratingLabelGelateria: "Name der Eisdiele *",
    ratingLabelEmail: "Kontakt-E-Mail *",
    ratingLabelNote: "Kommentar (optional)",
    ratingNotePh: "Was Ihnen gefallen hat oder was Sie ändern würden…",
    ratingPrivacyLabel: "Ich habe die <a href=\"#\" class=\"privacy-link\">Datenschutzerklärung</a> gelesen und akzeptiere sie (Pflichtfeld) *",
    ratingSubmit: "Bewertung senden",
    ratingSubmitting: "Wird gesendet…",
    ratingStelleRequired: "Bitte wählen Sie 1 bis 5 Sterne aus.",
    toastRatingSuccess: "Danke! Bewertung gesendet.",
    toastRatingError: "Problem beim Senden. Bitte schreiben Sie uns direkt an marcolestan@gelateriaingredienti.com",
    cookieBannerText: "Wir verwenden Google Analytics und Microsoft Clarity, um zu verstehen, wie das Portal genutzt wird (anonyme, aggregierte Daten). Sie können zustimmen oder ablehnen — siehe die <a href=\"#\" class=\"privacy-link\">Datenschutzerklärung</a>.",
    cookieAccept: "Akzeptieren",
    cookieReject: "Ablehnen",
    joinPrivacyLabel: "Ich habe die <a href=\"#\" class=\"privacy-link\">Datenschutzerklärung</a> gelesen und akzeptiere sie (Pflichtfeld) *",
    footerPrivacyLink: "Datenschutzerklärung",
    privacyTitle: "🔒 Datenschutzerklärung",
    privacyBody: "<p><strong>Verantwortlicher für die Verarbeitung:</strong> Marco Lestan, erreichbar unter <a href=\"mailto:marcolestan@gelateriaingredienti.com\">marcolestan@gelateriaingredienti.com</a>.</p><p><strong>Erhobene Daten:</strong> Firmenname, Kontakt-E-Mail-Adresse, Art der Tätigkeit und optionale Nachricht, die freiwillig über das Formular „Werden Sie Partner\" eingegeben werden.</p><p><strong>Informationsanfrage:</strong> wenn Sie das Formular „Informationen anfordern\" für ein Produkt nutzen, erheben wir den Namen der Eisdiele, die Kontakt-E-Mail, die Telefonnummer und optionale Notizen (z. B. Details zur Anfrage), zusammen mit dem gewählten Produkt und Hersteller. Diese Daten werden an den angegebenen Hersteller weitergegeben, ausschließlich zum Zweck der Bearbeitung der Informationsanfrage.</p><p><strong>Feedback:</strong> wenn Sie das Formular „Feedback geben\" nutzen, erheben wir die eingegebene Nachricht sowie, nur wenn Sie diese freiwillig angeben, Name, Unternehmen/Eisdiele und Kontakt-E-Mail.</p><p><strong>Zweck:</strong> Beantwortung der Anfrage zur Aufnahme Ihrer Produkte in das Portal und die dafür notwendige Kommunikation.</p><p><strong>Rechtsgrundlage:</strong> Durchführung vorvertraglicher Maßnahmen auf Anfrage der betroffenen Person (Art. 6 Abs. 1 lit. b DSGVO), die durch das freiwillige Absenden des Formulars ausgelöst werden.</p><p><strong>Empfänger und Datenübermittlung:</strong> Das Formular wird technisch über Netlify, Inc. abgewickelt, den Hosting-Anbieter der Website, der als Auftragsverarbeiter fungiert. Die Verarbeitung kann auch auf Servern in den USA erfolgen, unter Einhaltung der von der Europäischen Kommission genehmigten Standardvertragsklauseln. Die Daten werden nicht zu Werbe- oder Marketingzwecken an Dritte weitergegeben.</p><p><strong>Speicherdauer:</strong> Die Daten werden so lange gespeichert, wie es zur Bearbeitung der Anfrage und einer eventuellen anschließenden Zusammenarbeit erforderlich ist.</p><p><strong>Rechte der betroffenen Person:</strong> Sie können jederzeit Auskunft, Berichtigung, Löschung oder Einschränkung der Verarbeitung Ihrer Daten verlangen, indem Sie an die oben genannte Adresse schreiben. Zudem haben Sie das Recht, Beschwerde bei der zuständigen Datenschutzaufsichtsbehörde einzureichen.</p><p><strong>Analyse-Cookies (Google Analytics und Microsoft Clarity):</strong> Wenn Sie über das Cookie-Banner Ihre Zustimmung erteilen, verwendet das Portal Google Analytics und Microsoft Clarity, um anonyme und aggregierte Nutzungsstatistiken zu erheben (besuchte Seiten, Herkunft des Traffics, Verweildauer, Heatmaps und anonyme Sitzungsaufzeichnungen), um den Dienst zu verbessern. Diese Daten werden von Google Ireland Limited und von Microsoft Ireland Operations Limited verarbeitet, auch auf Servern in den USA, unter Einhaltung der von der Europäischen Kommission genehmigten Standardvertragsklauseln. Sie können Ihre Zustimmung jederzeit über die Browsereinstellungen oder durch Löschen der Cookies widerrufen; bei Ablehnung oder Widerruf funktioniert das Portal weiterhin uneingeschränkt.</p>",
    archiveVoci: "Einträge",
    archiveDi: "von",
    archiveTotali: "insgesamt",
    archiveMostrate400: "— die ersten 5000 angezeigt, verfeinere die Suche",
    toastProdottoAggiunto: "Produkt zum Archiv hinzugefügt ✓",
    optZuccheri: "Zucker (PAC/POD bereits ausgefüllt)",
    optAcqua: "Wasser (für jede Rezeptart)",
    optIngredientiBase: "Grundzutaten Creme (Milch, Sahne…)",
    optFrutta: "Früchte (PAC/POD aus Zuckergehalt geschätzt)",
    optArchivioCat: "(aus deinem Archiv — PAC/POD von dir einzutragen)",
    optStimaRicalibrare: "Schätzung, neu zu kalibrieren",
    selectIngredientePh: "— Zutat wählen —",
    ricettaEmpty: "Noch keine Zutat — füge oben eine hinzu.",
    toastProdottoNonTrovato: "Produkt nicht im Archiv gefunden — versuche es erneut.",
    toastScegliIngrediente: "Wähle eine Zutat aus der Liste oder gib einen eigenen Namen ein.",
    pesoTotaleRicetta: "Gesamtgewicht Rezept",
    pacAssolutoCalcolato: "Berechnetes absolutes PAC",
    podAssolutoCalcolato: "Berechnetes absolutes POD",
    vetrinaImpostata: "Eingestellte Vitrine",
    targetPrefix: "Ziel",
    correttoSuffix: "korrigiert",
    soloInformativo: "nur zur Information/Protokollierung",
    provaRicettaTitle: "🍓 Testen Sie Ihr eigenes Rezept (Fruchtsorbet)",
    provaRicettaIntro: "Bilanzierungsrechner für Fruchtsorbets — unabhängig von der Vitrinentemperatur weiter unten. Geben Sie Frucht und Saccharose ein: Dextrose und Wasser werden automatisch berechnet, um den Ziel-PAC genau zu erreichen. Sie können zwischen Fruchtneutrum (Stabilisator, feste Dosierung ~5 g/kg, ohne Zucker) und Fruchtbasis (zuckerhaltige Paste, typische Dosierung 50-100 g/kg je nach Produkt) wählen: bei der Basis sind PAC/POD nicht mehr 0 und müssen aus dem technischen Datenblatt Ihres Produkts stammen — eine zu hohe Dosierung macht das Eis trüb und schwer verkäuflich, bleiben Sie im vom Hersteller angegebenen Bereich. Der resultierende POD-Wert bleibt eine Folge des Rezepts und nicht immer gleichzeitig mit dem PAC einstellbar.",
    prTotale: "Rezeptgesamtmenge (g)",
    prFruttaScelta: "Gewählte Frucht",
    prFruttaG: "Frucht (g)",
    prSaccarosio: "Saccharose (g)",
    prGlucosio: "Glukosesirup DE32 (g) — optional",
    prInulina: "Inulin (g) — optional",
    prTipoSupporto: "Trägerprodukt",
    prTipoNeutro: "Fruchtneutrum (Stabilisator, ~5 g/kg)",
    prTipoBase: "Fruchtbasis (zuckerhaltige Paste, 50-100 g/kg)",
    prDoseNeutro: "Dosierung Fruchtneutrum (g pro kg Mischung)",
    prDoseBase: "Dosierung Fruchtbasis (g pro kg Mischung)",
    prDose50: "50 g/kg",
    prDose100: "100 g/kg",
    prBasePac: "PAC Fruchtbasis (pro 100g)",
    prBasePod: "POD Fruchtbasis (pro 100g)",
    prTargetPac: "Ziel-PAC (%)",
    prHint: "Frucht, Zucker und PAC/POD-Koeffizienten sind dieselben wie bei der Vitrinen-Abstimmung weiter unten — ist Ihre Frucht nicht gelistet, bleiben die Koeffizienten bei 0 (grobe Näherung): Für einen realen Wert nutzen Sie ein Refraktometer.",
    prBaseHint: "30/55 sind Beispielwerte: Ersetzen Sie sie durch die im technischen Datenblatt Ihrer Fruchtbasis angegebenen PAC/POD-Werte. Die Dosierung (50 oder 100 g/kg) hängt von der Konzentration des Produkts ab — prüfen Sie immer das Etikett: Eine zu hohe Dosierung im Vergleich zur Angabe macht das Eis trüb und unverkäuflich.",
    prResDestrosio: "Berechnete Dextrose (g)",
    prResAcqua: "Berechnetes Wasser (g)",
    prResNeutro: "Fruchtneutrum (g)",
    prResBase: "Fruchtbasis (g)",
    prResPac: "Erreichter absoluter PAC (%)",
    prResPod: "Erreichter absoluter POD (%)",
    prResPodNote: "Folge des Rezepts, nicht frei einstellbar",
    prResBrix: "Geschätzter Brix (°Bx)",
    prResBrixNote: "grobe Schätzung — für den realen Wert ein Refraktometer verwenden",
    prPodOk: "✅ Im empfohlenen Bereich für Fruchtsorbet (28–35)",
    prPodOut: "⚠️ Außerhalb des empfohlenen Bereichs (28–35) — erhöhen Sie die Saccharose (senkt die benötigte Dextrose) oder wechseln Sie die Frucht",
    prFeasibleWarn: "⚠️ Achtung: negative Menge — reduzieren Sie Frucht/Saccharose/Glukose/Inulin oder erhöhen Sie die Gesamtmenge",
    rcTitle: "🎯 Wir optimieren Ihr Rezept kostenlos",
    ctaOptimizeFree: "🎯 Optimieren Sie kostenlos Ihr Rezept",
    rcIntro: "Schreiben Sie uns, welche Basis Sie verwenden (Marke und Typ), und wir helfen Ihnen, das Rezept für Ihr Produkt zu optimieren — völlig kostenlos. Wenn Sie möchten, teilen Sie uns auch mit, welche weiteren Zutaten Sie verwenden: das hilft uns, einen genaueren Rat zu geben, ist aber nicht Pflicht — für uns zählt vor allem die Basis.",
    rcAltText: "Sie können uns auch nur die Daten zur Basis oder zum Neutralstoff (Neutro) schicken: wir schlagen Ihnen dann selbst ein komplettes Rezept vor.",
    rcLabelBase: "Marke und Typ der Basis *",
    rcBasePh: "Z. B. Aromitalia DBF Master 50 classic tuttovegetale C/F",
    rcLabelEmail: "Kontakt-E-Mail *",
    rcLabelNome: "Name (optional)",
    rcIngredientiLabel: "Welche davon verwenden Sie? (optional — der Rest ist unwichtig)",
    rcIngDestrosio: "Traubenzucker (Dextrose)",
    rcIngGlucosio: "Glukose",
    rcIngZuccheroInvertito: "Invertzucker",
    rcIngMaltodestrine: "Maltodextrine",
    rcIngEmulsionanti: "Emulgatoren",
    rcIngFruttosio: "Fruktose",
    rcIngLatte: "Frische pasteurisierte Milch oder Vollmilch",
    rcIngLatteGrassoPolvere: "Vollmilchpulver",
    rcIngLatteMagroPolvere: "Magermilchpulver",
    rcIngPannaSpray: "Sahnepulver (Cremigkeits-Regulator)",
    rcLabelNote: "Zusätzliche Anmerkungen (optional)",
    rcNotePh: "Weitere nützliche Details zu Ihrem Rezept oder Ihrer Produktion…",
    rcPrivacyLabel: "Ich habe die <a href=\"#\" class=\"privacy-link\">Datenschutzerklärung</a> gelesen und akzeptiere sie (Pflichtfeld) *",
    rcSubmit: "Anfrage senden",
    rcSubmitting: "Wird gesendet…",
    rcOrEmail: "Möchten Sie uns lieber direkt schreiben? Schreiben Sie an <a href=\"mailto:marcolestan@gelateriaingredienti.com\">marcolestan@gelateriaingredienti.com</a>.",
    rcOrCalc: "Möchten Sie den Sorbet-Bilanzierungsrechner trotzdem selbst ausprobieren? <a href=\"/calcolatore-ricetta-sorbetto\">Auf einer eigenen Seite öffnen →</a>",
    rcLanding: "So funktioniert der Rechner, was kostenlos ist und häufige Fragen: <a href=\"/ricetta-gelato-calcolatore.html\">zur eigenen Seite →</a>",
    rcPro: "Professionelle Rezepte in Gramm pro kg (Fiordilatte, Zitronensorbet; Seite auf Italienisch): <a href=\"/ricetta-gelato-professionale.html\">zu den Rezepten →</a>",
    toastRicettaCtaSuccess: "Anfrage gesendet! Wir antworten Ihnen so schnell wie möglich mit Empfehlungen für Ihr Rezept.",
    toastRicettaCtaError: "Senden fehlgeschlagen. Versuchen Sie es erneut oder schreiben Sie uns direkt per E-Mail.",
    verdictOk: "✓ Im Zielbereich",
    verdictNessunIngrediente: "Füge Zutaten zum Rezept hinzu, um das Ergebnis zu sehen.",
    verdictPacBassoPre: "⚠ PAC niedrig: riskiert, in der Vitrine zu hart/vereist zu werden (es fehlen",
    verdictPacBassoPost: "Punkte bis zum Minimum)",
    verdictPacAltoPre: "⚠ PAC hoch: riskiert, zu weich/geschmolzen zu werden (",
    verdictPacAltoPost: "Punkte über dem Maximum)",
    correzioneNotePre: "für",
    correzioneNotePost: "°C über 20°C (Faktor",
    correzioneNoteEnd: "/°C, zu kalibrieren)",
    geoNotSupported: "Geolokalisierung von diesem Browser nicht unterstützt — gib die Temperatur manuell ein.",
    geoInProgress: "Standort wird ermittelt…",
    geoTempRilevataPre: "Außentemperatur erkannt:",
    geoTempRilevataPost: "°C (Open-Meteo, aktuelle Zeit).",
    geoMeteoError: "Wetter konnte nicht gelesen werden — gib die Temperatur manuell ein.",
    geoFetchError: "Fehler beim Abrufen des Wetters (Verbindung?) — gib die Temperatur manuell ein.",
    geoPermessoNegato: "Standortzugriff verweigert — gib die Temperatur manuell ein.",
    curvaEmpty: "Noch kein Punkt erfasst.",
    toastInserisciTempPac: "Gib Vitrinentemperatur und PAC ein.",
    toastPuntoAggiunto: "Punkt zu deiner Kurve hinzugefügt ✓",
    toastRicettaEsportata: "Rezept und Kurve exportiert ✓",
    toastTaraturaImportata: "Kalibrierung importiert ✓",
    toastErroreFile: "Fehler in der importierten Datei:",
    cruscottoEmpty: "Noch keine Station erfasst — füge unten eine hinzu.",
    postazioniEmpty: "Noch keine Station erfasst.",
    toastInserisciNomePostazione: 'Gib den Namen der Station ein (z.B. "Rührmaschine 1").',
    toastPostazioneAggiunta: "Station hinzugefügt ✓",
    ricettaSenzaNome: "Rezept ohne Namen",
    toastDatiPrecompilati: "Daten unten vorausgefüllt — gib den Stationsnamen ein und bestätige ✓",
    toastPostazioniEsportate: "Stationen exportiert ✓",
    toastPostazioniImportate: "Stationen importiert ✓",
    toastAppInstallata: "App installiert ✓",
    localeCode: "de-DE",
  },
  en: {
    badge: "data from your real archive",
    title: "Search for companies and products for the gelato shop",
    brandSub: "independent platform, no sponsorships",
    subtitle: "Choose a category, then compare two products — company, product, features and your rating, side by side.",
    gelatoinfoTagline: "GelatoInfo.app: the quick access point to the world of the gelato shop.",
    statAziendeLabel: "companies",
    statProdottiLabel: "products",
    statCategorieLabel: "categories",
    statValutatiLabel: "already rated by you",
    btnInstall: "📲 Install as app",
    iosHint: 'On iPhone/iPad: tap the <strong>Share</strong> icon in the browser, then <strong>"Add to Home Screen"</strong> to install it as an app.',
    androidHint: 'Don\'t see the button? Open the browser\'s <strong>⋮</strong> menu and choose <strong>"Install app"</strong> or <strong>"Add to Home screen"</strong>.',
    docTitle: "📄 Hygiene rules for gelato production",
    docHint: "Rules for preventing bacteria in artisan gelato production — available in Italian and German.",
    testimonialsTitle: "📬 What gelato makers write to us",
    testimonialsQuote: "\"Easy to use, really well made — finally a place to find everything you need in the artisan gelato business. The information request feature really works.\"",
    testimonialsNote: "We get a lot of messages with compliments and suggestions to improve the site, as well as requests from people who'd like to exchange links with us.",
    faqTitle: "❓ Frequently asked questions",
    faq2Q: "How can I compare two gelato bases from different companies?",
    faq2A: "In the Compare section of this site you can choose a product category and compare a Base product against two alternatives (A and B): the system shows company, technical specs and your personal ratings side by side, so you can see the real differences between products at a glance instead of relying only on commercial descriptions.",
    faq5Q: "What's the technical difference between a base 50 and a base 100?",
    faq5A: "The number indicates the recommended dosage in grams per liter of liquid. A base 50 requires more input from the gelato maker (sugars, milk solids) and offers more control over the final recipe; a base 100 is more structured and already balanced, so simpler to use but with less room for customization.",
    faq6Q: "Can I request information from manufacturers through the site?",
    faq6A: "Yes: in the Archive, next to each product, you'll find the \"Request information\" button: you fill in a form with your details and the request is forwarded directly to the manufacturer of the selected product.",
    faq7Q: "Is the site and its comparison tools free?",
    faq7A: "Yes, access to the database, product comparison and calibration tools is completely free and requires no registration: the site is designed as an independent, neutral platform that doesn't sell raw materials but provides technical data.",
    navConfronta: "⚖️ Compare",
    navTaratura: "🧊 Showcase calibration",
    navProvaRicetta: "🍓 Try a recipe",
    navRicetteGelato: "🍨 Gelato recipes",
    navArchivio: "📚 Archive",
    navDocumenti: "📄 Documents",
    navChiSiamo: "👤 About me",
    navTorteGelato: "🎂 Ice cream cakes",
    navGhiaccioli: "🍧 Ice pops",
    torteGelatoTitle: "🎂 Ice cream cakes",
    torteGelatoText: "Over the years I've made many ice cream cakes, with different decorations, shapes and flavor combinations. Here's a small selection of my work.",
    navAziende: "🏢 Companies",
    aziendeTitle: "🏢 Companies",
    aziendeText: "The manufacturers of bases, pastes and semi-finished products in the archive, with a short profile for each.",
    colFondazione: "Founded",
    colCategorie: "Categories",
    colCertificazioni: "Certifications",
    colPresenzaDE: "Presence in Germany",
    navNotizie: "📰 News",
    navSpeciali: "🧪 Special products",
    navFrutta: "🍓 Frozen fruit",
    navAromi: "🌿 Flavourings",
    navScatole: "📦 Cake boxes",
    navPackaging: "🥤 Gelato packaging",
    navIgiene: "🧼 Hygiene and cleaning",
    featuredBadge: "⭐ Featured",
    navGrossisti: "🚚 Wholesalers",
    navNewsletter: "📬 Newsletter",
    navMercatino: "🔄 Marketplace",
    archiveExpand: "⛶ Enlarge",
    archiveCollapse: "✕ Close",
    homeTrust: "✔ Free · ✔ No prices · ✔ Nothing for sale · ✔ No sign-up",
    catNote_vegane: "Bases with no animal-derived ingredients, for vegan gelato and sorbets.",
    catNote_senzalattosio: "Lactose-free bases for people who cannot have milk sugar.",
    catNote_basifrutta: "Bases for sorbets and fruit gelato: they give structure to the fruit or purée you add.",
    catNote_baselatte: "Bases for milk and cream gelato: they usually already contain sugars, milk powder and stabilisers; you add water or milk and the flavour pastes.",
    catNote_neutri: "Preparations that stabilise gelato and give it body without adding flavour: used with milk, sugars and pastes or fruit.",
    catNote_addensanti: "Ingredients that bind water and give gelato structure and creaminess; used in small doses.",
    catNote_paste: "Flavour concentrates (hazelnut, pistachio, vanilla and more) to add to the base or the white mix.",
    catNote_variegati: "Thick sauces and creams to ripple through gelato or use as toppings.",
    catNote_cioccolato: "Chocolate and cocoa for chocolate flavours, as powder, flakes or pastes.",
    catNote_zuccheri: "Sugars and sweeteners that control sweetness, freezing point and texture of gelato.",
    catNote_fibre: "Soluble fibres used to add body and help reduce sugars in recipes.",
    catNote_polveri: "Milk and cream powders: they bring solids and fat to the mix.",
    catNote_frutta: "Fruit purée or candied fruit for sorbets, gelato and decoration.",
    catNote_soft: "Mixes for soft-serve and frozen yogurt, for dispensing machines.",
    catNote_cremini: "Products for making cremini and counter-display ice cream desserts.",
    catNote_proteine: "High-protein products for protein gelato.",
    catNote_decorazioni: "Decorations for gelato cakes and sundaes.",
    catNote_yogurt: "Yogurt or ricotta-based products for fresh flavours.",
    catNote_coloranti: "Food colourings for gelato, glazes and decoration.",
    gsKicker: "🍨 Campaign 2027",
    gsTitle: "Safe gelato for everyone",
    gsAlt: "I eat safe gelato!",
    gsText: "Allergies and intolerances shouldn't take the joy out of gelato. Search the archive for gluten-free or lactose-free products and, if you run a gelateria, download the poster for your shop window: it invites customers to ask.",
    gsBtnGlutine: "🌾 Gluten-free products",
    gsBtnLattosio: "🥛 Lactose-free products",
    gsBtnPoster: "⬇️ Download the poster",
    gsNote: "Allergen information remains a legal requirement: the poster is an invitation to ask, not a guarantee. Archive data should be checked with the manufacturer.",
    navGuida: "🎓 Guide",
    navScelte: "🧭 How to choose",
    navCalc: "🧮 Recipe calculator",
    navIoGelato: "🍨 I am the ice cream",
    hdrVet: "🧊 Display / Recipes",
    hdrTec: "⚙️ Equipment",
    hdrMap: "🗺️ Gelaterie / Map",
    hdrNina: "🎬 Nina's stories",
    navLavoro: "💼 Jobs",
    navApp: "📲 Apps",
    notizieTitle: "📰 News",
    notizieText: "News and updates from the world of artisan gelato are coming soon. Check back later!",
    btnShowExtraTools: "🧰 Show showcase calibration, stations and documents",
    btnHideExtraTools: "🧰 Hide showcase calibration, stations and documents",
    chiSiamoTitle: "👤 About me",
    chiSiamoText: "My name is Marco, and my story in artisan gelato began in 1995, in the lab. I learned the trade hands-on, following production at various gelaterias — including some of the best-known — and in my early years I was lucky enough to take part in hands-on courses run directly by several companies in the industry. That let me get to know products, bases and semi-finished ingredients from different manufacturers up close, comparing them in practice rather than just on paper. Over the years I also gained experience making ice cream cakes, and later specialized in lactose-free and vegan gelato, an area that requires specific technical knowledge of the ingredients.",
    chiSiamoText2: "Three years ago a nervous system disorder left me using a wheelchair, and since then I haven't been able to work in the lab at full capacity. I decided not to let that experience go to waste: gelateriaingredienti.com was created to give anyone working in the field — gelatieri, labs, anyone who has to choose among the many bases and pastes on the market today — the practical knowledge I've built up over almost thirty years, genuinely comparing products from different companies instead of just listing them.",
    chiSiamoCaption: "Marco Lestan at the batch freezer, in the lab.",
    step1Title: "Choose the category to compare",
    categoriaProdotto: "Product category",
    step2Title: "Choose the two products to compare",
    colBase: "Base (reference)",
    colA: "Option A",
    colB: "Option B",
    labelAzienda: "Company",
    labelProdotto: "Product",
    labelCercaProdotto: "Search company or product",
    pickerSearchPh: "E.g. Leagel, Neutral Base…",
    pickerNonTrovato: "No product with this name found in this category — pick a suggestion from the list.",
    btnConfronta: "⚖️ Compare",
    pickerHintDefault: 'Type the company or product name in each field and pick a suggestion, then press "Compare".',
    step3Title: "Comparison",
    step3Hint: 'The <strong>Quality rating</strong> and <strong>Personal notes</strong> rows are the only ones you need to fill in (everything else comes from public web research, as in your original file) — fill them in here during the comparison: they are saved immediately in the archive below. Remember to <strong>export</strong> so you don\'t lose them.',
    archiveTitle: "📚 Product archive",
    cerca: "Search",
    cercaPh: "Company, product, details…",
    filtraCategoria: "Filter category",
    tutte: "All",
    solo: "Only",
    tutti: "All",
    giaValutati: "Already rated",
    daValutare: "To be rated",
    azzeraFiltri: "Clear filters",
    extraFiltersTitle: "🔎 Ingredient filters (extra)",
    cercaBtn: "🔍 Search",
    archiveEmptyHintExtra: "No product matches this combination of ingredient filters. <a id=\"linkAzzeraExtra\">Clear the extra filters</a> and try again.",
    extraFiltersNote: "An unchecked product doesn't mean the ingredient is confirmed absent or present — it just hasn't been verified yet.",
    colAttributiExtra: "Attributes",
    attr_glutine: "Gluten-free",
    attr_lattosio: "Lactose-free",
    attr_carragenina: "Carrageenan-free",
    attr_proteine_evolute: "With advanced proteins",
    attr_grassi_animali: "With animal fats",
    attr_grassi_vegetali: "With vegetable fats",
    attr_panna_spray: "With spray cream",
    attr_inulina: "With inulin",
    attr_fibre: "With fiber",
    attr_addensanti: "With thickeners",
    attr_emulsionanti: "With emulsifiers",
    attr_fruttosio: "With fructose",
    addProductSummary: "➕ Add a product to the archive",
    aziendaReq: "Company *",
    categoriaReq: "Category *",
    prodottoReq: "Product (name/line) *",
    campoLabel: "Field",
    valutazioneQualita: "Quality rating (1-5)",
    nonAncoraValutato: "— not yet rated —",
    fonteFacoltativo: "Source (link, optional)",
    notePersonali: "Personal notes",
    notePh: "Notes from direct testing, contacts, supply conditions…",
    aggiungiAllArchivio: "Add to archive",
    taraturaTitle: "🧊 Recipe calibration (display case)",
    taraturaIntro: 'Born from the former <a class="source-link" href="https://bilanciamentovetrina.com/" target="_blank" rel="noopener">bilanciamentovetrina.com</a> (now dedicated to the gelato display case): position/weather → display case temperature → recipe with ingredients → PAC/POD calculation. The sugar coefficients below come from public gelato-science sources (see notes at the bottom); the temperature correction values and the PAC/display-case curve are <strong>starting points, to be calibrated with your own direct tests</strong> — exactly like the "to be filled in" sheet from the original site.',
    tarStepA: "Location &amp; outside temperature",
    btnGeo: "📍 Detect location and weather",
    geoStatusDefault: "Use the device's GPS + Open-Meteo (free) to read the current outside temperature. Alternatively enter it manually below.",
    tempEsterna: "Outside temperature (°C)",
    posizioneRilevata: "Location detected",
    tarStepB: "Display case &amp; product type",
    tempVetrinaAttuale: "Current display case temperature (°C)",
    tipoProdotto: "Product type",
    tipoCrema: "Cream gelato (target PAC 25–27, POD ~17)",
    tipoSorbetto: "Fruit sorbet (target PAC 29–31, POD 28–35)",
    labelCrema: "Cream gelato",
    labelSorbetto: "Fruit sorbet",
    tarStepC: "Recipe &amp; ingredients",
    nomeRicetta: "Recipe/flavor name (optional)",
    colIngrediente: "Ingredient",
    colGrammi: "Grams",
    colPctTotale: "% of total",
    colPacCoeff: "PAC (coeff.)",
    colPodCoeff: "POD (coeff.)",
    ricettaCustomPh: "…or custom ingredient name",
    btnAddIngrediente: "➕ Add row",
    ricettaHint: "Choose a sugar (PAC/POD from public sources cited at the bottom), a base ingredient such as water/milk/cream/yogurt/ricotta (estimated PAC/POD, to be recalibrated), a specific fruit (PAC/POD estimated from typical sugar content), or a base/paste/fruit already in your archive (company + product, PAC/POD not tracked there so they start at 0), or type a custom name. In any case you can always correct PAC and POD by hand in the table below.",
    tarStepD: "Balancing result",
    btnAssegnaPostazione: "📦 Assign to batch freezer/display case",
    assegnaHint: "Send the flavor, PAC and display case temperature above to the batch freezer/display case management below.",
    curvaSummary: "📈 Your PAC / display-case temperature calibration curve (to build with direct tests)",
    curvaIntro: "Every time you verify in the field that a certain recipe (with a certain PAC) holds up well at a certain display case temperature, add a row here: over time you build YOUR real curve, more reliable than any standard value found online.",
    colTempVetrina: "Display case temp. (°C)",
    colPacTiene: "PAC that holds up",
    colNote: "Notes",
    curvaTempPh: "Display case temp. °C",
    curvaNotePh: "Notes (optional)",
    btnAddCurva: "➕ Add point",
    btnEsportaTaratura: "⬇️ Export recipe + curve (JSON)",
    btnImporta: "⬆️ Import (JSON)",
    postazioniTitle: "🧭 Batch freezer &amp; display case management",
    postazioniIntro: 'Born from the former <a class="source-link" href="https://bilanciamentovetrina.com/" target="_blank" rel="noopener">bilanciamentovetrina.com</a> (now dedicated to the gelato display case): an at-a-glance view of what\'s currently in each batch freezer/display case — flavor, PAC, temperature and status. It\'s a manual log (you update the data), not a direct connection to the machines.',
    nuovaPostazione: "➕ New station",
    nomePostazione: "Station name *",
    tipo: "Type",
    mantecatore: "Batch freezer",
    vetrina: "Display case",
    gustoRicetta: "Flavor/recipe",
    temperaturaC: "Temperature (°C)",
    stato: "Status",
    stMantecazione: "Churning",
    stVetrina: "In display case / ready",
    stRifornire: "Needs restocking",
    stEsaurito: "Sold out",
    facoltativo: "Optional",
    btnAddPostazione: "➕ Add station",
    postazioniAttive: "📋 Active stations",
    colNome: "Name",
    colTempC: "Temp (°C)",
    colAggiornato: "Updated",
    btnEsportaPostazioni: "⬇️ Export stations (JSON)",
    newsletterTitle: "📬 Newsletter",
    newsletterText: "Sign up to receive updates on new products, suppliers and news from the world of artisan gelato.",
    contatti: "✉️ Contact:",
    instagramLink: "📷 Follow us on Instagram",
    facebookLink: "📘 Follow us on Facebook",
    updatesLink: "📬 Get updates",
    magazineLink: "📖 Trade magazine (Italy): Gelato Artigianale",
    navRivista: "📖 Magazine Gelato Artigianale",
    vetrinaSiteLink: "🍦 Gelato display case: hygiene, arrangement and allergen labels — bilanciamentovetrina.com",
    mapSiteLink: "🗺️ Map of ice cream parlours in Germany and Austria, with wheelchair access info — rollmatemobil.com",
    equipmentSiteLink: "🧊 Gelato equipment comparison — gelateriaattrezzature.com",
    equipmentSiteBadge: "(site under construction)",
    sisterDeSiteLink: "🇩🇪 German ice-cream ingredients comparison — eisdieleinfo.com",
    legalStrong: '© <span id="copyYear"></span> All rights reserved.',
    legalText: "Content compliant with applicable European regulations (incl. EU Regulation 2016/679 – GDPR). This portal is for informational and reference purposes only: no commercial use, reproduction, distribution or exploitation of the content is permitted without the written authorization of the owner.",
    disclaimerText: "The portal brings together, in a single search, everything an ice cream shop needs, with direct links to the manufacturers. Notice: the data on this portal is provided for informational purposes only. The comparison is purely theoretical and is based on data released by the companies or available on the web. No costs or other economic parameters are included.",
    selectPlaceholder: "— select —",
    selectAziendaPrima: "— select the company first —",
    pickerHintIncomplete: "Pick a valid product (from the suggestions) for both columns (Base and A) before comparing.",
    pickerHintDone: 'Comparison generated. Change any selection and press "Compare" again to update it.',
    caratteristica: "Feature",
    rowAzienda: "Company",
    rowProdotto: "Product",
    rowFonte: "Source",
    rowCittaPaese: "Company city / country",
    rowFondazione: "Founded / Group",
    rowCertificazioni: "Known certifications",
    rowRilevanzaDE: "DE market relevance",
    rowPosizionamento: "Positioning / USP",
    rowValutazioneQualita: "Quality rating (1-5)",
    rowNotePersonali: "Personal notes",
    emptyVal: "n/a — to be completed",
    sourceLink: "🔗 open source",
    nonValutato: "— not rated —",
    daValutareStar: "to be rated",
    toastValutazioneSalvata: "Rating saved ✓ (remember to export)",
    toastNotaSalvata: "Note saved ✓ (remember to export)",
    colCategoria: "Category",
    colValutazione: "Rating",
    colDettagli: "Details",
    doppioClicSito: "Open the company's official website",
    videoAziendale: "▶ Watch the company video (social media)",
    btnJoinUs: "🤝 Join us",
    joinTitle: "🤝 Join us",
    joinSubtitle: "Are you a manufacturer or a wholesaler? Add your products to the portal — it's free and takes two minutes.",
    joinLabelAzienda: "Company name *",
    joinLabelEmail: "Contact email *",
    joinLabelTipo: "You are",
    joinTipoAzienda: "Manufacturer",
    joinTipoGrossista: "Wholesaler or distributor",
    joinTipoAltro: "Other",
    joinLabelMessaggio: "Message (optional)",
    joinMessaggioPh: "Products you'd like to add, technical data sheets available…",
    joinSubmit: "Send request",
    joinSubmitting: "Sending…",
    toastJoinSuccess: "Thank you! We'll get back to you as soon as possible.",
    toastJoinError: "There was a problem sending your request. Please write to us directly at marcolestan@gelateriaingredienti.com",
    feedbackLink: "💬 Leave feedback",
    feedbackTitle: "💬 Leave feedback",
    feedbackSubtitle: "What do you think of the portal? Tell us about a problem, an idea, or simply what you like — it helps us improve.",
    feedbackLabelNome: "Name (optional)",
    feedbackLabelAzienda: "Company / gelato shop (optional)",
    feedbackLabelEmail: "Email (optional, if you'd like a reply)",
    feedbackLabelMessaggio: "Your feedback *",
    feedbackMessaggioPh: "What works well, what could be improved, ideas…",
    feedbackSubmit: "Send feedback",
    feedbackSubmitting: "Sending…",
    toastFeedbackSuccess: "Thank you so much for your feedback!",
    toastFeedbackError: "There was a problem sending your feedback. Please write to us directly at marcolestan@gelateriaingredienti.com",
    colCampione: "Info",
    colClick: "Clicks",
    btnRichiediCampione: "Request information",
    sampleTitle: "ℹ️ Request information",
    sampleSubtitle: "Fill in your details: we'll forward the request to the manufacturer of the chosen product.",
    sampleLabelGelateria: "Gelato shop name *",
    sampleLabelEmail: "Contact email *",
    sampleLabelTelefono: "Phone (optional)",
    sampleLabelNote: "Notes (optional)",
    sampleNotePh: "Request details, quantity of interest…",
    samplePrivacyLabel: "I have read and accept the <a href=\"#\" class=\"privacy-link\">privacy notice</a> (required) *",
    sampleSubmit: "Send request",
    sampleSubmitting: "Sending…",
    toastSampleSuccess: "Request sent! We'll get back to you as soon as possible.",
    toastSampleError: "There was a problem sending your request. Please write to us directly at marcolestan@gelateriaingredienti.com",
    colValutazionePubblica: "Public rating",
    btnLasciaValutazione: "Leave a rating",
    ratingTitle: "⭐ Leave a public rating",
    ratingSubtitle: "Your rating helps other gelato shops choose this product. It comes straight to us and we publish it.",
    ratingLabelStelle: "Your rating *",
    ratingLabelGelateria: "Gelato shop name *",
    ratingLabelEmail: "Contact email *",
    ratingLabelNote: "Comment (optional)",
    ratingNotePh: "What you liked or would change…",
    ratingPrivacyLabel: "I have read and accept the <a href=\"#\" class=\"privacy-link\">privacy notice</a> (required) *",
    ratingSubmit: "Send rating",
    ratingSubmitting: "Sending…",
    ratingStelleRequired: "Please select 1 to 5 stars.",
    toastRatingSuccess: "Thank you! Rating sent.",
    toastRatingError: "There was a problem sending your request. Please write to us directly at marcolestan@gelateriaingredienti.com",
    cookieBannerText: "We use Google Analytics and Microsoft Clarity to understand how the portal is used (anonymous, aggregated data). You can accept or decline — see the <a href=\"#\" class=\"privacy-link\">privacy notice</a>.",
    cookieAccept: "Accept",
    cookieReject: "Decline",
    joinPrivacyLabel: "I have read and accept the <a href=\"#\" class=\"privacy-link\">privacy notice</a> (required) *",
    footerPrivacyLink: "Privacy notice",
    privacyTitle: "🔒 Privacy notice",
    privacyBody: "<p><strong>Data controller:</strong> Marco Lestan, reachable at <a href=\"mailto:marcolestan@gelateriaingredienti.com\">marcolestan@gelateriaingredienti.com</a>.</p><p><strong>Data collected:</strong> company name, contact email address, type of business and optional message, entered voluntarily through the \"Join us\" form.</p><p><strong>Information request:</strong> if you use the \"Request information\" form on a product, we collect the gelato shop name, contact email, phone number and optional notes (e.g. request details), together with the selected product and manufacturer. This data is shared with the indicated manufacturer, solely to handle the information request.</p><p><strong>Feedback:</strong> if you use the \"Leave feedback\" form, we collect the message entered and, only if you voluntarily provide them, your name, company/gelato shop and contact email.</p><p><strong>Purpose:</strong> responding to the request to add products to the portal and managing the communications necessary for that purpose.</p><p><strong>Legal basis:</strong> performance of pre-contractual measures requested by the data subject (Art. 6(1)(b) GDPR), triggered voluntarily by submitting the form.</p><p><strong>Recipients and data transfer:</strong> the form is technically handled through Netlify, Inc., the website's hosting provider, which acts as data processor. Processing may also take place on servers located in the United States, in compliance with the standard contractual clauses approved by the European Commission. The data is not shared with third parties for commercial or marketing purposes.</p><p><strong>Retention:</strong> the data is kept for as long as necessary to handle the request and any subsequent relationship with your company.</p><p><strong>Data subject rights:</strong> you may at any time request access, rectification, erasure or restriction of the processing of your data by writing to the address above, and you have the right to lodge a complaint with the competent data protection authority.</p><p><strong>Analytics cookies (Google Analytics and Microsoft Clarity):</strong> if you give consent via the cookie banner, the portal uses Google Analytics and Microsoft Clarity to collect anonymous, aggregated usage statistics (pages visited, traffic source, visit duration, heatmaps and anonymous session recordings) in order to improve the service. This data is processed by Google Ireland Limited and by Microsoft Ireland Operations Limited, also on servers located in the United States, in compliance with the standard contractual clauses approved by the European Commission. You can withdraw consent at any time via your browser settings or by deleting cookies; if you decline or withdraw consent, the portal continues to work normally without any limitation.</p>",
    archiveVoci: "entries",
    archiveDi: "of",
    archiveTotali: "total",
    archiveMostrate400: "— showing the first 5000, refine your search",
    toastProdottoAggiunto: "Product added to the archive ✓",
    optZuccheri: "Sugars (PAC/POD already filled in)",
    optAcqua: "Water (for any recipe type)",
    optIngredientiBase: "Cream base ingredients (milk, cream…)",
    optFrutta: "Fruit (PAC/POD estimated from sugar content)",
    optArchivioCat: "(from your archive — PAC/POD to be entered by you)",
    optStimaRicalibrare: "estimate to be recalibrated",
    selectIngredientePh: "— choose an ingredient —",
    ricettaEmpty: "No ingredients yet — add one above.",
    toastProdottoNonTrovato: "Product not found in the archive — try again.",
    toastScegliIngrediente: "Choose an ingredient from the list or type a custom name.",
    pesoTotaleRicetta: "Total recipe weight",
    pacAssolutoCalcolato: "Calculated absolute PAC",
    podAssolutoCalcolato: "Calculated absolute POD",
    vetrinaImpostata: "Display case set to",
    targetPrefix: "target",
    correttoSuffix: "corrected",
    soloInformativo: "for informational/log purposes only",
    provaRicettaTitle: "🍓 Try your own recipe (fruit sorbet)",
    provaRicettaIntro: "Balancing calculator for fruit sorbets — independent from the display-case temperature tool below. Enter Fruit and Sucrose: Dextrose and Water are calculated automatically to hit the Target PAC exactly. You can choose between Fruit Neutral (stabilizer, fixed dose ~5 g/kg, no sugars) or Fruit Base (sugary paste, typical dose 50-100 g/kg depending on the product): with the Base, PAC/POD are no longer 0 and must come from your product's technical datasheet — too high a dose makes the gelato cloudy and hard to sell, stay within the range declared by the manufacturer. The resulting POD is still a consequence of the recipe, not always achievable together with the PAC.",
    prTotale: "Total recipe (g)",
    prFruttaScelta: "Chosen fruit",
    prFruttaG: "Fruit (g)",
    prSaccarosio: "Sucrose (g)",
    prGlucosio: "Glucose syrup DE32 (g) — optional",
    prInulina: "Inulin (g) — optional",
    prTipoSupporto: "Support product",
    prTipoNeutro: "Fruit Neutral (stabilizer, ~5 g/kg)",
    prTipoBase: "Fruit Base (sugary paste, 50-100 g/kg)",
    prDoseNeutro: "Fruit Neutral dose (g per kg of mix)",
    prDoseBase: "Fruit Base dose (g per kg of mix)",
    prDose50: "50 g/kg",
    prDose100: "100 g/kg",
    prBasePac: "Fruit Base PAC (per 100g)",
    prBasePod: "Fruit Base POD (per 100g)",
    prTargetPac: "Target PAC (%)",
    prHint: "Fruit, sugars and PAC/POD coefficients are the same as in the showcase calibration below — if your fruit isn't listed, the coefficients stay at 0 (rough approximation): use a refractometer for a real value.",
    prBaseHint: "30/55 are example values: replace them with the PAC/POD stated on your Fruit Base's technical datasheet. The dose (50 or 100 g/kg) depends on the product's concentration — always check the label: a dose too high compared to what's declared makes the gelato cloudy and unsellable.",
    prResDestrosio: "Calculated dextrose (g)",
    prResAcqua: "Calculated water (g)",
    prResNeutro: "Fruit Neutral (g)",
    prResBase: "Fruit Base (g)",
    prResPac: "Achieved absolute PAC (%)",
    prResPod: "Achieved absolute POD (%)",
    prResPodNote: "a consequence of the recipe, not freely settable",
    prResBrix: "Estimated Brix (°Bx)",
    prResBrixNote: "rough estimate — use a refractometer for the real value",
    prPodOk: "✅ Within the recommended range for fruit sorbet (28–35)",
    prPodOut: "⚠️ Outside the recommended range (28–35) — try increasing the Sucrose (it will lower the Dextrose needed) or change the fruit",
    prFeasibleWarn: "⚠️ Warning: negative quantity — reduce fruit/sucrose/glucose/inulin or increase the total recipe",
    rcTitle: "🎯 We'll optimize your recipe for free",
    ctaOptimizeFree: "🎯 Optimize your recipe for free",
    rcIntro: "Tell us which base you use (brand and type) and we'll help you optimize the recipe for your product — at no cost. If you like, also let us know which other ingredients you use: it helps us give more precise advice, but it's not required — what matters most to us is the base.",
    rcAltText: "You can also just send us the base or neutro (stabilizer) data alone: we'll suggest a complete recipe for you.",
    rcLabelBase: "Base brand and type *",
    rcBasePh: "E.g. Aromitalia DBF Master 50 classic tuttovegetale C/F",
    rcLabelEmail: "Contact email *",
    rcLabelNome: "Name (optional)",
    rcIngredientiLabel: "Which of these do you use? (optional — the rest doesn't matter)",
    rcIngDestrosio: "Dextrose",
    rcIngGlucosio: "Glucose",
    rcIngZuccheroInvertito: "Invert sugar",
    rcIngMaltodestrine: "Maltodextrins",
    rcIngEmulsionanti: "Emulsifiers",
    rcIngFruttosio: "Fructose",
    rcIngLatte: "Fresh pasteurized milk or whole milk",
    rcIngLatteGrassoPolvere: "Whole milk powder",
    rcIngLatteMagroPolvere: "Skimmed milk powder",
    rcIngPannaSpray: "Spray cream powder (creaminess adjuster)",
    rcLabelNote: "Additional notes (optional)",
    rcNotePh: "Other useful details about your recipe or production…",
    rcPrivacyLabel: "I have read and accept the <a href=\"#\" class=\"privacy-link\">privacy notice</a> (required) *",
    rcSubmit: "Send request",
    rcSubmitting: "Sending…",
    rcOrEmail: "Prefer to write to us directly? Email us at <a href=\"mailto:marcolestan@gelateriaingredienti.com\">marcolestan@gelateriaingredienti.com</a>.",
    rcOrCalc: "Want to try the sorbet balancing calculator yourself anyway? <a href=\"/calcolatore-ricetta-sorbetto\">Open it on its own page →</a>",
    rcLanding: "How the calculator works, what is free and FAQ: <a href=\"/ricetta-gelato-calcolatore.html\">read the dedicated page →</a>",
    rcPro: "Professional recipes in grams per kg (fiordilatte, lemon sorbet; page in Italian): <a href=\"/ricetta-gelato-professionale.html\">see the recipes →</a>",
    toastRicettaCtaSuccess: "Request sent! We'll get back to you as soon as possible with advice for your recipe.",
    toastRicettaCtaError: "Sending failed. Try again or email us directly.",
    verdictOk: "✓ Within target",
    verdictNessunIngrediente: "Add ingredients to the recipe to see the result.",
    verdictPacBassoPre: "⚠ Low PAC: risk of being too hard/icy in the display case (missing",
    verdictPacBassoPost: "points from the minimum)",
    verdictPacAltoPre: "⚠ High PAC: risk of being too soft/melted (",
    verdictPacAltoPost: "points above the maximum)",
    correzioneNotePre: "for",
    correzioneNotePost: "°C above 20°C (factor",
    correzioneNoteEnd: "/°C, to be calibrated)",
    geoNotSupported: "Geolocation not supported by this browser — enter the temperature manually.",
    geoInProgress: "Detecting location…",
    geoTempRilevataPre: "Outside temperature detected:",
    geoTempRilevataPost: "°C (Open-Meteo, current time).",
    geoMeteoError: "Couldn't read the weather — enter the temperature manually.",
    geoFetchError: "Error retrieving weather data (connection?) — enter the temperature manually.",
    geoPermessoNegato: "Location permission denied — enter the temperature manually.",
    curvaEmpty: "No points recorded yet.",
    toastInserisciTempPac: "Enter display case temperature and PAC.",
    toastPuntoAggiunto: "Point added to your curve ✓",
    toastRicettaEsportata: "Recipe and curve exported ✓",
    toastTaraturaImportata: "Calibration imported ✓",
    toastErroreFile: "Error in imported file:",
    cruscottoEmpty: "No station recorded yet — add one below.",
    postazioniEmpty: "No station recorded yet.",
    toastInserisciNomePostazione: 'Enter the station name (e.g. "Batch freezer 1").',
    toastPostazioneAggiunta: "Station added ✓",
    ricettaSenzaNome: "Unnamed recipe",
    toastDatiPrecompilati: "Data pre-filled below — enter the station name and confirm ✓",
    toastPostazioniEsportate: "Stations exported ✓",
    toastPostazioniImportate: "Stations imported ✓",
    toastAppInstallata: "App installed ✓",
    localeCode: "en-GB",
  },
  es: {
    badge: "datos de tu archivo real",
    title: "Búsqueda de empresas y productos para la heladería",
    brandSub: "plataforma independiente, sin patrocinios",
    subtitle: "Elige una categoría, luego compara dos productos — empresa, producto, características y tu valoración, uno al lado del otro.",
    gelatoinfoTagline: "GelatoInfo.app: el punto de acceso rápido al mundo de la heladería.",
    statAziendeLabel: "empresas",
    statProdottiLabel: "productos",
    statCategorieLabel: "categorías",
    statValutatiLabel: "ya valorados por ti",
    btnInstall: "📲 Instalar como app",
    iosHint: 'En iPhone/iPad: toca el icono <strong>Compartir</strong> en el navegador, luego <strong>"Añadir a inicio"</strong> para instalarla como app.',
    androidHint: '¿No ves el botón? Abre el menú <strong>⋮</strong> del navegador y elige <strong>"Instalar aplicación"</strong> o <strong>"Añadir a pantalla de inicio"</strong>.',
    docTitle: "📄 Normas de higiene para la producción de helado",
    docHint: "Normas para la prevención de bacterias en la producción de helado artesanal — disponible en italiano y en alemán.",
    testimonialsTitle: "📬 Lo que nos escriben los heladeros",
    testimonialsQuote: "\"Fácil de consultar, muy bonito: por fin un lugar donde encontrar todo lo que se necesita en el sector de la heladería artesanal. La solicitud de información funciona de verdad.\"",
    testimonialsNote: "Recibimos muchos mensajes con felicitaciones y sugerencias para mejorar el sitio, además de solicitudes de quienes querrían intercambiar un enlace con nosotros.",
    faqTitle: "❓ Preguntas frecuentes",
    faq2Q: "¿Cómo puedo comparar dos bases de helado de empresas distintas?",
    faq2A: "En la sección Comparar de este sitio puedes elegir una categoría de producto y comparar un producto Base con dos alternativas (A y B): el sistema muestra empresa, características técnicas y tus valoraciones personales lado a lado, para que veas de un vistazo las diferencias reales entre productos en lugar de fiarte solo de las fichas comerciales.",
    faq5Q: "¿Cuál es la diferencia técnica entre una base 50 y una base 100?",
    faq5A: "El número indica la dosis recomendada en gramos por litro de líquido. Una base 50 requiere más aportación por parte del heladero (azúcares, sólidos lácteos) y ofrece más control sobre la receta final; una base 100 está más estructurada y ya equilibrada, por lo que es más sencilla de usar pero con menos margen de personalización.",
    faq6Q: "¿Es posible solicitar información a los fabricantes a través del sitio?",
    faq6A: "Sí: en el Archivo, junto a cada producto, encontrarás el botón \"Solicitar información\": rellenas un formulario con tus datos y la solicitud se envía directamente a la empresa fabricante del producto seleccionado.",
    faq7Q: "¿El sitio y las herramientas de comparación son gratuitos?",
    faq7A: "Sí, el acceso a la base de datos, a la comparación de productos y a las herramientas de calibración es completamente gratuito y sin necesidad de registro: el sitio está pensado como una plataforma independiente y neutral, que no vende materias primas sino que ofrece datos técnicos.",
    navConfronta: "⚖️ Comparar",
    navTaratura: "🧊 Calibración vitrina",
    navProvaRicetta: "🍓 Prueba tu receta",
    navRicetteGelato: "🍨 Recetas de gelato",
    navArchivio: "📚 Archivo",
    navDocumenti: "📄 Documentos",
    navChiSiamo: "👤 Sobre mí",
    navTorteGelato: "🎂 Tartas heladas",
    navGhiaccioli: "🍧 Helados de palo",
    torteGelatoTitle: "🎂 Tartas heladas",
    torteGelatoText: "A lo largo de los años he realizado muchas tartas heladas, entre decoraciones, formas y combinaciones de sabores distintas. Aquí tienes una pequeña selección de mis trabajos.",
    navAziende: "🏢 Empresas",
    aziendeTitle: "🏢 Empresas",
    aziendeText: "Las empresas productoras de bases, pastas y semielaborados presentes en el archivo, con una breve ficha para cada una.",
    colFondazione: "Fundación",
    colCategorie: "Categorías",
    colCertificazioni: "Certificaciones",
    colPresenzaDE: "Presencia en Alemania",
    navNotizie: "📰 Noticias",
    navSpeciali: "🧪 Productos especiales",
    navFrutta: "🍓 Fruta congelada",
    navAromi: "🌿 Aromas",
    navScatole: "📦 Cajas para tartas",
    navPackaging: "🥤 Envases para helado",
    navIgiene: "🧼 Higiene y limpieza",
    featuredBadge: "⭐ Destacado",
    navGrossisti: "🚚 Mayoristas",
    navNewsletter: "📬 Newsletter",
    navMercatino: "🔄 Mercadillo",
    archiveExpand: "⛶ Ampliar",
    archiveCollapse: "✕ Cerrar",
    homeTrust: "✔ Gratis · ✔ Sin precios · ✔ Sin venta · ✔ Sin registro",
    catNote_vegane: "Bases sin ingredientes de origen animal, para helados y sorbetes veganos.",
    catNote_senzalattosio: "Bases sin lactosa para quien no tolera el azúcar de la leche.",
    catNote_basifrutta: "Bases para sorbetes y helados de fruta: dan estructura a la fruta o al puré que se añade.",
    catNote_baselatte: "Bases para helados de leche y crema: suelen llevar ya azúcares, leche en polvo y estabilizantes; se añade agua o leche y las pastas.",
    catNote_neutri: "Preparados que estabilizan el helado y le dan cuerpo sin añadir sabor: se usan con leche, azúcares y pastas o fruta.",
    catNote_addensanti: "Ingredientes que ligan el agua y dan estructura y cremosidad al helado; se usan en dosis pequeñas.",
    catNote_paste: "Concentrados de sabor (avellana, pistacho, vainilla y otros) para añadir a la base o a la mezcla blanca.",
    catNote_variegati: "Salsas y cremas densas para intercalar en el helado o usar como cobertura.",
    catNote_cioccolato: "Chocolate y cacao para los sabores de chocolate, en polvo, escamas o pastas.",
    catNote_zuccheri: "Azúcares y edulcorantes que regulan el dulzor, el punto de congelación y la textura del helado.",
    catNote_fibre: "Fibras solubles que dan cuerpo y ayudan a reducir los azúcares en las recetas.",
    catNote_polveri: "Leche y nata en polvo: aportan sólidos y grasa a la mezcla.",
    catNote_frutta: "Puré de fruta o fruta confitada para sorbetes, helados y decoración.",
    catNote_soft: "Mezclas para helado soft y frozen yogurt, para máquinas dispensadoras.",
    catNote_cremini: "Productos para preparar cremini y postres helados de mostrador.",
    catNote_proteine: "Productos ricos en proteínas para helados proteicos.",
    catNote_decorazioni: "Decoraciones para tartas heladas y copas.",
    catNote_yogurt: "Productos a base de yogur o ricotta para sabores frescos.",
    catNote_coloranti: "Colorantes alimentarios para helados, glaseados y decoración.",
    gsKicker: "🍨 Campaña 2027",
    gsTitle: "Helado seguro para todos",
    gsAlt: "¡Yo como helado seguro!",
    gsText: "Las alergias y las intolerancias no deben quitar el placer del helado. Busca en el archivo productos sin gluten o sin lactosa y, si tienes una heladería, descarga el cartel para tu escaparate: invita a los clientes a preguntar.",
    gsBtnGlutine: "🌾 Productos sin gluten",
    gsBtnLattosio: "🥛 Productos sin lactosa",
    gsBtnPoster: "⬇️ Descargar el cartel",
    gsNote: "La información sobre alérgenos sigue siendo obligatoria por ley: el cartel es una invitación a preguntar, no una garantía. Los datos del archivo deben comprobarse con el fabricante.",
    navGuida: "🎓 Guía",
    navScelte: "🧭 Cómo elegir",
    navCalc: "🧮 Calculador de recetas",
    navIoGelato: "🍨 Soy el helado",
    hdrVet: "🧊 Vitrina / Recetas",
    hdrTec: "⚙️ Tecnología",
    hdrMap: "🗺️ Heladerías / Mapa",
    hdrNina: "🎬 Historias de Nina",
    navLavoro: "💼 Empleo",
    navApp: "📲 Apps",
    notizieTitle: "📰 Noticias",
    notizieText: "Próximamente aquí encontrarás noticias y novedades del mundo del helado artesanal. ¡Vuelve a visitarnos!",
    btnShowExtraTools: "🧰 Mostrar calibración vitrina, estaciones y documentos",
    btnHideExtraTools: "🧰 Ocultar calibración vitrina, estaciones y documentos",
    chiSiamoTitle: "👤 Sobre mí",
    chiSiamoText: "Me llamo Marco y mi historia en el helado artesanal comienza en 1995, en el laboratorio. Aprendí el oficio sobre el terreno, siguiendo la producción en distintas heladerías — incluso entre las más importantes — y en los primeros años tuve la suerte de participar en cursos prácticos organizados directamente por varias empresas del sector, lo que me permitió conocer de cerca productos, bases y semielaborados de fabricantes diferentes, comparándolos en la práctica y no solo sobre el papel. Con los años adquirí también experiencia en la producción de tartas heladas, y más adelante me especialicé en la preparación de helados sin lactosa y veganos, un ámbito que requiere un conocimiento técnico específico de los ingredientes.",
    chiSiamoText2: "Hace tres años una disfunción del sistema nervioso me llevó a usar silla de ruedas, y desde entonces ya no puedo trabajar en el laboratorio a pleno rendimiento. Sin embargo, decidí no dejar que esa experiencia se perdiera: gelateriaingredienti.com nace para poner a disposición de quienes trabajan en el sector — heladeros, laboratorios, cualquiera que deba elegir entre las numerosas bases y pastas hoy en el mercado — el conocimiento práctico que he acumulado en casi treinta años, comparando de verdad los productos de empresas distintas en lugar de limitarme a enumerarlos.",
    chiSiamoCaption: "Marco Lestan junto al mantecador, en el laboratorio.",
    step1Title: "Elige la categoría a comparar",
    categoriaProdotto: "Categoría del producto",
    step2Title: "Elige los dos productos a comparar",
    colBase: "Base (referencia)",
    colA: "Opción A",
    colB: "Opción B",
    labelAzienda: "Empresa",
    labelProdotto: "Producto",
    labelCercaProdotto: "Busca empresa o producto",
    pickerSearchPh: "Ej. Leagel, Base Neutra…",
    pickerNonTrovato: "No se ha encontrado ningún producto con este nombre en esta categoría — elige una sugerencia de la lista.",
    btnConfronta: "⚖️ Comparar",
    pickerHintDefault: 'Escribe el nombre de la empresa o del producto en cada campo y elige una sugerencia, luego pulsa "Comparar".',
    step3Title: "Comparación",
    step3Hint: 'Las filas <strong>Valoración de calidad</strong> y <strong>Notas personales</strong> son las únicas que debes completar tú (todo lo demás procede de investigación pública en la web, como en tu archivo original) — escríbelas aquí durante la comparación: se guardan de inmediato en el archivo de abajo. Recuerda <strong>exportar</strong> para no perderlas.',
    archiveTitle: "📚 Archivo de productos",
    cerca: "Buscar",
    cercaPh: "Empresa, producto, detalles…",
    filtraCategoria: "Filtrar categoría",
    tutte: "Todas",
    solo: "Solo",
    tutti: "Todos",
    giaValutati: "Ya valorados",
    daValutare: "Por valorar",
    azzeraFiltri: "Borrar filtros",
    extraFiltersTitle: "🔎 Filtros de ingredientes (extra)",
    cercaBtn: "🔍 Buscar",
    archiveEmptyHintExtra: "Ningún producto coincide con esta combinación de filtros de ingredientes. <a id=\"linkAzzeraExtra\">Borrar los filtros extra</a> e intentarlo de nuevo.",
    extraFiltersNote: "Un producto sin marcar no significa que el ingrediente esté confirmado como ausente o presente — solo que aún no se ha verificado.",
    colAttributiExtra: "Atributos",
    attr_glutine: "Sin gluten",
    attr_lattosio: "Sin lactosa",
    attr_carragenina: "Sin carragenina",
    attr_proteine_evolute: "Con proteínas evolucionadas",
    attr_grassi_animali: "Con grasas animales",
    attr_grassi_vegetali: "Con grasas vegetales",
    attr_panna_spray: "Con nata spray",
    attr_inulina: "Con inulina",
    attr_fibre: "Con fibra",
    attr_addensanti: "Con espesantes",
    attr_emulsionanti: "Con emulsionantes",
    attr_fruttosio: "Con fructosa",
    addProductSummary: "➕ Añadir un producto al archivo",
    aziendaReq: "Empresa *",
    categoriaReq: "Categoría *",
    prodottoReq: "Producto (nombre/línea) *",
    campoLabel: "Campo",
    valutazioneQualita: "Valoración de calidad (1-5)",
    nonAncoraValutato: "— aún no valorado —",
    fonteFacoltativo: "Fuente (enlace, opcional)",
    notePersonali: "Notas personales",
    notePh: "Notas de pruebas directas, contactos, condiciones de suministro…",
    aggiungiAllArchivio: "Añadir al archivo",
    taraturaTitle: "🧊 Calibración de receta (vitrina)",
    taraturaIntro: 'Nacida del antiguo <a class="source-link" href="https://bilanciamentovetrina.com/" target="_blank" rel="noopener">bilanciamentovetrina.com</a> (hoy dedicado a la vitrina de helados): posición/clima → temperatura vitrina → receta con ingredientes → cálculo PAC/POD. Los coeficientes de los azúcares de abajo proceden de fuentes públicas de gelato-science (ver notas al final); los valores de corrección por temperatura y la curva PAC/vitrina son <strong>puntos de partida, a calibrar con tus propias pruebas directas</strong> — exactamente como la hoja "a rellenar" del sitio original.',
    tarStepA: "Posición &amp; temperatura exterior",
    btnGeo: "📍 Detectar posición y clima",
    geoStatusDefault: "Usa el GPS del dispositivo + Open-Meteo (gratuito) para leer la temperatura exterior actual. Alternativamente, introdúcela a mano aquí abajo.",
    tempEsterna: "Temperatura exterior (°C)",
    posizioneRilevata: "Posición detectada",
    tarStepB: "Vitrina &amp; tipo de producto",
    tempVetrinaAttuale: "Temperatura vitrina actual (°C)",
    tipoProdotto: "Tipo de producto",
    tipoCrema: "Helado de crema (target PAC 25–27, POD ~17)",
    tipoSorbetto: "Sorbete de fruta (target PAC 29–31, POD 28–35)",
    labelCrema: "Helado de crema",
    labelSorbetto: "Sorbete de fruta",
    tarStepC: "Receta &amp; ingredientes",
    nomeRicetta: "Nombre receta/sabor (opcional)",
    colIngrediente: "Ingrediente",
    colGrammi: "Gramos",
    colPctTotale: "% sobre el total",
    colPacCoeff: "PAC (coef.)",
    colPodCoeff: "POD (coef.)",
    ricettaCustomPh: "…o nombre de ingrediente personalizado",
    btnAddIngrediente: "➕ Añadir fila",
    ricettaHint: "Elige un azúcar (PAC/POD de fuentes públicas citadas al final), un ingrediente base como agua/leche/nata/yogur/ricotta (PAC/POD estimados, a recalibrar), una fruta concreta (PAC/POD estimados a partir del contenido típico de azúcares), o bien una base/pasta/fruta ya presente en tu archivo (empresa + producto, PAC/POD no registrados ahí por lo que parten de 0), o escribe un nombre personalizado. En cualquier caso siempre puedes corregir PAC y POD a mano en la tabla de abajo.",
    tarStepD: "Resultado del balanceo",
    btnAssegnaPostazione: "📦 Asignar a mantecador/vitrina",
    assegnaHint: "Envía sabor, PAC y temperatura vitrina de arriba a la gestión de mantecadores/vitrinas, aquí abajo.",
    curvaSummary: "📈 Tu curva de calibración PAC / temperatura vitrina (a construir con las pruebas directas)",
    curvaIntro: "Cada vez que compruebes sobre el terreno que una determinada receta (con un determinado PAC) se mantiene bien a una determinada temperatura de vitrina, añade una fila aquí: con el tiempo construyes TU curva real, más fiable que cualquier valor estándar de internet.",
    colTempVetrina: "Temp. vitrina (°C)",
    colPacTiene: "PAC que se mantiene bien",
    colNote: "Notas",
    curvaTempPh: "Temp. vitrina °C",
    curvaNotePh: "Notas (opcional)",
    btnAddCurva: "➕ Añadir punto",
    btnEsportaTaratura: "⬇️ Exportar receta + curva (JSON)",
    btnImporta: "⬆️ Importar (JSON)",
    postazioniTitle: "🧭 Gestión de mantecadores &amp; vitrinas",
    postazioniIntro: 'Nacida del antiguo <a class="source-link" href="https://bilanciamentovetrina.com/" target="_blank" rel="noopener">bilanciamentovetrina.com</a> (hoy dedicado a la vitrina de helados): un vistazo rápido a lo que hay en cada mantecador/vitrina en este momento — sabor, PAC, temperatura y estado. Es un registro manual (tú actualizas los datos), no una conexión directa a las máquinas.',
    nuovaPostazione: "➕ Nueva estación",
    nomePostazione: "Nombre de la estación *",
    tipo: "Tipo",
    mantecatore: "Mantecador",
    vetrina: "Vitrina",
    gustoRicetta: "Sabor/receta",
    temperaturaC: "Temperatura (°C)",
    stato: "Estado",
    stMantecazione: "En mantecación",
    stVetrina: "En vitrina / listo",
    stRifornire: "Por reponer",
    stEsaurito: "Agotado",
    facoltativo: "Opcional",
    btnAddPostazione: "➕ Añadir estación",
    postazioniAttive: "📋 Estaciones activas",
    colNome: "Nombre",
    colTempC: "Temp (°C)",
    colAggiornato: "Actualizado",
    btnEsportaPostazioni: "⬇️ Exportar estaciones (JSON)",
    newsletterTitle: "📬 Newsletter",
    newsletterText: "Regístrate para recibir actualizaciones sobre nuevos productos, proveedores y novedades del mundo del helado artesanal.",
    contatti: "✉️ Contacto:",
    instagramLink: "📷 Síguenos en Instagram",
    facebookLink: "📘 Síguenos en Facebook",
    updatesLink: "📬 Recibe novedades",
    magazineLink: "📖 Revista del sector (Italia): Gelato Artigianale",
    navRivista: "📖 Revista Gelato Artigianale",
    vetrinaSiteLink: "🍦 Vitrina de helados: higiene, colocación y alérgenos — bilanciamentovetrina.com",
    mapSiteLink: "🗺️ Mapa de heladerías en Alemania y Austria, con accesibilidad en silla de ruedas — rollmatemobil.com",
    equipmentSiteLink: "🧊 Comparativa de equipamiento para heladería — gelateriaattrezzature.com",
    equipmentSiteBadge: "(sitio en construcción)",
    sisterDeSiteLink: "🇩🇪 Comparador de ingredientes para heladería (alemán) — eisdieleinfo.com",
    legalStrong: '© <span id="copyYear"></span> Todos los derechos reservados.',
    legalText: "Contenidos conformes con la normativa europea vigente (incl. Reglamento UE 2016/679 – RGPD). Este portal tiene finalidad exclusivamente informativa y de consulta: no está permitido ningún uso comercial, reproducción, distribución o explotación de los contenidos sin autorización escrita del titular.",
    disclaimerText: "El portal reúne en una sola búsqueda todo lo que necesita la heladería, con enlaces directos a las empresas fabricantes. Aviso: los datos de este portal se ofrecen únicamente con fines informativos. La comparación es puramente teórica y se basa en los datos publicados por las empresas o disponibles en la web. No se indican costes ni otros parámetros económicos.",
    selectPlaceholder: "— selecciona —",
    selectAziendaPrima: "— selecciona primero la empresa —",
    pickerHintIncomplete: "Elige un producto válido (de las sugerencias) para ambas columnas (Base y A) antes de comparar.",
    pickerHintDone: 'Comparación generada. Cambia cualquier selección y pulsa de nuevo "Comparar" para actualizarla.',
    caratteristica: "Característica",
    rowAzienda: "Empresa",
    rowProdotto: "Producto",
    rowFonte: "Fuente",
    rowCittaPaese: "Ciudad / País de la empresa",
    rowFondazione: "Fundación / Grupo",
    rowCertificazioni: "Certificaciones conocidas",
    rowRilevanzaDE: "Relevancia mercado DE",
    rowPosizionamento: "Posicionamiento / USP",
    rowValutazioneQualita: "Valoración de calidad (1-5)",
    rowNotePersonali: "Notas personales",
    emptyVal: "n.d. — por completar",
    sourceLink: "🔗 abrir fuente",
    nonValutato: "— sin valorar —",
    daValutareStar: "por valorar",
    toastValutazioneSalvata: "Valoración guardada ✓ (recuerda exportar)",
    toastNotaSalvata: "Nota guardada ✓ (recuerda exportar)",
    colCategoria: "Categoría",
    colValutazione: "Valoración",
    colDettagli: "Detalles",
    doppioClicSito: "Abre el sitio web oficial de la empresa",
    videoAziendale: "▶ Ver el vídeo de la empresa (redes sociales)",
    btnJoinUs: "🤝 Únete a nosotros",
    joinTitle: "🤝 Únete a nosotros",
    joinSubtitle: "¿Eres una empresa fabricante o un mayorista? Añade tus productos al portal — es gratis y lleva dos minutos.",
    joinLabelAzienda: "Nombre de la empresa *",
    joinLabelEmail: "Email de contacto *",
    joinLabelTipo: "Sois",
    joinTipoAzienda: "Empresa fabricante",
    joinTipoGrossista: "Mayorista o distribuidor",
    joinTipoAltro: "Otro",
    joinLabelMessaggio: "Mensaje (opcional)",
    joinMessaggioPh: "Productos que os gustaría añadir, fichas técnicas disponibles…",
    joinSubmit: "Enviar solicitud",
    joinSubmitting: "Enviando…",
    toastJoinSuccess: "¡Gracias! Te responderemos lo antes posible.",
    toastJoinError: "Problema al enviar. Escríbenos directamente a marcolestan@gelateriaingredienti.com",
    feedbackLink: "💬 Déjanos tu feedback",
    feedbackTitle: "💬 Déjanos tu feedback",
    feedbackSubtitle: "¿Qué te parece el portal? Cuéntanos un problema, una idea o simplemente lo que te gusta — nos ayuda a mejorar.",
    feedbackLabelNome: "Nombre (opcional)",
    feedbackLabelAzienda: "Empresa / heladería (opcional)",
    feedbackLabelEmail: "Email (opcional, si quieres una respuesta)",
    feedbackLabelMessaggio: "Tu feedback *",
    feedbackMessaggioPh: "Qué funciona bien, qué mejorar, ideas…",
    feedbackSubmit: "Enviar feedback",
    feedbackSubmitting: "Enviando…",
    toastFeedbackSuccess: "¡Muchas gracias por tu feedback!",
    toastFeedbackError: "Problema al enviar. Escríbenos directamente a marcolestan@gelateriaingredienti.com",
    colCampione: "Info",
    colClick: "Clics",
    btnRichiediCampione: "Solicitar información",
    sampleTitle: "ℹ️ Solicitar información",
    sampleSubtitle: "Completa tus datos: reenviamos la solicitud a la empresa fabricante del producto elegido.",
    sampleLabelGelateria: "Nombre de la heladería *",
    sampleLabelEmail: "Email de contacto *",
    sampleLabelTelefono: "Teléfono (opcional)",
    sampleLabelNote: "Notas (opcional)",
    sampleNotePh: "Detalles de la solicitud, cantidad de interés…",
    samplePrivacyLabel: "He leído y acepto la <a href=\"#\" class=\"privacy-link\">política de privacidad</a> (obligatorio) *",
    sampleSubmit: "Enviar solicitud",
    sampleSubmitting: "Enviando…",
    toastSampleSuccess: "¡Solicitud enviada! Te contactaremos en cuanto sea posible.",
    toastSampleError: "Problema al enviar. Escríbenos directamente a marcolestan@gelateriaingredienti.com",
    colValutazionePubblica: "Valoración pública",
    btnLasciaValutazione: "Dejar una valoración",
    ratingTitle: "⭐ Dejar una valoración pública",
    ratingSubtitle: "Tu valoración ayuda a otras heladerías a elegir este producto. Nos llega directamente y la publicamos nosotros.",
    ratingLabelStelle: "Tu valoración *",
    ratingLabelGelateria: "Nombre de la heladería *",
    ratingLabelEmail: "Email de contacto *",
    ratingLabelNote: "Comentario (opcional)",
    ratingNotePh: "Qué te gustó o qué cambiarías…",
    ratingPrivacyLabel: "He leído y acepto la <a href=\"#\" class=\"privacy-link\">política de privacidad</a> (obligatorio) *",
    ratingSubmit: "Enviar valoración",
    ratingSubmitting: "Enviando…",
    ratingStelleRequired: "Selecciona de 1 a 5 estrellas.",
    toastRatingSuccess: "¡Gracias! Valoración enviada.",
    toastRatingError: "Problema al enviar. Escríbenos directamente a marcolestan@gelateriaingredienti.com",
    cookieBannerText: "Usamos Google Analytics y Microsoft Clarity para entender cómo se usa el portal (datos anónimos y agregados). Puedes aceptar o rechazar — consulta la <a href=\"#\" class=\"privacy-link\">política de privacidad</a>.",
    cookieAccept: "Aceptar",
    cookieReject: "Rechazar",
    joinPrivacyLabel: "He leído y acepto la <a href=\"#\" class=\"privacy-link\">política de privacidad</a> (obligatorio) *",
    footerPrivacyLink: "Política de privacidad",
    privacyTitle: "🔒 Política de privacidad",
    privacyBody: "<p><strong>Responsable del tratamiento:</strong> Marco Lestan, contactable en la dirección <a href=\"mailto:marcolestan@gelateriaingredienti.com\">marcolestan@gelateriaingredienti.com</a>.</p><p><strong>Datos recopilados:</strong> nombre de la empresa, dirección de email de contacto, tipo de actividad y mensaje opcional, introducidos voluntariamente a través del formulario \"Únete a nosotros\".</p><p><strong>Solicitud de información:</strong> si utilizas el formulario \"Solicitar información\" en un producto, recopilamos el nombre de la heladería, email de contacto, teléfono y notas opcionales (p. ej. detalles de la solicitud), junto con el producto y la empresa fabricante seleccionados. Estos datos se comunican a la empresa fabricante indicada, únicamente con el fin de gestionar la solicitud de información.</p><p><strong>Feedback:</strong> si utilizas el formulario \"Déjanos tu feedback\", recopilamos el mensaje introducido y, solo si los proporcionas voluntariamente, nombre, empresa/heladería y email de contacto.</p><p><strong>Finalidad:</strong> responder a la solicitud de inclusión de productos en el portal y gestionar las comunicaciones necesarias para dicho fin.</p><p><strong>Base jurídica:</strong> ejecución de medidas precontractuales solicitadas por el interesado (art. 6, apdo. 1, letra b, RGPD), activadas voluntariamente con el envío del formulario.</p><p><strong>Destinatarios y transferencia de datos:</strong> el formulario se gestiona técnicamente a través de Netlify, Inc., proveedor del servicio de alojamiento del sitio, que actúa como encargado del tratamiento. El tratamiento puede realizarse también en servidores ubicados en Estados Unidos, conforme a las cláusulas contractuales tipo aprobadas por la Comisión Europea. Los datos no se ceden a terceros con fines comerciales o de marketing.</p><p><strong>Conservación:</strong> los datos se conservan durante el tiempo necesario para gestionar la solicitud y la eventual relación posterior con vuestra empresa.</p><p><strong>Derechos del interesado:</strong> puedes solicitar en cualquier momento el acceso, rectificación, cancelación o limitación del tratamiento de tus datos escribiendo a la dirección indicada arriba, y tienes derecho a presentar una reclamación ante la autoridad de protección de datos personales.</p><p><strong>Cookies de análisis (Google Analytics y Microsoft Clarity):</strong> si das tu consentimiento a través del banner de cookies, el portal utiliza Google Analytics y Microsoft Clarity para recopilar estadísticas anónimas y agregadas sobre la navegación (páginas visitadas, procedencia del tráfico, duración de las visitas, mapas de calor y grabaciones anónimas de sesiones), con el fin de mejorar el servicio. Estos datos son tratados por Google Ireland Limited y por Microsoft Ireland Operations Limited, también en servidores en Estados Unidos, conforme a las cláusulas contractuales tipo aprobadas por la Comisión Europea. Puedes revocar el consentimiento en cualquier momento a través de la configuración del navegador o eliminando las cookies; si rechazas o revocas el consentimiento, el portal sigue funcionando con normalidad sin ninguna limitación.</p>",
    archiveVoci: "entradas",
    archiveDi: "de",
    archiveTotali: "totales",
    archiveMostrate400: "— mostradas las primeras 5000, afina la búsqueda",
    toastProdottoAggiunto: "Producto añadido al archivo ✓",
    optZuccheri: "Azúcares (PAC/POD ya completados)",
    optAcqua: "Agua (para cualquier tipo de receta)",
    optIngredientiBase: "Ingredientes base crema (leche, nata…)",
    optFrutta: "Fruta (PAC/POD estimados a partir del contenido de azúcares)",
    optArchivioCat: "(de tu archivo — PAC/POD a introducir por ti)",
    optStimaRicalibrare: "estimación a recalibrar",
    selectIngredientePh: "— elige un ingrediente —",
    ricettaEmpty: "Aún no hay ingredientes — añade uno aquí arriba.",
    toastProdottoNonTrovato: "Producto no encontrado en el archivo — inténtalo de nuevo.",
    toastScegliIngrediente: "Elige un ingrediente de la lista o escribe un nombre personalizado.",
    pesoTotaleRicetta: "Peso total de la receta",
    pacAssolutoCalcolato: "PAC absoluto calculado",
    podAssolutoCalcolato: "POD absoluto calculado",
    vetrinaImpostata: "Vitrina configurada",
    targetPrefix: "objetivo",
    correttoSuffix: "corregido",
    soloInformativo: "solo a título informativo/de registro",
    provaRicettaTitle: "🍓 Prueba tu propia receta (sorbete de fruta)",
    provaRicettaIntro: "Calculadora de equilibrio para sorbetes de fruta — independiente de la temperatura de la vitrina de abajo. Introduce Fruta y Sacarosa: la Dextrosa y el Agua se calculan automáticamente para alcanzar exactamente el PAC objetivo. Puedes elegir entre Neutro de fruta (estabilizante, dosis fija ~5 g/kg, sin azúcares) o Base de fruta (pasta azucarada, dosis típica 50-100 g/kg según el producto): con la Base, el PAC/POD ya no son 0 y hay que tomarlos de la ficha técnica de tu producto — una dosis demasiado alta vuelve el helado opaco y poco vendible, mantente dentro del rango declarado por el fabricante. El POD resultante sigue siendo una consecuencia de la receta, no siempre ajustable junto con el PAC.",
    prTotale: "Total de la receta (g)",
    prFruttaScelta: "Fruta elegida",
    prFruttaG: "Fruta (g)",
    prSaccarosio: "Sacarosa (g)",
    prGlucosio: "Jarabe de glucosa DE32 (g) — opcional",
    prInulina: "Inulina (g) — opcional",
    prTipoSupporto: "Producto de soporte",
    prTipoNeutro: "Neutro de fruta (estabilizante, ~5 g/kg)",
    prTipoBase: "Base de fruta (pasta azucarada, 50-100 g/kg)",
    prDoseNeutro: "Dosis de neutro de fruta (g por kg de mezcla)",
    prDoseBase: "Dosis de base de fruta (g por kg de mezcla)",
    prDose50: "50 g/kg",
    prDose100: "100 g/kg",
    prBasePac: "PAC base de fruta (por 100g)",
    prBasePod: "POD base de fruta (por 100g)",
    prTargetPac: "PAC objetivo (%)",
    prHint: "La fruta, los azúcares y los coeficientes PAC/POD son los mismos que en la calibración de vitrina de abajo — si tu fruta no está en la lista, los coeficientes se quedan en 0 (aproximación burda): usa un refractómetro para un valor real.",
    prBaseHint: "30/55 son valores de ejemplo: sustitúyelos por el PAC/POD indicados en la ficha técnica de tu base de fruta. La dosis (50 o 100 g/kg) depende de la concentración del producto — comprueba siempre la etiqueta: una dosis demasiado alta respecto a la declarada vuelve el helado opaco e invendible.",
    prResDestrosio: "Dextrosa calculada (g)",
    prResAcqua: "Agua calculada (g)",
    prResNeutro: "Neutro de fruta (g)",
    prResBase: "Base de fruta (g)",
    prResPac: "PAC absoluto obtenido (%)",
    prResPod: "POD absoluto obtenido (%)",
    prResPodNote: "consecuencia de la receta, no ajustable a voluntad",
    prResBrix: "Brix estimado (°Bx)",
    prResBrixNote: "estimación aproximada — usa un refractómetro para el valor real",
    prPodOk: "✅ Dentro del rango recomendado para sorbete de fruta (28–35)",
    prPodOut: "⚠️ Fuera del rango recomendado (28–35) — prueba a aumentar la Sacarosa (bajará la Dextrosa necesaria) o cambia de fruta",
    prFeasibleWarn: "⚠️ Atención: cantidad negativa — reduce fruta/sacarosa/glucosa/inulina o aumenta el total de la receta",
    rcTitle: "🎯 Optimizamos tu receta gratis",
    ctaOptimizeFree: "🎯 Optimiza gratis tu receta",
    rcIntro: "Escríbenos qué base usas (marca y tipo) y te ayudamos a optimizar la receta para tu producto — sin ningún coste. Si quieres, indícanos también qué otros ingredientes usas: nos ayuda a darte un consejo más preciso, pero no es obligatorio — lo que más nos importa es la base.",
    rcAltText: "También puedes enviarnos solo los datos de la base o del neutro que usas: te sugerimos nosotros una receta completa.",
    rcLabelBase: "Marca y tipo de base *",
    rcBasePh: "Ej. Aromitalia DBF Master 50 classic tuttovegetale C/F",
    rcLabelEmail: "Email de contacto *",
    rcLabelNome: "Nombre (opcional)",
    rcIngredientiLabel: "¿Cuáles de estos usas? (opcional — el resto es indiferente)",
    rcIngDestrosio: "Dextrosa",
    rcIngGlucosio: "Glucosa",
    rcIngZuccheroInvertito: "Azúcar invertido",
    rcIngMaltodestrine: "Maltodextrinas",
    rcIngEmulsionanti: "Emulsionantes",
    rcIngFruttosio: "Fructosa",
    rcIngLatte: "Leche fresca pasteurizada o leche entera",
    rcIngLatteGrassoPolvere: "Leche entera en polvo",
    rcIngLatteMagroPolvere: "Leche desnatada en polvo",
    rcIngPannaSpray: "Nata en polvo (ajustador de cremosidad)",
    rcLabelNote: "Notas adicionales (opcional)",
    rcNotePh: "Otros detalles útiles sobre tu receta o producción…",
    rcPrivacyLabel: "He leído y acepto la <a href=\"#\" class=\"privacy-link\">política de privacidad</a> (obligatorio) *",
    rcSubmit: "Enviar solicitud",
    rcSubmitting: "Enviando…",
    rcOrEmail: "¿Prefieres escribirnos directamente? Escríbenos a <a href=\"mailto:marcolestan@gelateriaingredienti.com\">marcolestan@gelateriaingredienti.com</a>.",
    rcOrCalc: "¿Quieres probar tú mismo el calculador de balance de sorbetes de todos modos? <a href=\"/calcolatore-ricetta-sorbetto\">Ábrelo en una página dedicada →</a>",
    rcLanding: "Cómo funciona el calculador, qué es gratis y preguntas frecuentes: <a href=\"/ricetta-gelato-calcolatore.html\">lee la página dedicada →</a>",
    rcPro: "Recetas profesionales en gramos por kg (fiordilatte, sorbete de limón; página en italiano): <a href=\"/ricetta-gelato-professionale.html\">ver las recetas →</a>",
    toastRicettaCtaSuccess: "¡Solicitud enviada! Te responderemos lo antes posible con consejos para tu receta.",
    toastRicettaCtaError: "Error al enviar. Inténtalo de nuevo o escríbenos directamente por email.",
    verdictOk: "✓ Dentro del objetivo",
    verdictNessunIngrediente: "Añade ingredientes a la receta para ver el resultado.",
    verdictPacBassoPre: "⚠ PAC bajo: riesgo de resultar demasiado duro/helado en vitrina (faltan",
    verdictPacBassoPost: "puntos para el mínimo)",
    verdictPacAltoPre: "⚠ PAC alto: riesgo de resultar demasiado blando/derretido (",
    verdictPacAltoPost: "puntos por encima del máximo)",
    correzioneNotePre: "por",
    correzioneNotePost: "°C por encima de 20°C (factor",
    correzioneNoteEnd: "/°C, a calibrar)",
    geoNotSupported: "Geolocalización no compatible con este navegador — introduce la temperatura a mano.",
    geoInProgress: "Detectando posición…",
    geoTempRilevataPre: "Temperatura exterior detectada:",
    geoTempRilevataPost: "°C (Open-Meteo, hora actual).",
    geoMeteoError: "No se ha podido leer el clima — introduce la temperatura a mano.",
    geoFetchError: "Error al obtener el clima (¿conexión?) — introduce la temperatura a mano.",
    geoPermessoNegato: "Permiso de ubicación denegado — introduce la temperatura a mano.",
    curvaEmpty: "Aún no hay ningún punto registrado.",
    toastInserisciTempPac: "Introduce la temperatura de vitrina y el PAC.",
    toastPuntoAggiunto: "Punto añadido a tu curva ✓",
    toastRicettaEsportata: "Receta y curva exportadas ✓",
    toastTaraturaImportata: "Calibración importada ✓",
    toastErroreFile: "Error en el archivo importado:",
    cruscottoEmpty: "Aún no hay ninguna estación registrada — añade una aquí abajo.",
    postazioniEmpty: "Aún no hay ninguna estación registrada.",
    toastInserisciNomePostazione: 'Introduce el nombre de la estación (ej. "Mantecador 1").',
    toastPostazioneAggiunta: "Estación añadida ✓",
    ricettaSenzaNome: "Receta sin nombre",
    toastDatiPrecompilati: "Datos precargados aquí abajo — escribe el nombre de la estación y confirma ✓",
    toastPostazioniEsportate: "Estaciones exportadas ✓",
    toastPostazioniImportate: "Estaciones importadas ✓",
    toastAppInstallata: "App instalada ✓",
    localeCode: "es-ES",
  },
};
function t(key){
  return (I18N[LANG] && I18N[LANG][key] !== undefined) ? I18N[LANG][key] : (I18N.it[key] !== undefined ? I18N.it[key] : key);
}
function translateStatic(){
  document.querySelectorAll('[data-i18n]').forEach(el => { el.textContent = t(el.getAttribute('data-i18n')); });
  document.querySelectorAll('[data-i18n-html]').forEach(el => { el.innerHTML = t(el.getAttribute('data-i18n-html')); });
  document.querySelectorAll('[data-i18n-ph]').forEach(el => { el.setAttribute('placeholder', t(el.getAttribute('data-i18n-ph'))); });
  const titleByLang = { it: 'Confronta Prodotti per Gelateria', de: 'Confronto Ingredienti Gelateria: Basi, Paste e Semilavorati a Confronto', en: 'Compare Gelato Products', es: 'Compara Productos para Heladería' };
  document.title = titleByLang[LANG] || titleByLang.it;
  const metaDesc = document.querySelector('meta[name="description"]');
  const descByLang = {
    it: 'Strumento per confrontare ingredienti, fornitori e parametri tecnici per gelateria',
    de: 'Confronto gratuito degli ingredienti per gelaterie, senza registrazione: confronta basi, paste e semilavorati di diversi produttori — PAC, POD, sostanza secca e prezzi indicativi, fianco a fianco.',
    en: 'Tool to compare ingredients, suppliers and technical parameters for gelato shops',
    es: 'Herramienta para comparar ingredientes, proveedores y parámetros técnicos para heladerías',
  };
  if (metaDesc) metaDesc.setAttribute('content', descByLang[LANG] || descByLang.it);
  document.documentElement.setAttribute('lang', LANG);
  const y = document.getElementById('copyYear');
  if (y) y.textContent = String(currentYear);
}
let currentYear = 2026;
function setLang(lang){
  LANG = (lang === 'de' || lang === 'en' || lang === 'es') ? lang : 'it';
  try { localStorage.setItem('preferredLang', LANG); } catch (e) {}
  document.getElementById('btnLangIT').classList.toggle('active', LANG === 'it');
  document.getElementById('btnLangDE').classList.toggle('active', LANG === 'de');
  document.getElementById('btnLangEN').classList.toggle('active', LANG === 'en');
  document.getElementById('btnLangES').classList.toggle('active', LANG === 'es');
  translateStatic();
  const resultCard = document.getElementById('resultCard');
  const wasCompareVisible = resultCard && resultCard.style.display !== 'none';
  if (typeof refreshCategorySelect === 'function') refreshCategorySelect();
  if (typeof refreshDatalists === 'function') refreshDatalists();
  if (typeof refreshPickerColumns === 'function') refreshPickerColumns(); // nota: nasconde resultCard come effetto collaterale
  if (typeof renderArchiveTable === 'function') renderArchiveTable();
  if (typeof refreshRicettaAddSelect === 'function') refreshRicettaAddSelect();
  if (typeof renderRicettaTable === 'function') renderRicettaTable();
  if (typeof renderCurvaTable === 'function') renderCurvaTable();
  if (typeof renderPostazioniTable === 'function') renderPostazioniTable();
  if (wasCompareVisible && typeof buildCompareTable === 'function') buildCompareTable();
  if (typeof refreshExtraToolsButtonLabel === 'function') refreshExtraToolsButtonLabel();
  if (typeof renderAziende === 'function') renderAziende();
}
window.setLang = setLang;

function refreshExtraToolsButtonLabel(){
  const btn = document.getElementById('btnToggleExtraTools');
  const el = document.getElementById('extraTools');
  if (!btn || !el) return;
  const isOpen = el.style.display !== 'none';
  btn.textContent = isOpen ? t('btnHideExtraTools') : t('btnShowExtraTools');
}
function toggleExtraTools(forceOpen){
  const el = document.getElementById('extraTools');
  if (!el) return;
  const isOpen = el.style.display !== 'none';
  const open = forceOpen !== undefined ? forceOpen : !isOpen;
  el.style.display = open ? '' : 'none';
  refreshExtraToolsButtonLabel();
}
window.toggleExtraTools = toggleExtraTools;
function openExtraToolsIfNeeded(targetId){
  if (targetId === 'taraturaCard' || targetId === 'postazioniCard' || targetId === 'documentiCard'){
    toggleExtraTools(true);
  }
}
window.openExtraToolsIfNeeded = openExtraToolsIfNeeded;

function closeSection(id){
  const el = document.getElementById(id);
  if (el) el.style.display = 'none';
}
window.closeSection = closeSection;
function openSection(id){
  const el = document.getElementById(id);
  if (el) el.style.display = '';
}
window.openSection = openSection;

function toggleDocPanel(lang){
  const panel = document.getElementById(lang === 'it' ? 'docPanelIT' : 'docPanelDE');
  const other = document.getElementById(lang === 'it' ? 'docPanelDE' : 'docPanelIT');
  if (other) other.classList.remove('open');
  if (panel) panel.classList.toggle('open');
  if (panel && panel.classList.contains('open')) panel.scrollIntoView({ behavior:'smooth', block:'nearest' });
}
window.toggleDocPanel = toggleDocPanel;

currentYear = new Date().getFullYear();
document.addEventListener('DOMContentLoaded', () => {
  const y = document.getElementById('copyYear');
  if (y) y.textContent = String(currentYear);
});

const RAW = window.ARCHIVE_DATA;

// Normalizza nomi azienda leggermente diversi tra il foglio "Confronto Aziende"
// e i fogli prodotto (es. "Fugar" vs "Fugar Produzione").
const COMPANY_ALIASES = {
  "Dreidoppel": "Dreidoppel GmbH",
  "Fugar": "Fugar Produzione",
  "Galatea": "Galatea (Gelinova)",
};
const COMPANIES = {};
RAW.companies.forEach(c => COMPANIES[c.azienda] = c);
function companyFor(azienda){
  return COMPANIES[azienda] || COMPANIES[COMPANY_ALIASES[azienda]] || null;
}

// Siti web ufficiali delle aziende (per apertura al doppio clic sul nome).
// Nota: solo siti verificati; le aziende assenti da questo elenco non hanno il link attivo.
const AZIENDA_WEBSITES = {
  "Aromitalia": "https://www.aromitalia.it/",
  "Babbi": "https://babbi.com/it",
  "Bechtolina": "https://www.bechtolina.com/",
  "Galiceanu Naturprodukte": "https://www.galiceanu-naturprodukte.eu/",
  "Comprital": "https://www.comprital.com/",
  "Cresco": "https://www.cresco.it/",
  "Disaronno Ingredients": "https://disaronnoingredients.it/",
  "Diversey (Solenis)": "https://products.solenis.com/it/",
  "Dreidoppel": "https://www.dreidoppel.de/",
  "Dreidoppel GmbH": "https://www.dreidoppel.de/",
  "Elenka": "https://www.elenka.eu/",
  "Ecolab": "https://www.ecolab.com/",
  "Fabbri 1905": "https://www.fabbri1905.com/",
  "Fugar": "https://www.fugar.it/",
  "Fugar Produzione": "https://www.fugar.it/",
  "Galatea": "https://www.galateagelati.it/",
  "Galatea (Gelinova)": "https://www.galateagelati.it/",
  "Gelami": "https://www.gelami.it/",
  "Geldue": "https://www.geldue.it/",
  "Giuso Guido": "https://www.giuso.it/",
  "HWR-Chemie GmbH": "https://hwr-chemie.de/en/",
  "Hygienewelt (ESB Engineering KG)": "https://hygienewelt.at/",
  "Idea Gelato": "https://www.ideagelato.com/",
  "IPSA": "https://www.ipsa.it/",
  "Krä (krae-shop.com)": "https://it.krae-shop.com/",
  "Leagel": "https://www.leagel.com/",
  "MarcaGel": "https://www.marcagel.com/",
  "Martini Gelato (Unigrà)": "https://www.martiniprofessional.it/",
  "MEC3": "https://www.mec3.com/",
  "Pernigotti": "https://www.pernigottigelatieri.com/",
  "Pramol-Chemie AG": "https://pramol.com/it/",
  "PreGel": "https://pregel.it/",
  "Presti": "https://presti-gelato.com/",
  "Prodotti Stella": "https://www.prodottistella.com/",
  "Prodotti Rubicone": "https://prodottirubicone.com/",
  "Torronalba": "https://torronalba.com/",
  "Toschi Vignola": "https://www.toschi.it/",
  "Unigel": "https://unigelitalia.com/",
  "AGRANA": "https://www.agrana.com/",
  "Albert Gelati": "https://www.albertgelati.com/",
  "Alma Semilavorati": "https://almasemilavorati.it/",
  "anona GmbH": "https://anona.de/",
  "Aromiosaar": "https://www.aromiosaar.de/",
  "BENEO GmbH (gruppo Südzucker)": "https://www.beneo.com/",
  "COPROB / Italia Zuccheri": "https://www.coprob.com/",
  "Cargill": "https://www.cargill.com/",
  "Città del Gelato": "https://cittadelgelato.com/",
  "Corman (gruppo Savencia)": "https://www.corman.pro/int/en/",
  "Cosucra Groupe Warcoing SA": "https://www.cosucra.com/",
  "D'Avino": "https://www.davinozucchero.it/",
  "DMK Group": "https://www.dmk.de/en/",
  "Deart Polistirolo": "https://deartpolistirolo.it/",
  "Disìo": "https://www.disiosrl.it/",
  "Ecco! Ingredients": "https://www.eccoingredients.com/",
  "Eurofides": "https://www.eurofides.com/",
  "Fonterra (NZMP)": "https://www.nzmp.com/",
  "Fructital": "https://www.fructital.it/",
  "Galam Ltd": "https://www.galamgroup.com/",
  "Gelatitalia": "https://gelatitalia.it/",
  "Gelimont": "https://www.gelimont.com/",
  "Gelq.it": "https://www.gelq.it/",
  "Gran Roma": "https://granroma.com/",
  "IFF Health Sciences (eredità Danisco/DuPont)": "https://healthsciences.iff.com/",
  "Imballaggi360": "https://imballaggi360.com/",
  "Inalpi S.p.A.": "https://www.inalpi.it/",
  "Ingredion Incorporated": "https://www.ingredion.com/",
  "Intensho (Tecnoblend)": "https://www.intensho.com/",
  "Lactalis Ingredients": "https://www.lactalisingredients.com/",
  "Matsutani Chemical Industry (JV con ADM)": "https://www.matsutani.co.jp/english/",
  "Mec3": "https://www.mec3.com/",
  "Modecor Italiana": "https://www.modecoritaliana.it/",
  "Pfeifer & Langen": "https://www.pfeifer-langen.com/en/",
  "Roquette": "https://www.roquette.com/",
  "Schwarzwaldmilch": "https://www.schwarzwaldmilch.de/",
  "Sensus (oggi Cosun Ingredients)": "https://www.cosuningredients.com/",
  "Südzucker AG": "https://www.suedzucker.com/",
  "Tate & Lyle PLC": "https://www.tateandlyle.com/",
  "Tecno Box": "https://www.tecnobox.net/",
  "Tereos": "https://www.tereos.com/",
  "Uelzena eG": "https://www.uelzena.de/en/",
  "Vreugdenhil Dairy Foods": "https://www.vreugdenhildairyfoods.com/",
  "Zucchero & C. Srl": "https://zuccheroec.it/",
};
// Video aziendali ufficiali trovati sui social/YouTube dell'azienda (solo link verificati
// con buona sicurezza — le aziende assenti da questo elenco non mostrano l'icona video).
const AZIENDA_VIDEOS = {
  "Torronalba": "https://www.youtube.com/watch?v=cqSugsSf4xU",
  "Toschi Vignola": "https://www.facebook.com/toschivignola/videos/toschi-vignola-spirito-e-dolcezza/1377177723017466/",
  "Martini Gelato (Unigrà)": "https://www.facebook.com/MartiniLineaGelato/videos/scopri-il-mondo-unigr%C3%A0-nel-nostro-nuovo-video-un-racconto-che-ripercorre-la-stor/454884325416934/",
  "Babbi": "https://www.youtube.com/watch?v=SbpXUCHsEB4",
  "Dreidoppel": "https://www.youtube.com/watch?v=qC4eArtRIIs",
  "Dreidoppel GmbH": "https://www.youtube.com/watch?v=qC4eArtRIIs",
  "Fabbri 1905": "https://www.youtube.com/watch?v=WLHBqlcE8xo",
  "Cresco": "https://www.youtube.com/watch?v=VhljTViT2hU",
  "Leagel": "https://www.youtube.com/watch?v=uOsFE8h2JX8",
  "Elenka": "https://www.youtube.com/watch?v=IcR9Ciljy1U",
  "Comprital": "https://www.youtube.com/watch?v=7Umlol6SLNc",
  "Pernigotti": "https://www.youtube.com/watch?v=xlvEAiYxTtI",
  "PreGel": "https://www.facebook.com/pregelspa/videos/torte-e-semifreddi/544361089568701/",
  "Fugar": "https://www.facebook.com/fugarproduzione/videos/linea-biologica-fugar-il-top-della-qualit%C3%A0-certificato-ccpb/10154948897326205/",
  "Fugar Produzione": "https://www.facebook.com/fugarproduzione/videos/linea-biologica-fugar-il-top-della-qualit%C3%A0-certificato-ccpb/10154948897326205/",
  "MEC3": "https://www.facebook.com/MEC3Gelato/videos/317519852201288/",
  "Aromitalia": "https://www.facebook.com/Aromitalia.it/videos/gusti-ke-gelato/709325463368300/",
  "Bechtolina": "https://www.instagram.com/bechtolina/reel/C0uKC8mIDmM/",
  "MarcaGel": "https://www.facebook.com/MarcaGelOfficial/videos/marcagel-ingredienti/297760604615548/",
  "Prodotti Stella": "https://www.facebook.com/prodottistella/videos/prodotti-stella-home-delivery/3829927303716084/",
  "Prodotti Rubicone": "https://www.instagram.com/reel/DFG51SDJCVl/",
  "Città del Gelato": "https://www.instagram.com/bottegacittadelgelato/reel/DIqP0kNIHP_/",
  "Gelatitalia": "https://www.instagram.com/reel/DbVfZocFdr7/",
  "IPSA": "https://www.facebook.com/ipsapergelateriaepasticceria/videos/le-paste-natural-by-gelatoipsa-con-il-mastro-gelatiere-antonio-genovese/533064314037330/",
};
function videoIconHtml(azienda){
  const url = AZIENDA_VIDEOS[azienda];
  if(!url) return '';
  return `<a href="${url}" target="_blank" rel="noopener noreferrer" class="azienda-video-link" title="${t('videoAziendale')}" onclick="event.stopPropagation()">🎬</a>`;
}
function aziendaLogoUrl(url){
  try{
    const host = new URL(url).hostname.replace(/^www\./,'');
    return `https://www.google.com/s2/favicons?domain=${host}&sz=64`;
  }catch(e){ return null; }
}
// Colore associato a ciascuna azienda (palette curata a mano, non estratta via pixel:
// il servizio logo gratuito non permette la lettura via canvas per motivi di CORS).
const AZIENDA_COLORS = {
  "Pernigotti": "#6B3F2A",
  "PreGel": "#1B5FA8",
  "Torronalba": "#8A5A2E",
  "Toschi Vignola": "#B2222A",
  "Martini Gelato (Unigrà)": "#1F4E79",
  "Giuso Guido": "#A32638",
  "Idea Gelato": "#1F7A5C",
  "Babbi": "#B8860B",
  "Dreidoppel GmbH": "#204A87",
  "Fabbri 1905": "#C41E24",
  "Cresco": "#2E6B3E",
  "Fugar Produzione": "#3C8A3E",
  "Galatea (Gelinova)": "#3E8E5A",
  "Giuso": "#A32638",
  "Leagel": "#3849A8",
  "MEC3": "#D2691E",
  "Aromitalia": "#6A3D9A",
  "Elenka": "#1E6FA8",
  "Comprital": "#1E8A8A",
  "Bechtolina": "#9E2A2A",
  "IPSA": "#C4681E",
  "MarcaGel": "#3D8C5F",
  "Prodotti Stella": "#B8860B",
  "Prodotti Rubicone": "#A02C3C",
  "Presti": "#8B3A62",
};
function aziendaColorFor(azienda){
  if(AZIENDA_COLORS[azienda]) return AZIENDA_COLORS[azienda];
  // fallback deterministico per aziende non ancora in palette: colore stabile ma distinto
  let hash = 0;
  for(let i=0;i<azienda.length;i++){ hash = (hash*31 + azienda.charCodeAt(i)) >>> 0; }
  const hue = hash % 360;
  return `hsl(${hue}, 55%, 34%)`;
}
const FEATURED_AZIENDE = ["Aromitalia", "Bechtolina", "Galiceanu Naturprodukte", "Elenka", "Fructital", "Disìo", "Comprital", "Agrimontana", "Presti", "Leagel", "Gran Roma", "Fabbri 1905", "MEC3", "Mec3", "Lebrì Nut", "Diversey (Solenis)"];
function aziendaIsFeatured(azienda){ return FEATURED_AZIENDE.indexOf(azienda) >= 0; }
function aziendaCellHtml(azienda){
  const featBadge = '';
  const url = AZIENDA_WEBSITES[azienda];
  const color = aziendaColorFor(azienda);
  const avatarImg = `<span class="azienda-avatar" style="background:${color}"></span>`;
  const videoIcon = videoIconHtml(azienda);
  if(url){
    return `${avatarImg}<a class="azienda-name azienda-link" style="color:${color}" href="${escAttr(url)}" target="_blank" rel="noopener" title="${t('doppioClicSito')}">${azienda}</a>${featBadge}${videoIcon}`;
  }
  return `${avatarImg}<span class="azienda-name" style="color:${color}">${azienda}</span>${featBadge}${videoIcon}`;
}

const SCHEMA = RAW.schema; // { categoria: [campo1, campo2, ...] }
const CATEGORIES = Object.keys(SCHEMA);

// Piccole icone decorative per categoria (emoji), mostrate accanto al nome nei menu e in archivio
const CATEGORY_ICONS = {
  "Basi Latte 50": "🥛",
  "Basi Latte 100": "🥛",
  "Basi Latte": "🥛",
  "Basi Frutta 50": "🍓",
  "Basi Frutta 100": "🍓",
  "Basi Frutta": "🍓",
  "Neutri": "⚪",
  "Paste Pistacchio": "🍃",
  "Paste Nocciola": "🌰",
  "Variegati Biscotto-Oreo": "🍪",
  "Variegati Amarena": "🍒",
  "Basi Vegane": "💧",
  "Basi Senza Lattosio": "🚫🥛",
  "Yogurt / Ricotta": "🍶",
  "Paste Vaniglia / Estratti": "🌼",
  "Pasta Biscotto": "🍪",
  "Pasta Caramello": "🍯",
  "Pasta Noce": "🥜",
  "Pasta Cioccolato Bianco": "🤍",
  "Cacao Polvere": "🟤",
  "Basi Semifreddi": "🍨",
  "Glassa": "✨",
  "Cioccolato": "🍫",
  "Decorazioni Torte": "🎂",
  "Coloranti": "🎨",
  "Addensanti e Stabilizzanti": "🧪",
  "Paste Frutta Secca Mista": "🥜",
  "Paste Aromatizzate Varie": "🧁",
  "Toppings e Variegati": "🍬",
  "Gelato Soft / Frozen Yogurt": "🍦",
  "Contenitori per Torte": "📦",
  "Decorazione Torte": "🎂",
  "Purea di Frutta": "🍓",
  "Frutta Congelata": "🧊",
  "Frutta Candita": "🍊",
  "Proteine": "💪",
  "Basi Pronte Speedy": "⚡",
};
function catIcon(cat){ return CATEGORY_ICONS[cat] || '📋'; }

const CATEGORY_ICON_IDS = {"Basi Latte": "ic-basi-latte", "Basi Frutta": "ic-basi-frutta", "Paste Pistacchio": "ic-pistacchio", "Paste Nocciola": "ic-nocciola", "Variegati Biscotto-Oreo": "ic-cookie", "Variegati Amarena": "ic-amarena", "Basi Vegane": "ic-vegan", "Basi Senza Lattosio": "ic-no-lactose", "Paste Vaniglia / Estratti": "ic-vaniglia", "Pasta Biscotto": "ic-biscotto", "Pasta Caramello": "ic-caramello", "Pasta Noce": "ic-noce", "Pasta Cioccolato Bianco": "ic-choc-bianco", "Cacao Polvere": "ic-cacao", "Basi Semifreddi": "ic-semifreddi", "Glassa": "ic-glassa", "Cioccolato": "ic-cioccolato", "Coloranti": "ic-coloranti", "Addensanti e Stabilizzanti": "ic-addensanti", "Paste Frutta Secca Mista": "ic-frutta-secca", "Paste Aromatizzate Varie": "ic-aromatizzate", "Toppings e Variegati": "ic-toppings", "Gelato Soft / Frozen Yogurt": "ic-soft", "Contenitori per Torte": "ic-box", "Decorazione Torte": "ic-cake", "Purea di Frutta": "ic-purea", "Frutta Congelata": "ic-frozen", "Basi Pronte Speedy": "ic-speedy", "Zucchero": "ic-zucchero", "Destrosio": "ic-destrosio", "Glucosio": "ic-glucosio", "Fruttosio": "ic-fruttosio", "Panna in Polvere": "ic-panna-polvere", "Latte Magro in Polvere": "ic-latte-magro", "Latte Intero in Polvere": "ic-latte-intero", "Maltodestrine": "ic-maltodestrine", "Inulina": "ic-inulina", "Fibre": "ic-fibre", "Cremini da Banco": "ic-cremini-banco"};
function catIconSvg(cat){
  const id = CATEGORY_ICON_IDS[cat] || 'ic-default';
  return `<svg class="cat-icon" aria-hidden="true"><use href="#${id}"></use></svg>`;
}


// Copia mutabile: qui vivono le modifiche (valutazione/note/nuove voci)
let archivio = RAW.products.map((p, i) => ({
  id: 'p' + i,
  azienda: p.azienda,
  categoria: p.categoria,
  prodotto: p.prodotto,
  fields: Object.assign({}, p.fields),
  valutazione: p.valutazione || "",
  note: p.note || "",
  fonte: p.fonte || "",
  attributi: Object.assign({}, p.attributi)
}));

// ---------- Helpers ----------
function uniqueSorted(arr){ return [...new Set(arr)].filter(Boolean).sort((a,b)=>a.localeCompare(b,'it')); }
function fmtVal(v){ if(v === null || v === undefined || v === "" || v === "n.d.") return `<span class="empty-val">${t('emptyVal')}</span>`; return v; }
function escAttr(s){ return String(s).replace(/"/g,'&quot;'); }
function fmtFonte(url){ if(!url) return null; return `<a class="source-link" href="${escAttr(url)}" target="_blank" rel="noopener">${t('sourceLink')}</a>`; }
function stars(v){
  if(!v) return `<span class="empty-val">${t('daValutareStar')}</span>`;
  const n = parseInt(v,10);
  return '<span class="stars">' + '★'.repeat(n) + '☆'.repeat(5-n) + '</span>';
}
function showToast(msg){ const t = document.getElementById('toast'); t.textContent = msg; t.classList.add('show'); setTimeout(()=> t.classList.remove('show'), 2200); }

function animateStatTo(el, target){
  target = Number(target) || 0;
  var start = parseInt((el.textContent||'0').replace(/[^0-9]/g,''),10) || 0;
  if(start === target){ el.textContent = target; return; }
  var t0 = null, dur = 700;
  function step(ts){
    if(!t0) t0 = ts;
    var p = Math.min((ts - t0) / dur, 1);
    var val = Math.round(start + (target - start) * p);
    el.textContent = val;
    if(p < 1) requestAnimationFrame(step); else el.textContent = target;
  }
  requestAnimationFrame(step);
}
function refreshStats(){
  animateStatTo(document.getElementById('statAziende'), uniqueSorted(archivio.map(e=>e.azienda)).length);
  animateStatTo(document.getElementById('statProdotti'), archivio.length);
  animateStatTo(document.getElementById('statCategorie'), CATEGORIES.length);
}

// ---------- Category / picker ----------
function refreshCategorySelect(){
  const sel = document.getElementById('categoriaSelect');
  const prev = sel.value;
  sel.innerHTML = CATEGORIES.map(c=>`<option value="${c}">${catIcon(c)} ${c}</option>`).join('');
  if(CATEGORIES.includes(prev)) sel.value = prev;

  const filterSel = document.getElementById('filterArchiveCategoria');
  const prevFilter = filterSel.value;
  filterSel.innerHTML = `<option value="">${t('tutte')}</option>` + CATEGORIES.map(c=>`<option value="${c}">${catIcon(c)} ${c}</option>`).join('');
  filterSel.value = prevFilter;

  const fCat = document.getElementById('f_categoria');
  fCat.innerHTML = CATEGORIES.map(c=>`<option value="${c}">${catIcon(c)} ${c}</option>`).join('');
  updateFormFieldLabels();
}
function refreshDatalists(){
  document.getElementById('aziendeList').innerHTML = uniqueSorted(archivio.map(e=>e.azienda)).map(a=>`<option value="${a}">`).join('');
}

// Etichetta univoca mostrata/cercata nel campo di ricerca: "Prodotto — Azienda"
// (il prodotto per primo perché è quasi sempre quello che l'utente ricorda,
// l'azienda in coda solo per distinguere prodotti omonimi di aziende diverse).
function pickerLabel(e){ return e.prodotto + ' — ' + e.azienda; }

function refreshPickerColumns(){
  const cat = document.getElementById('categoriaSelect').value;
  const entries = archivio.filter(e=>e.categoria===cat)
    .slice().sort((x,y)=> x.prodotto.localeCompare(y.prodotto,'it') || x.azienda.localeCompare(y.azienda,'it'));
  ['base','a'].forEach(col=>{
    const input = document.querySelector(`input.picker-search[data-col="${col}"]`);
    const datalist = document.getElementById('pickerList_' + col);
    datalist.innerHTML = entries.map(e=>`<option value="${escAttr(pickerLabel(e))}">`).join('');
    // se il valore digitato prima non corrisponde più a un prodotto valido
    // nella nuova categoria, azzera il campo invece di lasciare un residuo
    if(input.value && !entries.some(e=>pickerLabel(e)===input.value)) input.value = '';
    resolvePickerInput(col);
  });
  document.getElementById('resultCard').style.display = 'none';
}
function resolvePickerInput(col){
  const cat = document.getElementById('categoriaSelect').value;
  const input = document.querySelector(`input.picker-search[data-col="${col}"]`);
  const hintEl = document.querySelector(`.tipo-hint[data-col="${col}"]`);
  const val = input.value.trim();
  if(!val){ input.dataset.resolvedId = ''; hintEl.style.display = 'none'; return; }
  const match = archivio.find(e=>e.categoria===cat && pickerLabel(e)===val);
  if(match){
    input.dataset.resolvedId = match.id;
    hintEl.style.display = 'none';
  } else {
    input.dataset.resolvedId = '';
    hintEl.style.display = '';
    hintEl.textContent = t('pickerNonTrovato');
  }
}
document.getElementById('categoriaSelect').addEventListener('change', refreshPickerColumns);
document.querySelectorAll('input.picker-search').forEach(input=>{
  input.addEventListener('input', ()=> resolvePickerInput(input.dataset.col));
});

// ---------- Comparison ----------
function getSelectedEntry(col){
  const input = document.querySelector(`input.picker-search[data-col="${col}"]`);
  const id = input && input.dataset.resolvedId;
  return id ? (archivio.find(e=>e.id===id) || null) : null;
}

function editableCell(entry, field){
  if(field === 'note'){
    return `<textarea rows="2" onblur="updateEntryField('${entry.id}','note',this.value)">${entry.note||''}</textarea>`;
  }
}

function updateEntryField(id, field, value){
  const e = archivio.find(x=>x.id===id);
  if(!e) return;
  e[field] = value;
  refreshStats();
  renderArchiveTable();
  showToast(t('toastNotaSalvata'));
}

function buildCompareTable(){
  const base = getSelectedEntry('base'), a = getSelectedEntry('a');
  if(!base || !a){
    document.getElementById('pickerHint').textContent = t('pickerHintIncomplete');
    return;
  }
  const cat = base.categoria;
  const schemaFields = SCHEMA[cat] || [];
  const cBase = companyFor(base.azienda), cA = companyFor(a.azienda);

  let html = `<thead><tr><th>${t('caratteristica')}</th>`;
  html += `<th class="col-base">● Base — ${aziendaCellHtml(base.azienda)}</th>`;
  html += `<th class="col-a">● A — ${aziendaCellHtml(a.azienda)}</th>`;
  html += '</tr></thead><tbody>';

  function row(label, v1, v2){
    html += `<tr><td class="label-cell">${label}</td><td data-label="${escAttr(base.azienda)}">${fmtVal(v1)}</td><td data-label="${escAttr(a.azienda)}">${fmtVal(v2)}</td></tr>`;
  }
  row(t('rowAzienda'), aziendaCellHtml(base.azienda), aziendaCellHtml(a.azienda));
  row(t('rowProdotto'), base.prodotto, a.prodotto);
  schemaFields.forEach(f=>{
    row(f, base.fields[f], a.fields[f]);
  });
  row(t('rowCittaPaese'), cBase ? `${cBase.citta}, ${cBase.paese}` : null, cA ? `${cA.citta}, ${cA.paese}` : null);
  row(t('rowFondazione'), cBase && cBase.fondazione, cA && cA.fondazione);
  row(t('rowCertificazioni'), cBase && cBase.certificazioni, cA && cA.certificazioni);
  row(t('rowRilevanzaDE'), cBase && cBase.de, cA && cA.de);
  row(t('rowPosizionamento'), cBase && cBase.usp, cA && cA.usp);

  // Righe editabili
  html += `<tr class="editable-row"><td class="label-cell">${t('rowValutazioneQualita')}</td>
    <td data-label="${escAttr(base.azienda)}">${editableCell(base,'valutazione')}</td><td data-label="${escAttr(a.azienda)}">${editableCell(a,'valutazione')}</td></tr>`;

  html += '</tbody>';
  document.getElementById('compareTable').innerHTML = html;
  document.getElementById('resultCard').style.display = 'block';
  document.getElementById('pickerHint').textContent = t('pickerHintDone');
  document.getElementById('resultCard').scrollIntoView({behavior:'smooth', block:'start'});
}
document.getElementById('btnConfronta').addEventListener('click', buildCompareTable);

// ---------- Archive table ----------
const EXTRA_ATTR_KEYS = ['glutine','lattosio','carragenina','proteine_evolute','grassi_animali','grassi_vegetali','panna_spray','inulina','fibre','addensanti','emulsionanti','fruttosio'];
function activeExtraFilters(){
  return Array.from(document.querySelectorAll('.extraFilterChk:checked')).map(chk=>chk.dataset.attr);
}
function attributiPillsHtml(e){
  const at = e.attributi || {};
  const active = EXTRA_ATTR_KEYS.filter(k=>at[k]);
  if(!active.length) return '<span class="empty-val">—</span>';
  return active.map(k=>`<span class="attr-pill">${t('attr_'+k)}</span>`).join('');
}
function archiveColumnsForFilter(){
  const catFilter = document.getElementById('filterArchiveCategoria').value;
  if(catFilter && SCHEMA[catFilter]) return SCHEMA[catFilter];
  return [t('colDettagli')]; // colonna generica quando si vedono più categorie insieme
}
// ---- Ricerca tollerante agli errori (archivio) ----
function fzNorm(x){ return String(x||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9 ]+/g,' '); }
function fzDist(a, b, max){
  if(Math.abs(a.length - b.length) > max) return max + 1;
  let prev = [], cur = [];
  for(let j = 0; j <= b.length; j++) prev[j] = j;
  for(let i = 1; i <= a.length; i++){
    cur[0] = i; let rowMin = i;
    for(let j = 1; j <= b.length; j++){
      const c = a[i-1] === b[j-1] ? 0 : 1;
      cur[j] = Math.min(prev[j] + 1, cur[j-1] + 1, prev[j-1] + c);
      if(cur[j] < rowMin) rowMin = cur[j];
    }
    if(rowMin > max) return max + 1;
    const t = prev; prev = cur; cur = t;
  }
  return prev[b.length];
}
function fzWords(e){
  if(!e._fzw){
    const txt = fzNorm(e.azienda+' '+e.prodotto+' '+e.categoria);
    e._fzw = txt.split(' ').filter(w => w.length > 1);
  }
  return e._fzw;
}
function fuzzyMatchEntry(e, search){
  const toks = fzNorm(search).split(' ').filter(Boolean);
  if(!toks.length) return false;
  const words = fzWords(e);
  return toks.every(t => {
    const max = t.length >= 8 ? 2 : (t.length >= 4 ? 1 : 0);
    return words.some(w => w.indexOf(t) >= 0 || (max > 0 && fzDist(t, w.length > t.length + max ? w.slice(0, t.length + max) : w, max) <= max));
  });
}
function renderArchiveTable(){
  const search = document.getElementById('searchArchive').value.trim().toLowerCase();
  const catFilter = document.getElementById('filterArchiveCategoria').value;
  const extraFilters = activeExtraFilters();
  updateCatNote(catFilter);
  let rows = archivio.slice();
  if(catFilter) rows = rows.filter(e=>e.categoria===catFilter);
  if(extraFilters.length) rows = rows.filter(e => extraFilters.every(k => e.attributi && e.attributi[k]));
  let fuzzyUsed = false;
  if(search){
    const base = rows;
    rows = base.filter(e => (e.azienda+' '+e.categoria+' '+e.prodotto+' '+Object.values(e.fields).join(' ')+' '+e.note).toLowerCase().includes(search));
    if(!rows.length){
      // nessun risultato esatto: ricerca tollerante agli errori di battitura (es. "aromaitalia" -> Aromitalia)
      rows = base.filter(e => fuzzyMatchEntry(e, search));
      fuzzyUsed = rows.length > 0;
    }
  }
  rows.sort((x,y)=> x.azienda.localeCompare(y.azienda,'it') || x.prodotto.localeCompare(y.prodotto,'it'));

  const cols = archiveColumnsForFilter();
  document.getElementById('archiveHeadRow').innerHTML =
    `<th>${t('rowAzienda')}</th><th>${t('colCategoria')}</th><th>${t('rowProdotto')}</th>` +
    cols.map(c=>`<th>${c}</th>`).join('') +
    `<th>${t('colAttributiExtra')}</th><th>${t('colCampione')}</th>`;

  const tbody = document.getElementById('archiveTbody');
  tbody.innerHTML = rows.slice(0, 5000).map(e=>{
    const fieldCells = cols.map(c=>{
      const val = catFilter ? e.fields[c] : Object.entries(e.fields).map(([k,v])=>v?`${k}: ${v}`:null).filter(Boolean).join(' · ');
      return `<td>${val || '<span class="empty-val">—</span>'}</td>`;
    }).join('');
    const campioneCell = `<button type="button" class="btn small btn-campione" data-azienda="${escAttr(e.azienda)}" data-prodotto="${escAttr(e.prodotto)}" data-categoria="${escAttr(e.categoria)}">ℹ️ ${t('btnRichiediCampione')}</button>`;
    return `<tr${aziendaIsFeatured(e.azienda) ? ' class="row-featured"' : ''}>
      <td>${aziendaCellHtml(e.azienda)}</td>
      <td>${catIconSvg(e.categoria)} ${e.categoria}</td>
      <td>${e.prodotto}</td>
      ${fieldCells}
      <td>${attributiPillsHtml(e)}</td>
      <td>${campioneCell}</td>
    </tr>`;
  }).join('');
  document.getElementById('archiveCount').innerHTML = (fuzzyUsed ? '≈ ' : '') + (search ? '<span class="pulse-live-dot" aria-hidden="true"></span>' : '') + rows.length + ' ' + t('archiveVoci') + ' (' + t('archiveDi') + ' ' + archivio.length + ' ' + t('archiveTotali') + ')' + (rows.length>5000 ? ' ' + t('archiveMostrate400') : '');

  const badge = document.getElementById('extraFiltersActiveBadge');
  if(badge) badge.textContent = extraFilters.length ? extraFilters.length : '';
  const emptyHint = document.getElementById('archiveEmptyHint');
  if(emptyHint){
    if(rows.length === 0 && extraFilters.length){
      emptyHint.innerHTML = t('archiveEmptyHintExtra');
      emptyHint.style.display = 'block';
      const link = document.getElementById('linkAzzeraExtra');
      if(link) link.addEventListener('click', ()=>{
        document.querySelectorAll('.extraFilterChk').forEach(chk=> chk.checked=false);
        renderArchiveTable();
      });
    } else {
      emptyHint.style.display = 'none';
    }
  }
  refreshStats();
}

function renderAziende(){
  const grid = document.getElementById('aziendeGrid');
  if(!grid) return;
  const companies = (RAW.companies || []).slice().sort((a,b)=> a.azienda.localeCompare(b.azienda,'it'));
  grid.innerHTML = companies.map(c => `
    <div style="border:1px solid var(--line); border-radius:var(--radius); padding:14px; background:var(--cream-2);">
      <h3 style="margin:0 0 6px; font-size:1rem;">${c.azienda}${videoIconHtml(c.azienda)}</h3>
      <div style="font-size:0.82rem; color:var(--ink-soft); margin-bottom:8px;">${[c.citta, c.paese].filter(Boolean).join(' · ')}</div>
      <div style="font-size:0.85rem; line-height:1.5;">
        ${c.fondazione ? `<div><b>${t('colFondazione')}:</b> ${c.fondazione}</div>` : ''}
        ${c.categorie ? `<div><b>${t('colCategorie')}:</b> ${c.categorie}</div>` : ''}
        ${c.usp ? `<div style="margin-top:6px;">${c.usp}</div>` : ''}
        ${c.certificazioni ? `<div style="margin-top:6px;"><b>${t('colCertificazioni')}:</b> ${c.certificazioni}</div>` : ''}
        ${c.de ? `<div style="margin-top:6px;"><b>${t('colPresenzaDE')}:</b> ${c.de}</div>` : ''}
      </div>
    </div>
  `).join('');
}
document.getElementById('searchArchive').addEventListener('input', renderArchiveTable);
document.getElementById('filterArchiveCategoria').addEventListener('change', renderArchiveTable);
document.querySelectorAll('.extraFilterChk').forEach(chk=> chk.addEventListener('change', renderArchiveTable));
document.getElementById('btnCercaArchivio').addEventListener('click', renderArchiveTable);
document.getElementById('searchArchive').addEventListener('keydown', (ev)=>{ if(ev.key==='Enter'){ ev.preventDefault(); renderArchiveTable(); } });
document.getElementById('btnResetFilter').addEventListener('click', ()=>{
  document.getElementById('searchArchive').value='';
  document.getElementById('filterArchiveCategoria').value='';
  document.querySelectorAll('.extraFilterChk').forEach(chk=> chk.checked=false);
  renderArchiveTable();
});

// ---------- Add form ----------
function updateFormFieldLabels(){
  const cat = document.getElementById('f_categoria').value;
  const fields = SCHEMA[cat] || [];
  const labs = [document.getElementById('f_lab1'), document.getElementById('f_lab2'), document.getElementById('f_lab3')];
  const inputs = [document.getElementById('f_field1'), document.getElementById('f_field2'), document.getElementById('f_field3')];
  document.getElementById('f_field3_wrap').style.display = fields.length > 2 ? '' : 'none';
  labs.forEach((lab, i)=>{ if(fields[i]) lab.textContent = fields[i]; else lab.textContent = t('campoLabel') + ' ' + (i+1); });
  inputs.forEach(inp=> inp.value = '');
}
document.getElementById('f_categoria').addEventListener('change', updateFormFieldLabels);

document.getElementById('addForm').addEventListener('submit', function(ev){
  ev.preventDefault();
  const cat = document.getElementById('f_categoria').value;
  const fieldNames = SCHEMA[cat] || [];
  const fields = {};
  const inputs = [document.getElementById('f_field1').value.trim(), document.getElementById('f_field2').value.trim(), document.getElementById('f_field3').value.trim()];
  fieldNames.forEach((name,i)=> fields[name] = inputs[i] || '');

  const entry = {
    id: 'new' + Math.random().toString(36).slice(2,9),
    azienda: document.getElementById('f_azienda').value.trim(),
    categoria: cat,
    prodotto: document.getElementById('f_prodotto').value.trim(),
    fields,
    valutazione: document.getElementById('f_valutazione').value,
    fonte: document.getElementById('f_fonte').value.trim(),
    note: document.getElementById('f_note').value.trim()
  };
  archivio.push(entry);
  this.reset();
  refreshCategorySelect();
  refreshDatalists();
  refreshPickerColumns();
  renderArchiveTable();
  refreshRicettaAddSelect();
  showToast(t('toastProdottoAggiunto'));
});

// =====================================================================
// TARATURA RICETTA (vetrina) — ispirata a bilanciamentovetrina.com
// =====================================================================

// Coefficienti PAC/POD degli zuccheri (riferimento saccarosio = 100).
// Fonte: iceicedaddy.com — "Zuccheri utilizzati in gelati e sorbetti".
const SUGAR_DB = [
  { nome: "Saccarosio", pac: 100, pod: 100 },
  { nome: "Destrosio", pac: 190, pod: 70 },
  { nome: "Sciroppo di glucosio 42 DE", pac: 90, pod: 50 },
  { nome: "Sciroppo di glucosio 38 DE", pac: 45, pod: 24 },
  { nome: "Sciroppo di glucosio 21 DE", pac: 20, pod: 10 },
  { nome: "Zucchero invertito", pac: 190, pod: 130 },
  { nome: "Fruttosio", pac: 190, pod: 170 },
  { nome: "Lattosio", pac: 100, pod: 16 },
  { nome: "Maltodestrine 18 DE", pac: 34, pod: 21 },
];

// Ingredienti base (non zuccheri puri): PAC/POD stimati a partire dal
// contenuto tipico di lattosio (o dei suoi zuccheri semplici, per i
// prodotti "senza lattosio") applicato ai coefficienti del lattosio/
// glucosio già citati sopra — NON sono presi da un'unica tabella
// pubblicata per questi ingredienti (non l'abbiamo trovata), quindi sono
// ancora più "di partenza" degli zuccheri: il contenuto reale di lattosio
// varia per marca/lavorazione, quindi vanno ricalibrati con l'etichetta
// nutrizionale della tua materia prima ("di cui zuccheri" per 100 g).
const BASE_INGREDIENTI_DB = [
  { nome: "Acqua", pac: 0, pod: 0 },
  { nome: "Latte intero fresco", pac: 4.7, pod: 0.8 },
  { nome: "Latte senza lattosio", pac: 8.9, pod: 3.3 },
  { nome: "Panna fresca 35%", pac: 3.0, pod: 0.5 },
  { nome: "Panna senza lattosio", pac: 5.7, pod: 2.1 },
  { nome: "Yogurt fresco neutro intero", pac: 4.0, pod: 0.6 },
  { nome: "Ricotta / Quark", pac: 3.2, pod: 0.5 },
];

// Frutta fresca: PAC/POD stimati da % zuccheri tipica per 100g di parte
// edibile (fonte: tabelle nutrizionali my-personaltrainer.it, valori medi —
// un frutto reale varia per maturazione/varietà/stagione), applicando
// un'approssimazione unica "zuccheri = metà glucosio + metà fruttosio"
// (PAC 190, POD 120 per 100g di zuccheri) a tutti i frutti per coerenza:
// è una semplificazione (alcuni frutti hanno più saccarosio, es. banana,
// pesca, albicocca), quindi ANCHE questi sono punti di partenza — se hai
// misure dirette (rifrattometro °Brix) usale al posto di questi valori.
const FRUTTA_DB = [
  { nome: "Fragola", pac: 10.1, pod: 6.4 },
  { nome: "Lampone", pac: 12.4, pod: 7.8 },
  { nome: "Mirtillo", pac: 9.7, pod: 6.1 },
  { nome: "Limone", pac: 4.4, pod: 2.8 },
  { nome: "Arancia", pac: 14.8, pod: 9.4 },
  { nome: "Mandarino", pac: 33.4, pod: 21.1 },
  { nome: "Mela", pac: 19.0, pod: 12.0 },
  { nome: "Pera", pac: 16.7, pod: 10.6 },
  { nome: "Pesca", pac: 11.0, pod: 7.0 },
  { nome: "Albicocca", pac: 12.9, pod: 8.2 },
  { nome: "Banana", pac: 24.3, pod: 15.4 },
  { nome: "Mango", pac: 23.9, pod: 15.1 },
  { nome: "Ananas", pac: 19.0, pod: 12.0 },
  { nome: "Uva", pac: 29.6, pod: 18.7 },
  { nome: "Melone", pac: 14.1, pod: 8.9 },
  { nome: "Anguria / Cocomero", pac: 7.0, pod: 4.4 },
  { nome: "Cocco fresco", pac: 17.9, pod: 11.3 },
  { nome: "Succo di frutta 100% (media generica — varia per frutto, verifica col tuo)", pac: 27.6, pod: 17.4 },
  { nome: "Altro frutto non elencato (inserisci tu i valori)", pac: 0, pod: 0 },
];

// Target PAC/POD assoluto (% sul totale ricetta). Fonte: gelatoperpassione.it
// — "Cosa è la bilanciatura?".
const TARGET_RANGES = {
  crema:    { pacMin: 25, pacMax: 27, podMin: 15, podMax: 19, label: "Gelato alla crema" },
  sorbetto: { pacMin: 29, pacMax: 31, podMin: 28, podMax: 35, label: "Sorbetto alla frutta" },
};

// Punto di partenza (NON un dato certificato): quanti punti di PAC
// aggiungere al target per ogni grado sopra i 20°C esterni, per
// compensare lo scioglimento più rapido in vetrina. Tarare con
// l'esperienza diretta, come nel foglio "da compilare" del sito originale.
const DEFAULT_CORREZIONE_PER_GRADO = 0.15;

let ricetta = []; // { id, nome, grammi, pac, pod }
let curvaCalibrazione = []; // { tempVetrina, pac, note }

function ricettaTotali(){
  const totGrammi = ricetta.reduce((s,r)=> s + (parseFloat(r.grammi)||0), 0);
  const totPacEquiv = ricetta.reduce((s,r)=> s + (parseFloat(r.grammi)||0) * (parseFloat(r.pac)||0) / 100, 0);
  const totPodEquiv = ricetta.reduce((s,r)=> s + (parseFloat(r.grammi)||0) * (parseFloat(r.pod)||0) / 100, 0);
  const pacAssoluto = totGrammi > 0 ? (totPacEquiv / totGrammi) * 100 : 0;
  const podAssoluto = totGrammi > 0 ? (totPodEquiv / totGrammi) * 100 : 0;
  return { totGrammi, pacAssoluto, podAssoluto };
}

// Alcune categorie dell'archivio (Basi, Neutri) valgono solo per un tipo di
// ricetta (crema/latte oppure sorbetto/frutta): mostrarle tutte insieme nel
// menu "aggiungi ingrediente" porta a mescolare per errore una base latte in
// un sorbetto o viceversa. Qui filtriamo in base al tipo scelto in "Tipo
// prodotto" (#tarTipoProdotto).
const CATEGORIE_SOLO_CREMA = ["Basi Latte", "Basi Vegane", "Basi Senza Lattosio", "Basi Semifreddi"];
const CATEGORIE_SOLO_FRUTTA = ["Basi Frutta"];

// "Addensanti e Stabilizzanti" mescola neutri pensati per basi latte, per
// basi frutta, o universali: qui li classifichiamo prodotto per prodotto
// (in base a quanto dichiarato da azienda/scheda tecnica) così il filtro
// per tipo funziona anche dentro questa categoria, non solo tra categorie.
// "universale" = adatto sia a crema che a sorbetto, quindi resta visibile
// in entrambi i casi. Se un prodotto non è in questa lista (es. una nuova
// voce aggiunta in futuro), lo trattiamo come "universale" per non
// nasconderlo per errore.
const NEUTRO_TIPO_MAP = {
  "Bechtolina|Nr. 152a Neutral (cod. 001)": "universale",
  "Bechtolina|Nr. 152d Neutral (cod. 002)": "universale",
  "Bechtolina|Nr. 152f Neutral \"Fibre\" (cod. 271)": "universale",
  "Bechtolina|Nr. 152k Neutral (cod. 003)": "universale",
  "Bechtolina|Nr. 152k Neutral \"Fibre\" (cod. 272)": "universale",
  "Bechtolina|Nr. 152p Neutral (cod. 247)": "universale",
  "Bechtolina|Multigel P (cod. 120)": "universale",
  "Bechtolina|Multigel K (cod. 121)": "universale",
  "Bechtolina|Cremosa (cod. 156)": "crema",
  "Bechtolina|152c Struttura (cod. 139)": "universale",
  "IPSA|Whippy": "crema",
  "Presti|Neutro": "sorbetto",
  "Presti|Cremoso Top": "crema",
  "Città del Gelato|Neutro puro": "universale",
  "Città del Gelato|Neutro crema": "crema",
  "Città del Gelato|Neutro crema 10 FPO1": "crema",
  "Città del Gelato|Neutro frutta": "sorbetto",
  "Città del Gelato|Neutro universale": "universale",
  "Disìo|Miglioratori e integratori (gamma)": "universale",
};
function neutroTipoDi(p){
  return NEUTRO_TIPO_MAP[`${p.azienda}|${p.prodotto}`] || "universale";
}

function refreshRicettaAddSelect(){
  const sel = document.getElementById('ricettaAddSelect');
  const tipoSel = document.getElementById('tarTipoProdotto');
  const tipoRicetta = tipoSel ? tipoSel.value : 'crema'; // 'crema' oppure 'sorbetto'
  let html = `<option value="">${t('selectIngredientePh')}</option>`;
  html += `<optgroup label="${t('optZuccheri')}">` +
    SUGAR_DB.map((s,i)=>`<option value="s:${i}">${s.nome} (PAC ${s.pac} · POD ${s.pod})</option>`).join('') +
    `</optgroup>`;
  // L'acqua serve in ENTRAMBI i tipi di ricetta (è l'ingrediente "neutro" per
  // eccellenza, sia per creme che per sorbetti): resta sempre visibile, a
  // differenza degli altri ingredienti di BASE_INGREDIENTI_DB (latte, panna,
  // yogurt, ricotta) che sono specifici della crema.
  const idxAcqua = BASE_INGREDIENTI_DB.findIndex(s => s.nome === 'Acqua');
  if(idxAcqua !== -1){
    const s = BASE_INGREDIENTI_DB[idxAcqua];
    html += `<optgroup label="${t('optAcqua')}">` +
      `<option value="b:${idxAcqua}">${s.nome}</option>` +
      `</optgroup>`;
  }
  if(tipoRicetta === 'crema'){
    html += `<optgroup label="${t('optIngredientiBase')}">` +
      BASE_INGREDIENTI_DB.map((s,i)=>({s,i})).filter(({i})=>i!==idxAcqua)
        .map(({s,i})=>`<option value="b:${i}">${s.nome}${(s.pac||s.pod) ? ` (PAC ${s.pac} · POD ${s.pod}, ${t('optStimaRicalibrare')})` : ''}</option>`).join('') +
      `</optgroup>`;
  } else {
    html += `<optgroup label="${t('optFrutta')}">` +
      FRUTTA_DB.map((s,i)=>`<option value="f:${i}">${s.nome}${(s.pac||s.pod) ? ` (PAC ${s.pac} · POD ${s.pod}, ${t('optStimaRicalibrare')})` : ''}</option>`).join('') +
      `</optgroup>`;
  }
  // Collegamento con l'archivio basi/paste/frutta già esistente nel confronto prodotti,
  // filtrato per tipo di ricetta così non si mescolano basi/neutri latte e frutta.
  CATEGORIES.forEach(cat => {
    if(CATEGORIE_SOLO_CREMA.includes(cat) && tipoRicetta !== 'crema') return;
    if(CATEGORIE_SOLO_FRUTTA.includes(cat) && tipoRicetta !== 'sorbetto') return;
    let prods = archivio.filter(p => p.categoria === cat);
    if(cat === 'Addensanti e Stabilizzanti'){
      prods = prods.filter(p => {
        const nt = neutroTipoDi(p);
        return nt === 'universale' || nt === tipoRicetta;
      });
    }
    if(prods.length === 0) return;
    html += `<optgroup label="${cat} ${t('optArchivioCat')}">` +
      prods.map(p => `<option value="p:${p.id}">${p.azienda} — ${p.prodotto}</option>`).join('') +
      `</optgroup>`;
  });
  sel.innerHTML = html;
}

function renderRicettaTable(){
  const { totGrammi } = ricettaTotali();
  const tbody = document.getElementById('ricettaTbody');
  if(ricetta.length === 0){
    tbody.innerHTML = `<tr><td colspan="6" class="empty-val">${t('ricettaEmpty')}</td></tr>`;
  } else {
    tbody.innerHTML = ricetta.map(r=>{
      const pct = totGrammi > 0 ? ((parseFloat(r.grammi)||0) / totGrammi * 100).toFixed(1) : '0.0';
      return `<tr>
        <td>${r.nome}</td>
        <td><input type="number" step="1" value="${r.grammi}" class="ricetta-input-grammi" onchange="updateRicettaRow('${r.id}','grammi',this.value)"></td>
        <td>${pct}%</td>
        <td><input type="number" step="0.1" value="${r.pac}" class="ricetta-input-coef" onchange="updateRicettaRow('${r.id}','pac',this.value)"></td>
        <td><input type="number" step="0.1" value="${r.pod}" class="ricetta-input-coef" onchange="updateRicettaRow('${r.id}','pod',this.value)"></td>
        <td><button class="btn small outline" onclick="removeRicettaRow('${r.id}')">✕</button></td>
      </tr>`;
    }).join('');
  }
  renderRisultato();
}
function updateRicettaRow(id, field, value){
  const r = ricetta.find(x=>x.id===id);
  if(!r) return;
  r[field] = value;
  renderRicettaTable();
}
function removeRicettaRow(id){
  ricetta = ricetta.filter(x=>x.id!==id);
  renderRicettaTable();
}
document.getElementById('btnAddIngrediente').addEventListener('click', ()=>{
  const selVal = document.getElementById('ricettaAddSelect').value;
  const customNome = document.getElementById('ricettaCustomNome').value.trim();
  let nome, pac = 0, pod = 0;
  if(selVal.startsWith('s:')){
    const s = SUGAR_DB[parseInt(selVal.slice(2),10)];
    nome = s.nome; pac = s.pac; pod = s.pod;
  } else if(selVal.startsWith('b:')){
    const b = BASE_INGREDIENTI_DB[parseInt(selVal.slice(2),10)];
    nome = b.nome; pac = b.pac; pod = b.pod;
  } else if(selVal.startsWith('f:')){
    const f = FRUTTA_DB[parseInt(selVal.slice(2),10)];
    nome = f.nome; pac = f.pac; pod = f.pod;
  } else if(selVal.startsWith('p:')){
    const prod = archivio.find(p => p.id === selVal.slice(2));
    if(!prod){ showToast(t('toastProdottoNonTrovato')); return; }
    nome = `${prod.azienda} — ${prod.prodotto}`;
    // L'archivio non ha PAC/POD (non sono tra i campi tracciati per basi/paste/frutta):
    // restano a 0 finché non li inserisci tu dalla scheda tecnica del fornitore.
  } else if(customNome){
    nome = customNome;
  } else {
    showToast(t('toastScegliIngrediente'));
    return;
  }
  ricetta.push({ id: 'ing' + Math.random().toString(36).slice(2,9), nome, grammi: 0, pac, pod });
  document.getElementById('ricettaCustomNome').value = '';
  document.getElementById('ricettaAddSelect').value = '';
  renderRicettaTable();
});

function renderRisultato(){
  const box = document.getElementById('risultatoBox');
  const { totGrammi, pacAssoluto, podAssoluto } = ricettaTotali();
  const tipo = document.getElementById('tarTipoProdotto').value;
  const target = TARGET_RANGES[tipo];
  const tempEsterna = parseFloat(document.getElementById('tarTempEsterna').value);
  const tempVetrina = document.getElementById('tarTempVetrina').value;

  const targetLabelKey = tipo === 'sorbetto' ? 'labelSorbetto' : 'labelCrema';
  const targetLabel = t(targetLabelKey);

  let correzione = 0;
  let correzioneNote = '';
  if(!isNaN(tempEsterna) && tempEsterna > 20){
    correzione = (tempEsterna - 20) * DEFAULT_CORREZIONE_PER_GRADO;
    correzioneNote = `+${correzione.toFixed(2)} PAC ${t('correzioneNotePre')} ${(tempEsterna-20).toFixed(1)}${t('correzioneNotePost')} ${DEFAULT_CORREZIONE_PER_GRADO}${t('correzioneNoteEnd')}`;
  }
  const targetMinCorretto = target.pacMin + correzione;
  const targetMaxCorretto = target.pacMax + correzione;

  let stato = 'ok', verdict = `${t('verdictOk')} (${targetMinCorretto.toFixed(1)}–${targetMaxCorretto.toFixed(1)})`;
  if(totGrammi === 0){
    stato = ''; verdict = t('verdictNessunIngrediente');
  } else if(pacAssoluto < targetMinCorretto){
    stato = 'low';
    verdict = `${t('verdictPacBassoPre')} ${(targetMinCorretto-pacAssoluto).toFixed(1)} ${t('verdictPacBassoPost')}`;
  } else if(pacAssoluto > targetMaxCorretto){
    stato = 'high';
    verdict = `${t('verdictPacAltoPre')}${(pacAssoluto-targetMaxCorretto).toFixed(1)} ${t('verdictPacAltoPost')}`;
  }

  box.innerHTML = `
    <div class="result-panel ${stato}">
      <div class="result-grid">
        <div class="result-tile"><div class="rt-label">${t('pesoTotaleRicetta')}</div><div class="rt-value">${totGrammi.toFixed(0)} g</div></div>
        <div class="result-tile"><div class="rt-label">${t('pacAssolutoCalcolato')}</div><div class="rt-value">${pacAssoluto.toFixed(1)}</div><div class="rt-sub">${t('targetPrefix')} ${targetLabel}: ${target.pacMin}–${target.pacMax}${correzione ? ' (' + targetMinCorretto.toFixed(1) + '–' + targetMaxCorretto.toFixed(1) + ' ' + t('correttoSuffix') + ')' : ''}</div></div>
        <div class="result-tile"><div class="rt-label">${t('podAssolutoCalcolato')}</div><div class="rt-value">${podAssoluto.toFixed(1)}</div><div class="rt-sub">${t('targetPrefix')} ${targetLabel}: ${target.podMin}–${target.podMax}</div></div>
        <div class="result-tile"><div class="rt-label">${t('vetrinaImpostata')}</div><div class="rt-value">${tempVetrina ? tempVetrina + '°C' : '—'}</div><div class="rt-sub">${t('soloInformativo')}</div></div>
      </div>
      <div class="verdict">${verdict}</div>
      ${correzioneNote ? `<div class="hint" style="margin-top:10px;">${correzioneNote}</div>` : ''}
    </div>`;
}
document.getElementById('tarTipoProdotto').addEventListener('change', renderRisultato);
document.getElementById('tarTipoProdotto').addEventListener('change', refreshRicettaAddSelect);
document.getElementById('tarTempEsterna').addEventListener('input', renderRisultato);
document.getElementById('tarTempVetrina').addEventListener('input', renderRisultato);

// ---------- Posizione + meteo (Open-Meteo, gratuito, senza API key) ----------
document.getElementById('btnGeo').addEventListener('click', () => {
  const status = document.getElementById('geoStatus');
  if(!navigator.geolocation){
    status.textContent = t('geoNotSupported');
    return;
  }
  status.textContent = t('geoInProgress');
  navigator.geolocation.getCurrentPosition(async (pos) => {
    const { latitude, longitude } = pos.coords;
    document.getElementById('tarPosizione').value = `${latitude.toFixed(3)}, ${longitude.toFixed(3)}`;
    try {
      const res = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m`);
      const data = await res.json();
      const temp = data && data.current && data.current.temperature_2m;
      if(typeof temp === 'number'){
        document.getElementById('tarTempEsterna').value = temp;
        status.textContent = `${t('geoTempRilevataPre')} ${temp}${t('geoTempRilevataPost')}`;
        renderRisultato();
      } else {
        status.textContent = t('geoMeteoError');
      }
    } catch(err){
      status.textContent = t('geoFetchError');
    }
  }, () => {
    status.textContent = t('geoPermessoNegato');
  });
});

// ---------- Curva di calibrazione personale ----------
function renderCurvaTable(){
  const tbody = document.getElementById('curvaTbody');
  if(curvaCalibrazione.length === 0){
    tbody.innerHTML = `<tr><td colspan="4" class="empty-val">${t('curvaEmpty')}</td></tr>`;
    return;
  }
  tbody.innerHTML = curvaCalibrazione.slice().sort((a,b)=>a.tempVetrina-b.tempVetrina).map((c,i)=>`
    <tr>
      <td>${c.tempVetrina}°C</td><td>${c.pac}</td><td>${c.note || '<span class="empty-val">—</span>'}</td>
      <td><button class="btn small outline" onclick="removeCurvaRow(${i})">✕</button></td>
    </tr>`).join('');
}
window.removeCurvaRow = function(sortedIndex){
  const sorted = curvaCalibrazione.slice().sort((a,b)=>a.tempVetrina-b.tempVetrina);
  const target = sorted[sortedIndex];
  curvaCalibrazione = curvaCalibrazione.filter(c => c !== target);
  renderCurvaTable();
};
document.getElementById('btnAddCurva').addEventListener('click', () => {
  const tempV = parseFloat(document.getElementById('curvaTemp').value);
  const p = parseFloat(document.getElementById('curvaPac').value);
  if(isNaN(tempV) || isNaN(p)){ showToast(t('toastInserisciTempPac')); return; }
  curvaCalibrazione.push({ tempVetrina: tempV, pac: p, note: document.getElementById('curvaNote').value.trim() });
  document.getElementById('curvaTemp').value = '';
  document.getElementById('curvaPac').value = '';
  document.getElementById('curvaNote').value = '';
  renderCurvaTable();
  showToast(t('toastPuntoAggiunto'));
});

refreshRicettaAddSelect();
renderRicettaTable();
renderCurvaTable();

// =====================================================================
// PROVA UNA TUA RICETTA — bilanciamento sorbetto alla frutta, standalone
// (NON collegato a vetrina/temperatura esterna): risolve il Destrosio per
// centrare il Target PAC, l'Acqua completa il totale. Stessa logica del
// foglio Excel scaricabile "Ricetta_sorbetto_frutta.xlsx".
// =====================================================================

// =====================================================================
// GESTIONE MANTECATORI & VETRINE — ispirata a bilanciamentovetrina.com
// =====================================================================
let postazioni = []; // { id, nome, tipo, gusto, pac, temp, stato, note, aggiornato }

const STATO_KEYS = ['mantecazione', 'vetrina', 'rifornire', 'esaurito'];
const STATO_I18N_KEYS = { mantecazione: 'stMantecazione', vetrina: 'stVetrina', rifornire: 'stRifornire', esaurito: 'stEsaurito' };
function statoLabel(k){ return t(STATO_I18N_KEYS[k]); }
const STATO_LABELS = new Proxy({}, { get: (_, k) => statoLabel(k) });

function nowStamp(){
  return new Date().toLocaleString(t('localeCode'), { day:'2-digit', month:'2-digit', hour:'2-digit', minute:'2-digit' });
}

function renderCruscotto(){
  const row = document.getElementById('cruscottoRow');
  if(postazioni.length === 0){
    row.innerHTML = `<span class="hint" style="margin:0;">${t('cruscottoEmpty')}</span>`;
    return;
  }
  const counts = { mantecazione:0, vetrina:0, rifornire:0, esaurito:0 };
  postazioni.forEach(p => { if(counts[p.stato] !== undefined) counts[p.stato]++; });
  row.innerHTML = STATO_KEYS.map(k =>
    `<span class="cruscotto-pill"><b>${counts[k]}</b> ${STATO_LABELS[k]}</span>`
  ).join('');
}

function renderPostazioniTable(){
  const tbody = document.getElementById('postazioniTbody');
  renderCruscotto();
  if(postazioni.length === 0){
    tbody.innerHTML = `<tr><td colspan="9" class="empty-val">${t('postazioniEmpty')}</td></tr>`;
    return;
  }
  tbody.innerHTML = postazioni.map(p => `
    <tr>
      <td><input type="text" value="${p.nome || ''}" onchange="updatePostazione('${p.id}','nome',this.value)"></td>
      <td>
        <select onchange="updatePostazione('${p.id}','tipo',this.value)">
          <option value="mantecatore" ${p.tipo==='mantecatore'?'selected':''}>${t('mantecatore')}</option>
          <option value="vetrina" ${p.tipo==='vetrina'?'selected':''}>${t('vetrina')}</option>
        </select>
      </td>
      <td><input type="text" value="${p.gusto || ''}" onchange="updatePostazione('${p.id}','gusto',this.value)"></td>
      <td><input type="number" step="0.1" value="${p.pac || ''}" style="max-width:80px;" onchange="updatePostazione('${p.id}','pac',this.value)"></td>
      <td><input type="number" step="0.1" value="${p.temp || ''}" style="max-width:80px;" onchange="updatePostazione('${p.id}','temp',this.value)"></td>
      <td>
        <select class="stato-select st-${p.stato}" onchange="updatePostazione('${p.id}','stato',this.value)">
          ${STATO_KEYS.map(k => `<option value="${k}" ${p.stato===k?'selected':''}>${STATO_LABELS[k]}</option>`).join('')}
        </select>
      </td>
      <td style="white-space:nowrap; font-size:0.72rem; color:var(--ink-soft);">${p.aggiornato || '—'}</td>
      <td><input type="text" value="${p.note || ''}" onchange="updatePostazione('${p.id}','note',this.value)"></td>
      <td><button class="btn small outline" onclick="removePostazione('${p.id}')">✕</button></td>
    </tr>`).join('');
}

function updatePostazione(id, field, value){
  const p = postazioni.find(x => x.id === id);
  if(!p) return;
  p[field] = value;
  p.aggiornato = nowStamp();
  renderPostazioniTable();
}
function removePostazione(id){
  postazioni = postazioni.filter(x => x.id !== id);
  renderPostazioniTable();
}
window.updatePostazione = updatePostazione;
window.removePostazione = removePostazione;

document.getElementById('btnAddPostazione').addEventListener('click', () => {
  const nome = document.getElementById('pz_nome').value.trim();
  if(!nome){ showToast(t('toastInserisciNomePostazione')); return; }
  postazioni.push({
    id: 'pz' + Math.random().toString(36).slice(2,9),
    nome,
    tipo: document.getElementById('pz_tipo').value,
    gusto: document.getElementById('pz_gusto').value.trim(),
    pac: document.getElementById('pz_pac').value,
    temp: document.getElementById('pz_temp').value,
    stato: document.getElementById('pz_stato').value,
    note: document.getElementById('pz_note').value.trim(),
    aggiornato: nowStamp(),
  });
  ['pz_nome','pz_gusto','pz_pac','pz_temp','pz_note'].forEach(id => document.getElementById(id).value = '');
  document.getElementById('pz_tipo').value = 'mantecatore';
  document.getElementById('pz_stato').value = 'mantecazione';
  renderPostazioniTable();
  showToast(t('toastPostazioneAggiunta'));
});

// "Assegna a mantecatore/vetrina" dal risultato Taratura (Step D)
document.getElementById('btnAssegnaPostazione').addEventListener('click', () => {
  const { pacAssoluto } = ricettaTotali();
  document.getElementById('pz_gusto').value = document.getElementById('tarNomeRicetta').value.trim() || t('ricettaSenzaNome');
  document.getElementById('pz_pac').value = pacAssoluto ? pacAssoluto.toFixed(1) : '';
  document.getElementById('pz_temp').value = document.getElementById('tarTempVetrina').value || '';
  document.getElementById('postazioniCard').scrollIntoView({ behavior:'smooth', block:'start' });
  document.getElementById('pz_nome').focus();
  showToast(t('toastDatiPrecompilati'));
});

renderPostazioniTable();

// ---------- Init ----------
refreshCategorySelect();
refreshDatalists();
refreshPickerColumns();
renderArchiveTable();
renderAziende();
refreshStats();
(function initLang(){
  const supported = ['it','de','en','es'];
  let fromUrl = null;
  try { fromUrl = new URLSearchParams(window.location.search).get('lang'); } catch (e) {}
  let stored = null;
  try { stored = localStorage.getItem('preferredLang'); } catch (e) {}
  const rawBrowserLangs = (navigator.languages && navigator.languages.length) ? navigator.languages : [navigator.language || ''];
  const browserLangs = rawBrowserLangs.map(l => (l || '').slice(0,2).toLowerCase());
  const fromBrowser = browserLangs.find(l => supported.includes(l));
  const domainDefault = 'it'; // gelateriaingredienti.com: lingua di riferimento del brand
  const initial = (fromUrl && supported.includes(fromUrl)) ? fromUrl
    : (stored && supported.includes(stored)) ? stored
    : fromBrowser ? fromBrowser
    : domainDefault;
  setLang(initial);
})();

// Link diretti dall'esterno: /?cerca=soft#archiveSection precompila la ricerca nell'archivio
(function(){
  try {
    const q = new URLSearchParams(window.location.search).get('cerca');
    if (!q) return;
    const el = document.getElementById('searchArchive');
    if (!el) return;
    el.value = q.slice(0, 80);
    renderArchiveTable();
    const sec = document.getElementById('archiveSection');
    if (sec) setTimeout(() => sec.scrollIntoView(), 200);
  } catch (e) {}
})();

// ---------- PWA: service worker + installazione ----------
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('sw.js').catch(() => {});
  });
}

let deferredInstallPrompt = null;
const btnInstall = document.getElementById('btnInstall');

window.addEventListener('beforeinstallprompt', (e) => {
  e.preventDefault();
  deferredInstallPrompt = e;
  btnInstall.style.display = 'inline-flex';
  const androidHintEl = document.getElementById('androidInstallHint');
  if (androidHintEl) androidHintEl.style.display = 'none';
});

btnInstall.addEventListener('click', async () => {
  if (!deferredInstallPrompt) return;
  btnInstall.style.display = 'none';
  deferredInstallPrompt.prompt();
  await deferredInstallPrompt.userChoice;
  deferredInstallPrompt = null;
});

window.addEventListener('appinstalled', () => {
  btnInstall.style.display = 'none';
  showToast(t('toastAppInstallata'));
});

// iOS/Safari non supporta beforeinstallprompt: mostra istruzioni manuali
// se sembra iOS e l'app non è già in modalità standalone.
(function () {
  const ua = navigator.userAgent;
  const isIOS = /iphone|ipad|ipod/i.test(ua);
  const isStandalone = window.matchMedia('(display-mode: standalone)').matches || window.navigator.standalone === true;
  if (isStandalone) return;
  if (isIOS) {
    document.getElementById('iosInstallHint').style.display = 'block';
    return;
  }
  // Android e desktop: Chrome a volte ritarda/non mostra 'beforeinstallprompt' (criteri di engagement,
  // tempo trascorso sul sito) e i browser non Chromium (Samsung Internet, Firefox, Edge in alcuni casi...)
  // non lo supportano affatto. Se dopo un breve attimo non è ancora apparso il bottone nativo,
  // mostriamo istruzioni manuali valide sia su telefono che su computer.
  setTimeout(() => {
    if (!deferredInstallPrompt && btnInstall.style.display === 'none') {
      document.getElementById('androidInstallHint').style.display = 'block';
    }
  }, 2500);
})();

// ------- Modulo "Unisciti a noi" (Netlify Forms, senza backend) -------
(function () {
  const overlay = document.getElementById('joinModalOverlay');
  const form = document.getElementById('joinForm');
  const btnOpen = document.getElementById('btnJoinUs');
  const btnClose = document.getElementById('joinModalClose');
  if (!overlay || !form || !btnOpen || !btnClose) return;

  function openModal(){ overlay.classList.add('open'); document.body.style.overflow = 'hidden'; }
  function closeModal(){ overlay.classList.remove('open'); document.body.style.overflow = ''; }

  btnOpen.addEventListener('click', openModal);
  btnClose.addEventListener('click', closeModal);
  overlay.addEventListener('click', (e) => { if (e.target === overlay) closeModal(); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && overlay.classList.contains('open')) closeModal(); });

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    const submitBtn = form.querySelector('button[type="submit"]');
    const originalLabel = submitBtn.textContent;
    submitBtn.disabled = true;
    submitBtn.textContent = t('joinSubmitting');
    const body = new URLSearchParams(new FormData(form)).toString();
    fetch('/', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body,
    })
      .then((response) => {
        if (!response.ok) throw new Error('Invio non riuscito: ' + response.status);
        showToast(t('toastJoinSuccess'));
        closeModal();
        form.reset();
      })
      .catch(() => {
        showToast(t('toastJoinError'));
      })
      .finally(() => {
        submitBtn.disabled = false;
        submitBtn.textContent = originalLabel;
      });
  });
})();

// ------- Modulo "Ottimizza la tua ricetta" (Netlify Forms, senza backend) -------
(function () {
  const form = document.getElementById('rcForm');
  if (!form) return;
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    const submitBtn = form.querySelector('button[type="submit"]');
    const originalLabel = submitBtn.textContent;
    submitBtn.disabled = true;
    submitBtn.textContent = t('rcSubmitting');
    const body = new URLSearchParams(new FormData(form)).toString();
    fetch('/', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body,
    })
      .then((response) => {
        if (!response.ok) throw new Error('Invio non riuscito: ' + response.status);
        showToast(t('toastRicettaCtaSuccess'));
        form.reset();
      })
      .catch(() => {
        showToast(t('toastRicettaCtaError'));
      })
      .finally(() => {
        submitBtn.disabled = false;
        submitBtn.textContent = originalLabel;
      });
  });
})();

// ------- Modulo "Feedback" (Netlify Forms, senza backend) -------
(function () {
  const overlay = document.getElementById('feedbackModalOverlay');
  const form = document.getElementById('feedbackForm');
  const btnOpen = document.getElementById('btnFeedback');
  const btnClose = document.getElementById('feedbackModalClose');

  function openModal(e){ if (e) e.preventDefault(); overlay.classList.add('open'); document.body.style.overflow = 'hidden'; }
  function closeModal(){ overlay.classList.remove('open'); document.body.style.overflow = ''; }

  btnOpen.addEventListener('click', openModal);
  btnClose.addEventListener('click', closeModal);
  overlay.addEventListener('click', (e) => { if (e.target === overlay) closeModal(); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && overlay.classList.contains('open')) closeModal(); });

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    const submitBtn = form.querySelector('button[type="submit"]');
    const originalLabel = submitBtn.textContent;
    submitBtn.disabled = true;
    submitBtn.textContent = t('feedbackSubmitting');
    const body = new URLSearchParams(new FormData(form)).toString();
    fetch('/', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body,
    })
      .then((response) => {
        if (!response.ok) throw new Error('Invio non riuscito: ' + response.status);
        showToast(t('toastFeedbackSuccess'));
        closeModal();
        form.reset();
      })
      .catch(() => {
        showToast(t('toastFeedbackError'));
      })
      .finally(() => {
        submitBtn.disabled = false;
        submitBtn.textContent = originalLabel;
      });
  });
})();

// ------- Modulo "Richiedi informazioni" (Netlify Forms, senza backend) -------
(function () {
  const overlay = document.getElementById('sampleModalOverlay');
  const form = document.getElementById('sampleForm');
  const btnClose = document.getElementById('sampleModalClose');

  function openModal(azienda, prodotto, categoria){
    document.getElementById('sampleAziendaDisplay').textContent = azienda;
    document.getElementById('sampleProdottoDisplay').textContent = prodotto;
    document.getElementById('sampleAziendaInput').value = azienda;
    document.getElementById('sampleProdottoInput').value = prodotto;
    document.getElementById('sampleCategoriaInput').value = categoria;
    overlay.classList.add('open'); document.body.style.overflow = 'hidden';
  }
  function closeModal(){ overlay.classList.remove('open'); document.body.style.overflow = ''; }
  window.openSampleModal = openModal;

  btnClose.addEventListener('click', closeModal);
  overlay.addEventListener('click', (e) => { if (e.target === overlay) closeModal(); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && overlay.classList.contains('open')) closeModal(); });

  // Delegazione: i pulsanti "Richiedi informazioni" vengono ricreati ad ogni renderArchiveTable().
  document.addEventListener('click', function (e) {
    const btn = e.target.closest('.btn-campione');
    if (!btn) return;
    openModal(btn.dataset.azienda || '', btn.dataset.prodotto || '', btn.dataset.categoria || '');
  });

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    const submitBtn = form.querySelector('button[type="submit"]');
    const originalLabel = submitBtn.textContent;
    submitBtn.disabled = true;
    submitBtn.textContent = t('sampleSubmitting');
    const body = new URLSearchParams(new FormData(form)).toString();
    fetch('/', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body,
    })
      .then((response) => {
        if (!response.ok) throw new Error('Invio non riuscito: ' + response.status);
        showToast(t('toastSampleSuccess'));
        closeModal();
        form.reset();
      })
      .catch(() => {
        showToast(t('toastSampleError'));
      })
      .finally(() => {
        submitBtn.disabled = false;
        submitBtn.textContent = originalLabel;
      });
  });
})();

// ------- Modal informativa privacy -------
(function () {
  const overlay = document.getElementById('privacyModalOverlay');
  const btnClose = document.getElementById('privacyModalClose');

  function openModal(){ overlay.classList.add('open'); document.body.style.overflow = 'hidden'; }
  function closeModal(){ overlay.classList.remove('open'); document.body.style.overflow = ''; }

  window.openPrivacyModal = openModal;
  btnClose.addEventListener('click', closeModal);
  overlay.addEventListener('click', (e) => { if (e.target === overlay) closeModal(); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && overlay.classList.contains('open')) closeModal(); });

  // Delegazione: il link "informativa privacy" viene ricreato ad ogni cambio lingua
  // (translateStatic riscrive l'innerHTML), quindi si intercetta il click su document.
  document.addEventListener('click', function (e) {
    if (e.target && e.target.classList && e.target.classList.contains('privacy-link')) {
      e.preventDefault();
      openModal();
    }
  });
})();

// ------- Modal Newsletter -------
(function () {
  const overlay = document.getElementById('newsletterModalOverlay');
  const btnClose = document.getElementById('newsletterModalClose');

  function openModal(){ overlay.classList.add('open'); document.body.style.overflow = 'hidden'; }
  function closeModal(){ overlay.classList.remove('open'); document.body.style.overflow = ''; }

  window.openNewsletterModal = openModal;
  btnClose.addEventListener('click', closeModal);
  overlay.addEventListener('click', (e) => { if (e.target === overlay) closeModal(); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && overlay.classList.contains('open')) closeModal(); });

  // Delegazione: il link "Newsletter" viene ricreato ad ogni cambio lingua
  // (translateStatic riscrive l'innerHTML), quindi si intercetta il click su document.
  document.addEventListener('click', function (e) {
    if (e.target && e.target.classList && e.target.classList.contains('nav-newsletter')) {
      e.preventDefault();
      openModal();
    }
  });

  // Apertura automatica se si arriva da un link esterno (es. index.html#newsletterModal
  // dalle altre pagine del sito).
  if (window.location.hash === '#newsletterModal') {
    openModal();
  }
})();

// ------- Banner cookie / consenso Google Analytics -------
(function () {
  const KEY = 'cookieConsent'; // 'granted' | 'denied'
  const banner = document.getElementById('cookieBanner');
  const btnAccept = document.getElementById('cookieAccept');
  const btnReject = document.getElementById('cookieReject');
  if (!banner || !btnAccept || !btnReject) return;

  function applyConsent(status) {
    if (typeof gtag === 'function') {
      gtag('consent', 'update', { analytics_storage: status === 'granted' ? 'granted' : 'denied' });
    }
    if (status === 'granted') {
      loadClarityScript();
    }
  }

  let stored = null;
  try { stored = localStorage.getItem(KEY); } catch (e) {}

  if (stored === 'granted' || stored === 'denied') {
    applyConsent(stored);
  } else {
    banner.style.display = 'flex';
  }

  btnAccept.addEventListener('click', function () {
    try { localStorage.setItem(KEY, 'granted'); } catch (e) {}
    applyConsent('granted');
    banner.style.display = 'none';
  });
  btnReject.addEventListener('click', function () {
    try { localStorage.setItem(KEY, 'denied'); } catch (e) {}
    applyConsent('denied');
    banner.style.display = 'none';
  });
})();
;
(function(){
  var LATEST_NEWS_ID = '2026-09-17-banana-kiwi';
  var link = document.querySelector('.nav-notizie');
  if (!link) return;
  var seen = null;
  try { seen = localStorage.getItem('notizieSeenId'); } catch (e) {}
  if (seen !== LATEST_NEWS_ID) { link.classList.add('has-news'); }
})();
;
(function(){
  var selector = '.card';
  var els = document.querySelectorAll(selector);
  function revealAll(){ els.forEach(function(c){ c.classList.add('in-view'); }); }
  if (!('IntersectionObserver' in window)) {
    revealAll();
    return;
  }
  try {
    var io = new IntersectionObserver(function(entries){
      entries.forEach(function(entry){
        if (entry.isIntersecting) {
          entry.target.classList.add('in-view');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    els.forEach(function(c){ io.observe(c); });
  } catch (err) {
    revealAll();
    return;
  }
  // Rete di sicurezza: se per qualsiasi motivo l'osservatore non scatta
  // (browser particolari, tab in background, estensioni, ecc.), mostriamo
  // comunque tutto dopo un breve ritardo, cosi il contenuto non resta mai
  // invisibile.
  setTimeout(revealAll, 1500);
})();


/* Archivio: vista ingrandita (solo PC/tablet) */
(function(){
  const sec=document.getElementById('archiveSection');
  const btn=document.getElementById('btnArchiveExpand');
  if(!sec||!btn) return;
  const lblE=btn.querySelector('.ax-open'), lblC=btn.querySelector('.ax-close');
  function set(on){
    sec.classList.toggle('archive-full',on);
    document.body.style.overflow=on?'hidden':'';
    if(lblE) lblE.hidden=on; if(lblC) lblC.hidden=!on;
    if(on) sec.scrollTop=0;
  }
  btn.addEventListener('click',()=>set(!sec.classList.contains('archive-full')));
  document.addEventListener('keydown',e=>{ if(e.key==='Escape'&&sec.classList.contains('archive-full')) set(false); });
  window.addEventListener('resize',()=>{ if(window.innerWidth<768&&sec.classList.contains('archive-full')) set(false); });
})();


/* Spiegazione categoria + conteggi filtri ingredienti */
function catNoteKey(c){
  if(!c) return '';
  if(/vegan/i.test(c)) return 'vegane';
  if(/senza lattosio/i.test(c)) return 'senzalattosio';
  if(/^Basi Frutta/i.test(c)) return 'basifrutta';
  if(/^Basi/i.test(c)) return 'baselatte';
  if(/^Neutri/i.test(c)) return 'neutri';
  if(/Addensanti/i.test(c)) return 'addensanti';
  if(/^Past[ae]/i.test(c)) return 'paste';
  if(/Variegati|Topping/i.test(c)) return 'variegati';
  if(/Cioccolato|Cacao/i.test(c)) return 'cioccolato';
  if(/^(Zucchero|Destrosio|Glucosio|Fruttosio|Maltodestrine)$/i.test(c)) return 'zuccheri';
  if(/^(Inulina|Fibre)$/i.test(c)) return 'fibre';
  if(/in Polvere/i.test(c)) return 'polveri';
  if(/Purea di Frutta|Frutta Candita|Frutta Congelata/i.test(c)) return 'frutta';
  if(/Soft|Frozen/i.test(c)) return 'soft';
  if(/Cremini/i.test(c)) return 'cremini';
  if(/^Proteine/i.test(c)) return 'proteine';
  if(/Decorazioni/i.test(c)) return 'decorazioni';
  if(/Yogurt|Ricotta/i.test(c)) return 'yogurt';
  if(/Coloranti/i.test(c)) return 'coloranti';
  return '';
}
function updateCatNote(c){
  const box = document.getElementById('archiveCatNote');
  if(!box) return;
  const k = catNoteKey(c);
  if(k){ box.textContent = 'ℹ️ ' + t('catNote_'+k); box.style.display = 'block'; }
  else { box.textContent = ''; box.style.display = 'none'; }
}
(function(){
  try{
    document.querySelectorAll('.extraFilterChk').forEach(chk=>{
      const k = chk.dataset.attr;
      const n = archivio.filter(e=>e.attributi && e.attributi[k]).length;
      const lab = chk.closest('label');
      if(n===0 && lab){ lab.style.display='none'; return; }
      if(lab && !lab.querySelector('.xf-count')){
        const sp = document.createElement('span'); sp.className='xf-count'; sp.textContent=' ('+n+')'; lab.appendChild(sp);
      }
    });
    const det = document.getElementById('extraFiltersDetails');
    if(det){
      document.addEventListener('click', ev=>{ if(det.open && !det.contains(ev.target)) det.open = false; });
      document.addEventListener('keydown', ev=>{ if(ev.key==='Escape' && det.open) det.open = false; });
    }
  }catch(e){}
  updateCatNote(document.getElementById('filterArchiveCategoria').value);
})();


/* Campagna 2027: Io mangio un gelato sicuro */
const GS_LANGS = ['it','de','en','es'];
function gsLang(){ return GS_LANGS.indexOf(LANG) >= 0 ? LANG : 'it'; }
function updateGs(){
  const l = gsLang();
  const img = document.getElementById('gsImg');
  if(img){
    img.onerror = function(){ this.onerror = null; this.src = 'gelato-sicuro-2027-de.webp'; };
    img.src = 'gelato-sicuro-2027-' + l + '.webp';
    img.alt = t('gsAlt');
  }
  const dl = document.getElementById('gsBtnPoster');
  if(dl) dl.href = 'manifesto-gelato-sicuro-' + l + '.jpg';
}
function gsApply(attr){
  document.querySelectorAll('.extraFilterChk').forEach(c=>{ c.checked = (c.dataset.attr === attr); });
  const sa = document.getElementById('searchArchive'); if(sa) sa.value = '';
  const cat = document.getElementById('filterArchiveCategoria'); if(cat) cat.value = '';
  renderArchiveTable();
  const sec = document.getElementById('archiveSection'); if(sec) sec.scrollIntoView({behavior:'smooth', block:'start'});
}
(function(){
  const g = document.getElementById('gsBtnGlutine'), la = document.getElementById('gsBtnLattosio');
  if(g) g.addEventListener('click', ()=>gsApply('glutine'));
  if(la) la.addEventListener('click', ()=>gsApply('lattosio'));
  const _setLang = setLang;
  setLang = function(l){ _setLang(l); updateGs(); };
  updateGs();
})();
