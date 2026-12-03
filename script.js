/* ==========================================================================
   Garuda Puranam Court — Aparichit / Anniyan (2005) fan tribute
   Vanilla JavaScript. No frameworks, no external audio files, no backend.

   1. Content (punishments, fictional cases, strings)
   2. Helpers (DOM, storage, text)
   3. Audio engine (Web Audio API synthesis)
   4. Judgment engine (category + keyword mapping)
   5. UI (language, entry screen, form, verdict, recent log, ticker)
   ========================================================================== */

(function () {
  'use strict';

  /* ========================================================================
     1. Content
     ======================================================================== */

  var SCAN_MS = 2500;          // length of the "consulting" animation
  var MAX_CASES = 12;          // cases kept in localStorage
  var TICKER_USER_CASES = 4;    // how many of the user's own cases join the ticker

  var STORAGE_KEYS = {
    cases: 'gpCourt.cases.v1',
    lang: 'gpCourt.lang',
    muted: 'gpCourt.muted'
  };

  var ENTRY_LINES = [
    'PAAP KA GHADA BHAR CHUKA HAI...',
    'WHEN THE LAW SLEEPS, GARUDA PURANAM AWAKENS.'
  ];

  /* The five Garuda Puranam punishments. "strong" keywords outweigh ordinary
     ones, and a multi-word phrase outweighs a single word. A trailing "*"
     marks a stem that matches any ending. */
  var PUNISHMENTS = {
    andhakupam: {
      name: 'ANDHAKUPAM',
      category: 'corruption',
      epithet: { en: 'The Pit of Darkness', hi: 'Andhere ka Kuan' },
      sentence: {
        en: 'Crushed in darkness for blinding justice with greed',
        hi: 'Lalach se nyaay ko andha karne ke liye andhere mein kuchal diya jayega'
      },
      monologue: {
        en: [
          'You took the price of a blind man\'s eyes and called it paperwork. When the law sleeps, the Garuda Puranam wakes. In Andhakupam your gold will not shine. It will only weigh you down.',
          'Every file you "sped up" was someone\'s prayer. You sold the scales of justice and kept the change. Now the pit of darkness asks for its due, and it does not take cheques.',
          'You ask me why I do this to you. I have only one question: was it you? The chair of trust became your counting table. Andhakupam is ready to count with you.'
        ],
        hi: [
          'Tumne andhe ki aankh ka daam liya aur use "file work" keh diya. Jab kanoon sota hai, Garuda Puranam jaagta hai. Andhakupam mein tumhara sona chamkega nahi, sirf tumhe neeche kheenchega.',
          'Har wo file jo tumne "jaldi" ki, woh kisi ki dua thi. Tumne nyaay ka taraju becha aur baki paise jeb mein rakhe. Ab andhere ka kuan apna hisab maang raha hai, aur woh cheque nahi leta.',
          'Tum poochhte ho main aisa kyun kar raha hoon. Mera sirf ek sawaal hai: kya woh tum the? Bharose ki kursi tumhari ginti ki mez ban gayi. Andhakupam ab tumhare saath ginti karega.'
        ]
      },
      strong: ['bribe*', 'ghoos', 'ghus', 'corrupt*', 'bhrashtachar', 'kickback', 'under the table', 'chai pani', 'hafta', 'extortion', 'vasooli', 'speed money', 'cut money'],
      keywords: ['bribery', 'scam', 'tender', 'contract', 'commission', 'envelope', 'favour', 'favor', 'illegal', 'license', 'permit', 'ration card', 'sarkari', 'neta', 'officer', 'clerk', 'panchayat', 'clearance', 'red tape', 'paisa', 'paise']
    },

    kumbhipakam: {
      name: 'KUMBHIPAKAM',
      category: 'adulteration',
      epithet: { en: 'The Cauldron of Scorching Oil', hi: 'Khaule Tel ka Kunda' },
      sentence: {
        en: 'Boiled in scorching oil for poisoning innocent lives',
        hi: 'Nirdosh logon ki zindagi mein zehar gholne ke liye khaule tel mein khaulaya jayega'
      },
      monologue: {
        en: [
          'You mixed poison into a stranger\'s plate and called it business. The same oil that thickened your profit now remembers your name. Kumbhipakam has been waiting for you.',
          'A child drank the medicine you watered down. A family ate the grain you stained. The cauldron of scorching oil is heated for those who feed on the trust of the helpless.',
          'The label said "pure". The lab said otherwise. You traded the health of a thousand homes for one fat margin. Now the fire will collect its bill.'
        ],
        hi: [
          'Tumne ajnabi ki thali mein zehar milaya aur use "vyapaar" keh diya. Jis tel se tumne apna munafa gaadha kiya, wahi tel ab tumhara naam yaad karega. Kumbhipakam tumhara intezaar kar raha hai.',
          'Ek bacche ne tumhari patli dawa pi. Ek parivaar ne tumhara dagi anaaj khaya. Khaule tel ka kunda unhi ke liye hai jo bekasoor ka bharosa khate hain.',
          'Label par likha tha "shuddh". Lab ne kuch aur kaha. Tumne hazar ghar ki sehat ek mote munafe ke badle bech di. Ab aag apna bill vasool karegi.'
        ]
      },
      strong: ['adulterat*', 'spurious', 'substandard', 'poison*', 'zeher', 'fake medicine', 'fake drug', 'expired', 'duplicate', 'contaminated', 'toxic', 'doodh', 'medicine', 'dawa', 'syrup', 'tablet', 'pharmacy', 'kerosene'],
      keywords: ['milk', 'food', 'grain', 'anaaj', 'ration', 'oil', 'tel', 'ghee', 'water', 'paani', 'chemical', 'urea', 'hospital', 'medical', 'drug', 'grocery', 'kirana', 'spices', 'masala', 'restaurant', 'hygiene', 'ration shop']
    },

    krimibhojanam: {
      name: 'KRIMIBHOJANAM',
      category: 'fraud',
      epithet: { en: 'The Feast of Worms', hi: 'Keedon ki Dawat' },
      sentence: {
        en: 'Devoured by worms for feeding on the hard-earned money of the helpless',
        hi: 'Bekasoor ki mehnat ki kamai khane ke liye keedo ka bhojan banoge'
      },
      monologue: {
        en: [
          'You promised returns and delivered ruin. The savings of widows and students slept in your ledger. Now the worms will dine on the one who dined on them.',
          'You did not rob the rich. You robbed those who had only one envelope of hope. Krimibhojanam: the feast is over, and you are on the plate.',
          'Your scheme was flawless, until the Garuda Puranam read it aloud. Every rupee you swallowed has grown a mouth. The worms are hungry.'
        ],
        hi: [
          'Tumne munafe ka vaada kiya aur barbaadi di. Vidhwaon aur vidyarthiyon ki jamapoonji tumhari bahi mein so rahi thi. Ab wahi keede tumhe khayenge jo tumne unki kamai khayi.',
          'Tumne ameer se nahi chura. Tumne unse chura jinke paas umeed ka sirf ek lifafa tha. Krimibhojanam: dawat khatam, aur ab tum plate par ho.',
          'Tumhari scheme kamaal thi, jab tak Garuda Puranam ne use uchchaar karke na suna diya. Tumne jo rupaye nigal liye, ab un sab ke muh ho gaye hain. Keede bhooke hain.'
        ]
      },
      strong: ['cheat*', 'fraud', 'scam', 'ponzi', 'chit fund', 'phishing', 'fake job', 'loan app', 'online fraud', 'cyber fraud', 'embezzle*', 'defraud*', 'thagi', 'dhokha', 'double money', 'doubling', 'jamapoonji'],
      keywords: ['money', 'paisa', 'paise', 'rupee', 'rupaye', 'lakh', 'crore', 'investment', 'invest', 'deposit', 'savings', 'loan', 'udhaar', 'interest', 'vyaj', 'bank', 'credit card', 'debit card', 'upi', 'crypto', 'gambling', 'satta', 'matka', 'loot', 'forged', 'signature', 'documents', 'registry', 'property', 'recovery agent', 'returns']
    },

    vaitarani: {
      name: 'VAITARANI',
      category: 'negligence',
      epithet: { en: 'The River of Filth and Fire', hi: 'Gande aur Aag ki Nadi' },
      sentence: {
        en: 'Drowned in a river of filth and fire for endangering innocent lives',
        hi: 'Nirdosh logon ki jaan khatre mein daalne ke liye gande aur aag ki nadi mein doobna hoga'
      },
      monologue: {
        en: [
          'You saw the warning and chose to look away. The road you left broken, the signal you ignored, the bus you overloaded: every name is written on the water. Vaitarani will carry you across.',
          'Safety was not your expense. It was your duty. You saved a few coins and spent other people\'s lives. Now the river of filth and fire wants its toll.',
          'The light was red for a reason. You were the reason it was red. Cross the Vaitarani, and learn how it feels to stand on the other side of the barrier.'
        ],
        hi: [
          'Tumne chetavani dekhi aur aankh pher li. Toota rasta, laal batti, over-loaded bus: har naam paani par likha hai. Vaitarani tumhe us paar le jayegi.',
          'Safety tumhara kharcha nahi, tumhara farz tha. Tumne kuch sikke bachaye aur doosron ki jaan kharch ki. Ab gande aur aag ki nadi apna toll maang rahi hai.',
          'Laal batti kisi kaam ke liye thi. Woh laal tumhari wajah se thi. Vaitarani paar karo, aur seekho doosri taraf khade hone ka dard.'
        ]
      },
      strong: ['traffic', 'signal', 'red light', 'rash driving', 'drunk driving', 'accident', 'crash', 'hit and run', 'overload*', 'overspeed*', 'helmet', 'seat belt', 'negligen*', 'reckless', 'live wire', 'short circuit', 'pothole', 'manhole', 'stampede', 'collapse'],
      keywords: ['road', 'sadak', 'driving', 'driver', 'vehicle', 'bus', 'truck', 'lorry', 'tempo', 'auto', 'bike', 'car', 'zebra', 'footpath', 'parking', 'challan', 'safety', 'danger', 'hazard', 'warning', 'fire', 'electric', 'construction', 'crane', 'scaffold', 'bridge', 'railway', 'train', 'factory', 'blast', 'gas cylinder', 'lift', 'elevator', 'schoolchildren', 'brake']
    },

    asipatravanam: {
      name: 'ASIPATRAVANAM',
      category: 'betrayal',
      epithet: { en: 'The Forest of Sword-Leaved Trees', hi: 'Talwar-Patte wala Van' },
      sentence: {
        en: 'Slashed by sword-leafed trees for betraying trust and duty',
        hi: 'Bharosa aur farz ko thukrane ke liye talwar-patton wale pedon se kaata jayega'
      },
      monologue: {
        en: [
          'They trusted you with what they could not protect themselves. You turned that trust into a door you locked from inside. In Asipatravanam every leaf is a blade that remembers.',
          'You were the shield, and you became the wound. Duty was not a burden. It was the reason you were given a badge, a uniform, a promise. The forest of swords has opened for you.',
          'You walked away when you were needed most. The ones you abandoned still wait for you in the dark. The sword-leafed trees are patient, and they never forget.'
        ],
        hi: [
          'Unhone tumhe wo cheez saunpi jo woh khud bacha nahi sakte the. Tumne us bharose ko darwaza banaya aur andar se taala laga diya. Asipatravanam mein har patta ek talwar hai jo yaad rakhti hai.',
          'Tum dhaal the aur ghaav ban gaye. Farz bojh nahi tha. Wahi toh wajah thi ki tumhe badge, uniform aur vaada mila tha. Talwaron ka van tumhare liye khul chuka hai.',
          'Jab sabse zyada zaroorat thi, tab tum chal diye. Jinhe tumne chhoda, woh aaj bhi andhere mein tumhara intezaar kar rahe hain. Talwar-patte wale ped dhairya rakhte hain, aur kabhi nahi bhoolte.'
        ]
      },
      strong: ['betray*', 'bharosa', 'vishwasghaat', 'backstab', 'disloyal', 'abandon*', 'walked away', 'left behind', 'neglect of duty', 'cheated on', 'extra marital', 'affair', 'orphan', 'old parents', 'confidential', 'leak'],
      keywords: ['trust', 'duty', 'farz', 'promise', 'vaada', 'oath', 'responsibility', 'guardian', 'teacher', 'doctor', 'nurse', 'police', 'watchman', 'guard', 'parent', 'father', 'mother', 'friend', 'dost', 'partner', 'spouse', 'husband', 'wife', 'refused', 'ignored', 'asylum', 'shelter', 'ngo', 'volunteer', 'secret']
    }
  };

  var PUNISHMENT_IDS = ['andhakupam', 'kumbhipakam', 'krimibhojanam', 'vaitarani', 'asipatravanam'];

  var CATEGORY_TO_PUNISHMENT = {
    corruption: 'andhakupam',
    adulteration: 'kumbhipakam',
    fraud: 'krimibhojanam',
    negligence: 'vaitarani',
    betrayal: 'asipatravanam'
  };

  /* Fictional cases for the ticker and the "load a sample" button. */
  var SEED_CASES = [
    { id: 'GP-2026-0107', offender: 'The Toll Booth Ghost', punishment: 'andhakupam',
      en: 'collected a toll for a road that was never built',
      hi: 'us sadak ka toll vasoola jo kabhi bani hi nahi' },
    { id: 'GP-2026-0219', offender: 'Ration Shop No. 13', punishment: 'kumbhipakam',
      en: 'mixed husk into the village grain quota',
      hi: 'gaon ke anaaj mein bhoosa milaya' },
    { id: 'GP-2026-0342', offender: 'The Double-Your-Money Yogi', punishment: 'krimibhojanam',
      en: 'promised to double the savings, then vanished',
      hi: 'jamapoonji dugni karne ka vaada karke gayab ho gaya' },
    { id: 'GP-2026-0488', offender: 'The Midnight Signal Jumper', punishment: 'vaitarani',
      en: 'ran three red lights with a bus full of schoolchildren',
      hi: 'school bacchon se bhari bus lekar teen laal battiyan paar ki' },
    { id: 'GP-2026-0523', offender: 'The Absent Watchman', punishment: 'asipatravanam',
      en: 'locked the gate and went home while the ward slept',
      hi: 'ward ke sote waqt gate taala lagakar ghar chala gaya' },
    { id: 'GP-2026-0611', offender: 'The Tender Uncle', punishment: 'andhakupam',
      en: 'took an envelope before clearing the file',
      hi: 'file clear karne se pehle lifafa liya' },
    { id: 'GP-2026-0704', offender: 'The Syrup Baron', punishment: 'kumbhipakam',
      en: 'sold expired cough syrup under a fresh label',
      hi: 'naya label lagakar expired cough syrup becha' },
    { id: 'GP-2026-0812', offender: 'The Loan App Sahib', punishment: 'krimibhojanam',
      en: 'trapped students in a loan that never ended',
      hi: 'vidyarthiyon ko kabhi na khatam hone wale loan mein phansaya' },
    { id: 'GP-2026-0937', offender: 'The Overloaded Tempo', punishment: 'vaitarani',
      en: 'carried forty people in a van built for twelve',
      hi: 'barah ki jagah chaalis logon ko tempo mein bithaya' },
    { id: 'GP-2026-1046', offender: 'The Two-Faced Partner', punishment: 'asipatravanam',
      en: 'sold the shop his friend had trusted him with',
      hi: 'dost ke bharose wali dukaan hi bech di' }
  ];

  var SAMPLES = [
    { offender: 'The Toll Booth Ghost', category: 'corruption',
      en: 'He waved every overloaded truck through the toll for an envelope under the table, and pocketed the road repair fund.',
      hi: 'Usne har overloaded truck ko toll se bina roke nikalne ke liye table ke neeche lifafa liya, aur sadak marammat ka paisa jeb mein rakha.' },
    { offender: 'Ration Shop No. 13', category: 'adulteration',
      en: 'They mixed husk and sand into the village grain quota and sold the real grain in the city.',
      hi: 'Unhone gaon ke anaaj mein bhoosa aur ret milaya, aur asli anaaj shehar mein bech diya.' },
    { offender: 'The Double-Your-Money Yogi', category: 'fraud',
      en: 'He promised to double the savings of students and widows, then vanished with every deposit.',
      hi: 'Usne vidyarthiyon aur vidhwaon ki jamapoonji dugni karne ka vaada kiya, aur saara deposit lekar gayab ho gaya.' },
    { offender: 'The Midnight Signal Jumper', category: 'negligence',
      en: 'He drove a bus full of schoolchildren through three red lights without touching the brakes.',
      hi: 'Usne school bacchon se bhari bus teen laal battiyan paar karayi, bina brake chhue.' },
    { offender: 'The Absent Watchman', category: 'betrayal',
      en: 'He locked the hospital gate and went home while the ward was under his care.',
      hi: 'Ward uske bharose tha, phir bhi usne hospital ka gate taala lagakar ghar chala gaya.' },
    { offender: 'The Friendly Broker', category: 'auto',
      en: 'He sold the same flat to three families and quietly took a cut from each of them.',
      hi: 'Usne ek hi flat teen parivaaron ko becha aur har ek se chupchaap commission liya.' }
  ];

  var I18N = {
    en: {
      pageTitle: 'Garuda Puranam Court · Aparichit / Anniyan Fan Tribute',
      brand: 'GARUDA PURANAM',
      brandSub: 'Aparichit Tribute Court',
      brandHome: 'Garuda Puranam Court — home',
      langSwitch: 'Language: English. Switch to Hinglish.',
      soundOn: 'Sound on',
      soundOff: 'Sound off',
      soundOnLabel: 'Sound is on. Mute it.',
      soundOffLabel: 'Sound is muted. Unmute it.',
      heroKicker: 'A fan-made tribute to Aparichit / Anniyan (2005)',
      heroSub: 'The court that wakes when the law sleeps',
      heroLead: 'The courts are closed. The files are gathering dust. But the ancient code still keeps a register, and tonight it is open.',
      heroCta: 'Register a Sin',
      heroSecondary: 'The Five Hells',
      step1: 'Name the offender and describe the fictional incident.',
      step2: 'The Garuda Puranam reads the sin and finds its hell.',
      step3: 'Receive a verdict card. Copy it, share it, or keep it in the local register.',
      formKicker: 'The Register',
      formTitle: 'Register a Sin',
      formLead: 'File a fictional case. The Garuda Puranam will read the incident and pronounce its verdict.',
      labelOffender: 'Offender Name or Alias',
      phOffender: 'e.g. The Toll Booth Ghost',
      labelCategory: 'Sin Category',
      catAuto: 'Let Garuda Puranam decide (auto-detect)',
      catCorruption: 'Corruption / Bribery',
      catAdulteration: 'Food / Medicine Adulteration',
      catFraud: 'Cheating / Financial Fraud',
      catNegligence: 'Traffic / Public Safety Negligence',
      catBetrayal: 'Betrayal / Neglect of Duty',
      labelIncident: 'Incident Description',
      phIncident: 'Describe the fictional incident…',
      hintIncident: 'Fictional cases only. Everything you type stays in this browser.',
      submit: 'Summon the Verdict',
      sample: 'Load a sample case',
      errOffender: 'Name the offender (at least 2 characters).',
      errIncident: 'Describe the incident (at least 10 characters).',
      scanning: 'CONSULTING GARUDA PURANAM...',
      scanVerse1: 'Reading the incident against the ancient code…',
      scanVerse2: 'Weighing the sin on the scales of the Puranam…',
      scanVerse3: 'The judge with a thousand eyes has seen enough.',
      verdictKicker: 'Judgment · Garuda Puranam Court',
      verdictStamp: 'Pronounced',
      caseId: 'Case ID',
      timestamp: 'Timestamp',
      offender: 'Offender',
      sin: 'Sin',
      incident: 'Incident',
      punishment: 'Punishment',
      signals: 'Signals',
      signalsLabel: 'Signals read by the court:',
      noteAuto: 'The court read the incident and classified it under {cat}.',
      noteCategory: 'Filed under: {cat}.',
      noteDefault: 'No specific sign found in the incident, so it was judged under the general canon of betrayal and neglect of duty.',
      copy: 'Copy Verdict Card',
      copied: 'Copied to clipboard',
      newCase: 'Register another sin',
      copyManualTitle: 'Copy the verdict manually',
      close: 'Close',
      recentKicker: 'The Local Register',
      recentTitle: 'Recent Court Judgments',
      recentLead: 'Your cases are saved only in this browser (localStorage). No server, no database.',
      empty: 'The register is empty. File the first case.',
      copyShort: 'Copy',
      deleteShort: 'Delete',
      clear: 'Clear my case log',
      clearConfirm: 'Tap again to confirm',
      codexKicker: 'The Canon',
      codexTitle: 'The Five Hells of the Garuda Puranam',
      codexLead: 'The code this court draws from: five sins, five punishments.',
      codexUse: 'Use this category',
      tickerLabel: 'Live',
      footerNote: 'Built with vanilla HTML, CSS and JavaScript. No tracking, no backend, no external audio.',
      entryKicker: 'Warning · Court in session',
      entryHint: 'A fictional fan-made court · Use fictional names · Sound on',
      entryMuted: 'Sound is off. Tap the speaker in the top bar to hear the court.',
      skip: 'Skip',
      liveVerdict: 'Verdict for {name}: {punishment}.',
      copyFooter: 'Fan-made tribute to Aparichit/Anniyan (2005). Fictional verdict for entertainment only.'
    },

    hi: {
      pageTitle: 'Garuda Puranam Adalat · Aparichit / Anniyan Fan Tribute',
      brand: 'GARUDA PURANAM',
      brandSub: 'Aparichit Tribute Adalat',
      brandHome: 'Garuda Puranam Adalat — home',
      langSwitch: 'Bhasha: Hinglish. English mein badlein.',
      soundOn: 'Sound on',
      soundOff: 'Sound band',
      soundOnLabel: 'Awaaz chalu hai. Band karein.',
      soundOffLabel: 'Awaaz band hai. Chalu karein.',
      heroKicker: 'Aparichit / Anniyan (2005) ko ek fan-made tribute',
      heroSub: 'Jab kanoon sota hai, tab jaagti hai yeh adalat',
      heroLead: 'Adalatein band hain. Files par dhool jam rahi hai. Lekin prachin Garuda Puranam ka register aaj bhi khula hai, aur aaj raat usme tumhara naam likha jayega.',
      heroCta: 'Paap Register Karein',
      heroSecondary: 'Paanch Narak',
      step1: 'Apradhi ka naam aur kalpanik ghatna likhein.',
      step2: 'Garuda Puranam paap padhkar uska narak tay karega.',
      step3: 'Verdict card paayein. Copy karein, share karein, ya local register mein rakhein.',
      formKicker: 'Register',
      formTitle: 'Paap Register Karein',
      formLead: 'Ek kalpanik case darj karein. Garuda Puranam ghatna padhkar apna faisla sunayega.',
      labelOffender: 'Apradhi ka Naam ya Upnaam',
      phOffender: 'jaise: The Toll Booth Ghost',
      labelCategory: 'Paap ki Category',
      catAuto: 'Garuda Puranam khud tay kare (auto-detect)',
      catCorruption: 'Bhrashtachar / Ghoos',
      catAdulteration: 'Khaana / Dawa mein Milawat',
      catFraud: 'Dhokha / Aarthik Fraud',
      catNegligence: 'Traffic / Public Safety ki Laparwahi',
      catBetrayal: 'Vishwasghaat / Farz se Mukh Modna',
      labelIncident: 'Ghatna ka Vivaran',
      phIncident: 'Kalpanik ghatna batayein…',
      hintIncident: 'Sirf kalpanik cases. Jo bhi likhenge woh isi browser mein rahega.',
      submit: 'Faisla Bulayein',
      sample: 'Sample case bharein',
      errOffender: 'Apradhi ka naam likhein (kam se kam 2 akshar).',
      errIncident: 'Ghatna batayein (kam se kam 10 akshar).',
      scanning: 'PAAP KA HISAB HO RAHA HAI...',
      scanVerse1: 'Ghatna ko prachin granth se mila kar dekha ja raha hai…',
      scanVerse2: 'Paap ka taraju tola ja raha hai…',
      scanVerse3: 'Hazaar aankhon wale nyayadhipati ne faisla suna diya hai.',
      verdictKicker: 'Garuda Puranam Adalat ka Faisla',
      verdictStamp: 'Faisla Suna',
      caseId: 'Case ID',
      timestamp: 'Samay',
      offender: 'Apradhi',
      sin: 'Paap',
      incident: 'Ghatna',
      punishment: 'Saza',
      signals: 'Nishaan',
      signalsLabel: 'Adalat ne padhe nishaan:',
      noteAuto: 'Adalat ne ghatna padhkar ise {cat} mein daala.',
      noteCategory: 'Darj kiya gaya: {cat}.',
      noteDefault: 'Ghatna mein koi khaas nishaan nahi mila, isliye vishwasghaat aur farz se mukh modne ke aam niyam ke tahat faisla hua.',
      copy: 'Verdict Card Copy Karein',
      copied: 'Clipboard par copy ho gaya',
      newCase: 'Doosra paap register karein',
      copyManualTitle: 'Verdict khud copy karein',
      close: 'Band karein',
      recentKicker: 'Local Register',
      recentTitle: 'Haal ke Adalati Faisle',
      recentLead: 'Tumhare cases sirf isi browser mein save hote hain (localStorage). Koi server nahi, koi database nahi.',
      empty: 'Register khaali hai. Pehla case darj karein.',
      copyShort: 'Copy',
      deleteShort: 'Hataayein',
      clear: 'Mera case log saaf karein',
      clearConfirm: 'Pakka? Dobara dabayein',
      codexKicker: 'Granth',
      codexTitle: 'Garuda Puranam ke Paanch Narak',
      codexLead: 'Is adalat ka granth: paanch paap, paanch saza.',
      codexUse: 'Yeh category chunein',
      tickerLabel: 'Live',
      footerNote: 'Vanilla HTML, CSS aur JavaScript se bana. Koi tracking nahi, koi backend nahi, koi external audio nahi.',
      entryKicker: 'Chetavani · Adalat shuru ho chuki hai',
      entryHint: 'Kalpanik fan-made adalat · Kalpanik naam likhein · Sound on',
      entryMuted: 'Sound band hai. Adalat ki awaaz sunne ke liye upar speaker dabayein.',
      skip: 'Skip',
      liveVerdict: '{name} ke liye faisla: {punishment}.',
      copyFooter: 'Aparichit/Anniyan (2005) ka fan-made tribute. Kalpanik faisla, sirf manoranjan ke liye.'
    }
  };

  /* ========================================================================
     2. Helpers
     ======================================================================== */

  var $ = function (selector, root) { return (root || document).querySelector(selector); };
  var $$ = function (selector, root) { return Array.prototype.slice.call((root || document).querySelectorAll(selector)); };

  /* Tiny element builder. Text always goes through textContent, so anything
     a visitor types can never be parsed as HTML. */
  function h(tag, props, children) {
    var el = document.createElement(tag);
    var key;
    if (props) {
      for (key in props) {
        if (!Object.prototype.hasOwnProperty.call(props, key)) continue;
        var value = props[key];
        if (value === null || value === undefined || value === false) continue;
        if (key === 'class') el.className = value;
        else if (key === 'text') el.textContent = value;
        else if (key.indexOf('data-') === 0 || key.indexOf('aria-') === 0) el.setAttribute(key, value === true ? '' : value);
        else el.setAttribute(key, value);
      }
    }
    (Array.isArray(children) ? children : [children]).forEach(function (child) {
      if (child === null || child === undefined || child === false) return;
      el.appendChild(typeof child === 'string' ? document.createTextNode(child) : child);
    });
    return el;
  }

  function storageGet(key, fallback) {
    try {
      var raw = window.localStorage.getItem(key);
      return raw === null ? fallback : JSON.parse(raw);
    } catch (err) {
      return fallback;
    }
  }

  function storageSet(key, value) {
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch (err) {
      /* Private mode or a full quota: the site keeps working in memory. */
    }
  }

  function escapeRegExp(str) {
    return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  }

  function truncate(str, max) {
    return str.length > max ? str.slice(0, max - 1).replace(/\s+$/, '') + '…' : str;
  }

  function reducedMotion() {
    return !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  }

  function scrollToEl(el) {
    if (!el || !el.scrollIntoView) return;
    el.scrollIntoView({ behavior: reducedMotion() ? 'auto' : 'smooth', block: 'start' });
  }

  /* ========================================================================
     3. Audio engine — everything is synthesised with the Web Audio API
     ======================================================================== */

  var AudioFX = (function () {
    var MASTER_LEVEL = 0.5;
    var ctx = null;
    var master = null;
    var noiseBuffer = null;
    var droneStarted = false;
    var muted = storageGet(STORAGE_KEYS.muted, false) === true;

    function ensureContext() {
      if (ctx) return ctx;
      var AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return null;
      ctx = new AudioCtx();
      master = ctx.createGain();
      master.gain.value = muted ? 0 : MASTER_LEVEL;
      master.connect(ctx.destination);

      var length = Math.floor(ctx.sampleRate * 2);
      noiseBuffer = ctx.createBuffer(1, length, ctx.sampleRate);
      var data = noiseBuffer.getChannelData(0);
      for (var i = 0; i < length; i++) data[i] = Math.random() * 2 - 1;
      return ctx;
    }

    /* A deep drone: two detuned sines beating against each other, a quiet
       fifth above, a slow swell and a layer of low rumble. */
    function startDrone() {
      if (droneStarted || !ctx) return;
      droneStarted = true;
      var now = ctx.currentTime;

      var drone = ctx.createGain();
      drone.gain.setValueAtTime(0.0001, now);
      drone.gain.exponentialRampToValueAtTime(0.45, now + 3);
      drone.connect(master);

      var tone = ctx.createBiquadFilter();
      tone.type = 'lowpass';
      tone.frequency.value = 240;
      tone.connect(drone);

      [
        { type: 'sine', freq: 55, level: 0.5 },
        { type: 'sine', freq: 55.4, level: 0.45 },
        { type: 'triangle', freq: 82.4, level: 0.12 },
        { type: 'triangle', freq: 110.3, level: 0.06 }
      ].forEach(function (voice) {
        var osc = ctx.createOscillator();
        var gain = ctx.createGain();
        osc.type = voice.type;
        osc.frequency.value = voice.freq;
        gain.gain.value = voice.level;
        osc.connect(gain);
        gain.connect(tone);
        osc.start();
      });

      var swell = ctx.createOscillator();
      var swellDepth = ctx.createGain();
      swell.frequency.value = 0.07;
      swellDepth.gain.value = 0.16;
      swell.connect(swellDepth);
      swellDepth.connect(drone.gain);
      swell.start();

      var rumble = ctx.createBufferSource();
      var rumbleFilter = ctx.createBiquadFilter();
      var rumbleGain = ctx.createGain();
      rumble.buffer = noiseBuffer;
      rumble.loop = true;
      rumbleFilter.type = 'lowpass';
      rumbleFilter.frequency.value = 120;
      rumbleGain.gain.value = 0.22;
      rumble.connect(rumbleFilter);
      rumbleFilter.connect(rumbleGain);
      rumbleGain.connect(drone);
      rumble.start();
    }

    function ready() {
      return !!ctx && !muted && ctx.state === 'running';
    }

    /* Must be called from a click or key press: browsers keep audio locked
       until the visitor interacts. */
    function unlock() {
      if (!ensureContext()) return false;
      if (ctx.state !== 'running' && ctx.resume) {
        var pending = ctx.resume();
        if (pending && pending.catch) pending.catch(function () {});
      }
      startDrone();
      return true;
    }

    function setMuted(next) {
      muted = !!next;
      storageSet(STORAGE_KEYS.muted, muted);
      if (master) {
        var now = ctx.currentTime;
        master.gain.cancelScheduledValues(now);
        master.gain.setTargetAtTime(muted ? 0 : MASTER_LEVEL, now, 0.04);
      }
    }

    /* One typewriter key: a few milliseconds of band-passed noise. */
    function click() {
      if (!ready()) return;
      var now = ctx.currentTime;
      var src = ctx.createBufferSource();
      var filter = ctx.createBiquadFilter();
      var gain = ctx.createGain();
      src.buffer = noiseBuffer;
      filter.type = 'bandpass';
      filter.frequency.value = 1800 + Math.random() * 1400;
      filter.Q.value = 2;
      gain.gain.setValueAtTime(0.22, now);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.035);
      src.connect(filter);
      filter.connect(gain);
      gain.connect(master);
      src.start(now, Math.random() * 1.5, 0.05);
    }

    function knock(time, level) {
      var thump = ctx.createOscillator();
      var thumpGain = ctx.createGain();
      thump.type = 'sine';
      thump.frequency.setValueAtTime(210, time);
      thump.frequency.exponentialRampToValueAtTime(70, time + 0.09);
      thumpGain.gain.setValueAtTime(0.0001, time);
      thumpGain.gain.exponentialRampToValueAtTime(0.9 * level, time + 0.004);
      thumpGain.gain.exponentialRampToValueAtTime(0.0001, time + 0.22);
      thump.connect(thumpGain);
      thumpGain.connect(master);
      thump.start(time);
      thump.stop(time + 0.25);

      var crack = ctx.createBufferSource();
      var crackFilter = ctx.createBiquadFilter();
      var crackGain = ctx.createGain();
      crack.buffer = noiseBuffer;
      crackFilter.type = 'bandpass';
      crackFilter.frequency.value = 900;
      crackFilter.Q.value = 1.5;
      crackGain.gain.setValueAtTime(0.5 * level, time);
      crackGain.gain.exponentialRampToValueAtTime(0.0001, time + 0.06);
      crack.connect(crackFilter);
      crackFilter.connect(crackGain);
      crackGain.connect(master);
      crack.start(time, Math.random(), 0.08);
    }

    function thunder(time) {
      var src = ctx.createBufferSource();
      var filter = ctx.createBiquadFilter();
      var gain = ctx.createGain();
      src.buffer = noiseBuffer;
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(1400, time);
      filter.frequency.exponentialRampToValueAtTime(90, time + 1.6);
      gain.gain.setValueAtTime(0.0001, time);
      gain.gain.exponentialRampToValueAtTime(0.9, time + 0.03);
      gain.gain.exponentialRampToValueAtTime(0.25, time + 0.5);
      gain.gain.exponentialRampToValueAtTime(0.0001, time + 2.2);
      src.connect(filter);
      filter.connect(gain);
      gain.connect(master);
      src.start(time);
      src.stop(time + 2.3);

      var sub = ctx.createOscillator();
      var subGain = ctx.createGain();
      sub.type = 'sine';
      sub.frequency.setValueAtTime(90, time);
      sub.frequency.exponentialRampToValueAtTime(32, time + 0.9);
      subGain.gain.setValueAtTime(0.0001, time);
      subGain.gain.exponentialRampToValueAtTime(0.75, time + 0.02);
      subGain.gain.exponentialRampToValueAtTime(0.0001, time + 1.3);
      sub.connect(subGain);
      subGain.connect(master);
      sub.start(time);
      sub.stop(time + 1.35);
    }

    /* Two knocks of the gavel, then thunder. */
    function strike() {
      if (!ready()) return;
      var start = ctx.currentTime + 0.02;
      knock(start, 0.8);
      knock(start + 0.16, 1);
      thunder(start + 0.18);
    }

    /* A rising, trembling tone that runs for the whole scan. */
    function scan(durationMs) {
      if (!ready()) return;
      var now = ctx.currentTime;
      var end = now + durationMs / 1000;

      var osc = ctx.createOscillator();
      var filter = ctx.createBiquadFilter();
      var tremolo = ctx.createGain();
      var gain = ctx.createGain();
      var lfo = ctx.createOscillator();
      var lfoDepth = ctx.createGain();

      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(48, now);
      osc.frequency.exponentialRampToValueAtTime(110, end);
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(140, now);
      filter.frequency.exponentialRampToValueAtTime(900, end);

      tremolo.gain.value = 0.6;
      lfo.type = 'square';
      lfo.frequency.value = 9;
      lfoDepth.gain.value = 0.4;
      lfo.connect(lfoDepth);
      lfoDepth.connect(tremolo.gain);

      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(0.5, now + durationMs / 1000 * 0.85);
      gain.gain.exponentialRampToValueAtTime(0.0001, end);

      osc.connect(filter);
      filter.connect(tremolo);
      tremolo.connect(gain);
      gain.connect(master);

      osc.start(now);
      lfo.start(now);
      osc.stop(end + 0.05);
      lfo.stop(end + 0.05);
    }

    /* Save battery: pause the drone while the tab is in the background. */
    function handleVisibility() {
      if (!ctx) return;
      if (document.hidden) {
        if (ctx.suspend) ctx.suspend().catch(function () {});
      } else if (ctx.state === 'suspended' && ctx.resume) {
        ctx.resume().catch(function () {});
      }
    }

    return {
      unlock: unlock,
      setMuted: setMuted,
      isMuted: function () { return muted; },
      click: click,
      strike: strike,
      scan: scan,
      handleVisibility: handleVisibility
    };
  })();

  /* ========================================================================
     4. Judgment engine
     ======================================================================== */

  /* Lower-case, strip accents and punctuation, collapse spaces. */
  function normalizeText(str) {
    var text = String(str).toLowerCase();
    if (text.normalize) text = text.normalize('NFKD').replace(/[\u0300-\u036f]/g, '');
    return text.replace(/[^a-z0-9]+/g, ' ').trim();
  }

  function keywordPattern(keyword, weight) {
    var stem = keyword.charAt(keyword.length - 1) === '*';
    var body = escapeRegExp(stem ? keyword.slice(0, -1) : keyword);
    var isPhrase = keyword.indexOf(' ') !== -1;
    return {
      re: new RegExp('(^|\\s)' + body + (stem ? '' : '(?!\\s)')),
      weight: weight + (isPhrase ? 1 : 0),
      label: keyword.replace('*', '')
    };
  }

  PUNISHMENT_IDS.forEach(function (id) {
    var p = PUNISHMENTS[id];
    p.patterns = p.strong.map(function (k) { return keywordPattern(k, 3); })
      .concat(p.keywords.map(function (k) { return keywordPattern(k, 1); }));
  });

  /* An explicit category always wins. Otherwise the incident text decides:
     the punishment with the highest keyword score, or the catch-all canon
     of betrayal and neglect of duty when nothing matches. */
  function analyze(description, categoryKey) {
    var text = normalizeText(description);
    var hits = {};
    var bestId = null;
    var bestScore = 0;

    PUNISHMENT_IDS.forEach(function (id) {
      var score = 0;
      var found = [];
      PUNISHMENTS[id].patterns.forEach(function (pattern) {
        if (pattern.re.test(text)) {
          score += pattern.weight;
          found.push(pattern.label);
        }
      });
      hits[id] = found;
      if (score > bestScore) {
        bestScore = score;
        bestId = id;
      }
    });

    if (CATEGORY_TO_PUNISHMENT[categoryKey]) {
      var chosen = CATEGORY_TO_PUNISHMENT[categoryKey];
      return { punishment: chosen, mode: 'category', signals: hits[chosen].slice(0, 5) };
    }
    if (bestId) {
      return { punishment: bestId, mode: 'auto', signals: hits[bestId].slice(0, 5) };
    }
    return { punishment: 'asipatravanam', mode: 'default', signals: [] };
  }

  /* ========================================================================
     5. UI
     ======================================================================== */

  var state = {
    lang: 'en',
    cases: [],
    current: null,
    scanning: false,
    entryOpen: true,
    sampleIndex: 0,
    clearArmed: false
  };

  var el = {};

  function t(key) {
    var pack = I18N[state.lang] || I18N.en;
    return pack[key] !== undefined ? pack[key] : (I18N.en[key] !== undefined ? I18N.en[key] : key);
  }

  /* Reads a { en, hi } pair in the current language. */
  function pick(pair) {
    return pair[state.lang] !== undefined ? pair[state.lang] : pair.en;
  }

  function categoryLabel(category) {
    return t('cat' + category.charAt(0).toUpperCase() + category.slice(1));
  }

  function formatTimestamp(ts) {
    var date = new Date(ts);
    try {
      return new Intl.DateTimeFormat(state.lang === 'hi' ? 'en-IN' : 'en-GB', {
        day: '2-digit', month: 'short', year: 'numeric',
        hour: '2-digit', minute: '2-digit', hour12: false, timeZoneName: 'short'
      }).format(date);
    } catch (err) {
      return date.toLocaleString();
    }
  }

  /* ---------- Cases in localStorage ---------- */

  function loadCases() {
    var saved = storageGet(STORAGE_KEYS.cases, []);
    if (!Array.isArray(saved)) return [];
    return saved.filter(function (c) {
      return c && typeof c.id === 'string' && typeof c.offender === 'string' &&
        typeof c.description === 'string' && typeof c.ts === 'number' &&
        typeof c.punishment === 'string' && PUNISHMENTS[c.punishment];
    }).slice(0, MAX_CASES).map(function (c) {
      return {
        id: c.id,
        ts: c.ts,
        offender: c.offender,
        description: c.description,
        filed: c.filed,
        punishment: c.punishment,
        mode: c.mode === 'category' || c.mode === 'auto' ? c.mode : 'default',
        signals: Array.isArray(c.signals) ? c.signals.slice(0, 5) : [],
        variant: typeof c.variant === 'number' ? c.variant : 0
      };
    });
  }

  function persistCases() {
    storageSet(STORAGE_KEYS.cases, state.cases);
  }

  function saveCase(record) {
    state.cases.unshift(record);
    state.cases = state.cases.slice(0, MAX_CASES);
    persistCases();
  }

  function buildCase(offender, description, categoryKey) {
    var verdict = analyze(description, categoryKey);
    var year = new Date().getFullYear();
    var id;
    do {
      id = 'GP-' + year + '-' + (1000 + Math.floor(Math.random() * 9000));
    } while (state.cases.some(function (c) { return c.id === id; }));

    return {
      id: id,
      ts: Date.now(),
      offender: offender,
      description: description,
      filed: categoryKey,
      punishment: verdict.punishment,
      mode: verdict.mode,
      signals: verdict.signals,
      variant: Math.floor(Math.random() * PUNISHMENTS[verdict.punishment].monologue.en.length)
    };
  }

  function monologueFor(record) {
    var lines = pick(PUNISHMENTS[record.punishment].monologue);
    return lines[record.variant % lines.length];
  }

  /* The plain-text card that the copy button puts on the clipboard. */
  function formatVerdict(record) {
    var p = PUNISHMENTS[record.punishment];
    var lines = [
      'GARUDA PURANAM COURT — VERDICT CARD',
      '==============================',
      t('caseId') + ': ' + record.id,
      t('timestamp') + ': ' + formatTimestamp(record.ts),
      t('offender') + ': ' + record.offender,
      t('sin') + ': ' + categoryLabel(p.category),
      t('incident') + ': "' + record.description + '"'
    ];
    if (record.signals && record.signals.length) {
      lines.push(t('signals') + ': ' + record.signals.join(', '));
    }
    lines.push(
      '------------------------------',
      t('punishment').toUpperCase() + ': ' + p.name,
      pick(p.sentence),
      '',
      '"' + monologueFor(record) + '"',
      '------------------------------',
      t('copyFooter')
    );
    return lines.join('\n');
  }

  /* ---------- Language ---------- */

  function setLanguage(next) {
    state.lang = next === 'hi' ? 'hi' : 'en';
    storageSet(STORAGE_KEYS.lang, state.lang);
    applyLanguage();
  }

  function applyLanguage() {
    document.documentElement.lang = state.lang === 'hi' ? 'hi-Latn' : 'en';
    document.title = t('pageTitle');

    $$('[data-i18n]').forEach(function (node) { node.textContent = t(node.getAttribute('data-i18n')); });
    $$('[data-i18n-placeholder]').forEach(function (node) { node.setAttribute('placeholder', t(node.getAttribute('data-i18n-placeholder'))); });
    $$('[data-i18n-label]').forEach(function (node) { node.setAttribute('aria-label', t(node.getAttribute('data-i18n-label'))); });

    $$('.toggle__opt', el.langToggle).forEach(function (opt) {
      opt.classList.toggle('is-active', opt.getAttribute('data-lang') === state.lang);
    });
    el.langToggle.setAttribute('aria-label', t('langSwitch'));
    el.langToggle.setAttribute('title', t('langSwitch'));

    updateSoundUI();
    updateEntryHint();
    disarmClear();

    el.scanTitle.textContent = t('scanning');
    renderCodex();
    renderRecent();
    renderTicker();
    if (state.current) renderVerdict(state.current);
  }

  /* ---------- Sound toggle ---------- */

  function updateSoundUI() {
    var muted = AudioFX.isMuted();
    el.soundToggle.classList.toggle('is-muted', muted);
    el.soundToggle.setAttribute('aria-pressed', String(!muted));
    el.soundToggle.setAttribute('aria-label', muted ? t('soundOffLabel') : t('soundOnLabel'));
    el.soundToggle.setAttribute('title', muted ? t('soundOffLabel') : t('soundOnLabel'));
    el.soundText.textContent = muted ? t('soundOff') : t('soundOn');
  }

  function updateEntryHint() {
    el.entryHint.textContent = AudioFX.isMuted() ? t('entryMuted') : t('entryHint');
  }

  /* Hides the page behind an open dialog from assistive tech and from Tab. */
  function setInert(flag, except) {
    $$('main, footer, .ticker, .topbar, .entry').forEach(function (node) {
      if (except && except.indexOf(node) !== -1) return;
      node.inert = flag;
      if (flag) node.setAttribute('inert', '');
      else node.removeAttribute('inert');
    });
  }

  /* ---------- Entry screen ---------- */

  var typing = null;

  function stopTyping() {
    if (typing && typing.timer) clearTimeout(typing.timer);
    typing = null;
  }

  function stepTyping() {
    if (!typing) return;
    var line = ENTRY_LINES[typing.line];
    var live = el.entryLives[typing.line];

    if (typing.index < line.length) {
      typing.index += 1;
      live.textContent = line.slice(0, typing.index);
      live.appendChild(el.caret);
      if (typing.index % 2 === 0 || line.charAt(typing.index - 1) === '.') AudioFX.click();
      typing.timer = setTimeout(stepTyping, reducedMotion() ? 8 : 30 + Math.random() * 28);
      return;
    }

    typing.line += 1;
    typing.index = 0;
    if (typing.line < ENTRY_LINES.length) {
      typing.timer = setTimeout(stepTyping, 420);
    } else {
      finishEntry();
    }
  }

  function typeEntry() {
    stopTyping();
    typing = { line: 0, index: 0, timer: null };
    el.entry.classList.remove('is-ready');
    el.entryLives.forEach(function (live) { live.textContent = ''; });
    el.entryLives[0].appendChild(el.caret);
    typing.timer = setTimeout(stepTyping, 350);
  }

  function finishEntry() {
    stopTyping();
    el.entryLives.forEach(function (live, i) { live.textContent = ENTRY_LINES[i]; });
    el.entry.classList.add('is-ready');
    el.enterBtn.focus({ preventScroll: true });
  }

  function enterCourt() {
    AudioFX.unlock();
    updateEntryHint();
    state.entryOpen = false;
    el.entry.classList.add('is-open');
    setInert(false);
    document.documentElement.classList.remove('is-locked');
    window.scrollTo(0, 0);
    el.heroTitle.focus({ preventScroll: true });
    setTimeout(function () { el.entry.hidden = true; }, 650);
  }

  /* Keep Tab inside the open dialog (entry screen or copy dialog). */
  function trapFocus(event, roots) {
    var focusables = $$('a[href], button, textarea, input, select, [tabindex]', document).filter(function (node) {
      if (node.disabled || node.hidden || node.getAttribute('tabindex') === '-1') return false;
      if (window.getComputedStyle(node).visibility === 'hidden') return false;
      return roots.some(function (root) { return root.contains(node); });
    });
    if (!focusables.length) return;
    var first = focusables[0];
    var last = focusables[focusables.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  }

  /* ---------- Form ---------- */

  function setFieldError(input, errorNode, message) {
    errorNode.textContent = message;
    errorNode.hidden = !message;
    if (message) input.setAttribute('aria-invalid', 'true');
    else input.removeAttribute('aria-invalid');
  }

  function updateCharCount() {
    el.charCount.textContent = el.incident.value.length + '/' + el.incident.maxLength;
  }

  function loadSample() {
    var sample = SAMPLES[state.sampleIndex % SAMPLES.length];
    state.sampleIndex += 1;
    el.offender.value = sample.offender;
    el.category.value = sample.category;
    el.incident.value = pick(sample);
    setFieldError(el.offender, el.errOffender, '');
    setFieldError(el.incident, el.errIncident, '');
    updateCharCount();
    el.submitBtn.focus({ preventScroll: true });
  }

  function handleSubmit(event) {
    event.preventDefault();
    if (state.scanning) return;

    var offender = el.offender.value.trim().slice(0, 60);
    var description = el.incident.value.trim().slice(0, 500);
    var nameError = offender.length < 2 ? t('errOffender') : '';
    var incidentError = description.length < 10 ? t('errIncident') : '';

    setFieldError(el.offender, el.errOffender, nameError);
    setFieldError(el.incident, el.errIncident, incidentError);

    if (nameError) { el.offender.focus(); return; }
    if (incidentError) { el.incident.focus(); return; }

    startScan(buildCase(offender, description, el.category.value));
  }

  /* ---------- Scan, then verdict ---------- */

  var scanTimer = null;
  var verseTimer = null;

  function startScan(record) {
    state.scanning = true;
    el.submitBtn.disabled = true;
    el.verdict.hidden = true;
    el.verdict.classList.remove('is-revealed');

    el.scanTitle.textContent = t('scanning');
    el.scanEl.style.setProperty('--scan-ms', SCAN_MS + 'ms');
    el.scanVerse.textContent = t('scanVerse1');
    el.scanEl.hidden = false;

    /* Restart the progress bar for every scan. */
    var meter = $('.scan__meter span', el.scanEl);
    meter.style.animation = 'none';
    void meter.offsetWidth;
    meter.style.animation = '';

    var verse = 1;
    clearInterval(verseTimer);
    verseTimer = setInterval(function () {
      verse = verse % 3 + 1;
      el.scanVerse.textContent = t('scanVerse' + verse);
    }, 800);

    scrollToEl(el.stage);
    AudioFX.scan(SCAN_MS);
    scanTimer = setTimeout(function () { finishScan(record); }, SCAN_MS);
  }

  function finishScan(record) {
    clearInterval(verseTimer);
    state.scanning = false;
    state.current = record;
    saveCase(record);

    el.scanEl.hidden = true;
    renderVerdict(record);
    el.verdict.hidden = false;
    fitName();
    void el.verdict.offsetWidth;
    el.verdict.classList.add('is-revealed');

    AudioFX.strike();
    flashScreen();
    el.submitBtn.disabled = false;
    renderRecent();
    renderTicker();

    el.liveStatus.textContent = t('liveVerdict')
      .replace('{name}', record.offender)
      .replace('{punishment}', PUNISHMENTS[record.punishment].name);

    el.vName.focus({ preventScroll: true });
    scrollToEl(el.stage);
  }

  function flashScreen() {
    if (reducedMotion()) return;
    el.flash.classList.remove('is-on');
    void el.flash.offsetWidth;
    el.flash.classList.add('is-on');
  }

  function renderVerdict(record) {
    var p = PUNISHMENTS[record.punishment];
    el.vId.textContent = record.id;
    el.vTime.textContent = formatTimestamp(record.ts);
    el.vOffender.textContent = record.offender;
    el.vSin.textContent = categoryLabel(p.category);
    el.vIncident.textContent = record.description;
    el.vName.textContent = p.name;
    el.vEpithet.textContent = pick(p.epithet);
    el.vSentence.textContent = pick(p.sentence);
    el.vMono.textContent = monologueFor(record);

    el.vSignals.textContent = '';
    if (record.signals && record.signals.length) {
      el.vSignals.appendChild(document.createTextNode(t('signalsLabel') + ' '));
      record.signals.forEach(function (signal) {
        el.vSignals.appendChild(h('span', { class: 'chip', text: signal }));
      });
      el.vSignals.hidden = false;
    } else {
      el.vSignals.hidden = true;
    }

    var noteKey = record.mode === 'category' ? 'noteCategory' : (record.mode === 'auto' ? 'noteAuto' : 'noteDefault');
    el.vNote.textContent = t(noteKey).replace('{cat}', categoryLabel(p.category));

    fitName();
  }

  /* Keeps the punishment name on a single line by stepping the font size
     down until it fits, whatever the typeface or screen width. */
  function fitName() {
    var node = el.vName;
    var box = node.parentNode;
    node.style.fontSize = '';
    if (!box || box.clientWidth === 0) return;

    var boxStyle = window.getComputedStyle(box);
    var available = box.clientWidth - parseFloat(boxStyle.paddingLeft) - parseFloat(boxStyle.paddingRight);
    var size = parseFloat(window.getComputedStyle(node).fontSize);
    while (size > 12 && node.scrollWidth > available + 1) {
      size -= 1;
      node.style.fontSize = size + 'px';
    }
  }

  function resetForm() {
    el.form.reset();
    updateCharCount();
    setFieldError(el.offender, el.errOffender, '');
    setFieldError(el.incident, el.errIncident, '');
    el.verdict.hidden = true;
    el.verdict.classList.remove('is-revealed');
    state.current = null;
    scrollToEl(el.register);
    el.offender.focus({ preventScroll: true });
  }

  /* ---------- Clipboard ---------- */

  function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      return navigator.clipboard.writeText(text).then(function () { return true; }, function () { return legacyCopy(text); });
    }
    return Promise.resolve(legacyCopy(text));
  }

  function legacyCopy(text) {
    var area = document.createElement('textarea');
    var copied = false;
    area.value = text;
    area.setAttribute('readonly', '');
    area.style.position = 'fixed';
    area.style.top = '-1000px';
    area.style.opacity = '0';
    document.body.appendChild(area);
    area.select();
    area.setSelectionRange(0, text.length);
    try { copied = document.execCommand('copy'); } catch (err) { copied = false; }
    document.body.removeChild(area);
    return copied;
  }

  function flashLabel(button, text) {
    var key = button.getAttribute('data-i18n');
    button.textContent = text;
    clearTimeout(button._labelTimer);
    button._labelTimer = setTimeout(function () {
      button.textContent = key ? t(key) : '';
    }, 1800);
  }

  function handleCopy(button, record) {
    var text = formatVerdict(record);
    copyText(text).then(function (ok) {
      if (ok) flashLabel(button, t('copied'));
      else openCopyModal(text, button);
    });
  }

  var copyOpener = null;

  function openCopyModal(text, opener) {
    copyOpener = opener || document.activeElement;
    el.copyTextarea.value = text;
    el.copyModal.hidden = false;
    setInert(true);
    el.copyTextarea.focus();
    el.copyTextarea.select();
  }

  function closeCopyModal() {
    el.copyModal.hidden = true;
    setInert(false);
    if (copyOpener && copyOpener.focus) copyOpener.focus({ preventScroll: true });
    copyOpener = null;
  }

  /* ---------- Recent judgments ---------- */

  function renderRecent() {
    el.recentList.textContent = '';

    if (!state.cases.length) {
      el.recentList.appendChild(h('li', { class: 'empty', text: t('empty') }));
      el.clearBtn.hidden = true;
      return;
    }

    el.clearBtn.hidden = false;
    state.cases.forEach(function (record) {
      var p = PUNISHMENTS[record.punishment];
      el.recentList.appendChild(h('li', { class: 'case' }, [
        h('div', { class: 'case__top' }, [
          h('span', { class: 'case__id', text: record.id }),
          h('time', { datetime: new Date(record.ts).toISOString(), text: formatTimestamp(record.ts) })
        ]),
        h('div', { class: 'case__offender', text: record.offender }),
        h('div', { class: 'case__verdict', text: p.name }),
        h('div', { class: 'case__cat', text: categoryLabel(p.category) }),
        h('p', { class: 'case__desc', text: record.description }),
        h('div', { class: 'case__actions' }, [
          h('button', { type: 'button', class: 'btn btn--ghost btn--sm', 'data-action': 'copy', 'data-id': record.id, text: t('copyShort') }),
          h('button', { type: 'button', class: 'btn btn--ghost btn--sm', 'data-action': 'delete', 'data-id': record.id, text: t('deleteShort') })
        ])
      ]));
    });
  }

  function handleRecentClick(event) {
    var button = event.target.closest ? event.target.closest('button[data-action]') : null;
    if (!button) return;
    var id = button.getAttribute('data-id');
    var record = state.cases.filter(function (c) { return c.id === id; })[0];
    if (!record) return;

    if (button.getAttribute('data-action') === 'copy') {
      handleCopy(button, record);
      return;
    }
    state.cases = state.cases.filter(function (c) { return c.id !== id; });
    persistCases();
    renderRecent();
    renderTicker();
  }

  /* Clearing takes two taps, so a stray touch cannot wipe the log. */
  function disarmClear() {
    if (!el.clearBtn) return;
    clearTimeout(el.clearBtn._timer);
    state.clearArmed = false;
    el.clearBtn.textContent = t('clear');
  }

  function handleClear() {
    if (!state.clearArmed) {
      state.clearArmed = true;
      el.clearBtn.textContent = t('clearConfirm');
      el.clearBtn._timer = setTimeout(disarmClear, 3500);
      return;
    }
    disarmClear();
    state.cases = [];
    persistCases();
    renderRecent();
    renderTicker();
  }

  /* ---------- Codex ---------- */

  function renderCodex() {
    el.codexList.textContent = '';
    PUNISHMENT_IDS.forEach(function (id, index) {
      var p = PUNISHMENTS[id];
      el.codexList.appendChild(h('li', { class: 'codex__item' }, [
        h('span', { class: 'codex__n', text: '0' + (index + 1) }),
        h('h3', { class: 'codex__name', text: p.name }),
        h('span', { class: 'codex__cat', text: categoryLabel(p.category) }),
        h('p', { class: 'codex__sentence', text: pick(p.sentence) }),
        h('button', { type: 'button', class: 'btn btn--ghost btn--sm', 'data-category': p.category, text: t('codexUse') })
      ]));
    });
  }

  function handleCodexClick(event) {
    var button = event.target.closest ? event.target.closest('button[data-category]') : null;
    if (!button) return;
    el.category.value = button.getAttribute('data-category');
    scrollToEl(el.register);
    el.category.focus({ preventScroll: true });
  }

  /* ---------- Live ticker ---------- */

  function renderTicker() {
    var items = state.cases.slice(0, TICKER_USER_CASES).map(function (record) {
      return { id: record.id, offender: record.offender, text: truncate(record.description, 70), punishment: record.punishment, mine: true };
    });
    SEED_CASES.forEach(function (seed) {
      items.push({ id: seed.id, offender: seed.offender, text: pick(seed), punishment: seed.punishment, mine: false });
    });

    var fragment = document.createDocumentFragment();
    /* The list is printed twice: the copy is what makes the loop seamless. */
    [false, true].forEach(function (isClone) {
      items.forEach(function (item) {
        fragment.appendChild(h('span', { class: 'ticker__item' + (item.mine ? ' is-mine' : ''), 'aria-hidden': isClone ? 'true' : null }, [
          h('span', { class: 'id', text: item.id }),
          h('span', { class: 'name', text: item.offender }),
          h('span', { class: 'text', text: item.text }),
          h('span', { class: 'arrow', text: '»' }),
          h('span', { class: 'verdict', text: PUNISHMENTS[item.punishment].name })
        ]));
      });
    });

    el.tickerTrack.textContent = '';
    el.tickerTrack.appendChild(fragment);

    /* Keep the scroll speed steady whatever the length of the list. */
    window.requestAnimationFrame(function () {
      var speed = window.matchMedia && window.matchMedia('(max-width: 640px)').matches ? 45 : 60;
      var seconds = Math.round(el.tickerTrack.scrollWidth / 2 / speed);
      el.tickerTrack.style.setProperty('--ticker-dur', Math.max(30, seconds) + 's');
    });
  }

  /* ---------- Boot ---------- */

  function onFirstGesture() {
    if (!AudioFX.unlock()) return;
    updateSoundUI();
    window.removeEventListener('click', onFirstGesture, true);
    window.removeEventListener('keydown', onFirstGesture, true);
  }

  function bindEvents() {
    window.addEventListener('click', onFirstGesture, true);
    window.addEventListener('keydown', onFirstGesture, true);
    document.addEventListener('visibilitychange', AudioFX.handleVisibility);

    el.langToggle.addEventListener('click', function () {
      setLanguage(state.lang === 'en' ? 'hi' : 'en');
    });

    el.soundToggle.addEventListener('click', function () {
      if (AudioFX.isMuted()) {
        AudioFX.setMuted(false);
        AudioFX.unlock();
        /* On the entry screen, replay the warning so it can be heard. */
        if (state.entryOpen) typeEntry();
      } else {
        AudioFX.setMuted(true);
      }
      updateSoundUI();
      updateEntryHint();
    });

    el.enterBtn.addEventListener('click', enterCourt);
    el.skipBtn.addEventListener('click', finishEntry);

    /* A tap on the warning itself finishes the reveal early. */
    el.entry.addEventListener('click', function (event) {
      if (event.target.closest && event.target.closest('button')) return;
      if (typing) finishEntry();
    });

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') {
        if (!el.copyModal.hidden) closeCopyModal();
        else if (state.entryOpen && typing) finishEntry();
        return;
      }
      if (event.key !== 'Tab') return;
      if (!el.copyModal.hidden) trapFocus(event, [el.copyModal]);
      else if (state.entryOpen) trapFocus(event, [el.entry, el.topbar]);
    });

    el.form.addEventListener('submit', handleSubmit);
    el.sampleBtn.addEventListener('click', loadSample);
    el.incident.addEventListener('input', function () {
      updateCharCount();
      if (!el.errIncident.hidden && el.incident.value.trim().length >= 10) setFieldError(el.incident, el.errIncident, '');
    });
    el.offender.addEventListener('input', function () {
      if (!el.errOffender.hidden && el.offender.value.trim().length >= 2) setFieldError(el.offender, el.errOffender, '');
    });

    el.copyBtn.addEventListener('click', function () {
      if (state.current) handleCopy(el.copyBtn, state.current);
    });
    el.againBtn.addEventListener('click', resetForm);
    el.copyClose.addEventListener('click', closeCopyModal);
    el.copyModal.addEventListener('click', function (event) {
      if (event.target === el.copyModal) closeCopyModal();
    });

    el.recentList.addEventListener('click', handleRecentClick);
    el.clearBtn.addEventListener('click', handleClear);
    el.codexList.addEventListener('click', handleCodexClick);

    var resizeTimer = null;
    window.addEventListener('resize', function () {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(function () {
        if (state.current) fitName();
      }, 150);
    });
  }

  function boot() {
    el = {
      topbar: $('.topbar'),
      langToggle: $('#langToggle'),
      soundToggle: $('#soundToggle'),
      soundText: $('#soundText'),
      heroTitle: $('#heroTitle'),
      register: $('#register'),
      form: $('#sinForm'),
      offender: $('#offender'),
      category: $('#category'),
      incident: $('#incident'),
      charCount: $('#charCount'),
      errOffender: $('#errOffender'),
      errIncident: $('#errIncident'),
      submitBtn: $('#submitBtn'),
      sampleBtn: $('#sampleBtn'),
      stage: $('#stage'),
      scanEl: $('#scan'),
      scanTitle: $('#scanTitle'),
      scanVerse: $('#scanVerse'),
      verdict: $('#verdict'),
      vId: $('#vId'),
      vTime: $('#vTime'),
      vOffender: $('#vOffender'),
      vSin: $('#vSin'),
      vIncident: $('#vIncident'),
      vName: $('#vName'),
      vEpithet: $('#vEpithet'),
      vSentence: $('#vSentence'),
      vMono: $('#vMono'),
      vSignals: $('#vSignals'),
      vNote: $('#vNote'),
      copyBtn: $('#copyBtn'),
      againBtn: $('#againBtn'),
      liveStatus: $('#liveStatus'),
      recentList: $('#recentList'),
      clearBtn: $('#clearBtn'),
      codexList: $('#codexList'),
      tickerTrack: $('#tickerTrack'),
      entry: $('#entry'),
      entryLives: [$('#entryLine1'), $('#entryLine2')],
      entryHint: $('#entryHint'),
      enterBtn: $('#enterBtn'),
      skipBtn: $('#skipBtn'),
      copyModal: $('#copyModal'),
      copyTextarea: $('#copyTextarea'),
      copyClose: $('#copyClose'),
      flash: $('#flash')
    };

    var savedLang = storageGet(STORAGE_KEYS.lang, 'en');
    state.lang = savedLang === 'hi' ? 'hi' : 'en';
    state.cases = loadCases();

    el.caret = h('span', { class: 'type__caret' });

    bindEvents();
    applyLanguage();
    updateCharCount();

    document.documentElement.classList.add('is-locked');
    setInert(true, [el.topbar, el.entry]);
    typeEntry();
    el.skipBtn.focus({ preventScroll: true });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();
