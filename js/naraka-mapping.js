/**
 * naraka-mapping.js
 * Structured exhibition & mapping data for the Seven Narakas supported by this tribute.
 * Clearly separates:
 *   1. Verified Puranic tradition (general themes without invented citations)
 *   2. Film interpretation (Aparichit / Anniyan 2005)
 *   3. Original creative synthesis for this website
 */

export const SEVEN_NARAKAS = [
  {
    id: 'andhakupam',
    num: '01',
    sanskrit: 'अन्धकूपम्',
    name: { hi: 'अन्धकूपम्', hinglish: 'Andhakupam', en: 'Andhakupam' },
    meaning: {
      hi: 'अंधकारमय कूप (अँधेरा कुआँ)',
      hinglish: 'Andhere ka Kuan (Well of Darkness)',
      en: 'The Well of Darkness'
    },
    emblemSvg: '<svg viewBox="0 0 64 64" width="44" height="44" fill="none" stroke="#B89552" stroke-width="1.4"><circle cx="32" cy="32" r="22"/><circle cx="32" cy="32" r="13" stroke-dasharray="3 3"/><circle cx="32" cy="32" r="4" fill="#991B1B" stroke="none"/></svg>',
    wrongdoing: {
      hi: 'रिश्वतखोरी, गबन, भ्रष्टाचार, अवैध वसूली और सार्वजनिक धन की लूट',
      hinglish: 'Rishwatkhori, gaban, bhrashtachar, avaidh vasooli aur public fund ki loot',
      en: 'Bribery, embezzlement, corruption, extortion, and misappropriation of public funds'
    },
    depiction: {
      hi: 'एक गहरे अंधकारमय कूप में एकाकी पतन का प्रतीक, जहाँ छिपाए गए लोभ और अंधे न्याय का सामना करना पड़ता है।',
      hinglish: 'Ek gehre andhere kuan mein girne ka prateek, jahan chhupaye gaye lalach aur andhe nyaay ka hisab hota hai.',
      en: 'Symbolised as descent into a lightless well—reflecting the moral blindness of greed conducted in secrecy.'
    },
    mythContext: {
      hi: 'पारंपरिक गरुड़ पुराण की सूची में अन्धकूप का उल्लेख उन व्यक्तियों के संदर्भ में मिलता है जो सामर्थ्य होते हुए भी दूसरों को अनदेखा कर कष्ट देते हैं या क्रूर आचरण करते हैं।',
      hinglish: 'Paramparik Garuda Puranam mein Andhakupam ka ullekh un logon ke sandarbh mein milta hai jo samarthya hote hue bhi dusron ko kasht dete hain.',
      en: 'In traditional Puranic lists, Andhakupa is associated with those who inflict suffering despite having the means to act justly.'
    },
    filmContext: {
      hi: 'फ़िल्म अपरिचित (2005) के संदर्भ और इस प्रदर्शनी की रचनात्मक व्याख्या में इसे रिश्वतखोरी, भ्रष्टाचार और सार्वजनिक धन के गबन के प्रतीक से जोड़ा गया है।',
      hinglish: 'Film Aparichit (2005) aur is website ki creative vyakhya mein ise rishwatkhori, bhrashtachar aur public fund ke gaban se joda gaya hai.',
      en: 'In the Anniyan-inspired framework of this tribute, it represents systemic bribery, corruption, and economic exploitation.'
    },
    sourceLayer: {
      hi: 'स्रोत स्तर: पारंपरिक नाम (गरुड़ पुराण) + आधुनिक आर्थिक व्यंग्य (वेबसाइट व्याख्या)',
      hinglish: 'Source Layer: Traditional Name (Garuda Puranam) + Modern Satirical Mapping',
      en: 'Source Layer: Traditional Puranic Name + Modern Tribute Mapping'
    }
  },
  {
    id: 'asipatravanam',
    num: '02',
    sanskrit: 'असिपत्रवनम्',
    name: { hi: 'असिपत्रवनम्', hinglish: 'Asipatravanam', en: 'Asipatravanam' },
    meaning: {
      hi: 'तलवार जैसे पत्तों का वन',
      hinglish: 'Talwar-Patton ka Van (Forest of Sword-Leaves)',
      en: 'The Forest of Sword-Bladed Leaves'
    },
    emblemSvg: '<svg viewBox="0 0 64 64" width="44" height="44" fill="none" stroke="#B89552" stroke-width="1.4"><path d="M32 8L40 32L32 56L24 32Z"/><line x1="32" y1="8" x2="32" y2="56"/><path d="M16 20L24 32L16 44M48 20L40 32L48 44" stroke="#991B1B"/></svg>',
    wrongdoing: {
      hi: 'विश्वासघात, झूठे वादे, धोखाधड़ी, पाखंड और कर्तव्य से विमुख होना',
      hinglish: 'Vishwasghat, jhoothe vaade, dhokhadhadi, pakhand aur bharosa todna',
      en: 'Betrayal, broken public or personal promises, deceit, hypocrisy, and breach of trust'
    },
    depiction: {
      hi: 'धारदार पत्तों वाले सघन वन का प्रतीक, जहाँ हर टूटा हुआ वचन और छल स्वयं अपने ही मार्ग में बाधा बन जाता है।',
      hinglish: 'Tez patton wale van ka prateek, jahan har toota vaada aur chhal khud ke hi raaste mein dhaar ban kar lauta hai.',
      en: 'Imagined as a thicket of razor-edged palm leaves, symbolising how deceit and broken obligations cut back upon their author.'
    },
    mythContext: {
      hi: 'पौराणिक परंपरा में असिपत्रवन का संबंध धर्म, कर्तव्य और मर्यादा का जानबूझकर त्याग करने तथा असत्य मार्ग अपनाने से बताया गया है।',
      hinglish: 'Pauranik parampara mein Asipatravanam ka sambandh kartavya aur maryada ka jaanbujhkar tyag karne se bataya gaya hai.',
      en: 'Traditional Puranic accounts link Asipatravana with deliberately abandoning one’s ethical duty and righteous conduct.'
    },
    filmContext: {
      hi: 'इस श्रद्धांजलि में यह विश्वासघात, चुनावी जुमलों, धोखाधड़ी और मानहानि जैसे आचरण का प्रतीकात्मक दण्ड है।',
      hinglish: 'Is tribute mein yeh vishwasghat, jhoothe chunaavi vaadon aur dhokhadhadi ka prateekatmak dand hai.',
      en: 'Within this tribute, it symbolises betrayal of trust, deceitful promises, and deliberate falsehood.'
    },
    sourceLayer: {
      hi: 'स्रोत स्तर: पारंपरिक नाम (गरुड़ पुराण) + आधुनिक नैतिक व्याख्या',
      hinglish: 'Source Layer: Traditional Name (Garuda Puranam) + Modern Ethical Mapping',
      en: 'Source Layer: Traditional Puranic Name + Modern Ethical Mapping'
    }
  },
  {
    id: 'kumbhipakam',
    num: '03',
    sanskrit: 'कुम्भीपाकम्',
    name: { hi: 'कुम्भीपाकम्', hinglish: 'Kumbhipakam', en: 'Kumbhipakam' },
    meaning: {
      hi: 'खौलते पात्र का दण्ड',
      hinglish: 'Khaulte Patra ka Dand (Boiling Cauldron)',
      en: 'The Boiling Cauldron'
    },
    emblemSvg: '<svg viewBox="0 0 64 64" width="44" height="44" fill="none" stroke="#B89552" stroke-width="1.4"><path d="M16 26H48L44 50H20Z"/><path d="M22 18C22 14 26 14 26 18M32 16C32 12 36 12 36 16M42 18C42 14 46 14 46 18" stroke="#991B1B"/></svg>',
    wrongdoing: {
      hi: 'खाद्य एवं औषधि मिलावट, नकली सामान, पशु क्रूरता और निर्दोष जीवन से खिलवाड़',
      hinglish: 'Khane-dawai mein milawat, nakli maal, pashu krurta aur masoom zindagi se khilwad',
      en: 'Food and medicine adulteration, counterfeit consumables, animal cruelty, and reckless endangerment of life'
    },
    depiction: {
      hi: 'उबलते कड़ाह का प्रसिद्ध पौराणिक प्रतीक—लाभ के लिए निर्दोष जीवों या उपभोक्ताओं को पीड़ा देने की तीव्र नैतिक निंदा।',
      hinglish: 'Ubalte patra ka prasiddh prateek—munafe ke liye nirdosh logon ya jeevon ko peeda dene ki sakht naitik ninda.',
      en: 'A well-known Puranic symbol of intense reckoning for inflicting cruelty or poison upon innocent beings for selfish gain.'
    },
    mythContext: {
      hi: 'गरुड़ पुराण और अन्य पुराणों में कुम्भीपाक का उल्लेख मुख्यतः निर्दोष प्राणियों के प्रति क्रूरता और हिंसा के संदर्भ में मिलता है।',
      hinglish: 'Garuda Puranam mein Kumbhipakam ka ullekh mukhyatah nirdosh praniyon ke prati krurta ke sandarbh mein milta hai.',
      en: 'Across Puranic texts, Kumbhipaka is classically linked to cruelty toward living creatures.'
    },
    filmContext: {
      hi: 'फ़िल्म अपरिचित (2005) में कुम्भीपाकम् सबसे चर्चित प्रतीकों में से एक रहा है, जहाँ इसे खाद्य मिलावट और स्वास्थ्य से खिलवाड़ के विरुद्ध दिखाया गया।',
      hinglish: 'Film Aparichit (2005) mein Kumbhipakam sabse charchit prateek raha hai, jahan ise milawat aur sehat se khilwad ke khilaaf dikhaya gaya.',
      en: 'Iconic in Aparichit / Anniyan (2005), where it was dramatised against food adulteration and reckless disregard for human life.'
    },
    sourceLayer: {
      hi: 'स्रोत स्तर: पारंपरिक नाम + फ़िल्म अपरिचित (2005) की प्रसिद्ध व्याख्या',
      hinglish: 'Source Layer: Traditional Name + Iconic Aparichit (2005) Motif',
      en: 'Source Layer: Traditional Puranic Name + Iconic Film Motif'
    }
  },
  {
    id: 'vaitarani',
    num: '04',
    sanskrit: 'वैतरणी',
    name: { hi: 'वैतरणी', hinglish: 'Vaitarani', en: 'Vaitarani' },
    meaning: {
      hi: 'दुर्गम और अशुद्ध नदी',
      hinglish: 'Durgam Nadi (The Perilous River)',
      en: 'The Perilous River of Reckoning'
    },
    emblemSvg: '<svg viewBox="0 0 64 64" width="44" height="44" fill="none" stroke="#B89552" stroke-width="1.4"><path d="M8 22C16 16 24 28 32 22C40 16 48 28 56 22"/><path d="M8 34C16 28 24 40 32 34C40 28 48 40 56 34" stroke="#991B1B"/><path d="M8 46C16 40 24 52 32 46C40 40 48 52 56 46"/></svg>',
    wrongdoing: {
      hi: 'पद का दुरुपयोग, प्रशासनिक लापरवाही, रिकॉर्ड हेराफेरी, पर्यावरण और सार्वजनिक संसाधनों की बर्बादी',
      hinglish: 'Power ka misuse, prashasanik laparwahi, record hera-pheri, paryavaran aur public sansadhan ki barbadi',
      en: 'Abuse of authority, civic negligence, record tampering, obstruction, and environmental or public resource destruction'
    },
    depiction: {
      hi: 'एक दुर्गम नदी जिसे पार करना अत्यंत कठिन है—उन लोगों का प्रतीक जो सत्ता में रहकर व्यवस्था और जनहित को दूषित करते हैं।',
      hinglish: 'Ek durgam nadi jise paar karna kathin hai—un logon ka prateek jo satta mein rehkar vyavastha aur janhit ko dooshit karte hain.',
      en: 'A treacherous river separating realms—symbolising the turmoil left behind by those who pollute public trust, institutions, or nature.'
    },
    mythContext: {
      hi: 'गरुड़ पुराण में वैतरणी नदी का विशेष स्थान है; परंपरा में इसे सत्ता के दुरुपयोग, अधर्म और दायित्वहीन शासन के परिणाम से जोड़ा गया है।',
      hinglish: 'Garuda Puranam mein Vaitarani nadi ka vishesh sthan hai; parampara mein ise satta ke durupayog aur dayitvaheen shasan se joda gaya hai.',
      en: 'Prominent in Garuda Puranam, Vaitarani is traditionally associated with rulers or officials who abuse power and neglect dharma.'
    },
    filmContext: {
      hi: 'इस प्रदर्शनी में यह प्रशासनिक भ्रष्टाचार, फाइल दबाने, टूटी नागरिक सुविधाओं और पर्यावरण क्षति के प्रतीक के रूप में उपयोग होता है।',
      hinglish: 'Is exhibition mein yeh prashasanik laparwahi, file dabane, tooti sadkon aur paryavaran nuksan ka prateek hai.',
      en: 'Mapped in this archive to institutional misconduct, civic neglect, cover-ups, and environmental harm.'
    },
    sourceLayer: {
      hi: 'स्रोत स्तर: पारंपरिक गरुड़ पुराण प्रतीक + नागरिक/प्रशासनिक व्याख्या',
      hinglish: 'Source Layer: Traditional Garuda Puranam Motif + Civic Interpretation',
      en: 'Source Layer: Traditional Garuda Puranam Motif + Civic Interpretation'
    }
  },
  {
    id: 'krimibhojanam',
    num: '05',
    sanskrit: 'कृमिभोजनम्',
    name: { hi: 'कृमिभोजनम्', hinglish: 'Krimibhojanam', en: 'Krimibhojanam' },
    meaning: {
      hi: 'कृमियों का आहार बनना',
      hinglish: 'Keedon ka Bhojan (Realm of Gnawing Consumption)',
      en: 'The Realm of Gnawing Regret'
    },
    emblemSvg: '<svg viewBox="0 0 64 64" width="44" height="44" fill="none" stroke="#B89552" stroke-width="1.4"><rect x="14" y="14" width="36" height="36"/><path d="M22 24C28 20 36 28 42 24M22 34C28 30 36 38 42 34M22 44C28 40 36 48 42 44" stroke="#991B1B"/></svg>',
    wrongdoing: {
      hi: 'कमज़ोरों का शोषण, मजदूरी मारना, जातिगत भेदभाव, छुआछूत और धार्मिक शोषण',
      hinglish: 'Kamzoron ka shoshan, majdoori maarna, jatigat bhedbhav, chhuachhoot aur dharmik shoshan',
      en: 'Exploitation of the vulnerable, wage theft, caste discrimination, untouchability, forced labour, and religious fraud'
    },
    depiction: {
      hi: 'स्वार्थ और परजीवी शोषण का प्रतीकात्मक दर्पण—जो दूसरों के श्रम और सम्मान को खाकर पलते हैं।',
      hinglish: 'Swarth aur shoshan ka prateekatmak darpan—jo dusron ke shram, haq aur sammaan ko khakar palte hain.',
      en: 'A stark metaphor for parasitic selfishness—turning the indignity inflicted on the vulnerable back upon the exploiter.'
    },
    mythContext: {
      hi: 'पौराणिक परंपरा में कृमिभोजन का उल्लेख अत्यंत स्वार्थी आचरण और दूसरों के हिस्से को हड़पने वाले व्यवहार से जुड़ा है।',
      hinglish: 'Pauranik parampara mein Krimibhojanam ka ullekh atyant swarthi aacharan aur dusron ka hissa hadapne se juda hai.',
      en: 'Traditional Puranic accounts link Krimibhojana to extreme selfishness and consuming without sharing or regard for others.'
    },
    filmContext: {
      hi: 'फ़िल्म अपरिचित में इसका प्रतीकात्मक उल्लेख आया था; इस साइट पर यह सामाजिक शोषण, भेदभाव और श्रम अधिकारों के हनन को दर्शाता है।',
      hinglish: 'Film Aparichit mein iska prateekatmak ullekh aaya tha; is site par yeh samajik shoshan, bhedbhav aur mazdoori maarne ko darshata hai.',
      en: 'Referenced in Aparichit; mapped here to social injustice, caste discrimination, bonded labour, and exploitation of the weak.'
    },
    sourceLayer: {
      hi: 'स्रोत स्तर: पारंपरिक नाम + फ़िल्म संदर्भ + सामाजिक न्याय व्याख्या',
      hinglish: 'Source Layer: Traditional Name + Film Reference + Social Justice Mapping',
      en: 'Source Layer: Traditional Name + Film Reference + Social Justice Mapping'
    }
  },
  {
    id: 'rauravam',
    num: '06',
    sanskrit: 'रौरवम्',
    name: { hi: 'रौरवम्', hinglish: 'Rauravam', en: 'Rauravam' },
    meaning: {
      hi: 'भयावह आर्तनाद का लोक',
      hinglish: 'Bhayavah Aartanaad ka Lok (Realm of Grievous Torment)',
      en: 'The Realm of Grievous Torment'
    },
    emblemSvg: '<svg viewBox="0 0 64 64" width="44" height="44" fill="none" stroke="#B89552" stroke-width="1.4"><polygon points="32,10 54,50 10,50"/><polygon points="32,22 44,44 20,44" stroke="#991B1B"/></svg>',
    wrongdoing: {
      hi: 'शारीरिक हिंसा, मारपीट, धमकी, उत्पीड़न, जबरदस्ती और मानसिक प्रताड़ना',
      hinglish: 'Sharirik hinsa, marpeet, dhamki, utpeedan, zabardasti aur mansik pratadna',
      en: 'Physical assault, violence, death threats, intimidation, coercion, and severe harassment'
    },
    depiction: {
      hi: 'दूसरों को भय और पीड़ा में डालने वालों के लिए स्वयं के कर्मों की गूँज का प्रतीकात्मक लोक।',
      hinglish: 'Dusron ko darr aur peeda mein dalne walon ke liye khud ke karmon ki goonj ka prateekatmak lok.',
      en: 'A symbolic realm where those who terrorise or injure others confront the echo of the distress they caused.'
    },
    mythContext: {
      hi: 'पुराणों में रौरव को उन व्यक्तियों के संदर्भ में वर्णित किया गया है जो हिंसा, उत्पीड़न या दूसरों की संपत्ति-जीवन को क्षति पहुँचाकर अपने स्वार्थ साधते हैं।',
      hinglish: 'Puranon mein Rauravam ko un logon ke liye bataya gaya hai jo hinsa ya utpeedan se dusron ko nuksan pahunchate hain.',
      en: 'Puranic tradition associates Raurava with those who harm others violently or cause severe anguish for selfish ends.'
    },
    filmContext: {
      hi: 'इस अभिलेखागार में यह शारीरिक हिंसा, दबंगई, धमकी और गंभीर मानसिक उत्पीड़न की श्रेणी से जुड़ा है।',
      hinglish: 'Is archive mein yeh marpeet, dabangai, dhamki aur gambhir mansik utpeedan ki shreni se juda hai.',
      en: 'Mapped in this archive to physical violence, intimidation, coercion, and grave harassment.'
    },
    sourceLayer: {
      hi: 'स्रोत स्तर: पारंपरिक गरुड़ पुराण नाम + वेबसाइट वर्गीकरण',
      hinglish: 'Source Layer: Traditional Garuda Puranam Name + Archive Mapping',
      en: 'Source Layer: Traditional Garuda Puranam Name + Archive Mapping'
    }
  },
  {
    id: 'tamisram',
    num: '07',
    sanskrit: 'तामिस्रम्',
    name: { hi: 'तामिस्रम्', hinglish: 'Tamisram', en: 'Tamisram' },
    meaning: {
      hi: 'घोर तिमिर (गहन अंधकार)',
      hinglish: 'Ghor Timir (Realm of Dense Darkness)',
      en: 'The Realm of Dense Darkness'
    },
    emblemSvg: '<svg viewBox="0 0 64 64" width="44" height="44" fill="none" stroke="#B89552" stroke-width="1.4"><rect x="12" y="12" width="40" height="40"/><line x1="12" y1="12" x2="52" y2="52" stroke="#991B1B"/><line x1="52" y1="12" x2="12" y2="52" stroke="#991B1B"/></svg>',
    wrongdoing: {
      hi: 'चोरी, जमीन-संपत्ति हड़पना, जालसाजी और अधिकार छीनना',
      hinglish: 'Chori, zameen-sampatti hadapna, jalsazi aur haq cheenna',
      en: 'Theft, illegal land grabbing, forgery, and seizing what rightfully belongs to another'
    },
    depiction: {
      hi: 'घोर अंधकार का प्रतीक—जहाँ दूसरों की मेहनत और संपत्ति छीनने वाला व्यक्ति स्वयं अपने विवेक की रोशनी खो बैठता है।',
      hinglish: 'Ghor andhkar ka prateek—jahan dusron ki mehnat aur sampatti cheenne wala khud apni vivek ki roshni kho baithta hai.',
      en: 'A symbol of moral obscurity—reflecting the loss of conscience in taking what belongs to another.'
    },
    mythContext: {
      hi: 'पारंपरिक गरुड़ पुराण में तामिस्र नरक का सीधा संबंध चोरी और दूसरों के धन अथवा संपत्ति को अनुचित रूप से हड़पने से बताया गया है।',
      hinglish: 'Paramparik Garuda Puranam mein Tamisram ka seedha sambandh chori aur dusron ki sampatti hadapne se bataya gaya hai.',
      en: 'Traditional Garuda Puranam directly associates Tamisra with theft and seizing another person’s wealth or property.'
    },
    filmContext: {
      hi: 'इस वेबसाइट में इसे जमीन कब्ज़ा, चोरी, साइबर ठगी और फर्जी दस्तावेज़ों से संपत्ति हड़पने के संदर्भ में जोड़ा गया है।',
      hinglish: 'Is website mein ise zameen kabza, chori, cyber fraud aur farzi kagaz se sampatti hadapne se joda gaya hai.',
      en: 'Mapped here to property grabbing, theft, forgery, and unlawful seizure of assets.'
    },
    sourceLayer: {
      hi: 'स्रोत स्तर: पारंपरिक गरुड़ पुराण विवरण + आधुनिक संपत्ति अपराध व्याख्या',
      hinglish: 'Source Layer: Traditional Garuda Puranam Account + Modern Property Mapping',
      en: 'Source Layer: Traditional Garuda Puranam Account + Modern Property Mapping'
    }
  }
];

