/**
 * language.js
 * 3-Language System:
 *   1. 'hi'       -> हिन्दी (Devanagari) — DEFAULT (engaging, natural, thriller-toned Hindi)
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
    heroDesc: 'जब कानून की फाइलें धूल खाने लगती हैं और ताकतवर लोग बेखौफ होकर आम इंसान का हक मारते हैं, तब कर्म का हिसाब शुरू होता है। गरुड़ पुराण के उन रहस्यमयी अध्यायों को जानें जहाँ छिपे हुए पापों की गवाही खुद इंसान की परछाई देती है—और फिर इस न्यायालय में अपनी शिकायत दर्ज करें।',
    heroExploreBtn: 'गरुड़ पुराण के रहस्य जानें',
    heroCourtBtn: 'न्यायालय में प्रवेश करें',
    plateLeft: 'दण्ड संहिता • 01',
    plateRight: 'न्याय का तराज़ू',

    mythKicker: 'अध्याय 01 • ग्रंथ के गहरे रहस्य',
    mythTitle: 'गरुड़ पुराण: जब कर्म खुद गवाही देता है',
    mythNoteTitle: 'जरूरी जानकारी',
    mythNoteBody: 'यह एक काल्पनिक और प्रतीकात्मक न्याय मंच है। यहाँ दिए गए प्रसंग और दण्ड नैतिक चिंतन के लिए हैं, इन्हें किसी आधिकारिक धार्मिक आदेश या कानूनी फैसले के रूप में न देखें।',

    readMoreBtn: 'और पढ़ें ▾',
    readLessBtn: 'कम करें ▴',

    mythH1: '1. गरुड़ का वह सवाल जिससे यमलोक काँप उठा',
    mythP1: 'जब पक्षीराज गरुड़ ने धरती पर ताकतवरों को गरीबों का हक मारते और निर्दोषों को सताते देखा, तो वे बेचैन होकर भगवान विष्णु के पास पहुँचे। उन्होंने पूछा—"प्रभु, जब दुनिया की अदालतें बहरी हो जाएँ और पापी मुस्कुराते हुए बच निकलें, तब न्याय कौन करता है?"',
    mythP1More: 'इसी प्रश्न के उत्तर में गरुड़ पुराण का जन्म हुआ। यह कोई साधारण पूजा-पाठ की किताब नहीं है, बल्कि इंसान के मन, लालच, छल और उसके अंतिम परिणामों का एक बेबाक लेखा-जोखा है—जो बताता है कि हर छिपा हुआ अपराध अपना निशान छोड़ जाता है।',

    mythH2: '2. चित्रगुप्त का अदृश्य बहीखाता—जहाँ कोई फाइल गायब नहीं होती',
    mythP2: 'धरती के दफ्तरों में रिश्वत देकर फाइलें जला दी जाती हैं और सबूत मिटा दिए जाते हैं। लेकिन गरुड़ पुराण के अनुसार हर इंसान के भीतर और ब्रह्मांड की स्मृति में चित्रगुप्त का एक ऐसा बहीखाता चलता है, जिसे न खरीदा जा सकता है और न ही हैक या मिटाया जा सकता है।',
    mythP2More: 'ग्रंथ कहता है कि अपराध करते समय व्यक्ति सोचता है कि कमरे में कोई नहीं देख रहा—परंतु सूर्य, चंद्रमा, वायु, अग्नि, धरती और स्वयं उस व्यक्ति का अंतर्मन हर हरकत का चश्मदीद गवाह बनता है। वक्त आने पर यही गवाह सबसे बड़े सबूत बन जाते हैं।',

    mythH3: '3. मृत्यु के बाद की वह 13 दिनों की खौफनाक यात्रा',
    mythP3: 'गरुड़ पुराण के सबसे रहस्यमयी हिस्से (प्रेत कल्प) में बताया गया है कि शरीर छूटने ke बाद आत्मा को यममार्ग से गुजरना पड़ता है। इस रास्ते पर न पैसा काम आता है, न पद, और न ही कोई सिफारिश—इंसान के साथ केवल उसके अच्छे या बुरे कर्म चलते हैं।',
    mythP3More: 'ग्रंथ के वर्णन के अनुसार इस यात्रा में हर मोड़ पर व्यक्ति को अपने ही किए गए धोखों का सामना करना पड़ता है। जिसने दूसरों को भूखा रखा, उसे प्यास सताती है; और जिसने किसी की जमीन या कमाई हड़पी, उसका बोझ उसे खुद उठाना पड़ता है।',

    mythH4: '4. वैतरणी नदी—जो इंसान के कर्म पहचान कर रंग बदलती है',
    mythP4: 'इस यात्रा का सबसे भयानक पड़ाव है वैतरणी नदी। गरुड़ पुराण में इसे एक ऐसी रहस्यमयी नदी बताया गया है, जो हर गुजरने वाले के कर्मों के हिसाब से अपना रूप बदल लेती है।',
    mythP4More: 'जो व्यक्ति जीवन भर ईमानदार और दयालु रहा, उसे यही नदी शांत और निर्मल जल जैसी दिखती है। लेकिन जिसने भ्रष्टाचार, मिलावट या क्रूरता से दूसरों का खून चूसा, उसके लिए यही नदी खौलते हुए रक्त, धुएँ और भयानक लपटों में बदल जाती है।',

    mythH5: '5. अपराध का मनोविज्ञान—असली नरक इंसान के भीतर पलता है',
    mythP5: 'अगर ध्यान से देखें तो गरुड़ पुराण के दण्ड केवल मृत्यु के बाद की कल्पना नहीं, बल्कि इंसान के अपराध-बोध (Guilt) का आईना हैं। जब कोई बार-बार झूठ बोलता है या किसी का हक छीनता है, तो वह अपने ही डर और शक के जाल में कैद होने लगता है।',
    mythP5More: 'प्रतीकात्मक रूप से हर नरक उसी अपराध का उल्टा असर है: धोखेबाज को अपने ही झूठ की धार काटती है, और दूसरों को अँधेरे में रखने वाला खुद अंतहीन अँधेरे में भटकता है। यही कर्म का अटल नियम है।',

    mythDistTitle: '6. ग्रंथ और इस न्यायालय की सीमा',
    mythDistIntro: 'यहाँ दी गई जानकारी प्राचीन कथाओं से प्रेरित है, जबकि नीचे बना न्यायालय एक रचनात्मक और व्यंग्यात्मक प्रयोग है।',
    mythCol1: 'पहलू',
    mythCol2: 'स्पष्टीकरण',
    mythRow1A: 'पारंपरिक गरुड़ पुराण',
    mythRow1B: 'धर्म, नीति, मृत्यु-संस्कार और कर्मफल पर आधारित प्राचीन ग्रंथ, जिसमें अलग-अलग गलत कामों के लिए विभिन्न नरकों का प्रतीकात्मक वर्णन मिलता है।',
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
    heroDesc: 'Jab kanoon ki filein dhool khaane lagti hain aur taqatwar log bekhauf hokar aam insaan ka haq maarte hain, tab karma ka hisab shuru hota hai. Garuda Puranam ke un rahasyamayi adhyayon ko jaanein jahan chhupe hue paapon ki gawahi khud insaan ki parchhai deti hai—aur phir adalat mein apni shikayat darj karein.',
    heroExploreBtn: 'Garuda Puranam ke Rahasya Jaanein',
    heroCourtBtn: 'Adalat Mein Pravesh Karein',
    plateLeft: 'Dand Sanhita • 01',
    plateRight: 'Nyaay ka Tarazu',

    mythKicker: 'Adhyay 01 • Granth ke Gehre Rahasya',
    mythTitle: 'Garuda Puranam: Jab Karma Khud Gawahi Deta Hai',
    mythNoteTitle: 'Zaroori Jaankari',
    mythNoteBody: 'Yeh ek kalpanik aur prateekatmak nyaay manch hai. Yahan diye gaye prasang aur dand naitik chintan ke liye hain, inhein kisi aadhikarik dharmik aadesh ya kanooni faisle ke roop mein na dekhein.',

    readMoreBtn: 'Aur Padhein ▾',
    readLessBtn: 'Kam Karein ▴',

    mythH1: '1. Garuda ka Woh Sawaal Jisse Yamlok Kaanp Utha',
    mythP1: 'Jab Garuda ne dharti par taqatwaron ko gareebon ka haq maarte aur nirdoshon ko satate dekha, toh woh bechain hokar Bhagwan Vishnu ke paas pahunche. Unhone poochha—"Prabhu, jab duniya ki adalatein behri ho jayein aur paapi muskurate hue bach niklein, tab nyaay kaun karta hai?"',
    mythP1More: 'Isi prashna ke uttar mein Garuda Puranam ka janm hua. Yeh koi sadharan pooja-paath ki kitaab nahi hai, balki insaan ke mann, lalach, chhal aur uske antim parinaamon ka ek bebaak lekha-jokha hai—jo batata hai ki har chhupa hua apradh apna nishaan chhod jata hai.',

    mythH2: '2. Chitragupta ka Adrishya Bahikhata—Jahan Koi File Gayab Nahi Hoti',
    mythP2: 'Dharti ke daftaron mein rishwat dekar filein jala di jati hain aur saboot mita diye jaate hain. Lekin Garuda Puranam ke anusaar har insaan ke bheetar aur brahmand ki smriti mein Chitragupta ka ek aisa bahikhata chalta hai, jise na khareeda ja sakta hai aur na hi mitaya ja sakta hai.',
    mythP2More: 'Granth kehta hai ki apradh karte samay vyakti sochta hai ki kamre mein koi nahi dekh raha—parantu surya, chandrama, vayu, agni, dharti aur khud us vyakti ka antarman har harkat ka chashmadeed gawah banta hai.',

    mythH3: '3. Mrityu ke Baad ki Woh 13 Dinon ki Khaufnak Yatra',
    mythP3: 'Garuda Puranam ke sabse rahasyamayi hisse (Preta Kalpa) mein bataya gaya hai ki shareer chhootne ke baad aatma ko Yamamarg se guzarna padta hai. Is raaste par na paisa kaam aata hai, na pad, aur na hi koi sifarish—sirf achhe ya bure karma saath chalte hain.',
    mythP3More: 'Granth ke varnan ke anusaar is yatra mein har mod par vyakti ko apne hi kiye gaye dhokhon ka saamna karna padta hai. Jisne dusron ki zameen ya kamai hadapi, uska bojh use khud uthana padta hai.',

    mythH4: '4. Vaitarani Nadi—Jo Insaan ke Karma Pehchan Kar Rang Badalti Hai',
    mythP4: 'Is yatra ka sabse bhayanak padav hai Vaitarani nadi. Garuda Puranam mein ise ek aisi rahasyamayi nadi bataya gaya hai, jo har guzarne wale ke karmon ke hisaab se apna roop badal leti hai.',
    mythP4More: 'Jo vyakti jeevan bhar imaandar aur dayalu raha, use yahi nadi shant aur nirmal jal jaisi dikhti hai. Lekin jisne bhrashtachar, milawat ya krurta se dusron ka khoon chusa, uske liye yahi nadi khaulte hue rakt aur lapton mein badal jati hai.',

    mythH5: '5. Apradh ka Manovigyan—Asli Narak Insaan ke Bheetar Palta Hai',
    mythP5: 'Agar dhyan se dekhein toh Garuda Puranam ke dand keval mrityu ke baad ki kalpana nahi, balki insaan ke apradh-bodh (Guilt) ka aaina hain. Jab koi baar-baar jhooth bolta hai ya kisi ka haq cheenta hai, toh woh apne hi darr aur shak ke jaal mein kaid hone lagta hai.',
    mythP5More: 'Prateekatmak roop se har narak usi apradh ka ulta asar hai: dhokhebaaz ko apne hi jhooth ki dhaar kaat-ti hai, aur dusron ko andhere mein rakhne wala khud andhere mein bhatakta hai.',

    mythDistTitle: '6. Granth aur Is Adalat ki Seema',
    mythDistIntro: 'Yahan di gayi jaankari prachin kathaon se prerit hai, jabki neeche bana nyayalaya ek rachnatmak aur vyangyatmak prayog hai.',
    mythCol1: 'Pehlu',
    mythCol2: 'Spashtikaran',
    mythRow1A: 'Paramparik Garuda Puranam',
    mythRow1B: 'Dharma, neeti, mrityu-sanskar aur karmaphal par aadharit prachin granth, jisme alag-alag galat kaamon ke liye vibhinn narakon ka prateekatmak varnan milta hai.',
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
    heroDesc: 'When legal files gather dust and the powerful trample ordinary lives without fear, the reckoning of karma begins. Explore the dark, psychological chapters of Garuda Puranam—where a person’s own shadow testifies against hidden crimes—and submit your petition to the court.',
    heroExploreBtn: 'Uncover the Lore',
    heroCourtBtn: 'Enter the Court',
    plateLeft: 'Penal Code • 01',
    plateRight: 'Scales of Reckoning',

    mythKicker: 'Chapter 01 • Beyond the Surface',
    mythTitle: 'Garuda Puranam: When Karma Testifies',
    mythNoteTitle: 'Important Note',
    mythNoteBody: 'This is a fictional and symbolic court created for ethical reflection and satire. The lore and decrees presented here carry no legal authority or official religious standing.',

    readMoreBtn: 'Read More ▾',
    readLessBtn: 'Show Less ▴',

    mythH1: '1. The Question That Shook the Realm of Yama',
    mythP1: 'Watching the powerful exploit the helpless on earth while walking away untouched, Garuda grew troubled and approached Vishnu with a piercing question: “When earthly courts go silent and the guilty smile without fear, who balances the scales?”',
    mythP1More: 'Out of that dialogue emerged the Garuda Puranam—not a dry manual of rituals, but an unflinching psychological and moral anatomy of greed, betrayal, and inevitable consequence.',

    mythH2: '2. Chitragupta’s Invisible Ledger—Where No File Disappears',
    mythP2: 'In worldly offices, bribes burn files and erase evidence. Yet according to Garuda Puranam, an incorruptible ledger kept by Chitragupta records every whispered conspiracy, stolen wage, and hidden cruelty.',
    mythP2More: 'The text warns that a wrongdoer assumes a locked room has no witnesses—forgetting that sun, wind, fire, earth, and the person’s own conscience observe every act and testify when the hour arrives.',

    mythH3: '3. The Thirteen-Day Journey After Death',
    mythP3: 'In its most mysterious section (Preta Kalpa), Garuda Puranam describes the soul’s solitary passage along the Yama-marga after leaving the body. Neither wealth, rank, nor influence crosses that threshold—only one’s deeds walk beside.',
    mythP3More: 'At every turn of that passage, the soul confronts the mirror of its own choices: those who hoarded food while others starved face relentless hunger, and those who seized another’s land carry its weight.',

    mythH4: '4. Vaitarani—The River That Changes With Your Deeds',
    mythP4: 'The most feared crossing on that path is the river Vaitarani. Garuda Puranam portrays it as a sentient boundary that transforms according to the character of whoever approaches its banks.',
    mythP4More: 'To those who lived with honesty and compassion, Vaitarani appears as calm, clear water. To those who profited from corruption, adulteration, or cruelty, the very same river turns into boiling blood, smoke, and scorching flame.',

    mythH5: '5. The Psychology of Guilt—The First Naraka Is Within',
    mythP5: 'Look closely, and the punishments of Garuda Puranam read like a dark mirror of human conscience. Every deceit breeds paranoia; every stolen rupee isolates the taker inside a fortress of fear.',
    mythP5More: 'Symbolically, each Naraka is the exact inversion of the crime itself: the deceiver is cut by the edge of their own lies, and those who blind others to the truth wander in dense darkness.',

    mythDistTitle: '6. Scripture and This Court',
    mythDistIntro: 'The chapters above draw from traditional Puranic storytelling, while the court below is a creative, satirical experience.',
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
