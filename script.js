/* ==========================================================================
   Garuda Puranam Court — Aparichit / Anniyan (2005) fan tribute
   Vanilla JavaScript. No frameworks, no external audio files, no backend.

   1. Content (punishments, roles, custom verdict builders, seeds, strings)
   2. Helpers (DOM, storage, text)
   3. Audio engine (Web Audio API synthesis)
   4. Judgment engine (target detection + multilingual intent mapping)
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

  /* The dramatic entry-screen headlines. The EN / HINGLISH toggle swaps the
     script: cold English proclamation vs. Devanagari decree. */
  var ENTRY_LINES = {
    en: [
      'KALIYUG HAS REACHED ITS FINAL STAGE...',
      'WHEN THE LAW SLEEPS, GARUDA PURANAM AWAKENS.'
    ],
    hi: [
      'कलयुग अपने अंतिम चरण पर पहुँच चुका है...',
      'पाप का घड़ा भर चुका है...'
    ]
  };

  var ENTRY_SR = {
    en: 'Kaliyug has reached its final stage. When the law sleeps, Garuda Puranam awakens.',
    hi: 'कलयुग अपने अंतिम चरण पर पहुँच चुका है... पाप का घड़ा भर चुका है...'
  };

  /* The five Garuda Puranam punishments. "strong" keywords outweigh ordinary
     ones, and a multi-word phrase outweighs a single word. A trailing "*"
     marks a stem that matches any ending. Keyword lists are multilingual:
     Hinglish and pure Devanagari both feed the same engine. */
  var PUNISHMENTS = {
    asipatravanam: {
      name: 'ASIPATRAVANAM',
      deva: 'असिपत्रवनम्',
      category: 'betrayal',
      epithet: { en: 'The Forest of Sword-Leaved Trees', hi: 'Talwar-Patte wala Van' },
      sentence: {
        en: 'Slashed by sword-leafed trees for betraying trust, duty and the voters\u2019 promise',
        hi: 'Bharosa, farz aur mata-vota ka vaada thukrane ke liye talwar-patton wale pedon se kaata jayega'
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
      /* Betrayal, ghosting, plan-canceling, lies — and fake election promises. */
      strong: ['dhok*', 'vishwasghaat', 'betray*', 'jhoot*', 'lie', 'lying', 'lied', 'ghost*', 'chunav', 'chunaav', 'election*', 'vote*', 'vaad*', 'wada*', 'promise*', 'manifesto', 'bhashan', 'विश्वासघात', 'झूठ*', 'चुनाव', 'वाद*', 'धोख*', 'बेवफा'],
      keywords: ['cheat', 'cheated', 'cheating', 'ghosting', 'ignor*', 'cancel*', 'reply', 'block*', 'unfollow', 'left', 'chhod*', 'todo', 'farzi', 'fake', 'promised', 'thokra', 'बेवादा']
    },

    andhakupam: {
      name: 'ANDHAKUPAM',
      deva: 'अन्धकूपम्',
      category: 'corruption',
      epithet: { en: 'The Pit of Darkness', hi: 'Andhere ka Kuan' },
      sentence: {
        en: 'Crushed in darkness for blinding justice with greed and swallowing the people\u2019s money',
        hi: 'Nyaay ko lalach se andha karke aur praja ka dhan nigal kar andhere mein kuchal diya jayega'
      },
      monologue: {
        en: [
          'You took the price of a blind man\u2019s eyes and called it paperwork. When the law sleeps, the Garuda Puranam wakes. In Andhakupam your gold will not shine. It will only weigh you down.',
          'Every file you "sped up" was someone\u2019s prayer. You sold the scales of justice and kept the change. Now the pit of darkness asks for its due, and it does not take cheques.',
          'You ask me why I do this to you. I have only one question: was it you? The chair of trust became your counting table. Andhakupam is ready to count with you.'
        ],
        hi: [
          'Tumne andhe ki aankh ka daam liya aur use "file work" keh diya. Jab kanoon sota hai, Garuda Puranam jaagta hai. Andhakupam mein tumhara sona chamkega nahi, sirf tumhe neeche kheenchega.',
          'Har wo file jo tumne "jaldi" ki, woh kisi ki dua thi. Tumne nyaay ka taraju becha aur baki paise jeb mein rakhe. Ab andhere ka kuan apna hisab maang raha hai, aur woh cheque nahi leta.',
          'Tum poochhte ho main aisa kyun kar raha hoon. Mera sirf ek sawaal hai: kya woh tum the? Bharose ki kursi tumhari ginti ki mez ban gayi. Andhakupam ab tumhare saath ginti karega.'
        ]
      },
      /* Bribery, corruption, unpaid loans, scams, public fund / tax / tender loot. */
      strong: ['rishwat', 'bribe*', 'ghotal*', 'corrupt*', 'chor*', 'scam*', 'fraud*', 'ponzi', 'hafta', 'commission*', 'ghoos', 'bhrashtachar', 'extort*', 'blackmail', 'dhakki', 'unpaid', 'default*', 'रिश्वत', 'घोटाल*', 'कमीशन', 'चोर*', 'भ्रष्टाचार'],
      keywords: ['pais*', 'rupay*', 'lakh', 'crore', 'udhaar', 'udhar', 'karz', 'debt', 'loan*', 'tax*', 'budget', 'tender*', 'contract*', 'fund*', 'envelope', 'lifafa', 'money', 'speed money', 'under the table', 'chai pani', 'illegal']
    },

    kumbhipakam: {
      name: 'KUMBHIPAKAM',
      deva: 'कुम्भीपाकम्',
      category: 'health',
      epithet: { en: 'The Cauldron of Scorching Oil', hi: 'Khaule Tel ka Kunda' },
      sentence: {
        en: 'Boiled in scorching oil for poisoning innocent lives',
        hi: 'Nirdosh logon ki zindagi mein zehar gholne ke liye khaule tel mein khaulaya jayega'
      },
      monologue: {
        en: [
          'You mixed poison into a stranger\u2019s plate and called it business. The same oil that thickened your profit now remembers your name. Kumbhipakam has been waiting for you.',
          'A child drank the medicine you watered down. A family ate the grain you stained. The cauldron of scorching oil is heated for those who feed on the trust of the helpless.',
          'The label said "pure". The lab said otherwise. You traded the health of a thousand homes for one fat margin. Now the fire will collect its bill.'
        ],
        hi: [
          'Tumne ajnabi ki thali mein zehar milaya aur use "vyapaar" keh diya. Jis tel se tumne apna munafa gaadha kiya, wahi tel ab tumhara naam yaad karega. Kumbhipakam tumhara intezaar kar raha hai.',
          'Ek bacche ne tumhari patli dawa pi. Ek parivaar ne tumhara dagi anaaj khaya. Khaule tel ka kunda unhi ke liye hai jo bekasoor ka bharosa khate hain.',
          'Label par likha tha "shuddh". Lab ne kuch aur kaha. Tumne hazar ghar ki sehat ek mote munafe ke badle bech di. Ab aag apna bill vasool karegi.'
        ]
      },
      /* Food / medicine adulteration, expired goods, health negligence. */
      strong: ['milawat*', 'nakli*', 'adulterat*', 'spurious', 'substandard', 'expir*', 'poison*', 'zeher', 'zehar', 'contaminat*', 'toxic', 'fake medicine', 'fake drug', 'मिलावट*', 'नकली*', 'ज़हरीला'],
      keywords: ['khana', 'khaana', 'khane', 'food', 'dawai', 'dawa*', 'medicine', 'medical', 'syrup', 'tablet', 'goli', 'doodh', 'milk', 'tel', 'oil', 'ghee', 'chawal', 'rice', 'anaaj', 'ration', 'dhaba', 'restaurant', 'hotel', 'canteen', 'nashta', 'tiffin', 'bimaari', 'bimari', 'disease', 'health', 'sehat', 'swasthya', 'pet', 'stomach', 'pait', 'kerosene', 'chemical', 'urea']
    },

    vaitarani: {
      name: 'VAITARANI',
      deva: 'वैतरणी',
      category: 'civic',
      epithet: { en: 'The River of Filth and Fire', hi: 'Gande aur Aag ki Nadi' },
      sentence: {
        en: 'Drowned in a river of filth and fire for endangering innocent lives',
        hi: 'Nirdosh logon ki jaan khatre mein daalne ke liye gande aur aag ki nadi mein doobna hoga'
      },
      monologue: {
        en: [
          'You saw the warning and chose to look away. The road you left broken, the signal you ignored, the bus you overloaded: every name is written on the water. Vaitarani will carry you across.',
          'Safety was not your expense. It was your duty. You saved a few coins and spent other people\u2019s lives. Now the river of filth and fire wants its toll.',
          'The light was red for a reason. You were the reason it was red. Cross the Vaitarani, and learn how it feels to stand on the other side of the barrier.'
        ],
        hi: [
          'Tumne chetavani dekhi aur aankh pher li. Toota rasta, laal batti, over-loaded bus: har naam paani par likha hai. Vaitarani tumhe us paar le jayegi.',
          'Safety tumhara kharcha nahi, tumhara farz tha. Tumne kuch sikke bachaye aur doosron ki jaan kharch ki. Ab gande aur aag ki nadi apna toll maang rahi hai.',
          'Laal batti kisi kaam ke liye thi. Woh laal tumhari wajah se thi. Vaitarani paar karo, aur seekho doosri taraf khade hone ka dard.'
        ]
      },
      /* Laziness, procrastination, traffic violations, civic neglect:
         broken roads, potholes, water, electricity, broken hospitals/schools. */
      strong: ['alas*', 'aals*', 'lazy', 'laziness', 'procrastin*', 'traffic', 'signal', 'red light', 'rash driving', 'drunk driving', 'accident', 'crash', 'hit and run', 'overload*', 'overspeed*', 'helmet', 'seat belt', 'live wire', 'short circuit', 'pothole*', 'gaddh*', 'gaadh*', 'manhole', 'stampede', 'collapse', 'kachra', 'bijli', 'सड़क', 'गड्ढ*', 'बिजली', 'आलस*'],
      keywords: ['padhai', 'exam', 'exams', 'late', 'timepass', 'sust', 'tapri', 'delay*', 'road*', 'sadak*', 'rasta', 'raasta', 'paani', 'pani', 'water', 'school*', 'hospital*', 'college', 'naali', 'drain', 'sewer', 'gutter', 'street light', 'streetlight', 'light', 'lights', 'power cut', 'load shedding', 'safai', 'cleanliness', 'broken', 'toota', 'tuta', 'jam', 'footpath', 'parking', 'challan', 'safety', 'danger', 'hazard', 'driving', 'driver', 'vehicle', 'bus', 'truck', 'lorry', 'tempo', 'auto', 'brake', 'construction', 'bridge', 'railway', 'train', 'factory', 'lift', 'elevator', 'पानी', 'कचरा', 'सड़क*', 'रास्ता', 'अस्पताल', 'स्कूल', 'सफाई']
    },

    krimibhojanam: {
      name: 'KRIMIBHOJANAM',
      deva: 'कृमिभोजनम्',
      category: 'harassment',
      epithet: { en: 'The Feast of Worms', hi: 'Keedon ki Dawat' },
      sentence: {
        en: 'Devoured by worms for feasting on the weak with words and threats',
        hi: 'Kamzor par shabdon aur dhamkiyon se daawat karne ke liye keedon ka bhojan banoge'
      },
      monologue: {
        en: [
          'You thought the weak would vanish like morning fog. They did not. Krimibhojanam keeps its feasts for those who dined on the defenceless, and the worms always arrive on time.',
          'Insults in public, threats in private — you collected fear like rent. Now the worms collect you, rupee by rupee, word by word.',
          'The tongue is a small member with a large hell. You fed it the weak, and now it will feed the worms with you.'
        ],
        hi: [
          'Tumne socha kamzor subah ki kohre ki tarah udd jayenge. Woh nahi uddhe. Krimibhojanam apni dawat unke liye rakhta hai jinhone bekasoor par daawat ki — aur keede hamesha time par aate hain.',
          'Public mein beizzati, private mein dhamki — tum dar ka kiraya vasool karte the. Ab keede tumse vasool lenge, shabd-dar-shabd.',
          'Jeebh ek chhota ang hai, uska narak bada hai. Tumne use kamzor khilaya, ab woh keedon ko tumhare saath khilayega.'
        ]
      },
      /* Bullying, verbal abuse, threats, harassing the weak. */
      strong: ['gaali*', 'gaalian', 'bully*', 'pareshan', 'pereshan', 'insult*', 'beizzati', 'threat*', 'dhamki*', 'harass*', 'taana*', 'taunt*', 'tease*', 'mock*', 'dominat*', 'torture*', 'intimidat*', 'धमकी*', 'गाली*', 'गालीं', 'परेशान', 'अपमान*'],
      keywords: ['gali', 'abuse', 'abusive', 'weak', 'kamzor', 'kamzori', 'baccha', 'bacchon', 'bacche', 'child', 'children', 'ragging', 'fear', 'scare*', 'darr', 'dar', 'sharam*', 'apman*', 'badnaami', 'badtameez', 'तंग', 'कमज़ोर']
    }
  };

  var PUNISHMENT_IDS = ['asipatravanam', 'andhakupam', 'kumbhipakam', 'vaitarani', 'krimibhojanam'];

  /* Direct addresses for the verdict decree line. Political satires stay
     strictly inside the mythological register — karma, conscience, the
     Puranam\u2019s realms — never real-world harm. */
  var POL_ADDR_HI = ['Satta ke nashe mein doobe', 'Janta ka haq maarne wale', 'Gaddi ke nashe mein doobe'];
  var POL_ADDR_EN = ['You, drunk on the wine of satta', 'You, who sold the people\u2019s trust for a handful of votes', 'You, fat with public money'];

  /* Everyday roles and political / public roles the court can name.
     "words" feed detection (Hinglish + Devanagari), "display" labels the
     Target row, "voc" is the direct address used inside monologues. */
  var ROLE_DEFS = [
    { key: 'neta', political: true, display: { en: 'Neta ji', hi: 'Neta ji' }, voc: { en: 'Neta ji', hi: 'Neta ji' },
      words: ['neta', 'neeta', 'netaji', 'नेता', 'नेताजी'] },
    { key: 'politician', political: true, display: { en: 'Neta ji', hi: 'Neta ji' }, voc: { en: 'Neta ji', hi: 'Neta ji' },
      words: ['politician', 'rajneeta', 'rajneta', 'राजनेता'] },
    { key: 'minister', political: true, display: { en: 'Mantri ji', hi: 'Mantri ji' }, voc: { en: 'Mantri ji', hi: 'Mantri ji' },
      words: ['minister', 'mantri', 'मंत्री'] },
    { key: 'mla', political: true, display: { en: 'MLA ji', hi: 'MLA ji' }, voc: { en: 'MLA ji', hi: 'MLA ji' },
      words: ['mla', 'vidhayak', 'विधायक'] },
    { key: 'mp', political: true, display: { en: 'MP ji', hi: 'MP ji' }, voc: { en: 'MP ji', hi: 'MP ji' },
      words: ['mp', 'sansad', 'saansad', 'सांसद'] },
    { key: 'sarkar', political: true, display: { en: 'The Sarkar', hi: 'Sarkar' }, voc: { en: 'Sarkar', hi: 'Sarkar' },
      words: ['sarkar', 'government', 'सरकार'] },
    { key: 'pradhan', political: true, display: { en: 'Pradhan ji', hi: 'Pradhan ji' }, voc: { en: 'Pradhan ji', hi: 'Pradhan ji' },
      words: ['pradhan', 'sarpanch', 'pramukh', 'adhyaksh', 'प्रधान', 'सर्वपंच', 'अध्यक्ष'] },
    { key: 'parishad', political: true, display: { en: 'The Parishad', hi: 'Parishad' }, voc: { en: 'Parishad', hi: 'Parishad' },
      words: ['parishad', 'parshad', 'corporator', 'परिषद'] },
    { key: 'dost', display: { en: 'Your Friend', hi: 'Tera Dost' }, voc: { en: 'Friend', hi: 'Dost' },
      words: ['dost', 'dosto', 'friend', 'friends', 'yaar', 'yaaron', 'sakha', 'दोस्त', 'दोस्तों'] },
    { key: 'boss', display: { en: 'Your Boss', hi: 'Tera Boss' }, voc: { en: 'Boss', hi: 'Boss' },
      words: ['boss', 'malik', 'manager'] },
    { key: 'officer', display: { en: 'The Officer', hi: 'Officer Sahab' }, voc: { en: 'Officer', hi: 'Officer Sahab' },
      words: ['officer', 'afsar', 'clerk', 'inspector', 'अफसर', 'नोकर'] },
    { key: 'dukandar', display: { en: 'The Shopkeeper', hi: 'Dukandar ji' }, voc: { en: 'Shopkeeper', hi: 'Dukandar ji' },
      words: ['dukandar', 'shopkeeper', 'vendor', 'seller', 'theledar', 'दुकानदार'] },
    { key: 'ex', display: { en: 'Your Ex', hi: 'Teri Ex' }, voc: { en: 'Ex', hi: 'Ex' },
      words: ['ex', 'exbf', 'exgf'] },
    { key: 'neighbor', display: { en: 'The Neighbour', hi: 'Padosi' }, voc: { en: 'Neighbour', hi: 'Padosi' },
      words: ['neighbor', 'neighbour', 'padosi', 'parosi', 'paros', 'पड़ोसी'] },
    { key: 'chowkidar', display: { en: 'The Watchman', hi: 'Chowkidar' }, voc: { en: 'Watchman', hi: 'Chowkidar' },
      words: ['chowkidar', 'watchman', 'guard', 'चौकीदार'] },
    { key: 'doctor', display: { en: 'The Doctor', hi: 'Doctor Sahab' }, voc: { en: 'Doctor', hi: 'Doctor Sahab' },
      words: ['doctor', 'daktar', 'vaidya', 'डॉक्टर'] },
    { key: 'landlord', display: { en: 'The Landlord', hi: 'Makan Malik' }, voc: { en: 'Landlord', hi: 'Makan Malik' },
      words: ['landlord', 'makanmalik', 'gharmalik', 'मकानमालिक'] }
  ];

  var ROLE_BY_KEY = {};
  ROLE_DEFS.forEach(function (role) { ROLE_BY_KEY[role.key] = role; });

  /* Custom verdict sentence builders: one dramatic monologue per hell, per
     language, each woven from the detected target (c.t), the quoted offence
     (c.o) and whether the sinner sits on a political gaddi (c.pol). */
  var MONOLOGUES = {
    asipatravanam: {
      en: [
        function (c) { return c.o + ' — those are your own words, ' + c.t + ', and Chitragupta has already inked them. In Asipatravanam every leaf is a blade, and blades remember promises far better than people remember them.'; },
        function (c) {
          return c.pol
            ? 'You mounted the stage, scattered free promises like flower petals, and rode home on the votes you collected. The voters slept, ' + c.t + ', but the Garuda Puranam does not sleep: ' + c.o + ' — your own words, read aloud in a forest of sword-leaves that is growing impatient.'
            : c.o + ' — that is how you filed a human heart under "irrelevant". Trust is not a receipt you can tear up, ' + c.t + '. In Asipatravanam the leaves fall in only one direction: towards the one who broke the oath.';
        },
        function (c) { return 'Yama\u2019s messengers read your file twice — first for ' + c.o + ', and then for the silence that followed it. ' + c.t + ', the canopy of sword-leaves has opened for a grievance written this clearly. Walk carefully.'; },
        function (c) { return 'A promise is a seed. You planted yours in salt and called the failure a joke, ' + c.t + '. ' + c.o + ' — the court heard it, and now the forest of sword-leaves will grow its only crop: the truth, cut clean, again and again.'; }
      ],
      hi: [
        function (c) { return c.o + ' — yeh tumhare hi shabd the, ' + c.t + ', aur Chitrugupta ne inhe sunehre aksharon mein likh liya. Asipatravanam mein har patta ek talwar hai, aur talwarein tute waadon ko insaan se kai guna behtar yaad rakhti hain.'; },
        function (c) {
          return c.pol
            ? c.t + ', stage par khade hokar muft ke vaade baante, aur vote lekar ghar ko pahunche. Janata soyi, lekin Garuda Puranam nahi sota — ' + c.o + ' tumhara apna hi kiya hua hisab tha, aur talwar-patton ka van ne use do baar padh liya.'
            : c.o + ' — yahi tumhara apradh hai. Tumne kisi ke bharose ka kagaz phaadkar jeb mein rakh liya. Bharosa receipt nahi hota ki phaadke fenka jaye, ' + c.t + '. Asipatravanam mein patte ek hi disha mein gorte hain — us par jisne kasam toda.';
        },
        function (c) { return 'Yamadoot ne tumhari file do baar padhi — pehli baar ' + c.o + ', aur dusri baar us khamoshi ke liye jo us ke baad aayi. ' + c.t + ', talwar-patton ka van apni chhaon mein bula raha hai. Savdhan chalna.'; },
        function (c) { return 'Vaada ek beej hota hai. Tumne use namak ki zameen mein boyaa aur sookhe ped ko kismat keh diya, ' + c.t + '. ' + c.o + ' — adalat ne use sun liya, aur ab talwar-patton ka van ek hi fasal dega: sacchai, saaf kati hui, baar-baar.'; }
      ]
    },

    andhakupam: {
      en: [
        function (c) { return c.o + ' — the ledger of the Puranam has no column for "adjustments", ' + c.t + '. What you swallowed will now choke the hand that swallowed it. Andhakupam counts, ' + c.t + ', and it always counts double.'; },
        function (c) {
          return c.pol
            ? 'The public fund was someone\u2019s harvest, someone\u2019s surgery, someone\u2019s school bag — and you turned it into a weekend villa, ' + c.t + '. ' + c.o + ' — in the Pit of Darkness even your gold will beg to be spent on torchlight for you.'
            : 'You priced a file, a signature, a queue — you sold justice in the dark, ' + c.t + '. ' + c.o + ' — Andhakupam is patient: it will return every coin with interest, and it pays only in darkness.';
        },
        function (c) { return 'Chitragupta did not need an auditor; your own envelope confessed. ' + c.t + ', ' + c.o + ' — the Pit of Darkness is deep, and the rope you threw down is braided from receipts.'; },
        function (c) { return 'Money taken in daylight comes back in darkness. You lent, you looted, you kept it "for processing", ' + c.t + '. ' + c.o + ' — and now the pit wants a repayment plan denominated in centuries.'; }
      ],
      hi: [
        function (c) { return c.o + ' — Puranam ki bahi mein "adjustment" ka koi column nahi hota, ' + c.t + '. Jo tumne nigla, ab wahi nigalne wala haath ghutega. Andhakupam ginti karta hai — aur woh hamesha dugni ginti karta hai.'; },
        function (c) {
          return c.pol
            ? 'Lok paisa kisi ki fasal thi, kisi ka operation thi, kisi ka school bag tha — aur tumne use weekend ka bungalow bana diya, ' + c.t + '. ' + c.o + ' — andhere ke kuan mein tumhara sona bhi ab chhirak maangega.'
            : 'Tumne file ki keemat ki, signature ki, line ki — nyaay ko andhere mein bech diya, ' + c.t + '. ' + c.o + ' — Andhakupam dhairya rakhta hai: har sikka byaj ke saath wapas aayega, aur uska bhugtan sirf andhere mein hoga.';
        },
        function (c) { return 'Chitrugupta ko auditor ki zaroorat nahi padi; tumhara apna lifafa iqrar kar gaya. ' + c.t + ', ' + c.o + ' — andhere ka kuan gehra hai, aur usse niche phenki rassi rasidon se bunee gayi hai.'; },
        function (c) { return 'Din mein liya gaya paisa raat mein chukata hai. Tum ne udhaar diya, loot liya, "processing ke liye rakh liya", ' + c.t + '. ' + c.o + ' — aur ab kuan sadiyon mein utarne wale repayment plan ki maang kar raha hai.'; }
      ]
    },

    kumbhipakam: {
      en: [
        function (c) { return c.o + ' — you served that to the hungry and called it profit, ' + c.t + '. The cauldron of scorching oil remembers every plate you watered down. Kumbhipakam is already at boiling point.'; },
        function (c) { return 'The label said pure. The lab said poison. The family said nothing, because by then it was too late. ' + c.t + ', ' + c.o + ' — health was never your product; it was your duty.'; },
        function (c) { return 'A child\u2019s stomach is not your margin. An old woman\u2019s plate is not your ledger. ' + c.t + ', you cooked with the wrong fire: ' + c.o + ' — the oil you saved in the pot will now cook you.'; },
        function (c) { return 'Adulteration is a slow poison with a shop address. ' + c.t + ', the cauldron does not check invoices — it checks souls. ' + c.o + ' — step in; the oil has been waiting.'; }
      ],
      hi: [
        function (c) { return c.o + ' — bhookhon ko yahi pakashaya bana kar tumne munafa kaha, ' + c.t + '. Khaule tel ka kunda har us thali ko yaad karta hai jisme tumne paani milaya. Kumbhipakam pehle hi ubal raha hai.'; },
        function (c) { return 'Label par likha tha shuddh. Lab ne kaha zeher. Parivaar ne kuch kaha nahi, kyunki tab tak bahut der ho chuki thi. ' + c.t + ', ' + c.o + ' — sehat tumhara product nahi thi, tumhara farz thi.'; },
        function (c) { return 'Bachche ka pet tumhara margin nahi hota. Budhiya ki thali tumhari bahi nahi hoti. ' + c.t + ', tumne galat aag se pakaya: ' + c.o + ' — jo tel tumne kande mein bachaya, ab wahi tel tumhe pakega.'; },
        function (c) { return 'Milawat ek dhima zeher hai jiska dukan par pata hota hai. ' + c.t + ', kunda invoice nahi dekhta — sirf aatma dekhta hai. ' + c.o + ' — andar aao; tel intezaar kar raha hai.'; }
      ]
    },

    vaitarani: {
      en: [
        function (c) { return c.o + ' — the river does not argue, ' + c.t + '. It only carries. Every broken road, every ignored tap, every lazily kept promise of service flows into Vaitarani, and now the river has your name written in it.'; },
        function (c) {
          return c.pol
            ? 'The budget line said development. The ground said dust. The ward said wait, ' + c.t + ', and you billed their patience as empty air. ' + c.o + ' — Vaitarani\u2019s water is rising, and it does not accept excuses as toll.'
            : 'You were the duty, and you became the delay. ' + c.t + ', the citizens stood in the queue of your laziness, and the queue grew into a river. ' + c.o + ' — cross it, barefoot, in the dark.';
        },
        function (c) { return 'Civic sense is not a decoration. It is plumbing, it is tar, it is street lights and clean water, ' + c.t + '. You skipped all of it, and ' + c.o + ' — now the river of filth and fire will give you a guided tour, with no exit.'; },
        function (c) { return 'Every gaddha you walked past is a mouth opening in the dark. ' + c.t + ', Vaitarani collects all of them at once — ' + c.o + ' — and on the other bank no one accepts complaints.'; }
      ],
      hi: [
        function (c) { return c.o + ' — nadi bahas nahi karti, ' + c.t + '. Woh sirf le jaati hai. Toota rasta, ignore kiya gaya nal, aalsi mein taanga gayi har zimmedari — sab Vaitarani mein beha, aur ab us nadi mein tumhara naam likha hai.'; },
        function (c) {
          return c.pol
            ? 'Budget line mein vikas likha tha. Zameen par dhool likhi thi. Ward ne "baad mein" likha tha, ' + c.t + ', aur tumne unki raahein hawa mein udane ka bill bheja. ' + c.o + ' — Vaitarani ka paani badh raha hai, aur woh bahane toll nahi leta.'
            : 'Tum zimmedari the aur deri ban gaye. ' + c.t + ', nagrik tumhari aalsi ki line mein khade the, aur woh line ab nadi ban gayi. ' + c.o + ' — usse paar karo, nange paon, andhere mein.';
        },
        function (c) { return 'Saudaryya ek sajawat nahi hai. Woh nal hai, taar hai, street light hai, safai hai, ' + c.t + '. Tumne sab chhoda, aur ' + c.o + ' — ab gande aur aag ki nadi guided tour degi, bina exit.'; },
        function (c) { return 'Har woh gaddha jisse tum nikal gaye, andhere mein ek khula muh hai. ' + c.t + ', Vaitarani sab ek saath vasool karegi — ' + c.o + ' — aur us paar koi shikayat nahi sunta.'; }
      ]
    },

    krimibhojanam: {
      en: [
        function (c) { return c.o + ' — strength was never a license to hunt, ' + c.t + '. Krimibhojanam serves its feast to those who feasted on the feeble: the worms arrive on schedule, and they begin with the loudest heart.'; },
        function (c) { return 'Words were cheaper than swords, so you chose words: insults in public, threats in private, ' + c.t + '. ' + c.o + ' — the Puranam agrees; the tongue deserves its own hell. Krimibhojanam is booked, and the worms have reserved their table.'; },
        function (c) { return 'You bullied the ones who could not bully back. That is not power, ' + c.t + ', that is appetite. ' + c.o + ' — in the Feast of Worms, appetite is the first course.'; },
        function (c) { return 'Every gaali you threw was a stone aimed at a shadow — and the shadow was a person. ' + c.t + ', Chitragupta\u2019s ledger writes stones as stones. ' + c.o + ' — the worms will read it aloud at dinner.'; }
      ],
      hi: [
        function (c) { return c.o + ' — tumne socha kamzor cheeni ki tarah pighal jayenge? ' + c.t + ', taakat shikar karne ki ijajat nahi hoti. Krimibhojanam par unhi ke liye dawat lagti hai jinhone kamzor par daawat ki: keede time par aate hain, aur shuruaat hoti hai sabse shor wale dil se.'; },
        function (c) { return 'Shabd talwar se saste the, isliye tumne shabd chune: public mein beizzati, private mein dhamki, ' + c.t + '. ' + c.o + ' — Puranam ko yahi pasand; jeebh ka apna narak banta hai. Krimibhojanam book ho chuka, keedon ne apni table reserve kar li hai.'; },
        function (c) { return 'Tumne un par tang padi jo tang nahi kar sakte the. Woh taakat nahi, ' + c.t + ', woh bhookh hai. ' + c.o + ' — keedon ki dawat mein bhookh sabse pehle apna hi khud ko khati hai.'; },
        function (c) { return 'Har gaali ek patthar thi jo tumne chhaon par phenka — aur woh chhaon ek insaan thi. ' + c.t + ', Chitrugupta ki bahi pattharon ko patthar hi likhti hai. ' + c.o + ' — keede usse dinner par zor se padhenge.'; }
      ]
    }
  };

  /* Fictional cases for the ticker and the seed register. */
  var SEED_CASES = [
    { id: 'GP-2026-0107', offender: 'The Toll Booth Ghost', punishment: 'andhakupam',
      en: 'collected a toll for a road that was never built',
      hi: 'us sadak ka toll vasoola jo kabhi bani hi nahi' },
    { id: 'GP-2026-0219', offender: 'Ration Shop No. 13', punishment: 'kumbhipakam',
      en: 'mixed husk into the village grain quota',
      hi: 'gaon ke anaaj mein bhoosa milaya' },
    { id: 'GP-2026-0342', offender: 'The Election Promise Merchant', punishment: 'asipatravanam',
      en: 'sold the same road on every stage and delivered none',
      hi: 'har stage par wahi sadak bechi, ek bhi poori nahi ki' },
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
    { id: 'GP-2026-0812', offender: 'The Loan App Sahib', punishment: 'andhakupam',
      en: 'trapped students in a loan that never ended',
      hi: 'vidyarthiyon ko kabhi na khatam hone wale loan mein phansaya' },
    { id: 'GP-2026-0937', offender: 'The Overloaded Tempo', punishment: 'vaitarani',
      en: 'carried forty people in a van built for twelve',
      hi: 'barah ki jagah chaalis logon ko tempo mein bithaya' },
    { id: 'GP-2026-1046', offender: 'The Two-Faced Partner', punishment: 'asipatravanam',
      en: 'sold the shop his friend had trusted him with',
      hi: 'dost ke bharose wali dukaan hi bech di' },
    { id: 'GP-2026-1155', offender: 'The Gali-Gaali Overlord', punishment: 'krimibhojanam',
      en: 'lived to insult the weak and threaten the quiet',
      hi: 'kamzor ki beizzati aur khamosh ki dhamki mein raha' },
    { id: 'GP-2026-1266', offender: 'The Pothole King', punishment: 'vaitarani',
      en: 'billed the city for roads and left the gaddhas as his gift',
      hi: 'shehar se raaston ka bill liya aur toote gaddhe tohfe mein diye' }
  ];

  /* Free-form sample complaints — no dropdowns, no rigid fields. */
  var SAMPLES = [
    { text: 'Mera dost Rohan har baar last moment par plan cancel kar deta hai, aur uske baad reply tak nahi karta.' },
    { text: 'Neta ji ne election mein sadak banwane aur paani dilwane ka vaada kiya, vote liya, aur manifesto bhi jhootha nikla — aaj bhi kuch nahi hua.' },
    { text: 'Sarkari officer ne file clear karne ke liye rishwat maangi. Mana karne par usne mera kaam jaan-boojh kar mahino tak roak diya.' },
    { text: 'Dhaba ke khane mein lagataar milawat milti hai. Kal subah doodh kharab nikla aur poore parivaar ki tabiyat kharab ho gayi.' },
    { text: 'Hamari sadak par mahino se gaddhe bhare pade hain, school jaane wale bacche roz kharab raste se guzarte hain, aur naala bhi soch gaya hai.' },
    { text: 'Mera padosi roz chhote bacchon aur budhon ko gaaliyan deta hai, dhamki dekar pareshan karta hai. Koi usse kuch nahi kehta.' },
    { text: 'Mantri ji ne hospital ke budget mein se paisa hata kar apne bungalow banwane mein udda diya, fund ka ghotala saaf dikh raha hai.' },
    { text: 'Mera dil ek toota hua pul hai jispar se koi guzarta nahi, aur main akela tab bhi mehsoos karta hoon jab bheed mein hota hoon.' }
  ];

  /* Optional quick suggestions: they fill the box, they never restrict it. */
  var SUGGESTIONS = [
    'Mera dost har baar plan cancel karta hai',
    'Neta ji ke jhoothe vaade',
    'Officer ne rishwat maangi',
    'Dhaba ke khane mein milawat',
    'Sadak par gaddhe aur paani ki kami',
    'Koi kamzor logon ko pareshan karta hai'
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
      warningBand: 'THE VESSEL OF SIN IS FULL — WHEN THE LAW SLEEPS, GARUDA PURANAM AWAKENS.',
      heroCta: 'Register a Sin',
      heroSecondary: 'The Five Hells',
      step1: 'Write your complaint freely — Hindi, Hinglish or English.',
      step2: 'The Garuda Puranam reads your words and finds the sinner, the role and their hell.',
      step3: 'Receive a tailored verdict card. Copy it, share it, or keep it in the local register.',
      formKicker: 'The Register',
      formTitle: 'Register a Sin',
      formLead: 'File a fictional case in your own words. The Garuda Puranam will read it and pronounce a verdict made for you alone.',
      labelIncident: 'Your Complaint — Write Freely',
      phIncident: 'अपनी समस्या लिखो / Describe the sin in your own words…',
      hintIncident: 'Hindi, Hinglish or English — write everything. Fictional cases only; it stays in this browser.',
      errIncident: 'Write at least 10 characters — the court needs words to read.',
      suggestLabel: 'Quick suggestions — tap to add, or write your own',
      labelOffender: 'Offender Name or Alias (optional)',
      phOffender: 'Empty is fine — the court will find them in your words',
      hintOffender: 'Leave it empty and the court will read the name or role out of your own words.',
      submit: 'Summon the Verdict',
      sample: 'Load a sample case',
      scanning: 'CONSULTING GARUDA PURANAM...',
      scanVerse1: 'Reading the complaint against the ancient code…',
      scanVerse2: 'Weighing the sin on the scales of the Puranam…',
      scanVerse3: 'The judge with a thousand eyes has seen enough.',
      verdictKicker: 'Judgment · Garuda Puranam Court',
      verdictStamp: 'Pronounced',
      caseId: 'Case ID',
      timestamp: 'Timestamp',
      target: 'Target',
      sin: 'Sin',
      offense: 'Offense',
      incident: 'Complaint',
      punishment: 'Punishment',
      signals: 'Signals',
      signalsLabel: 'Signals read by the court:',
      noteAuto: 'The court read your complaint and classified it under {cat}.',
      noteFallback: 'Unusual words, no old keyword matched — the Puranam quotes your grievance verbatim and judges the heart behind it, under the general canon of broken trust.',
      unknownSinner: 'An Unnamed Sinner',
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
      codexUse: 'Try an example',
      tickerLabel: 'Live',
      footerNote: 'Built with vanilla HTML, CSS and JavaScript. No tracking, no backend, no external audio.',
      entryKicker: 'Warning · Court in session',
      entryHint: 'A fictional fan-made court · Use fictional names · Sound on',
      entryMuted: 'Sound is off. Tap the speaker in the top bar to hear the court.',
      skip: 'Skip',
      liveVerdict: 'Verdict for {name}: {punishment}.',
      copyFooter: 'Fan-made tribute to Aparichit/Anniyan (2005). Fictional verdict for entertainment only.',
      catBetrayal: 'Betrayal & Broken Promises',
      catCorruption: 'Bribery, Scams & Public Loot',
      catHealth: 'Food, Medicine & Health Negligence',
      catCivic: 'Laziness, Traffic & Civic Neglect',
      catHarassment: 'Bullying, Abuse & Threats'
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
      warningBand: 'कलयुग अपने अंतिम चरण पर पहुँच चुका है... पाप का घड़ा भर चुका है...',
      heroCta: 'Paap Register Karein',
      heroSecondary: 'Paanch Narak',
      step1: 'Apni shikayat freely likho — Hindi, Hinglish ya English.',
      step2: 'Garuda Puranam tumhare shabd padhega, paapi, uska role aur uska narak tay karega.',
      step3: 'Tailor-made verdict card paao. Copy karo, share karo, ya local register mein rakho.',
      formKicker: 'Register',
      formTitle: 'Paap Register Karein',
      formLead: 'Apne shabdon mein kalpanik case darj karo. Garuda Puranam use padhkar sirf tumhare liye bana faisla sunayega.',
      labelIncident: 'Apni Samasya Likho',
      phIncident: 'अपनी समस्या लिखो / Describe the sin in your own words…',
      hintIncident: 'Hindi, Hinglish ya English — jo bhi mann mein hai likho. Sirf kalpanik cases; sab isi browser mein rahega.',
      errIncident: 'Kam se kam 10 akshar likho — adalat ko shabd padhne hain.',
      suggestLabel: 'Quick suggestions — dabao aur jodo, ya apne shabdon mein likho',
      labelOffender: 'Apradhi ka Naam ya Upnaam (optional)',
      phOffender: 'Khaali rehne do — adalat tumhare shabdon mein dhoondh legi',
      hintOffender: 'Ise khaali chhodo aur adalat naam ya role tumhare hi shabdon se padh legi.',
      submit: 'Faisla Bulayein',
      sample: 'Sample case bharein',
      scanning: 'गरुड़ पुराण के पन्ने पलटे जा रहे हैं...',
      scanVerse1: 'ताम्रपत्र पर तुम्हारी शिकायत पढ़ी जा रही है…',
      scanVerse2: 'यमधर्मराज तुम्हारे कर्मों को तौल रहे हैं…',
      scanVerse3: 'चित्रगुप्त ने सारा हिसाब दर्ज कर लिया है।',
      verdictKicker: 'Garuda Puranam Adalat ka Faisla',
      verdictStamp: 'Faisla Suna',
      caseId: 'Case ID',
      timestamp: 'Samay',
      target: 'Muqaddam',
      sin: 'Paap',
      offense: 'Apradh',
      incident: 'Shikayat',
      punishment: 'Saza',
      signals: 'Nishaan',
      signalsLabel: 'Adalat ne padhe nishaan:',
      noteAuto: 'Adalat ne tumhari shikayat padhkar ise {cat} ke dhara mein daala.',
      noteFallback: 'Anokhe shabd, koi purana keyword match nahi hua — Puranam ne tumhari shikayat yathavat uchhaari aur tute bharose ke aam niyam ke tahat faisla kiya.',
      unknownSinner: 'Agyaat Paapi',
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
      codexUse: 'Yeh example bharein',
      tickerLabel: 'Live',
      footerNote: 'Vanilla HTML, CSS aur JavaScript se bana. Koi tracking nahi, koi backend nahi, koi external audio nahi.',
      entryKicker: 'चेतावनी · अदालत का सत्र जारी है',
      entryHint: 'Kalpanik fan-made adalat · Kalpanik naam likhein · Sound on',
      entryMuted: 'Sound band hai. Adalat ki awaaz sunne ke liye upar speaker dabayein.',
      skip: 'Skip',
      liveVerdict: '{name} ke liye faisla: {punishment}.',
      copyFooter: 'Aparichit/Anniyan (2005) ka fan-made tribute. Kalpanik faisla, sirf manoranjan ke liye.',
      catBetrayal: 'Vishwasghaat aur Tute Vaade',
      catCorruption: 'Rishwat, Scam aur Lok Dhan',
      catHealth: 'Khaana, Dawa aur Sehat ki Laparwahi',
      catCivic: 'Aalsi, Traffic aur Shahri Laparwahi',
      catHarassment: 'Pareshan Karna, Galiyan aur Dhamkiyan'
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

  function currentEntryLines() {
    return ENTRY_LINES[state.lang] || ENTRY_LINES.en;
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
     4. Judgment engine — target detection + multilingual intent mapping
     ======================================================================== */

  /* Lower-case, strip Latin accents and punctuation, collapse spaces.
     Devanagari (U+0900–U+097F) is preserved so pure-Hindi keywords work;
     the Devanagari danda/full-stop are treated as sentence separators. */
  function normalizeText(str) {
    var text = String(str).toLowerCase();
    if (text.normalize) text = text.normalize('NFKD').replace(/[\u0300-\u036f]/g, '');
    text = text.replace(/[\u0964\u0965]/g, ' ');
    return text.replace(/[^a-z0-9\u0900-\u097f]+/g, ' ').trim();
  }

  function keywordPattern(keyword, weight) {
    var stem = keyword.charAt(keyword.length - 1) === '*';
    var body = escapeRegExp(stem ? keyword.slice(0, -1) : keyword);
    var isPhrase = keyword.indexOf(' ') !== -1;
    /* Stems and multi-word phrases need no trailing guard; plain words must
       not match inside a longer word (Latin or Devanagari continuation). */
    var guard = (stem || isPhrase) ? '' : '(?![a-z0-9\\u0900-\\u097f])';
    return {
      re: new RegExp('(^|\\s)' + body + guard),
      weight: weight + (isPhrase ? 1 : 0),
      label: keyword.replace('*', '')
    };
  }

  PUNISHMENT_IDS.forEach(function (id) {
    var p = PUNISHMENTS[id];
    p.patterns = p.strong.map(function (k) { return keywordPattern(k, 3); })
      .concat(p.keywords.map(function (k) { return keywordPattern(k, 1); }));
  });

  /* Score every hell against the complaint; the highest score wins. When no
     keyword of any hell matches, the court falls back to the general canon
     of broken trust — and quotes the visitor\u2019s exact words verbatim. */
  function analyze(description) {
    var text = normalizeText(description);
    var bestId = null;
    var bestScore = 0;
    var hits = {};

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

    if (bestId && bestScore > 0) {
      return { punishment: bestId, mode: 'auto', signals: hits[bestId].slice(0, 5) };
    }
    return { punishment: 'asipatravanam', mode: 'fallback', signals: [] };
  }

  /* ---------- Target & role detection ---------- */

  /* Words that must never be mistaken for a person's name when they sit at
     the start of a sentence or ride along in capital letters. */
  var NAME_STOPWORDS = [
    'i', 'a', 'an', 'the', 'and', 'but', 'so', 'then', 'because', 'when', 'if', 'my', 'your', 'his', 'her', 'it', 'its', 'this', 'that', 'these', 'those', 'there', 'here', 'please', 'sorry', 'no', 'yes', 'ok', 'okay', 'well', 'now', 'next', 'last', 'good', 'bad', 'very', 'just', 'also', 'only',
    'mera', 'meri', 'mere', 'mujhe', 'muje', 'mai', 'main', 'maine', 'hum', 'ham', 'hamara', 'hamari', 'use', 'usko', 'us', 'yeh', 'ye', 'voh', 'woh', 'wo', 'kya', 'kyu', 'kyun', 'kyon', 'kaise', 'kab', 'kahan', 'nahi', 'nahin', 'haan', 'bas', 'ek', 'do', 'teen', 'char', 'par', 'pe', 'se', 'ka', 'ke', 'ki', 'ko', 'ne', 'mein', 'me', 'aur', 'ya', 'lekin', 'parantu', 'agar', 'tab', 'tak', 'sab', 'koi', 'kuch', 'kuchh', 'bahut', 'thoda', 'aaj', 'kal', 'parso', 'hamesha', 'kabhi', 'tera', 'teri', 'tum', 'tumhara', 'tumhari', 'aap', 'aapka', 'apna', 'apni',
    'sir', 'ji', 'bhai', 'bhaiya', 'behen', 'didi', 'sahab', 'sahib', 'babu', 'seth', 'bro', 'sis', 'mr', 'mrs', 'ms', 'miss', 'shri', 'sri', 'smt', 'dr',
    'garuda', 'puranam', 'yam', 'yama', 'yamraj', 'yamadoot', 'kalki', 'kali', 'kaliyug', 'kaliyuga', 'dharma', 'karma', 'paap', 'pap', 'punya', 'dev', 'devta', 'bhagwan',
    'hindi', 'english', 'google', 'whatsapp', 'message', 'reply', 'plan', 'phone', 'mobile', 'school', 'college', 'office', 'police', 'ward', 'area', 'colony', 'society', 'bus', 'train', 'auto', 'hospital', 'bank', 'sarkari', 'gp'
  ];

  var NAME_SKIP = {};
  (function () {
    NAME_STOPWORDS.forEach(function (w) { NAME_SKIP[w] = true; });
    ROLE_DEFS.forEach(function (role) {
      role.words.forEach(function (w) { NAME_SKIP[w.toLowerCase()] = true; });
    });
  })();

  /* Pull a proper name out of free text: explicit markers first ("mera dost
     Rohan", "named Sameet", "Rohan bhai", "Mr. Verma"), then capitalised
     runs that are not known stopwords or role words. */
  function extractName(text) {
    var m;

    m = String(text).match(/(?:naam|Naam|name|Name)\s+(?:hai|is|bhi)?\s*([A-Z][a-zA-Z]{1,19})/);
    if (m && !NAME_SKIP[m[1].toLowerCase()]) return m[1];

    m = String(text).match(/(?:[Nn]amed)\s+([A-Z][a-zA-Z]{1,19})/);
    if (m && !NAME_SKIP[m[1].toLowerCase()]) return m[1];

    m = String(text).match(/(?:Mr|Mrs|Ms|Miss|Shri|Sri|Smt|Dr)\.?\s+([A-Z][a-zA-Z]{1,19})/);
    if (m && !NAME_SKIP[m[1].toLowerCase()]) return m[1];

    m = String(text).match(/([A-Z][a-zA-Z]{1,19})\s+(bhai|Bhai|bhaiya|Bhaiya|behen|Behen|didi|Didi|sir|Sir|ji|Ji|sahab|Sahab|sahib|babu|Babu|seth|Seth)\b/);
    if (m && !NAME_SKIP[m[1].toLowerCase()]) return m[1] + ' ' + m[2].toLowerCase();

    m = String(text).match(/(?:mera|meri|Mera|Meri|my|My|our|Our|hamara|Hamara|hamari|Hamari)\s+(?:dost|dosto|Dost|friend|friends|Friend|boss|Boss|ex|Ex|saheb|sahab|Sahab|bhai|Bhai|padosi|parosi|Padosi|neighbor|neighbour|Neighbor|yaar|Yaar|sir|Sir|ji|Ji)?\s*([A-Z][a-zA-Z]{1,19})/);
    if (m && !NAME_SKIP[m[1].toLowerCase()]) return m[1];

    var tokens = String(text).split(/\s+/);
    var run = [];
    for (var i = 0; i < tokens.length; i++) {
      var w = tokens[i].replace(/^[^A-Za-z]+|[^A-Za-z]+$/g, '');
      var isName = /^[A-Z][a-zA-Z]{1,19}$/.test(w) && /[a-z]/.test(w) && !NAME_SKIP[w.toLowerCase()];
      if (isName) {
        run.push(w);
      } else if (run.length) {
        return run.join(' ');
      }
    }
    if (run.length) return run.join(' ');
    return null;
  }

  /* Find the everyday or political role mentioned first in the complaint. */
  function detectRole(raw) {
    var text = normalizeText(raw);
    var best = null;
    var bestIndex = Infinity;
    ROLE_DEFS.forEach(function (role) {
      if (!role._re) {
        role._re = new RegExp('(^|\\s)(' + role.words.map(escapeRegExp).join('|') + ')(?![a-z0-9\\u0900-\\u097f])');
      }
      var m = role._re.exec(text);
      if (m && m.index < bestIndex) {
        bestIndex = m.index;
        best = role;
      }
    });
    return best;
  }

  function detectTarget(raw, offenderInput) {
    var role = detectRole(raw);
    var name = null;
    var typed = String(offenderInput || '').trim();
    if (typed.length >= 2) name = truncate(typed, 60);
    else name = extractName(raw);
    return { name: name || null, role: role ? role.key : null, political: !!(role && role.political) };
  }

  /* ---------- Offense clause extraction ---------- */

  /* Split the complaint into clauses, keep the one carrying the strongest
     keyword for the chosen hell, and clean its leading conjunction. */
  function cleanClause(clause) {
    var s = String(clause).replace(/\s+/g, ' ').trim();
    s = s.replace(/^(?:ki|that|ke|kyunki|because|jo|jab|aur|and|par|but|lekin|toh|to)\s+/i, '');
    return truncate(s, 160);
  }

  function pickOffense(raw, punishmentId) {
    var parts = String(raw).split(/[,.!;\n?।]+/);
    var best = '';
    var bestScore = 0;
    parts.forEach(function (part) {
      var clause = part.replace(/\s+/g, ' ').trim();
      if (!clause) return;
      var text = normalizeText(clause);
      var score = 0;
      PUNISHMENTS[punishmentId].patterns.forEach(function (pattern) {
        if (pattern.re.test(text)) score += pattern.weight;
      });
      if (score > bestScore) {
        bestScore = score;
        best = clause;
      }
    });
    return best ? cleanClause(best) : '';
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
      var target = null;
      if (c.target && typeof c.target === 'object') {
        target = {
          name: typeof c.target.name === 'string' ? c.target.name : null,
          role: typeof c.target.role === 'string' && ROLE_BY_KEY[c.target.role] ? c.target.role : null,
          political: c.target.political === true
        };
      }
      return {
        id: c.id,
        ts: c.ts,
        offender: c.offender,
        description: c.description,
        filed: c.filed,
        punishment: c.punishment,
        mode: c.mode === 'category' || c.mode === 'auto' ? c.mode : (c.mode === 'fallback' ? 'fallback' : 'default'),
        signals: Array.isArray(c.signals) ? c.signals.slice(0, 5) : [],
        variant: typeof c.variant === 'number' ? c.variant : 0,
        target: target,
        offense: typeof c.offense === 'string' ? c.offense : '',
        custom: c.custom === true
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

  function buildCase(description, offenderInput) {
    var verdict = analyze(description);
    var target = detectTarget(description, offenderInput);
    var offense = pickOffense(description, verdict.punishment);
    if (!offense) offense = truncate(String(description).replace(/\s+/g, ' ').trim(), 150);

    var year = new Date().getFullYear();
    var id;
    do {
      id = 'GP-' + year + '-' + (1000 + Math.floor(Math.random() * 9000));
    } while (state.cases.some(function (c) { return c.id === id; }));

    return {
      id: id,
      ts: Date.now(),
      offender: String(offenderInput || '').trim().slice(0, 60),
      description: description,
      filed: 'auto',
      punishment: verdict.punishment,
      mode: verdict.mode,
      signals: verdict.signals,
      variant: Math.floor(Math.random() * 4),
      target: target,
      offense: offense,
      custom: true
    };
  }

  /* ---------- Custom verdict sentence builder ---------- */

  /* Resolve the target for display and address: name, role label, or the
     catch-all "unnamed sinner". Legacy records fall back to their alias. */
  function targetInfo(record) {
    var tgt = record.target;
    var role = tgt && tgt.role ? ROLE_BY_KEY[tgt.role] : null;
    var name = tgt && tgt.name ? tgt.name : '';
    var political = !!(tgt && tgt.political);
    var voc = role ? pick(role.voc) : '';
    var display = role ? pick(role.display) : '';
    var unknown = t('unknownSinner');

    var short = name || voc || unknown;
    var label;
    if (name && role) label = name + ' · ' + display;
    else if (name) label = name;
    else if (role) label = display;
    else label = unknown;

    if (!record.custom) {
      if (record.offender) { short = record.offender; label = record.offender; }
      political = false;
    }

    return { short: short, label: label, political: political, role: role, name: name, unknown: unknown };
  }

  /* The decree line above the monologue — the court addressing the accused
     directly, e.g. "Satta ke nashe mein doobe Neta ji — …". */
  function buildAddress(info, record) {
    var idx = (record.variant || 0) % 3;
    if (info.political) {
      if (state.lang === 'hi') {
        return info.name
          ? POL_ADDR_HI[idx] + ' ' + info.name + ' ji — yeh raha Garuda Puranam ka hisab.'
          : POL_ADDR_HI[idx] + ' ' + info.short + ' — yeh raha Garuda Puranam ka faisla.';
      }
      return info.name
        ? POL_ADDR_EN[idx] + ' — ' + info.name + ', this is your reckoning.'
        : POL_ADDR_EN[idx] + ' — ' + info.short + ', this is your reckoning.';
    }
    if (state.lang === 'hi') {
      return info.short + ' ke naam par — Garuda Puranam ka yeh faisla.';
    }
    if (info.short === info.unknown) return 'Against an unnamed sinner — the Puranam knows the name.';
    return 'Against ' + info.short + ' — the Puranam remembers every detail.';
  }

  /* The monologue for a record: a custom-built sentence when the analyzer
     has structured data, otherwise the generic canon lines (legacy records). */
  function monologueFor(record) {
    if (record.custom) {
      var builders = MONOLOGUES[record.punishment];
      var fns = builders ? builders[state.lang] : null;
      if (fns && fns.length) {
        var info = targetInfo(record);
        var ctx = {
          t: info.short,
          o: record.offense ? '\u201C' + record.offense + '\u201D' : '',
          pol: info.political
        };
        var idx = (record.variant || 0) % fns.length;
        return fns[idx](ctx);
      }
    }
    var lines = pick(PUNISHMENTS[record.punishment].monologue);
    return lines[(record.variant || 0) % lines.length];
  }

  /* The plain-text card that the copy button puts on the clipboard. */
  function formatVerdict(record) {
    var p = PUNISHMENTS[record.punishment];
    var info = targetInfo(record);
    var lines = [
      'GARUDA PURANAM COURT — VERDICT CARD',
      '==============================',
      t('caseId') + ': ' + record.id,
      t('timestamp') + ': ' + formatTimestamp(record.ts),
      t('target') + ': ' + info.label,
      t('sin') + ': ' + categoryLabel(p.category),
      t('incident') + ': "' + record.description + '"'
    ];
    if (record.offense) lines.push(t('offense') + ': "' + record.offense + '"');
    if (record.signals && record.signals.length) {
      lines.push(t('signals') + ': ' + record.signals.join(', '));
    }
    lines.push(
      '------------------------------',
      t('punishment').toUpperCase() + ': ' + p.name + ' (' + p.deva + ')',
      pick(p.sentence),
      '',
      buildAddress(info, record),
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

    /* Bilingual atmospheric typography: the entry headlines, the warning
       decree and the scan title switch between English and Devanagari. */
    var deva = state.lang === 'hi';
    el.heroWarning.setAttribute('lang', deva ? 'hi' : 'en');
    el.scanTitle.setAttribute('lang', deva ? 'hi' : 'en');
    el.entryKicker.setAttribute('lang', deva ? 'hi' : 'en');
    refreshEntryLines();

    el.scanTitle.textContent = t('scanning');
    updateSoundUI();
    updateEntryHint();
    disarmClear();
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
    var lines = currentEntryLines();
    var line = lines[typing.line];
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
    if (typing.line < lines.length) {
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
    var lines = currentEntryLines();
    el.entryLives.forEach(function (live, i) { live.textContent = lines[i]; });
    el.entry.classList.add('is-ready');
    el.enterBtn.focus({ preventScroll: true });
  }

  /* Re-skin the entry headlines when the language toggles: Devanagari on the
     HINGLISH voice, English on the EN voice. */
  function refreshEntryLines() {
    if (!el.entryGhosts || !el.entryGhosts.length) return;
    var lines = currentEntryLines();
    el.entryGhosts[0].textContent = lines[0];
    el.entryGhosts[1].textContent = lines[1];
    el.entrySr.textContent = state.lang === 'hi' ? ENTRY_SR.hi : ENTRY_SR.en;
    el.entryText.setAttribute('lang', state.lang === 'hi' ? 'hi' : 'en');
    if (typing) {
      stopTyping();
      typeEntry();
    } else if (el.entry.classList.contains('is-ready')) {
      el.entryLives.forEach(function (live, i) { live.textContent = lines[i]; });
    }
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

  /* Samples are pure free text — the court still has to detect the target. */
  function loadSample(index) {
    var hasIndex = typeof index === 'number';
    var sample = SAMPLES[(hasIndex ? index : state.sampleIndex) % SAMPLES.length];
    if (!hasIndex) state.sampleIndex += 1;
    el.incident.value = sample.text;
    el.offender.value = '';
    setFieldError(el.incident, el.errIncident, '');
    updateCharCount();
    scrollToEl(el.register);
    el.submitBtn.focus({ preventScroll: true });
  }

  function renderSuggest() {
    el.suggestChips.textContent = '';
    SUGGESTIONS.forEach(function (text) {
      el.suggestChips.appendChild(h('button', {
        type: 'button',
        class: 'suggest__chip',
        'data-suggest': text,
        text: text
      }));
    });
  }

  function handleSuggestClick(event) {
    var chip = event.target.closest ? event.target.closest('button[data-suggest]') : null;
    if (!chip) return;
    var text = chip.getAttribute('data-suggest');
    var current = el.incident.value.trim();
    el.incident.value = current ? current.replace(/\s+$/, '') + ' ' + text : text;
    el.incident.focus();
    updateCharCount();
    if (!el.errIncident.hidden && el.incident.value.trim().length >= 10) {
      setFieldError(el.incident, el.errIncident, '');
    }
  }

  function handleSubmit(event) {
    event.preventDefault();
    if (state.scanning) return;

    var description = el.incident.value.trim().slice(0, 500);
    var offender = el.offender.value.trim().slice(0, 60);
    var incidentError = description.length < 10 ? t('errIncident') : '';

    setFieldError(el.incident, el.errIncident, incidentError);
    if (incidentError) { el.incident.focus(); return; }

    startScan(buildCase(description, offender));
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

    var info = targetInfo(record);
    el.liveStatus.textContent = t('liveVerdict')
      .replace('{name}', info.short)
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
    var info = targetInfo(record);
    el.vId.textContent = record.id;
    el.vTime.textContent = formatTimestamp(record.ts);
    el.vOffender.textContent = info.label;
    el.vSin.textContent = categoryLabel(p.category);
    el.vIncident.textContent = record.description;
    el.vName.textContent = p.name;
    el.vDeva.textContent = p.deva;
    el.vEpithet.textContent = pick(p.epithet);
    el.vSentence.textContent = pick(p.sentence);
    el.vAddress.textContent = buildAddress(info, record);
    el.vMono.textContent = monologueFor(record);

    if (record.offense) {
      el.vOffense.textContent = '\u201C' + record.offense + '\u201D';
      el.vOffenseRow.hidden = false;
    } else {
      el.vOffenseRow.hidden = true;
    }

    el.vSignals.textContent = '';
    if (record.signals && record.signals.length) {
      el.vSignals.appendChild(document.createTextNode(t('signalsLabel') + ' '));
      record.signals.forEach(function (signal) {
        var isDeva = /[\u0900-\u097F]/.test(signal);
        el.vSignals.appendChild(h('span', { class: 'chip', lang: isDeva ? 'hi' : null, text: signal }));
      });
      el.vSignals.hidden = false;
    } else {
      el.vSignals.hidden = true;
    }

    var noteKey = (record.mode === 'fallback' || record.mode === 'default') ? 'noteFallback' : 'noteAuto';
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
    setFieldError(el.incident, el.errIncident, '');
    el.verdict.hidden = true;
    el.verdict.classList.remove('is-revealed');
    state.current = null;
    scrollToEl(el.register);
    el.incident.focus({ preventScroll: true });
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
      var info = targetInfo(record);
      el.recentList.appendChild(h('li', { class: 'case' }, [
        h('div', { class: 'case__top' }, [
          h('span', { class: 'case__id', text: record.id }),
          h('time', { datetime: new Date(record.ts).toISOString(), text: formatTimestamp(record.ts) })
        ]),
        h('div', { class: 'case__offender', text: info.label }),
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
        h('p', { class: 'codex__deva', lang: 'hi', text: p.deva }),
        h('span', { class: 'codex__cat', text: categoryLabel(p.category) }),
        h('p', { class: 'codex__sentence', text: pick(p.sentence) }),
        h('button', { type: 'button', class: 'btn btn--ghost btn--sm', 'data-sample': index, text: t('codexUse') })
      ]));
    });
  }

  function handleCodexClick(event) {
    var button = event.target.closest ? event.target.closest('button[data-sample]') : null;
    if (!button) return;
    loadSample(parseInt(button.getAttribute('data-sample'), 10));
  }

  /* ---------- Live ticker ---------- */

  function renderTicker() {
    var items = state.cases.slice(0, TICKER_USER_CASES).map(function (record) {
      return { id: record.id, offender: targetInfo(record).label, text: truncate(record.description, 70), punishment: record.punishment, mine: true };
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
    el.sampleBtn.addEventListener('click', function () { loadSample(); });
    el.incident.addEventListener('input', function () {
      updateCharCount();
      if (!el.errIncident.hidden && el.incident.value.trim().length >= 10) setFieldError(el.incident, el.errIncident, '');
    });

    el.suggestChips.addEventListener('click', handleSuggestClick);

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
      heroWarning: $('#heroWarning'),
      register: $('#register'),
      form: $('#sinForm'),
      offender: $('#offender'),
      incident: $('#incident'),
      charCount: $('#charCount'),
      errIncident: $('#errIncident'),
      suggestChips: $('#suggestChips'),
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
      vOffense: $('#vOffense'),
      vOffenseRow: $('#vOffenseRow'),
      vIncident: $('#vIncident'),
      vName: $('#vName'),
      vDeva: $('#vDeva'),
      vEpithet: $('#vEpithet'),
      vSentence: $('#vSentence'),
      vAddress: $('#vAddress'),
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
      entryText: $('#entryText'),
      entryKicker: $('.entry__kicker'),
      entryGhosts: [$('#entryGhost1'), $('#entryGhost2')],
      entryLives: [$('#entryLine1'), $('#entryLine2')],
      entrySr: $('#entrySr'),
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
    renderSuggest();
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