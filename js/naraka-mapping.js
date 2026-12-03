/**
 * naraka-mapping.js
 * Seven Narakas exhibition & mapping data in clear, natural Hindi, Hinglish, and English.
 * Maintains an in-universe judicial tone without movie-wiki exposition.
 */

export const SEVEN_NARAKAS = [
  {
    id: 'andhakupam',
    num: '01',
    sanskrit: 'अन्धकूपम्',
    name: { hi: 'अन्धकूपम्', hinglish: 'Andhakupam', en: 'Andhakupam' },
    meaning: {
      hi: 'अँधेरा कुआँ',
      hinglish: 'Andhere ka Kuan',
      en: 'The Well of Darkness'
    },
    emblemSvg: '<svg viewBox="0 0 64 64" width="44" height="44" fill="none" stroke="#B89552" stroke-width="1.4"><circle cx="32" cy="32" r="22"/><circle cx="32" cy="32" r="13" stroke-dasharray="3 3"/><circle cx="32" cy="32" r="4" fill="#991B1B" stroke="none"/></svg>',
    wrongdoing: {
      hi: 'रिश्वतखोरी, घोटाला, गबन, अवैध वसूली और जनता का पैसा खाना',
      hinglish: 'Rishwatkhori, ghotala, gaban, avaidh vasooli aur janta ka paisa khana',
      en: 'Bribery, scams, embezzlement, extortion, and looting public funds'
    },
    depiction: {
      hi: 'एक गहरे अँधेरे कुएँ में गिरने का दण्ड, जहाँ छिपाकर की गई बेईमानी और लालच का हिसाब होता है।',
      hinglish: 'Ek gehre andhere kuan mein girne ka dand, jahan chhupakar ki gayi beimaani aur lalach ka hisab hota hai.',
      en: 'Descent into a lightless well, reflecting the moral blindness of greed conducted in secrecy.'
    },
    mythContext: {
      hi: 'गरुड़ पुराण में अन्धकूप उन लोगों के लिए बताया गया है जो ताकत और पद होने के बावजूद दूसरों को जानबूझकर कष्ट देते हैं।',
      hinglish: 'Garuda Puranam mein Andhakupam un logon ke liye bataya gaya hai jo taqat aur pad hone ke bawajood dusron ko jaanbujhkar kasht dete hain.',
      en: 'In Garuda Puranam, Andhakupa is associated with those who hold power yet deliberately inflict suffering on others.'
    },
    filmContext: {
      hi: 'जो लोग कुर्सी या ताकत के दम पर रिश्वत लेते हैं और गरीबों या जनता के हिस्से का धन निगल जाते हैं, उन पर यह दण्ड लागू होता है।',
      hinglish: 'Jo log kursi ya taqat ke dum par rishwat lete hain aur gareebon ya janta ke hisse ka dhan nigal jaate hain, un par yeh dand laagu hota hai.',
      en: 'Applied to those who abuse office to demand bribes or swallow funds meant for the public.'
    },
    sourceLayer: {
      hi: 'दण्ड श्रेणी • आर्थिक भ्रष्टाचार एवं रिश्वतखोरी',
      hinglish: 'Dand Shreni • Aarthik Bhrashtachar aur Rishwatkhori',
      en: 'Classification • Economic Corruption & Bribery'
    }
  },
  {
    id: 'asipatravanam',
    num: '02',
    sanskrit: 'असिपत्रवनम्',
    name: { hi: 'असिपत्रवनम्', hinglish: 'Asipatravanam', en: 'Asipatravanam' },
    meaning: {
      hi: 'तलवार जैसे धारदार पत्तों का जंगल',
      hinglish: 'Talwar-Patton ka Jungle',
      en: 'The Forest of Sword-Bladed Leaves'
    },
    emblemSvg: '<svg viewBox="0 0 64 64" width="44" height="44" fill="none" stroke="#B89552" stroke-width="1.4"><path d="M32 8L40 32L32 56L24 32Z"/><line x1="32" y1="8" x2="32" y2="56"/><path d="M16 20L24 32L16 44M48 20L40 32L48 44" stroke="#991B1B"/></svg>',
    wrongdoing: {
      hi: 'विश्वासघात, झूठे वादे, धोखा, पाखंड और पीठ में छुरा घोंपना',
      hinglish: 'Vishwasghat, jhoothe vaade, dhokha, pakhand aur peeth mein chura ghonpna',
      en: 'Betrayal, false promises, deceit, hypocrisy, and breach of trust'
    },
    depiction: {
      hi: 'धारदार पत्तों वाले घने जंगल का दण्ड, जहाँ हर टूटा हुआ वादा और झूठ तलवार की धार बनकर लौटता है।',
      hinglish: 'Dhaardar patton wale ghane jungle ka dand, jahan har toota hua vaada aur jhooth talwar ki dhaar bankar lauta hai.',
      en: 'A dense forest of razor-edged leaves where every broken promise and lie cuts back upon its maker.'
    },
    mythContext: {
      hi: 'गरुड़ पुराण के अनुसार जो व्यक्ति अपने कर्तव्य और सच्चाई का रास्ता जानबूझकर छोड़कर छल करता है, उसे असिपत्रवन भोगना पड़ता है।',
      hinglish: 'Garuda Puranam ke anusaar jo vyakti apne kartavya aur sachhai ka raasta jaanbujhkar chhodkar chhal karta hai, use Asipatravanam bhogna padta hai.',
      en: 'According to Garuda Puranam, those who deliberately abandon duty and truthfulness for deceit face Asipatravana.'
    },
    filmContext: {
      hi: 'चुनाव या निजी जीवन में झूठे वादे करने वालों, भरोसा तोड़ने वालों और किसी को झूठे इल्ज़ाम में फँसाने वालों के लिए यह विधान है।',
      hinglish: 'Chunav ya niji jeevan mein jhoothe vaade karne walon, bharosa todne walon aur kisi ko jhoothe ilzaam mein fasane walon ke liye yeh vidhan hai.',
      en: 'Prescribed for broken public or personal promises, treachery, and framing the innocent.'
    },
    sourceLayer: {
      hi: 'दण्ड श्रेणी • विश्वासघात एवं झूठे वादे',
      hinglish: 'Dand Shreni • Vishwasghat aur Jhoothe Vaade',
      en: 'Classification • Betrayal & False Promises'
    }
  },
  {
    id: 'kumbhipakam',
    num: '03',
    sanskrit: 'कुम्भीपाकम्',
    name: { hi: 'कुम्भीपाकम्', hinglish: 'Kumbhipakam', en: 'Kumbhipakam' },
    meaning: {
      hi: 'खौलते तेल का कड़ाह',
      hinglish: 'Khaulte Tel ka Kadah',
      en: 'The Boiling Cauldron'
    },
    emblemSvg: '<svg viewBox="0 0 64 64" width="44" height="44" fill="none" stroke="#B89552" stroke-width="1.4"><path d="M16 26H48L44 50H20Z"/><path d="M22 18C22 14 26 14 26 18M32 16C32 12 36 12 36 16M42 18C42 14 46 14 46 18" stroke="#991B1B"/></svg>',
    wrongdoing: {
      hi: 'खाने-पीने और दवाइयों में मिलावट, नकली सामान बेचना और बेजुबान पशुओं पर क्रूरता',
      hinglish: 'Khane-peene aur dawaiyon mein milawat, nakli samaan bechna aur pashuon par krurta',
      en: 'Food and medicine adulteration, counterfeit goods, and cruelty toward animals'
    },
    depiction: {
      hi: 'खौलते हुए पात्र का कठोर दण्ड—थोड़े से मुनाफे के लिए मासूम लोगों की सेहत और जान से खिलवाड़ करने की सज़ा।',
      hinglish: 'Khaulte hue patra ka kathor dand—thode se munafe ke liye masoom logon ki sehat aur jaan se khilwad karne ki saza.',
      en: 'The severe reckoning of the boiling cauldron for endangering innocent lives for petty profit.'
    },
    mythContext: {
      hi: 'गरुड़ पुराण में निर्दोष प्राणियों को पीड़ा पहुँचाने और क्रूरता करने वालों के लिए कुम्भीपाक नरक का वर्णन मिलता है।',
      hinglish: 'Garuda Puranam mein nirdosh praniyon ko peeda pahunchane aur krurta karne walon ke liye Kumbhipakam narak ka varnan milta hai.',
      en: 'Garuda Puranam prescribes Kumbhipaka for those who inflict cruelty upon innocent living beings.'
    },
    filmContext: {
      hi: 'नकली दवा, जहरीला या मिलावटी खाना बेचने वालों और बेजुबान जानवरों को सताने वालों को इस श्रेणी में रखा जाता है।',
      hinglish: 'Nakli dawa, zehreela ya milawati khana bechne walon aur bezubaan janwaron ko satane walon ko is shreni mein rakha jata hai.',
      en: 'Enforced against adulterators of food and medicine and those guilty of animal cruelty.'
    },
    sourceLayer: {
      hi: 'दण्ड श्रेणी • मिलावट एवं जीवन से खिलवाड़',
      hinglish: 'Dand Shreni • Milawat aur Jeevan se Khilwad',
      en: 'Classification • Adulteration & Endangerment of Life'
    }
  },
  {
    id: 'vaitarani',
    num: '04',
    sanskrit: 'वैतरणी',
    name: { hi: 'वैतरणी', hinglish: 'Vaitarani', en: 'Vaitarani' },
    meaning: {
      hi: 'अशुद्ध और भयानक नदी',
      hinglish: 'Bhayanak aur Ashuddh Nadi',
      en: 'The Perilous River'
    },
    emblemSvg: '<svg viewBox="0 0 64 64" width="44" height="44" fill="none" stroke="#B89552" stroke-width="1.4"><path d="M8 22C16 16 24 28 32 22C40 16 48 28 56 22"/><path d="M8 34C16 28 24 40 32 34C40 28 48 40 56 34" stroke="#991B1B"/><path d="M8 46C16 40 24 52 32 46C40 40 48 52 56 46"/></svg>',
    wrongdoing: {
      hi: 'पद का गलत इस्तेमाल, सरकारी काम में लापरवाही, सबूत मिटाना और प्रकृति को नुकसान पहुँचाना',
      hinglish: 'Pad ka galat istemal, sarkari kaam mein laparwahi, saboot mitana aur prakriti ko nuksan pahunchana',
      en: 'Abuse of authority, civic negligence, destroying evidence, and environmental harm'
    },
    depiction: {
      hi: 'एक ऐसी भयानक नदी जिसे पार करना असंभव है—उन लोगों के लिए जो अपनी जिम्मेदारी छोड़कर व्यवस्था और प्रकृति को गंदा करते हैं।',
      hinglish: 'Ek aisi bhayanak nadi jise paar karna asambhav hai—un logon ke liye jo apni zimmedari chhodkar vyavastha aur prakriti ko ganda karte hain.',
      en: 'An impassable river of turmoil for those who corrupt public institutions or pollute nature.'
    },
    mythContext: {
      hi: 'गरुड़ पुराण में वैतरणी नदी का विशेष उल्लेख है; सत्ता में रहकर धर्म और कर्तव्य का पालन न करने वालों को इसका सामना करना पड़ता है।',
      hinglish: 'Garuda Puranam mein Vaitarani nadi ka vishesh ullekh hai; satta mein rehkar dharma aur kartavya ka paalan na karne walon ko iska saamna karna padta hai.',
      en: 'Prominent in Garuda Puranam, Vaitarani awaits those in authority who betray their public duty.'
    },
    filmContext: {
      hi: 'फाइल अटकाने, रिकॉर्ड बदलने, टूटी सड़कों-अस्पतालों की लापरवाही और नदियों-जंगलों को बर्बाद करने पर यह दण्ड तय होता है।',
      hinglish: 'File atkane, record badalne, tooti sadkon-aspatalon ki laparwahi aur nadiyon-jangalon ko barbad karne par yeh dand tay hota hai.',
      en: 'Applied to administrative obstruction, record tampering, civic neglect, and environmental destruction.'
    },
    sourceLayer: {
      hi: 'दण्ड श्रेणी • पद का दुरुपयोग एवं लापरवाही',
      hinglish: 'Dand Shreni • Pad ka Durupayog aur Laparwahi',
      en: 'Classification • Abuse of Power & Civic Neglect'
    }
  },
  {
    id: 'krimibhojanam',
    num: '05',
    sanskrit: 'कृमिभोजनम्',
    name: { hi: 'कृमिभोजनम्', hinglish: 'Krimibhojanam', en: 'Krimibhojanam' },
    meaning: {
      hi: 'कीड़ों का भोजन बनना',
      hinglish: 'Keedon ka Bhojan',
      en: 'The Realm of Gnawing Regret'
    },
    emblemSvg: '<svg viewBox="0 0 64 64" width="44" height="44" fill="none" stroke="#B89552" stroke-width="1.4"><rect x="14" y="14" width="36" height="36"/><path d="M22 24C28 20 36 28 42 24M22 34C28 30 36 38 42 34M22 44C28 40 36 48 42 44" stroke="#991B1B"/></svg>',
    wrongdoing: {
      hi: 'गरीबों और मजदूरों का हक मारना, मजदूरी रोकना, जातिगत भेदभाव, छुआछूत और धर्म के नाम पर ठगी',
      hinglish: 'Gareebon aur majdooron ka haq maarna, majdoori rokna, jatigat bhedbhav, chhuachhoot aur dharam ke naam par thagi',
      en: 'Exploiting workers, wage theft, caste discrimination, untouchability, and religious fraud'
    },
    depiction: {
      hi: 'स्वार्थ और शोषण का दण्ड—जो दूसरों के पसीने की कमाई और सम्मान को खाकर अपना पेट भरते हैं।',
      hinglish: 'Swarth aur shoshan ka dand—jo dusron ke paseene ki kamai aur sammaan ko khakar apna pet bharte hain.',
      en: 'The reckoning for parasitic selfishness—consuming the labour and dignity of the vulnerable.'
    },
    mythContext: {
      hi: 'गरुड़ पुराण में कहा गया है कि जो व्यक्ति केवल अपने स्वार्थ के लिए दूसरों का हिस्सा छीनता है, वह कृमिभोजन में जाता है।',
      hinglish: 'Garuda Puranam mein kaha gaya hai ki jo vyakti keval apne swarth ke liye dusron ka hissa cheenta hai, woh Krimibhojanam mein jata hai.',
      en: 'Garuda Puranam states that those who selfishly devour the rightful share of others enter Krimibhojana.'
    },
    filmContext: {
      hi: 'मेहनतकश मजदूरों की पगार रोकने, जाति या वर्ग के आधार पर अपमान करने और आस्था के नाम पर लूटने वालों को यह सज़ा मिलती है।',
      hinglish: 'Mehnatkash majdooron ki pagar rokne, jaati ya varg ke aadhar par apmaan karne aur aastha ke naam par lootne walon ko yeh saza milti hai.',
      en: 'Enforced against wage theft, caste oppression, bonded labour, and exploitation in the name of faith.'
    },
    sourceLayer: {
      hi: 'दण्ड श्रेणी • शोषण, भेदभाव एवं मजदूरी हनन',
      hinglish: 'Dand Shreni • Shoshan, Bhedbhav aur Majdoori Hanan',
      en: 'Classification • Exploitation & Social Discrimination'
    }
  },
  {
    id: 'rauravam',
    num: '06',
    sanskrit: 'रौरवम्',
    name: { hi: 'रौरवम्', hinglish: 'Rauravam', en: 'Rauravam' },
    meaning: {
      hi: 'भयानक चीख-पुकार का लोक',
      hinglish: 'Bhayanak Cheekh-Pukar ka Lok',
      en: 'The Realm of Grievous Torment'
    },
    emblemSvg: '<svg viewBox="0 0 64 64" width="44" height="44" fill="none" stroke="#B89552" stroke-width="1.4"><polygon points="32,10 54,50 10,50"/><polygon points="32,22 44,44 20,44" stroke="#991B1B"/></svg>',
    wrongdoing: {
      hi: 'मारपीट, हिंसा, जान से मारने की धमकी, दबंगई और मानसिक प्रताड़ना',
      hinglish: 'Marpeet, hinsa, jaan se marne ki dhamki, dabangai aur mansik pratadna',
      en: 'Physical assault, violence, death threats, bullying, and severe harassment'
    },
    depiction: {
      hi: 'दूसरों को डराने और पीड़ा देने वालों के लिए वह लोक, जहाँ उन्हें अपने ही अत्याचार की गूँज झेलनी पड़ती है।',
      hinglish: 'Dusron ko darane aur peeda dene walon ke liye woh lok, jahan unhein apne hi atyachar ki goonj jhelni padti hai.',
      en: 'A realm where those who terrorise or injure others confront the echo of the pain they inflicted.'
    },
    mythContext: {
      hi: 'गरुड़ पुराण के अनुसार हिंसा और उत्पीड़न से दूसरों को रुलाने वाले व्यक्ति को रौरव नरक में दण्ड मिलता है।',
      hinglish: 'Garuda Puranam ke anusaar hinsa aur utpeedan se dusron ko rulane wale vyakti ko Rauravam narak mein dand milta hai.',
      en: 'According to Garuda Puranam, those who torment and injure others suffer in Raurava.'
    },
    filmContext: {
      hi: 'कमजोर पर हाथ उठाने, धमकाकर चुप कराने, दबंगई दिखाने और लगातार मानसिक उत्पीड़न करने वालों पर यह दण्ड लागू होता है।',
      hinglish: 'Kamzor par haath uthane, dhamkakar chup karane, dabangai dikhane aur lagatar mansik utpeedan karne walon par yeh dand laagu hota hai.',
      en: 'Applied to physical violence, intimidation, coercion, and persistent harassment.'
    },
    sourceLayer: {
      hi: 'दण्ड श्रेणी • हिंसा, धमकी एवं उत्पीड़न',
      hinglish: 'Dand Shreni • Hinsa, Dhamki aur Utpeedan',
      en: 'Classification • Violence, Threats & Harassment'
    }
  },
  {
    id: 'tamisram',
    num: '07',
    sanskrit: 'तामिस्रम्',
    name: { hi: 'तामिस्रम्', hinglish: 'Tamisram', en: 'Tamisram' },
    meaning: {
      hi: 'घना अँधेरा',
      hinglish: 'Ghana Andhera',
      en: 'The Realm of Dense Darkness'
    },
    emblemSvg: '<svg viewBox="0 0 64 64" width="44" height="44" fill="none" stroke="#B89552" stroke-width="1.4"><rect x="12" y="12" width="40" height="40"/><line x1="12" y1="12" x2="52" y2="52" stroke="#991B1B"/><line x1="52" y1="12" x2="12" y2="52" stroke="#991B1B"/></svg>',
    wrongdoing: {
      hi: 'चोरी, जमीन या मकान पर कब्ज़ा, नकली कागज़ बनाना और दूसरों की संपत्ति हड़पना',
      hinglish: 'Chori, zameen ya makaan par kabza, nakli kagaz banana aur dusron ki sampatti hadapna',
      en: 'Theft, land grabbing, forgery, and seizing another person’s property'
    },
    depiction: {
      hi: 'गहरे अँधेरे का दण्ड—जहाँ दूसरों की संपत्ति और मेहनत की कमाई हड़पने वाला अपनी ही अंतरात्मा की रोशनी खो बैठता है।',
      hinglish: 'Gehre andhere ka dand—jahan dusron ki sampatti aur mehnat ki kamai hadapne wala apni hi antaratma ki roshni kho baithta hai.',
      en: 'A realm of dense darkness reflecting the loss of conscience in stealing what belongs to another.'
    },
    mythContext: {
      hi: 'गरुड़ पुराण में तामिस्र नरक का सीधा संबंध चोरी करने और दूसरों के धन या जमीन को हड़पने से बताया गया है।',
      hinglish: 'Garuda Puranam mein Tamisram narak ka seedha sambandh chori karne aur dusron ke dhan ya zameen ko hadapne se bataya gaya hai.',
      en: 'Garuda Puranam directly links Tamisra to theft and unlawfully seizing another person’s wealth or land.'
    },
    filmContext: {
      hi: 'जमीन दबाने, जाली रजिस्ट्री बनाने, चोरी करने और ऑनलाइन या ऑफलाइन ठगी से संपत्ति हड़पने पर यह दण्ड निर्धारित होता है।',
      hinglish: 'Zameen dabane, jaali registry banane, chori karne aur online ya offline thagi se sampatti hadapne par yeh dand nirdharit hota hai.',
      en: 'Prescribed for illegal encroachment, forged property papers, theft, and asset seizure.'
    },
    sourceLayer: {
      hi: 'दण्ड श्रेणी • चोरी, कब्ज़ा एवं जालसाजी',
      hinglish: 'Dand Shreni • Chori, Kabza aur Jalsazi',
      en: 'Classification • Theft, Land Grabbing & Forgery'
    }
  }
];

export function getNarakaById(id) {
  return SEVEN_NARAKAS.find((n) => n.id === id) || null;
}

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