export function getNarakaById(id) {
  return SEVEN_NARAKAS.find((n) => n.id === id) || null;
}

/**
 * Maps classification + context to an appropriate Naraka, or returns null (no forced punishment)
 * when the input is non-offense, negated, or too ambiguous.
 */
export function mapToNaraka(classification, context) {
  if (classification.primaryCategory === 'non_offense') {
    return { naraka: null, status: 'non_punitive', confidence: 'high' };
  }
  if (classification.primaryCategory === 'uncertain') {
    return { naraka: null, status: 'insufficient_context', confidence: 'low' };
  }
  if (context.hasNegation) {
    return { naraka: null, status: 'negated_claim', confidence: 'low' };
  }

  const sub = classification.primarySub;
  const cat = classification.primaryCategory;

  // Sub-category precision routing first
  if (['adulteration', 'animal_cruelty'].includes(sub)) {
    return { naraka: getNarakaById('kumbhipakam'), status: 'mapped', confidence: classification.confidence };
  }
  if (['theft', 'misappropriation', 'forgery'].includes(sub)) {
    return { naraka: getNarakaById('tamisram'), status: 'mapped', confidence: classification.confidence };
  }
  if (['wage_theft', 'caste_discrimination', 'untouchability', 'social_exclusion', 'forced_labour', 'exploitation', 'religious_exploitation'].includes(sub)) {
    return { naraka: getNarakaById('krimibhojanam'), status: 'mapped', confidence: classification.confidence };
  }
  if (['assault', 'violence', 'threats', 'intimidation', 'harassment', 'coercion', 'cruelty', 'emotional_abuse'].includes(sub)) {
    return { naraka: getNarakaById('rauravam'), status: 'mapped', confidence: classification.confidence };
  }
  if (['bribery', 'corruption', 'embezzlement', 'extortion', 'money_laundering', 'fraud'].includes(sub)) {
    return { naraka: getNarakaById('andhakupam'), status: 'mapped', confidence: classification.confidence };
  }
  if (['abuse_of_authority', 'record_manipulation', 'suppression', 'obstruction', 'negligence', 'nepotism', 'favouritism', 'environmental', 'public_resource'].includes(sub)) {
    return { naraka: getNarakaById('vaitarani'), status: 'mapped', confidence: classification.confidence };
  }
  if (['betrayal', 'deceit', 'hypocrisy', 'defamation', 'arrogance', 'selfishness', 'greed', 'framing'].includes(sub)) {
    return { naraka: getNarakaById('asipatravanam'), status: 'mapped', confidence: classification.confidence };
  }

  // Category fallback
  const catFallback = {
    economic: 'andhakupam',
    social: 'krimibhojanam',
    harm: 'rauravam',
    administrative: 'vaitarani',
    ethical: 'asipatravanam',
    other: 'vaitarani'
  };
  const naraka = getNarakaById(catFallback[cat]);
  return { naraka, status: naraka ? 'mapped' : 'insufficient_context', confidence: classification.confidence };
}
