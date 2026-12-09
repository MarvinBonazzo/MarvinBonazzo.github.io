// Project content, used by progetto.html (case study), progetti.html and cartella.html (lists).
// Every text comes in two languages: Italian in `it`, English in `en` (see assets/i18n.js).
// Names, pictures and links are shared.
window.CATEGORIES = {
  civic: {
    it: { name: 'Civic tech', text: 'Strumenti per capire i soldi che passano tra noi e lo Stato: la busta paga, le tasse, la spesa pubblica.' },
    en: { name: 'Civic tech', text: 'Tools for understanding the money that flows between people and the state: payslips, taxes and public spending.' }
  },
  utility: {
    it: { name: 'Utility personali', text: 'App nate per risolvere un mio problema di tutti i giorni, e che uso davvero ogni giorno.' },
    en: { name: 'Personal utilities', text: 'Apps I built to solve an everyday problem of my own, and that I really do use every day.' }
  },
  vertical: {
    it: { name: 'Vertical software', text: 'Software cucito addosso a una professione precisa.' },
    en: { name: 'Vertical software', text: 'Software tailored to one specific profession.' }
  },
  studi: {
    it: { name: 'Studi e riassunti', text: 'Quello che imparo dai corsi, riassunto in pagine interattive che si aprono con un breve fumetto.' },
    en: { name: 'Study notes', text: 'What I learn from courses, summarized in interactive pages that open with a short comic.' }
  }
};

