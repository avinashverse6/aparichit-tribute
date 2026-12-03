/**
 * language.js
 * 3-Language System:
 *   1. 'hi'       -> हिन्दी (Devanagari) — DEFAULT for first-time visitors (clear, natural Hindi)
 *   2. 'hinglish' -> Hinglish (Roman Hindi)
 *   3. 'en'       -> English
 * Persists user selection in localStorage.
 */

const STORAGE_KEY = 'gp_tribute_lang_v2';
export const SUPPORTED_LANGS = ['hi', 'hinglish', 'en'];

export function getInitialLanguage() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved && SUPPORTED_LANGS.includes(saved)) {
      return saved;
    }
  } catch {
    // Ignore storage access restrictions
  }
  return 'hi';
}

export function saveLanguage(lang) {
  if (!SUPPORTED_LANGS.includes(lang)) return;
  try {
    localStorage.setItem(STORAGE_KEY, lang);
  } catch {
    // Ignore
  }
}

export const UI_TEXT = {
  hi: {
    pageTitle: 'गरुड़ पुराणम् — कर्म और न्याय का न्यायालय',
    brandTitle: 'गरुड़ पुराणम्',
    brandSub: 'कर्म और न्याय का दरबार',
    navHome: 'मुखपृष्ठ',
    navMythology: 'गरुड़ पुराण',
    navNarakas: 'सात नरक',
    navArchives: 'पुराने फैसले',
    navCourt: 'न्यायालय प्रवेश',
    heroSanskrit: '॥ हर कर्म का हिसाब यहाँ दर्ज है ॥',
    heroTitle: 'गरुड़ पुराणम्',
    heroSubtitle: 'कर्म, दण्ड और न्याय का विधान',
    heroDesc: 'जब कानून की फाइलें धूल खाने लगती हैं और ताकतवर लोग बेखौफ होकर आम इंसान का हक मारते हैं, तब कर्म का हिसाब शुरू होता है। यहाँ गरुड़ पुराण में बताए गए कर्मफल, सात नरकों के विधान को जानें और न्याय के दरबार में अपनी शिकायत दर्ज करें।',
    heroExploreBtn: 'गरुड़ पुराण जानें',
    heroCourtBtn: 'न्यायालय में प्रवेश करें',
    plateLeft: 'दण्ड संहिता • 01',
    plateRight: 'न्याय का तराज़ू',

    mythKicker: 'अध्याय 01 • ग्रंथ परिचय',
    mythTitle: 'गरुड़ पुराण और कर्म का नियम',
    mythNoteTitle: 'जरूरी जानकारी',
    mythNoteBody: 'यह एक काल्पनिक और प्रतीकात्मक न्याय मंच है। यहाँ दिए गए नरक और दण्ड नैतिक चिंतन के लिए हैं, इन्हें किसी आधिकारिक धार्मिक आदेश या कानूनी फैसले के रूप में न देखें।',
    mythH1: 'गरुड़ पुराण क्या है?',
    mythP1: 'गरुड़ पुराण भारतीय परंपरा के अठारह महापुराणों में से एक है। इसमें भगवान विष्णु और गरुड़ के बीच संवाद है, जिसमें जीवन के सही आचरण, कर्तव्य, मृत्यु के बाद आत्मा की यात्रा और अच्छे-बुरे कर्मों के फल के बारे में बताया गया है।',
    mythH2: 'कर्म और जवाबदेही',
    mythP2: 'इस दर्शन के अनुसार इंसान का हर काम, धोखा या नेकी अपना असर छोड़ती है। दुनिया की नजरों से या पैसों के दम पर कोई बच भी जाए, लेकिन अपने कर्मों के हिसाब से कोई नहीं बच सकता।',
    mythH3: 'नरक का असली संदेश',
    mythP3: 'पुराणों में नरक का वर्णन सिर्फ डर पैदा करने के लिए नहीं, बल्कि समाज को याद दिलाने के लिए किया गया है कि बेईमानी, क्रूरता और लालच का अंजाम हमेशा बुरा होता है।',
    mythDistTitle: 'ग्रंथ और इस न्यायालय की भूमिका',
    mythCol1: 'पहलू',
    mythCol2: 'स्पष्टीकरण',
    mythRow1A: 'पारंपरिक गरुड़ पुराण',
    mythRow1B: 'धर्म, सही आचरण और कर्मफल पर आधारित प्राचीन ग्रंथ, जिसमें अलग-अलग गलत कामों के लिए विभिन्न नरकों का वर्णन मिलता है।',
    mythRow2A: 'यह न्यायालय पोर्टल',
    mythRow2B: 'एक काल्पनिक मंच जो आपकी शिकायत के पूरे संदर्भ को समझकर गरुड़ पुराण की शैली में प्रतीकात्मक फैसला सुनाता है। यह कोई कानूनी अदालत नहीं है।',

    narakasKicker: 'अध्याय 02 • सप्त नरक विधान',
    narakasTitle: 'सात नरक और उनके दण्ड',
    narakasLead: 'नीचे दिए गए सात नरक अलग-अलग तरह के अपराधों और धोखे के लिए तय किए गए हैं। किसी भी नरक पर क्लिक करके जानें कि वह किस तरह की गलती के लिए है।',
    narakaFieldWrongdoing: 'किस अपराध के लिए',
    narakaFieldDepiction: 'दण्ड का स्वरूप',
    narakaFieldMyth: 'पौराणिक मान्यता',
    narakaFieldFilm: 'न्यायिक संदर्भ',

    courtKicker: 'अध्याय 03 • न्यायालय',
    courtTitle: 'अपनी शिकायत दर्ज करें',
    courtLead: 'अपनी बात सीधी और साफ भाषा में लिखें—हिन्दी, Hinglish या English में। यह प्रणाली पूरे वाक्य का मतलब, भूमिका और नीयत समझकर फैसला सुनाएगी।',
    courtDisclaimer: 'सूचना: यह एक काल्पनिक न्यायालय है, जो केवल रचनात्मक और व्यंग्यात्मक उद्देश्य से बनाया गया है। इसका कोई कानूनी असर नहीं है। कृपया केवल काल्पनिक नामों का ही उपयोग करें।',
    labelAccused: '1. दोषी का काल्पनिक नाम या पद (वैकल्पिक)',
    placeholderAccused: 'जैसे: काल्पनिक अधिकारी, ठेकेदार, या खाली छोड़ दें',
    labelComplaint: '2. पूरी घटना या शिकायत लिखें (हिन्दी, Hinglish या English)',
    placeholderComplaint: 'यहाँ अपनी बात लिखें...',
    lexiconStandby: 'शब्दकोश: जरूरत पड़ने पर लोड होगा',
    lexiconLoading: 'शब्दों और संदर्भ की जाँच हो रही है...',
    lexiconReady: 'शब्दकोश तैयार ({count} शब्द लोड)',
    submitBtn: 'फैसला सुनें',
    errEmpty: 'कृपया फैसला पाने के लिए पहले अपनी शिकायत या घटना लिखें।',
    errTooShort: 'कृपया थोड़ा और विस्तार से लिखें ताकि बात का सही मतलब समझा जा सके।',

    procTitle: 'गरुड़ पुराण के पन्ने पलटे जा रहे हैं...',
    procSub: 'वाक्य का असली मतलब, भूमिका और नीयत परखी जा रही है',

    decreeCourtHeader: '॥ गरुड़ पुराणम् • दण्ड आदेश ॥',
    decreeSeal1: 'दण्ड आदेश',
    decreeSeal2: 'मुहरबंद',
    decreeAccusedLabel: 'संबंधित व्यक्ति / पद',
    decreeCategoryLabel: 'मुख्य अपराध श्रेणी',
    decreeSecondaryLabel: 'अन्य संकेत',
    decreeConfidenceLabel: 'संदर्भ की स्पष्टता',
    decreeNarakaLabel: 'निर्धारित दण्ड',
    decreeFooterNote: 'यह आदेश पूरी तरह काल्पनिक और प्रतीकात्मक है। इसका कोई कानूनी या वास्तविक प्रभाव नहीं है।',
    btnDownloadPng: 'PNG आदेश डाउनलोड करें',
    btnCopyText: 'फैसला कॉपी करें',
    btnNewCase: 'नई शिकायत दर्ज करें',
    toastCopied: 'फैसला कॉपी हो गया है।',
    toastCopyFailed: 'कॉपी नहीं हो सका — कृपया टेक्स्ट चुनकर कॉपी करें।',
    toastPngSaved: 'PNG आदेश डाउनलोड हो गया है।',

    archKicker: 'अध्याय 04 • केस रजिस्टर',
    archTitle: 'पुराने फैसले',
    archLead: 'आपके पुराने फैसले सिर्फ इसी ब्राउज़र में सुरक्षित रहते हैं। कोई भी डेटा किसी बाहरी सर्वर पर नहीं भेजा जाता।',
    btnClearArchives: 'सभी रिकॉर्ड हटाएँ',
    btnClearConfirm: 'पक्का हटाना है? दोबारा क्लिक करें',
    archEmpty: 'अभी तक कोई फैसला दर्ज नहीं हुआ है। ऊपर न्यायालय में अपनी पहली शिकायत लिखें।',
    btnOpenArchive: 'खोलें',
    btnDeleteArchive: 'हटाएँ',

    footerLeft: 'अपरिचित / अन्नियन (2005) से प्रेरित अनौपचारिक डिजिटल प्रदर्शनी एवं श्रद्धांजलि।',
    footerRight: 'स्थानीय ब्राउज़र आधारित • कोई ट्रैकिंग नहीं • GitHub Pages संगत'
  },

  hinglish: {
    pageTitle: 'Garuda Puranam — Karma aur Nyaay ki Adalat',
    brandTitle: 'GARUDA PURANAM',
    brandSub: 'Karma aur Nyaay ka Darbar',
    navHome: 'Home',
    navMythology: 'Garuda Puranam',
    navNarakas: 'Saat Narak',
    navArchives: 'Purane Faisle',
    navCourt: 'Adalat Pravesh',
    heroSanskrit: '॥ Har Karma ka Hisab Yahan Darj Hai ॥',
    heroTitle: 'GARUDA PURANAM',
    heroSubtitle: 'Karma, Dand aur Nyaay ka Vidhan',
    heroDesc: 'Jab kanoon ki filein dhool khaane lagti hain aur taqatwar log bekhauf hokar aam insaan ka haq maarte hain, tab karma ka hisab shuru hota hai. Yahan Garuda Puranam mein bataye gaye karmaphal aur saat narakon ko jaanein aur adalat mein apni shikayat darj karein.',
    heroExploreBtn: 'Garuda Puranam Jaanein',
    heroCourtBtn: 'Adalat Mein Pravesh Karein',
    plateLeft: 'Dand Sanhita • 01',
    plateRight: 'Nyaay ka Tarazu',

    mythKicker: 'Adhyay 01 • Granth Parichay',
    mythTitle: 'Garuda Puranam aur Karma ka Niyam',
    mythNoteTitle: 'Zaroori Jaankari',
    mythNoteBody: 'Yeh ek kalpanik aur prateekatmak nyaay manch hai. Yahan diye gaye narak aur dand naitik chintan ke liye hain, inhein kisi aadhikarik dharmik aadesh ya kanooni faisle ke roop mein na dekhein.',
    mythH1: 'Garuda Puranam kya hai?',
    mythP1: 'Garuda Puranam Bharatiya parampara ke atharah Mahapuranon mein se ek hai. Isme Bhagwan Vishnu aur Garuda ke beech samvad hai, jisme sahi aacharan, kartavya, mrityu ke baad aatma ki yatra aur achhe-bure karmon ke fal ke baare mein bataya gaya hai.',
    mythH2: 'Karma aur Jawabdehi',
    mythP2: 'Is darshan ke hisaab se insaan ka har kaam, dhokha ya neki apna asar chhodti hai. Duniya ki nazron se ya paise ke dum par koi bach bhi jaye, lekin apne karmon ke hisab se koi nahi bach sakta.',
    mythH3: 'Narak ka Asli Sandesh',
    mythP3: 'Puranon mein narak ka varnan sirf darr paida karne ke liye nahi, balki samaj ko yaad dilane ke liye kiya gaya hai ki beimaani, krurta aur lalach ka anjaam hamesha bura hota hai.',
    mythDistTitle: 'Granth aur Is Adalat ki Bhoomika',
    mythCol1: 'Pehlu',
    mythCol2: 'Spashtikaran',
    mythRow1A: 'Paramparik Garuda Puranam',
    mythRow1B: 'Dharma, sahi aacharan aur karmaphal par aadharit prachin granth, jisme alag-alag galat kaamon ke liye vibhinn narakon ka varnan milta hai.',
    mythRow2A: 'Yeh Adalat Portal',
    mythRow2B: 'Ek kalpanik manch jo aapki shikayat ke poore context ko samajhkar Garuda Puranam ki shaili mein prateekatmak faisla sunata hai. Yeh koi kanooni adalat nahi hai.',

    narakasKicker: 'Adhyay 02 • Saat Narak Vidhan',
    narakasTitle: 'Saat Narak aur Unke Dand',
    narakasLead: 'Neeche diye gaye saat narak alag-alag tarah ke apradhon aur dhokhe ke liye tay kiye gaye hain. Kisi bhi narak par click karke jaanein ki woh kis galti ke liye hai.',
    narakaFieldWrongdoing: 'Kis Apradh ke Liye',
    narakaFieldDepiction: 'Dand ka Swaroop',
    narakaFieldMyth: 'Pauranik Manyata',
    narakaFieldFilm: 'Nyaayik Sandarbh',

    courtKicker: 'Adhyay 03 • Adalat',
    courtTitle: 'Apni Shikayat Darj Karein',
    courtLead: 'Apni baat seedhi aur saaf bhasha mein likhein—Hindi, Hinglish ya English mein. Yeh system poore vakya ka matlab, role aur niyat samajhkar faisla sunayega.',
    courtDisclaimer: 'Soochna: Yeh ek kalpanik adalat hai, jo sirf creative aur satirical uddeshya se banayi gayi hai. Iska koi kanooni asar nahi hai. Kripya sirf kalpanik naam hi use karein.',
    labelAccused: '1. Doshi ka kalpanik naam ya pad (optional)',
    placeholderAccused: 'Jaise: Kalpanik officer, thekedar, ya khaali chhod dein',
    labelComplaint: '2. Poori ghatna ya shikayat likhein (Hindi, Hinglish ya English)',
    placeholderComplaint: 'Yahan apni baat likhein...',
    lexiconStandby: 'Shabdkosh: zaroorat padne par load hoga',
    lexiconLoading: 'Shabdon aur context ki jaanch ho rahi hai...',
    lexiconReady: 'Shabdkosh taiyar ({count} shabd load)',
    submitBtn: 'Faisla Sunein',
    errEmpty: 'Kripya faisla paane ke liye pehle apni shikayat ya ghatna likhein.',
    errTooShort: 'Kripya thoda aur detail mein likhein taaki baat ka sahi matlab samjha ja sake.',

    procTitle: 'Garuda Puranam ke panne palte ja rahe hain...',
    procSub: 'Vakya ka asli matlab, bhoomika aur niyat parkhi ja rahi hai',

    decreeCourtHeader: '॥ GARUDA PURANAM • DAND AADESH ॥',
    decreeSeal1: 'DAND AADESH',
    decreeSeal2: 'MUHARBAND',
    decreeAccusedLabel: 'Sambandhit Vyakti / Pad',
    decreeCategoryLabel: 'Mukhya Apradh Shreni',
    decreeSecondaryLabel: 'Anya Sanket',
    decreeConfidenceLabel: 'Context ki Spashtata',
    decreeNarakaLabel: 'Nirdharit Dand',
    decreeFooterNote: 'Yeh aadesh poori tarah kalpanik aur prateekatmak hai. Iska koi kanooni ya asli prabhav nahi hai.',
    btnDownloadPng: 'PNG Aadesh Download Karein',
    btnCopyText: 'Faisla Copy Karein',
    btnNewCase: 'Nayi Shikayat Darj Karein',
    toastCopied: 'Faisla copy ho gaya hai.',
    toastCopyFailed: 'Copy nahi ho saka — kripya text select karke copy karein.',
    toastPngSaved: 'PNG aadesh download ho gaya hai.',

    archKicker: 'Adhyay 04 • Case Register',
    archTitle: 'Purane Faisle',
    archLead: 'Aapke purane faisle sirf isi browser mein surakshit rehte hain. Koi bhi data kisi bahari server par nahi bheja jata.',
    btnClearArchives: 'Sabhi Record Hatayein',
    btnClearConfirm: 'Pakka hatana hai? Dobara click karein',
    archEmpty: 'Abhi tak koi faisla darj nahi hua hai. Upar adalat mein apni pehli shikayat likhein.',
    btnOpenArchive: 'Kholein',
    btnDeleteArchive: 'Hatayein',

    footerLeft: 'अपरिचित / अन्नियन (2005) से प्रेरित अनौपचारिक डिजिटल प्रदर्शनी एवं श्रद्धांजलि।',
    footerRight: 'स्थानीय ब्राउज़र आधारित • कोई ट्रैकिंग नहीं • GitHub Pages संगत'
  },

  en: {
    pageTitle: 'Garuda Puranam — Court of Karma & Reckoning',
    brandTitle: 'GARUDA PURANAM',
    brandSub: 'Court of Karma & Justice',
    navHome: 'Home',
    navMythology: 'Garuda Puranam',
    navNarakas: 'Seven Narakas',
    navArchives: 'Past Decrees',
    navCourt: 'Enter the Court',
    heroSanskrit: '॥ Every Deed Is Recorded Here ॥',
    heroTitle: 'GARUDA PURANAM',
    heroSubtitle: 'The Ledger of Karma, Consequence & Justice',
    heroDesc: 'When legal files gather dust and the powerful trample the rights of ordinary people without fear, the reckoning of karma begins. Explore the seven Narakas described in the tradition of Garuda Puranam and submit your grievance to the court.',
    heroExploreBtn: 'Explore Garuda Puranam',
    heroCourtBtn: 'Enter the Court',
    plateLeft: 'Penal Code • 01',
    plateRight: 'Scales of Reckoning',

    mythKicker: 'Chapter 01 • Textual Foundation',
    mythTitle: 'Garuda Puranam and the Law of Karma',
    mythNoteTitle: 'Important Note',
    mythNoteBody: 'This is a fictional and symbolic court created for ethical reflection and satire. The Narakas and decrees presented here carry no legal authority or official religious standing.',
    mythH1: 'What is Garuda Puranam?',
    mythP1: 'Garuda Puranam is one of the eighteen Mahapuranas of Indian tradition. Framed as a dialogue between Vishnu and Garuda, it discusses righteous conduct, duty, the journey of the soul after death, and the consequences of human actions.',
    mythH2: 'Karma and Accountability',
    mythP2: 'According to this philosophy, every act of deceit, cruelty, or integrity leaves an imprint. Wealth or influence may shield someone from worldly scrutiny, yet no one escapes the ledger of their own deeds.',
    mythH3: 'The Purpose of Naraka',
    mythP3: 'In Puranic thought, descriptions of Naraka exist not merely to evoke fear, but to remind society that corruption, exploitation, and harm carry inevitable moral weight.',
    mythDistTitle: 'Scripture and This Court',
    mythCol1: 'Aspect',
    mythCol2: 'Clarification',
    mythRow1A: 'Traditional Garuda Puranam',
    mythRow1B: 'An ancient scripture addressing ethics, duty, and karmic consequences across various symbolic realms.',
    mythRow2A: 'This Court Portal',
    mythRow2B: 'A fictional platform that evaluates the full context of your grievance to issue a symbolic decree in the spirit of Garuda Puranam. It is not a legal court.',

    narakasKicker: 'Chapter 02 • Seven Narakas',
    narakasTitle: 'The Seven Realms of Reckoning',
    narakasLead: 'Each of the seven Narakas corresponds to specific forms of wrongdoing and betrayal. Select any realm to inspect its meaning and moral context.',
    narakaFieldWrongdoing: 'Associated Wrongdoing',
    narakaFieldDepiction: 'Nature of Reckoning',
    narakaFieldMyth: 'Puranic Tradition',
    narakaFieldFilm: 'Judicial Context',

    courtKicker: 'Chapter 03 • The Court',
    courtTitle: 'File Your Grievance',
    courtLead: 'Describe the incident plainly in Hindi, Hinglish, or English. The engine evaluates full sentence meaning, roles, and intent before issuing a decree.',
    courtDisclaimer: 'Notice: This is a fictional court built solely for creative and satirical purposes. Its decrees have no legal effect. Please use fictional names only.',
    labelAccused: '1. Fictional Name or Role of the Accused (optional)',
    placeholderAccused: 'e.g., Fictional official, contractor, or leave blank',
    labelComplaint: '2. Describe the Incident or Grievance (Hindi, Hinglish, or English)',
    placeholderComplaint: 'Write your grievance here...',
    lexiconStandby: 'Lexicon: loads on demand',
    lexiconLoading: 'Analysing language and context...',
    lexiconReady: 'Lexicon ready ({count} forms loaded)',
    submitBtn: 'Receive Decree',
    errEmpty: 'Please enter a grievance or incident before requesting a decree.',
    errTooShort: 'Please add slightly more detail so the context can be understood accurately.',

    procTitle: 'Turning the Pages of Garuda Puranam...',
    procSub: 'Evaluating true intent, roles, and contextual nuance',

    decreeCourtHeader: '॥ GARUDA PURANAM • PENAL DECREE ॥',
    decreeSeal1: 'DECREE',
    decreeSeal2: 'SEALED',
    decreeAccusedLabel: 'Party / Role',
    decreeCategoryLabel: 'Primary Classification',
    decreeSecondaryLabel: 'Additional Signals',
    decreeConfidenceLabel: 'Contextual Clarity',
    decreeNarakaLabel: 'Prescribed Reckoning',
    decreeFooterNote: 'This decree is entirely fictional and symbolic. It carries no legal or real-world force.',
    btnDownloadPng: 'Download PNG Decree',
    btnCopyText: 'Copy Decree',
    btnNewCase: 'File Another Grievance',
    toastCopied: 'Decree copied to clipboard.',
    toastCopyFailed: 'Could not copy automatically — please select and copy the text.',
    toastPngSaved: 'PNG decree downloaded.',

    archKicker: 'Chapter 04 • Case Register',
    archTitle: 'Past Decrees',
    archLead: 'Your past decrees remain stored privately in this browser. No data is transmitted to any external server.',
    btnClearArchives: 'Clear All Records',
    btnClearConfirm: 'Are you sure? Click again',
    archEmpty: 'No decrees have been recorded yet. Submit your first grievance in the court above.',
    btnOpenArchive: 'Open',
    btnDeleteArchive: 'Delete',

    footerLeft: 'अपरिचित / अन्नियन (2005) से प्रेरित अनौपचारिक डिजिटल प्रदर्शनी एवं श्रद्धांजलि।',
    footerRight: 'स्थानीय ब्राउज़र आधारित • कोई ट्रैकिंग नहीं • GitHub Pages संगत'
  }
};