window.PROJECTS = [
  {
    slug: 'scontrino-stipendio',
    category: 'civic',
    name: 'Scontrino dello Stipendio',
    cover: 'img/scontrino-stipendio.png',
    gallery: ['img/scontrino-stipendio-m1.png', 'img/scontrino-stipendio-m2.png', 'img/scontrino-stipendio-m3.png'],
    links: { live: 'https://marvinbonazzo.github.io/scontrino-stipendio/', code: 'https://github.com/MarvinBonazzo/scontrino-stipendio' },
    it: {
      short: 'Il tuo stipendio raccontato a storie: dove va a finire ogni euro e cosa paghi davvero con le tasse.',
      tagline: 'Le tasse spiegate senza giri di parole, una storia alla volta.',
      facts: { Anno: '2026', Tipo: 'Storie web per ragazzi', Stack: 'Un solo file HTML', Regole: 'IRPEF e INPS 2026' },
      problem: 'A scuola nessuno ti spiega che fine fanno i soldi di uno stipendio. Le parole sono complicate (lordo, IRPEF, detrazioni), i numeri sembrano lontani e così le tasse restano una noia da grandi. Volevo renderle pop senza addolcirle: storie brevi e colorate da sfogliare con il dito, come quelle di Instagram, che parlano a chi legge dandogli del tu.',
      audience: [
        'Ragazze e ragazzi delle medie e delle superiori che una busta paga non l\'hanno mai vista.',
        'Insegnanti che cercano uno spunto per una lezione di educazione civica o di economia.',
        'Chi ha appena iniziato a lavorare e vuole capire il proprio stipendio in un minuto.'
      ],
      principles: [
        ['Un\'idea per schermata', 'Numeri giganti, colori pieni e frasi corte, così il senso arriva anche a chi non legge tutto.'],
        ['Nessuna parola resta oscura', 'Le parole tecniche sono sottolineate: basta toccarle per leggere una spiegazione di una o due frasi.'],
        ['Solo dati ufficiali', 'Le regole fiscali del 2026 e la spesa pubblica 2024 di Eurostat. In fondo trovi tutte le fonti e i calcoli.'],
        ['Dire anche cosa non torna', 'I contributi che non bastano a pagare le pensioni, il deficit, le tasse che in busta paga non compaiono.']
      ],
      how: [
        ['Scegli un lavoro', 'Barista, infermiera, programmatrice… oppure scrivi direttamente il tuo lordo.'],
        ['Dal costo al netto', 'Quanto spende l\'azienda per averti, quanto arriva sul tuo conto e dove finisce la differenza.'],
        ['Cosa pagano i tuoi soldi', 'Contributi e IRPEF divisi tra pensioni, sanità, scuola e le altre voci della spesa pubblica, più la parte che lo Stato prende in prestito.'],
        ['Scontrino, fonti e calcoli', 'Alla fine la busta paga esce stampata come uno scontrino. Sotto c\'è il conto di un anno intero, con le regole, i numeri completi e le fonti.']
      ],
      tech: 'Tutto sta in un solo index.html, senza dipendenze. Il calcolo segue le regole del 2026: contributi, scaglioni IRPEF, detrazioni, taglio del cuneo fiscale e trattamento integrativo. Si naviga a tocchi come nelle storie, i numeri si animano e il glossario a cartoncino funziona anche da tastiera. Non salva nessun dato e non traccia nessuno.',
      story: 'All\'inizio era una calcolatrice per adulti: scrivevi il lordo e ti ritrovavi davanti una lunga pagina di conti. Insieme a Claude l\'ho trasformata in storie per ragazzi, che danno del tu e non addolciscono niente, e l\'ho fatta dialogare con lo Scontrino dello Stato. Usano gli stessi dati e le stesse 13 voci di spesa, e ognuno rimanda all\'altro: uno ti mostra cosa paghi tu, l\'altro quanti soldi arrivano allo Stato e dove vanno a finire.',
      next: 'Voglio aggiungere un pulsante per condividere lo scontrino finale come immagine.'
    },
    en: {
      short: 'Your paycheck told as stories: where every euro ends up and what your taxes actually pay for.',
      tagline: 'Taxes explained plainly, one story at a time.',
      facts: { Year: '2026', Type: 'Web stories for teens', Stack: 'A single HTML file', Rules: 'Italian IRPEF & INPS, 2026' },
      problem: 'Nobody at school tells you what happens to the money in a paycheck. The words are intimidating (gross pay, income tax, deductions), the numbers feel distant, and taxes end up as a boring grown-up thing. I wanted to make them pop without sugar-coating them: short, colorful stories you swipe through like Instagram, talking straight to the reader.',
      audience: [
        'Middle and high school students who have never seen a payslip.',
        'Teachers looking for a way into a civics or economics lesson.',
        'Anyone starting their first job who wants to understand their pay in a minute.'
      ],
      principles: [
        ['One idea per screen', 'Huge numbers, bold colors and short sentences, so the point lands even if you only skim.'],
        ['No word left unexplained', 'Technical terms are underlined: tap one and a one- or two-sentence explanation opens up.'],
        ['Official data only', 'The 2026 tax rules and Eurostat\'s 2024 public spending figures, with every source and calculation listed at the end.'],
        ['Say what doesn\'t add up', 'Contributions that don\'t cover pensions, the deficit, and the taxes that never show up on a payslip.']
      ],
      how: [
        ['Pick a job', 'Barista, nurse, programmer… or just type in your own gross salary.'],
        ['From cost to take-home pay', 'What the company spends to employ you, what lands in your account and where the difference goes.'],
        ['What your money pays for', 'Contributions and income tax split across pensions, healthcare, schools and the rest of public spending, plus the share the state borrows.'],
        ['Receipt, sources and math', 'At the end your payslip prints out like a shop receipt. Below it sits the full-year calculation, with the rules, the exact figures and the sources.']
      ],
      tech: 'Everything lives in a single index.html with no dependencies. The math follows the 2026 Italian rules: social security contributions, income tax brackets, deductions, the tax wedge cut and the supplementary bonus. You move through it with taps, like stories, the numbers animate and the flash-card glossary works from the keyboard too. Nothing is saved and nobody is tracked.',
      story: 'It started as a calculator for adults: you typed in your gross pay and got a long page of sums. With Claude I turned it into stories for teens that speak to you directly and don\'t sugar-coat anything, and paired it with Scontrino dello Stato. They share the same data and the same 13 spending categories, and each one links to the other: one shows what you pay, the other how much money reaches the state and where it goes.',
      next: 'I want to add a button to share the final receipt as an image.'
    }
  },
  {
    slug: 'scontrino-stato',
    category: 'civic',
    name: 'Scontrino dello Stato',
    cover: 'img/scontrino-stato.png',
    gallery: ['img/scontrino-stato-m1.png', 'img/scontrino-stato-m2.png', 'img/scontrino-stato-m3.png'],
    links: { live: 'https://marvinbonazzo.github.io/scontrino-pubblico/', code: 'https://github.com/MarvinBonazzo/scontrino-pubblico' },
    it: {
      short: 'Un anno di spesa pubblica in un minuto: quanto spende lo Stato per ognuno di noi, dove trova i soldi e perché alla fine non bastano.',
      tagline: 'La spesa pubblica italiana, raccontata a storie.',
      facts: { Anno: '2026', Tipo: 'Storie web per ragazzi', Fonti: 'Eurostat · ISTAT · Banca d\'Italia', Dati: 'Italia, 2024' },
      problem: 'Quando si parla di spesa pubblica si sentono cifre in miliardi che non dicono niente a nessuno, figuriamoci a un ragazzo. Mancava un modo per capire in un minuto quanto si spende per ognuno di noi e per cosa, da dove arrivano i soldi e perché lo Stato continua a indebitarsi.',
      audience: [
        'Ragazze e ragazzi delle medie e delle superiori, per scoprire cosa paga lo Stato anche per loro.',
        'Insegnanti che vogliono parlare di tasse e di debito pubblico senza annoiare la classe con i grafici.',
        'Chiunque cerchi un punto di partenza chiaro, con numeri che si possono controllare.'
      ],
      principles: [
        ['Euro al giorno, a testa', 'Ogni cifra è la spesa divisa per il numero di residenti e per 365 giorni, perché 51,56 € al giorno si capiscono molto meglio di 1.109 miliardi.'],
        ['Solo dati ufficiali', 'Eurostat per la spesa e le entrate del 2024, Banca d\'Italia per il debito, ISTAT per i residenti. In fondo ci sono tutti i numeri completi, con le loro fonti.'],
        ['Nessuna parola resta oscura', 'Deficit, BTP, accise: basta toccarle per leggere una spiegazione semplice.'],
        ['Tono neutro', 'Fatti e confronti, senza giudizi politici. E ricorda sempre che si tratta di una media, non di quanto paghi tu.']
      ],
      how: [
        ['Quanto spende per te', 'Lo Stato spende 51,56 € al giorno, cioè 18.820 € l\'anno, per ogni persona che vive in Italia.'],
        ['Le voci più grandi', 'Pensioni, sanità, sussidi, scuola e interessi sul debito, con qualche confronto che fa riflettere.'],
        ['Da dove arrivano i soldi', 'Contributi, IRPEF, IVA e accise. Anche chi non lavora ancora paga qualcosa ogni volta che compra.'],
        ['I conti non tornano', 'Ogni giorno si prendono in prestito 3,40 € a testa e il debito arriva a 50.343 € per persona. Per finire, lo scontrino di una giornata con fonti e calcoli.']
      ],
      tech: 'Anche qui tutto sta in un solo index.html. Le 100 monetine, lo scontrino finale e il pannello delle fonti nascono da un unico elenco con le 13 voci di spesa, e i centesimi vengono aggiustati in modo che la somma corrisponda sempre al totale.',
      story: 'All\'inizio era una lunga pagina per adulti con la spesa per residente dell\'Italia e di ogni Comune. Con Claude l\'ho trasformata in storie per ragazzi e l\'ho affiancata allo Scontrino dello Stipendio. Strada facendo ho aggiunto da dove arrivano i soldi, il debito spiegato come una carta di credito, un glossario per ogni parola tecnica e, in fondo, tutti i numeri completi con le fonti.',
      next: 'Una versione per il proprio Comune, costruita sui dati SIOPE dei pagamenti comunali.'
    },
    en: {
      short: 'A year of public spending in one minute: how much the Italian state spends on each of us, where the money comes from and why it still falls short.',
      tagline: 'Italian public spending, told as stories.',
      facts: { Year: '2026', Type: 'Web stories for teens', Sources: 'Eurostat · ISTAT · Bank of Italy', Data: 'Italy, 2024' },
      problem: 'Public spending is usually discussed in billions, figures that mean nothing to anyone, let alone a teenager. There was no way to grasp in a minute how much is spent on each of us and on what, where the money comes from and why the state keeps borrowing.',
      audience: [
        'Middle and high school students, to find out what the state pays for on their behalf too.',
        'Teachers who want to talk about taxes and public debt without boring the class with charts.',
        'Anyone after a clear starting point, with numbers they can check.'
      ],
      principles: [
        ['Euros per day, per person', 'Every figure is spending divided by the number of residents and by 365, because €51.56 a day is far easier to grasp than €1,109 billion.'],
        ['Official data only', 'Eurostat for 2024 spending and revenue, the Bank of Italy for the debt, ISTAT for the population. All the exact figures are at the end, with their sources.'],
        ['No word left unexplained', 'Deficit, government bonds, excise duties: tap any of them for a simple explanation.'],
        ['Neutral tone', 'Facts and comparisons, no political judgment. And it always reminds you these are averages, not what you personally pay.']
      ],
      how: [
        ['How much it spends on you', 'The state spends €51.56 a day, or €18,820 a year, on every person living in Italy.'],
        ['The biggest items', 'Pensions, healthcare, benefits, schools and interest on the debt, with a few comparisons that make you think.'],
        ['Where the money comes from', 'Contributions, income tax, VAT and excise duties. Even people who don\'t work yet pay something every time they buy.'],
        ['The books don\'t balance', 'Every day €3.40 per person is borrowed, and the debt comes to €50,343 each. To finish, a receipt for a single day, with sources and calculations.']
      ],
      tech: 'Again, everything fits in a single index.html. The 100 coins, the final receipt and the sources panel are all generated from one list of 13 spending categories, and the cents are adjusted so the parts always add up to the total.',
      story: 'It began as a long page for adults showing spending per resident for Italy and for every municipality. With Claude I turned it into stories for teens and paired it with Scontrino dello Stipendio. Along the way I added where the money comes from, the debt explained like a credit card, a glossary for every technical word and, at the end, all the exact figures with their sources.',
      next: 'A version for your own town, built on SIOPE data on municipal payments.'
    }
  },
  {
    slug: 'bustachiara',
    category: 'civic',
    name: 'BustaChiara',
    cover: 'img/bustachiara.png',
    gallery: ['img/bustachiara-01-home.jpg', 'img/bustachiara-04-controlla.jpg', 'img/bustachiara-02-riassunto.jpg', 'img/bustachiara-03-voci.jpg'],
    links: { live: 'https://marvinbonazzo.github.io/bustachiara/', code: 'https://github.com/MarvinBonazzo/bustachiara' },
    it: {
      short: 'Legge la tua busta paga e te la spiega riga per riga, conti compresi. E il documento non esce mai dal tuo dispositivo.',
      tagline: 'La busta paga parla dei nostri soldi: dovrebbe essere facile da leggere.',
      facts: { Anno: '2026', Tipo: 'PWA, open source', Stack: 'JavaScript · pdf.js · Tesseract · ONNX', Stato: 'Alpha' },
      problem: 'Il cedolino italiano è pieno di sigle, codici e numeri che quasi nessuno sa leggere. Chi prova a capirlo spesso finisce per caricarlo su ChatGPT o su un altro servizio online, e così un documento con nome, codice fiscale e stipendio finisce sui server di qualcun altro.',
      audience: [
        'Lavoratrici e lavoratori dipendenti che vogliono capire cosa c\'è davvero nella loro busta paga.',
        'Chi ha appena cambiato lavoro o contratto e vuole controllare che i conti tornino.',
        'Chi non ha voglia di consegnare i propri dati economici a un servizio di intelligenza artificiale.'
      ],
      principles: [
        ['Tutto resta sul dispositivo', 'PDF, foto e testo vengono letti direttamente nel browser, senza server, senza API di intelligenza artificiale e senza analytics.'],
        ['Spiegare, non giudicare', 'Ogni voce ha una frase semplice e il conto già fatto, per esempio 160 ore × 11,63 €.'],
        ['Sincera sui propri limiti', 'L\'app ti avvisa quando potrebbe sbagliare e ti chiede di confrontare sempre i dati con il documento originale.'],
        ['Si può verificare', 'Il codice è aperto e una Content Security Policy blocca qualsiasi connessione verso terze parti.']
      ],
      how: [
        ['Carica', 'Un PDF, una scansione o una foto. Il file non lascia mai il telefono o il computer.'],
        ['Controlla', 'Il documento e i dati letti stanno uno accanto all\'altro, con i numeri principali bene in vista.'],
        ['Leggi il riassunto', 'In una pagina trovi il netto, il passaggio dal lordo al netto, le ferie, i permessi e il TFR.'],
        ['Capisci ogni voce', 'Ogni sezione si apre e ti spiega a parole semplici cosa vuol dire.']
      ],
      tech: 'La lettura avviene tutta in locale: pdf.js per i PDF nativi, Tesseract e PP-OCRv5 su ONNX Runtime Web per scansioni e foto. Riconosce le tabelle che continuano su più pagine, le voci spezzate su più righe e i termini di molti contratti diversi (privato, NoiPA, lavoro domestico, edilizia, sanità…). È una PWA, quindi si installa da un link, funziona offline e si aggiorna da sola.',
      story: 'L\'ho creata per non dover più caricare le buste paga su un\'intelligenza artificiale online. A ottobre 2026 l\'ho ripresa in mano con Claude e ho ridisegnato l\'interfaccia da capo; poi ho sistemato gli errori di lettura e aggiunto i piccoli miglioramenti venuti fuori strada facendo.',
      next: 'Rendere la lettura affidabile su più modelli di cedolino e pubblicare l\'APK per Android.'
    },
    en: {
      short: 'Reads your payslip and explains it line by line, math included. The file never leaves your device.',
      tagline: 'Your payslip is about your money. It should be easy to read.',
      facts: { Year: '2026', Type: 'PWA, open source', Stack: 'JavaScript · pdf.js · Tesseract · ONNX', Status: 'Alpha' },
      problem: 'Italian payslips are full of acronyms, codes and numbers that hardly anyone can read. People who want to make sense of them often end up uploading them to ChatGPT or another online service, which means a document with their name, tax code and salary lands on someone else\'s servers.',
      audience: [
        'Employees who want to understand what\'s really on their payslip.',
        'People who have just changed job or contract and want to check that the numbers add up.',
        'Anyone who would rather not hand their financial data to an AI service.'
      ],
      principles: [
        ['Everything stays on the device', 'PDFs, photos and text are read right in the browser, with no server, no AI API and no analytics.'],
        ['Explain, don\'t judge', 'Every line gets a plain sentence and the math already worked out, for example 160 hours × €11.63.'],
        ['Honest about its limits', 'The app tells you when it might be wrong and asks you to always check the figures against the original document.'],
        ['Verifiable', 'The code is open, and a Content Security Policy blocks every connection to third parties.']
      ],
      how: [
        ['Upload', 'A PDF, a scan or a photo. The file never leaves your phone or computer.'],
        ['Check', 'The document and the data read from it sit side by side, with the key numbers up front.'],
        ['Read the summary', 'One page with your net pay, how gross becomes net, paid leave, time off and severance pay (TFR).'],
        ['Understand every line', 'Each section opens up and explains in plain words what it means.']
      ],
      tech: 'All the reading happens locally: pdf.js for native PDFs, Tesseract and PP-OCRv5 on ONNX Runtime Web for scans and photos. It handles tables that run across several pages, entries split over several lines and the terminology of many different contracts (private sector, NoiPA public payroll, domestic work, construction, healthcare…). It\'s a PWA, so it installs from a link, works offline and updates itself.',
      story: 'I built it so I\'d never have to upload a payslip to an online AI again. In October 2026 I picked it back up with Claude and redesigned the interface from scratch, then fixed reading errors and added the small improvements that came up along the way.',
      next: 'Making reading reliable across more payslip layouts and publishing the Android APK.'
    }
  },
  {
    slug: 'budjet',
    category: 'utility',
    name: 'BudJet',
    cover: 'img/budjet.png',
    gallery: ['img/budjet-m1.png'],
    links: { live: 'https://marvinbonazzo.github.io/budjet/' },
    it: {
      short: 'Un budget ridotto all\'osso, con tre soli gruppi: spese essenziali, extra e risparmio. Senza account e senza pubblicità.',
      tagline: 'Dove vanno i tuoi soldi ogni mese, in un colpo d\'occhio.',
      facts: { Anno: '2026', Tipo: 'App per Mac e web app', Stack: 'TypeScript · Deno', Uso: 'Personale, ogni giorno' },
      problem: 'Le app di budget sono piene di funzioni, categorie e grafici, e prima o poi si smette di aprirle. Io tenevo i conti in un foglio di calcolo e volevo qualcosa di altrettanto veloce da compilare, ma che mi facesse vedere subito dove finivano i soldi.',
      audience: [
        'Chi vuole tenere il budget mese per mese senza perderci tempo.',
        'Chi preferisce che i propri dati economici restino sul proprio dispositivo.',
        'Chi segue la regola 50/30/20, ma senza volersi sentire giudicato.'
      ],
      principles: [
        ['Tre gruppi, non trenta', 'Essenziali, extra e risparmio. Quello che conta è quanto ti serve una spesa, non quanto spesso la fai.'],
        ['Veloce come un foglio di calcolo', 'Scrivi la descrizione, l\'importo e premi Invio. La categoria si compila da sola e il cursore torna all\'inizio.'],
        ['Quanto ti rimane', 'In cima a ogni mese vedi quanto ti resta (entrate meno spese meno risparmio), aggiornato a ogni voce che aggiungi.'],
        ['I dati sono tuoi', 'Niente account e niente cloud: nel repository c\'è solo il codice.']
      ],
      how: [
        ['Panoramica', 'Tutto l\'anno in una pagina: entrate, spese, risparmio e una torta divisa in tre fette.'],
        ['Scegli il mese', 'Aggiungi le voci da tastiera con Tab e Invio, e i costi fissi con un clic.'],
        ['Tocca una fetta', 'Si apre il catalogo delle spese di quel gruppo, diviso per categoria.'],
        ['Chiedi all\'AI', 'BudJet prepara un riassunto da incollare in un\'AI se vuoi un commento, ma non lo invia da nessuna parte.']
      ],
      tech: 'È nata come app desktop con il nuovo "deno desktop" (una webview nativa) e poi è diventata una web app installabile, così la uso anche dal telefono. I dati stanno in un file locale sul Mac o nel browser. Le spese si classificano da sole in costi fissi, imprevisti, sfizi e spese variabili ricorrenti, ma se scelgo il tipo a mano vince sempre la mia scelta.',
      story: 'Tutto è partito a giugno 2026 dal foglio di calcolo in cui tenevo il budget. Con Claude l\'ho rifatta più volte, ogni volta un po\' più semplice: ho tolto il giorno della spesa, ridotto le categorie, portato tutto l\'inserimento sulla tastiera, lasciato solo tre fette nelle torte e chiuso i riquadri di default. A novembre è arrivato il "quanto ti rimane" del mese.'
    },
    en: {
      short: 'A no-frills budget with just three groups: essentials, extras and savings. No account, no ads.',
      tagline: 'Where your money goes each month, at a glance.',
      facts: { Year: '2026', Type: 'Mac app and web app', Stack: 'TypeScript · Deno', Use: 'Personal, every day' },
      problem: 'Budgeting apps are packed with features, categories and charts, and sooner or later you stop opening them. I kept my accounts in a spreadsheet and wanted something just as quick to fill in, but that showed me straight away where the money was going.',
      audience: [
        'People who want to keep a monthly budget without wasting time on it.',
        'Anyone who would rather keep their financial data on their own device.',
        'People who follow the 50/30/20 rule but don\'t want to feel judged.'
      ],
      principles: [
        ['Three groups, not thirty', 'Essentials, extras and savings. What matters is how much you need something, not how often you buy it.'],
        ['As fast as a spreadsheet', 'Type a description and an amount, then press Enter. The category fills itself in and the cursor jumps back to the start.'],
        ['What you have left', 'At the top of each month you see what\'s left (income minus spending minus savings), updated with every entry you add.'],
        ['Your data is yours', 'No account and no cloud: the repository holds only the code.']
      ],
      how: [
        ['Overview', 'The whole year on one page: income, spending, savings and a pie cut into three slices.'],
        ['Pick a month', 'Add entries from the keyboard with Tab and Enter, and fixed costs with a single click.'],
        ['Tap a slice', 'It opens every expense in that group, sorted by category.'],
        ['Ask an AI', 'BudJet prepares a summary you can paste into an AI for feedback, but it never sends it anywhere itself.']
      ],
      tech: 'It started as a desktop app built with the new "deno desktop" (a native webview) and later became an installable web app, so I can use it on my phone too. Data lives in a local file on the Mac or in the browser. Expenses sort themselves into fixed costs, unexpected costs, treats and recurring variable spending, but a type picked by hand always wins.',
      story: 'It all began in June 2026 with the spreadsheet I kept my budget in. With Claude I rebuilt it several times, each time a little simpler: I dropped the date of each expense, cut down the categories, moved all input to the keyboard, left just three slices in the pies and collapsed the panels by default. In November the month\'s "what you have left" arrived.'
    }
  },
  {
    slug: 'loya',
    category: 'utility',
    name: 'Loya',
    cover: 'img/loya.png',
    gallery: ['img/loya-wallet.png', 'img/loya-add-item.png', 'img/loya-card-detail.png', 'img/loya-backup.png'],
    links: { live: 'https://marvinbonazzo.github.io/Loya/', code: 'https://github.com/MarvinBonazzo/Loya' },
    it: {
      short: 'Un portafoglio digitale per carte fedeltà, biglietti e codici, che tiene tutto sul telefono e non passa da nessun cloud.',
      tagline: 'Il portafoglio digitale dove ci sta tutto.',
      facts: { Anno: '2026', Tipo: 'App Android e PWA', Stack: 'Kotlin · ZXing · OpenCV · ML Kit', Versione: '3.2' },
      problem: 'Il portafoglio si riempie di carte fedeltà, e le app che dovrebbero raccoglierle ti chiedono un account, ti mostrano pubblicità e salvano tutto su un cloud. Su un telefono senza servizi Google, come uno con GrapheneOS, spesso non funzionano nemmeno.',
      audience: [
        'Chi vuole tutte le carte fedeltà, i biglietti e i QR code in un posto solo.',
        'Chi usa GrapheneOS o un telefono senza Google.',
        'Chi non vuole un account né un cloud per le proprie carte e i propri documenti.'
      ],
      principles: [
        ['Niente da impostare', 'Scansioni il codice e Loya capisce da solo di che formato si tratta, senza chiederti niente.'],
        ['Nessun account, nessun cloud', 'Tutto resta sul telefono, e il backup è un file che tieni dove preferisci.'],
        ['Una versione per ogni telefono', 'Un APK con i servizi Google, un APK offline che non ha nemmeno il permesso di andare su Internet, oppure la PWA per iPhone e computer.'],
        ['Alla portata di tutti', 'Le istruzioni di installazione procedono un tocco alla volta, pensate per chi non è esperto.']
      ],
      how: [
        ['Scansiona', 'Una carta fedeltà, un biglietto del treno o un QR code: il formato lo riconosce da solo.'],
        ['Aggiungi documenti', 'Ogni documento può avere più foto, fronte e retro, che puoi ingrandire.'],
        ['Mostra alla cassa', 'Il codice si apre a tutto schermo, bello leggibile e pronto da scansionare.'],
        ['Backup', 'Esporti tutto e lo porti su un altro telefono quando vuoi.']
      ],
      tech: 'È un\'app nativa in Kotlin, in due edizioni: una usa Google ML Kit per scansionare meglio i documenti, l\'altra è completamente offline, con ZXing e OpenCV, ed è compilata senza il permesso Internet di Android. Accanto c\'è una PWA per iPhone, iPad e computer, e tutte e tre le versioni usano lo stesso formato di backup.',
      story: 'È nata a giugno 2026 con il nome "Carta Wallet", come app per il mio telefono con GrapheneOS. Con Claude l\'ho portata avanti un bug alla volta: la fotocamera che si bloccava, le carte che non si salvavano, l\'avvio lento. Poi sono arrivati il riconoscimento automatico del formato, i biglietti, i QR code e una versione per tutti.'
    },
    en: {
      short: 'A digital wallet for loyalty cards, tickets and codes. Everything stays on your phone, with no cloud involved.',
      tagline: 'The digital wallet that holds everything.',
      facts: { Year: '2026', Type: 'Android app and PWA', Stack: 'Kotlin · ZXing · OpenCV · ML Kit', Version: '3.2' },
      problem: 'Wallets fill up with loyalty cards, and the apps meant to collect them want an account, show ads and store everything in the cloud. On a phone without Google services, such as one running GrapheneOS, they often don\'t work at all.',
      audience: [
        'Anyone who wants all their loyalty cards, tickets and QR codes in one place.',
        'People using GrapheneOS or a phone without Google.',
        'Anyone who doesn\'t want an account or a cloud for their cards and documents.'
      ],
      principles: [
        ['Nothing to set up', 'Scan a code and Loya works out the format on its own, without asking you anything.'],
        ['No account, no cloud', 'Everything stays on your phone, and the backup is a file you keep wherever you like.'],
        ['A version for every phone', 'An APK with Google services, an offline APK that doesn\'t even have internet permission, or a PWA for iPhone and computers.'],
        ['Easy for everyone', 'The install instructions go one tap at a time, written for people who aren\'t tech-savvy.']
      ],
      how: [
        ['Scan', 'A loyalty card, a train ticket or a QR code: it recognizes the format on its own.'],
        ['Add documents', 'Each document can hold several photos, front and back, that you can zoom into.'],
        ['Show it at checkout', 'The code opens full-screen, crisp and ready to be scanned.'],
        ['Backup', 'Export everything and move it to another phone whenever you want.']
      ],
      tech: 'It\'s a native Kotlin app in two editions: one uses Google ML Kit for better document scanning, the other is fully offline, built on ZXing and OpenCV and compiled without Android\'s internet permission. Alongside them there\'s a PWA for iPhone, iPad and computers, and all three share the same backup format.',
      story: 'It was born in June 2026 as "Carta Wallet", an app for my own GrapheneOS phone. With Claude I moved it forward one bug at a time: the camera that froze, cards that wouldn\'t save, the slow startup. Then came automatic format detection, tickets, QR codes and a version for everyone.'
    }
  },
  {
    slug: 'gelatonutriente',
    category: 'vertical',
    name: 'GelatoNutriente',
    cover: 'img/gelatonutriente.png',
    gallery: ['img/gelato-m1.png'],
    links: { live: 'https://marvinbonazzo.github.io/GelatoNutriente/', code: 'https://github.com/MarvinBonazzo/GelatoNutriente' },
    it: {
      short: 'Una web app per nutrizionisti che prepara i piani alimentari e mostra passo per passo come calcola il fabbisogno.',
      tagline: 'Pazienti, fabbisogno e piani alimentari, tutto in un\'unica web app.',
      facts: { Anno: '2026', Tipo: 'Web app statica', Stack: 'React 19 · TypeScript · Vite · Dexie', Versione: '0.7' },
      problem: 'Chi segue i propri pazienti con un piano alimentare spesso si divide tra fogli di calcolo, documenti Word e calcolatrici online. Il calcolo del fabbisogno resta una scatola nera e i dati dei pazienti finiscono sparsi tra mille servizi diversi.',
      audience: [
        'Nutrizionisti e dietisti che preparano piani settimanali per i propri pazienti.',
        'Professionisti che vogliono vedere e controllare ogni passaggio del calcolo.',
        'I pazienti, che ci trovano il loro piano e la lista della spesa.'
      ],
      principles: [
        ['Il calcolo è sotto gli occhi', 'Nove metodi per il fabbisogno energetico messi a confronto, ognuno con il suo algoritmo, i dati che servono e la fonte.'],
        ['Decide il professionista', 'Ogni correzione automatica si può sovrascrivere, e l\'obiettivo inserito a mano ha sempre l\'ultima parola.'],
        ['Nessun backend', 'L\'archivio sta nel browser, l\'esportazione è cifrata e non serve nessun account.'],
        ['Nessun dato inventato', 'Al primo avvio l\'app carica solo gli alimenti; l\'esempio dimostrativo lo aggiungi tu, se ti serve.']
      ],
      how: [
        ['Paziente', 'Dati anagrafici, obiettivi, questionario, misurazioni e appuntamenti.'],
        ['Fabbisogno', 'Mifflin–St Jeor, Harris–Benedict, Schofield, Katch–McArdle e altri metodi, con una correzione in base all\'obiettivo.'],
        ['Settimana', 'Sette giorni con pasti modificabili, varianti e alternative per ogni ingrediente, pescate da un catalogo di 249 alimenti.'],
        ['Consegna', 'Il PDF della dieta con il logo dello studio, una vista per il paziente e la lista della spesa.']
      ],
      research: {
        intro: 'Prima di disegnare anche una sola schermata ho studiato come lavora oggi un nutrizionista e quali regole deve rispettare il calcolo del fabbisogno. Da ogni fase è uscita una scelta di design precisa.',
        steps: [
          ['Capire come si lavora oggi', 'Ho ricostruito il percorso tipico di una visita: anamnesi, misure, calcolo del fabbisogno, stesura della settimana e consegna al paziente. Ogni passaggio vive in uno strumento diverso, tra fogli di calcolo, documenti Word e calcolatrici online.', 'Un unico flusso in quattro tappe (Paziente, Fabbisogno, Settimana, Consegna), nello stesso ordine della visita.'],
          ['Studiare le formule', 'Ho raccolto le equazioni del metabolismo basale usate in letteratura (Mifflin–St Jeor, Harris–Benedict, Schofield, Katch–McArdle e altre), con i dati che servono a ciascuna e la fonte originale.', 'Nove metodi affiancati, ognuno con il suo algoritmo, i dati necessari e la fonte. Sceglie il professionista: l\'app non decide al posto suo.'],
          ['Guardare gli strumenti che esistono', 'Le calcolatrici online ti danno un numero senza spiegarti da dove viene; i gestionali completi chiedono un account e un abbonamento, e caricano i dati sanitari dei pazienti su un server.', 'Il calcolo resta sempre in vista e ogni correzione automatica si può sovrascrivere a mano.'],
          ['Definire i vincoli sui dati', 'Anamnesi, peso e abitudini alimentari sono dati sanitari, e chi li gestisce ne risponde in prima persona.', 'Nessun backend e nessun account: l\'archivio resta nel browser e il backup passa da un\'esportazione cifrata.'],
          ['Pensare all\'uso ripetuto', 'Un nutrizionista prepara tanti piani a settimana e ripete gli stessi gesti decine di volte: sostituire un alimento, duplicare un pasto, generare il PDF.', 'Varianti e alternative per ogni ingrediente da un catalogo di 249 alimenti, pasti modificabili e il PDF con il logo dello studio in un clic.'],
          ['Crescere per versioni', 'Ogni versione ha aggiunto un pezzo del flusso e ripreso in mano quelli precedenti: l\'editor della settimana, le schede paziente, i metodi energetici, il questionario, il PDF, l\'esportazione cifrata.', 'Ora che è arrivata alla 0.7, il prossimo passo è metterla alla prova con nutrizionisti e dietisti su casi reali.']
        ]
      },
      tech: 'React 19, TypeScript e Vite 8 producono una build del tutto statica, pubblicata su GitHub Pages. Lo stato è gestito con Zustand e l\'archivio con Dexie su IndexedDB, con transazioni e migrazioni, dietro contratti asincroni che un giorno si potranno sostituire con un\'API REST. I grafici di Recharts si caricano solo quando servono, e non ci sono CDN né font remoti.',
      story: 'È un progetto cresciuto una versione alla volta: prima l\'editor della settimana, poi la gestione dei pazienti, i metodi energetici, il questionario, i PDF e l\'esportazione cifrata. Ogni funzione nasce con lo stesso obiettivo, far vedere al professionista il perché di ogni numero.'
    },
    en: {
      short: 'A web app for nutritionists that builds meal plans and shows, step by step, how it works out each patient\'s energy needs.',
      tagline: 'Patients, energy needs and meal plans, all in one web app.',
      facts: { Year: '2026', Type: 'Static web app', Stack: 'React 19 · TypeScript · Vite · Dexie', Version: '0.7' },
      problem: 'Professionals who guide patients through a meal plan often juggle spreadsheets, Word documents and online calculators. The energy-needs calculation stays a black box, and patient data ends up scattered across countless services.',
      audience: [
        'Nutritionists and dietitians who prepare weekly plans for their patients.',
        'Professionals who want to see and check every step of the calculation.',
        'Patients, who find their plan and shopping list there.'
      ],
      principles: [
        ['The math in plain sight', 'Nine energy-needs methods side by side, each with its algorithm, the data it needs and its source.'],
        ['The professional decides', 'Every automatic adjustment can be overridden, and a target entered by hand always has the last word.'],
        ['No backend', 'The archive lives in the browser, exports are encrypted and no account is needed.'],
        ['No made-up data', 'On first launch the app loads only the food list; you add the demo example yourself if you want it.']
      ],
      how: [
        ['Patient', 'Personal details, goals, questionnaire, measurements and appointments.'],
        ['Energy needs', 'Mifflin–St Jeor, Harris–Benedict, Schofield, Katch–McArdle and other methods, adjusted for the patient\'s goal.'],
        ['Week', 'Seven days of editable meals, with variants and alternatives for each ingredient drawn from a catalog of 249 foods.'],
        ['Hand-off', 'A PDF of the plan with the practice\'s logo, a patient view and a shopping list.']
      ],
      research: {
        intro: 'Before drawing a single screen I studied how a nutritionist works today and which rules an energy-needs calculation has to follow. Each phase led to a specific design decision.',
        steps: [
          ['Mapping today\'s work', 'I pieced together the typical path of an appointment: medical history, measurements, energy-needs calculation, planning the week and handing it to the patient. Each step lives in a different tool, from spreadsheets to Word documents to online calculators.', 'A single flow in four stages (Patient, Energy needs, Week, Hand-off), in the same order as the appointment.'],
          ['Studying the formulas', 'I gathered the basal metabolic rate equations used in the literature (Mifflin–St Jeor, Harris–Benedict, Schofield, Katch–McArdle and others), along with the data each one needs and its original source.', 'Nine methods side by side, each with its algorithm, required data and source. The professional chooses: the app doesn\'t decide for them.'],
          ['Looking at existing tools', 'Online calculators give you a number without explaining where it comes from; full practice-management suites require an account and a subscription, and upload patients\' health data to a server.', 'The calculation always stays visible, and every automatic adjustment can be overridden by hand.'],
          ['Setting the data constraints', 'Medical history, weight and eating habits are health data, and whoever handles them is personally accountable for them.', 'No backend and no account: the archive stays in the browser and backups go through an encrypted export.'],
          ['Designing for repetition', 'A nutritionist prepares many plans a week and repeats the same actions dozens of times: swapping a food, duplicating a meal, generating the PDF.', 'Variants and alternatives for each ingredient from a catalog of 249 foods, editable meals, and a PDF with the practice\'s logo in one click.'],
          ['Growing version by version', 'Each version added a piece of the flow and revisited the earlier ones: the week editor, patient records, energy methods, the questionnaire, the PDF, encrypted export.', 'Now that it has reached version 0.7, the next step is testing it with nutritionists and dietitians on real cases.']
        ]
      },
      tech: 'React 19, TypeScript and Vite 8 produce a fully static build hosted on GitHub Pages. State is handled by Zustand and the archive by Dexie on IndexedDB, with transactions and migrations, behind async contracts that could one day be swapped for a REST API. Recharts charts load only when needed, and there are no CDNs or remote fonts.',
      story: 'The project grew one version at a time: first the week editor, then patient management, the energy methods, the questionnaire, PDFs and encrypted export. Every feature was built with the same goal: showing the professional the reason behind every number.'
    }
  },
  {
    // External interactive page: the lists link straight to it, with no case study.
    // The summaries keep their own Italian text; `url` opens the page in the visitor's language.
    slug: 'happiness-in-leadership',
    category: 'studi',
    name: 'Happiness in Leadership',
    cover: 'img/happiness-in-leadership.png',
    url: { it: 'https://marvinbonazzo.github.io/happiness-in-leadership/#it', en: 'https://marvinbonazzo.github.io/happiness-in-leadership/#en' },
    links: { live: 'https://marvinbonazzo.github.io/happiness-in-leadership/#it', code: 'https://github.com/MarvinBonazzo/happiness-in-leadership' },
    it: { short: 'Cosa ho imparato da Managing Happiness di Arthur C. Brooks (HarvardX): si apre con un fumetto, poi sei moduli con schemi, esempi e cursori interattivi, in inglese e italiano.' },
    en: { short: 'What I learned from Arthur C. Brooks\'s Managing Happiness (HarvardX): it opens with a comic, then six modules with diagrams, examples and interactive sliders, in English and Italian.' }
  },
  {
    slug: 'lean-six-sigma-black-belt',
    category: 'studi',
    name: 'Lean Six Sigma Black Belt',
    cover: 'img/lean-six-sigma-black-belt.png',
    url: { it: 'https://marvinbonazzo.github.io/lean-six-sigma-black-belt/#it', en: 'https://marvinbonazzo.github.io/lean-six-sigma-black-belt/#en' },
    links: { live: 'https://marvinbonazzo.github.io/lean-six-sigma-black-belt/#it', code: 'https://github.com/MarvinBonazzo/lean-six-sigma-black-belt' },
    it: { short: 'Processi e persone visti dall\'hospitality: si apre con un fumetto, poi sette moduli dove ogni strumento è applicato due volte, con esempi e parti interattive, in inglese e italiano.' },
    en: { short: 'Processes and people seen through hospitality: it opens with a comic, then seven modules where each tool is applied twice, with examples and interactive parts, in English and Italian.' }
  }
];
