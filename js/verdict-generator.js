/**
 * verdict-generator.js
 * Language-native, context-aware Verdict Generator for:
 *   - 'hi' (Natural Devanagari Hindi)
 *   - 'hinglish' (Natural Roman Hindi)
 *   - 'en' (Natural English)
 *
 * Generates 7 structured, complaint-specific sections:
 *   1. Case introduction
 *   2. Interpretation of the complaint
 *   3. Identification of primary & secondary wrongdoing
 *   4. Explanation of consequences
 *   5. Mythological or moral reflection
 *   6. Contextually appropriate Naraka or symbolic determination
 *   7. Final judgment
 */

import { CATEGORY_LABELS, SUBCATEGORY_LABELS } from './wrongdoing-classifier.js';

const AFFECTED_LABELS = {
  poor_workers: { hi: 'श्रमिकों एवं आर्थिक रूप से कमजोर वर्ग', hinglish: 'majdooron aur kamzor varg', en: 'workers and economically vulnerable people' },
  public_citizens: { hi: 'आम नागरिकों एवं जनसमुदाय', hinglish: 'aam janta aur nagrikon', en: 'citizens and the wider public' },
  students_patients: { hi: 'विद्यार्थियों अथवा मरीजों', hinglish: 'students ya mareezon', en: 'students or patients' },
  self_family: { hi: 'शिकायतकर्ता एवं उनके परिवार', hinglish: 'shikayatkarta aur unke parivar', en: 'the complainant and their family' },
  women_marginalized: { hi: 'महिलाओं अथवा वंचित समुदाय', hinglish: 'mahilaon ya vanchit samuday', en: 'women or marginalized community members' }
};

const RESOURCE_LABELS = {
  public_funds: { hi: 'सार्वजनिक कोष एवं सरकारी धन', hinglish: 'sarkari fund aur public ke paise', en: 'public funds and taxpayer resources' },
  wages_salary: { hi: 'मेहनत की मजदूरी एवं वेतन', hinglish: 'mehnat ki majdoori aur salary', en: 'earned wages and livelihood' },
  land_property: { hi: 'जमीन एवं निजी संपत्ति', hinglish: 'zameen aur sampatti', en: 'land and property' },
  food_medicine: { hi: 'भोजन, जल अथवा आवश्यक औषधि', hinglish: 'khana, paani ya zaroori dawai', en: 'food, water, or essential medicine' },
  records_evidence: { hi: 'आधिकारिक दस्तावेज़ एवं साक्ष्य', hinglish: 'official kagaz aur saboot', en: 'official records and evidence' },
  rights_dignity: { hi: 'व्यक्तिगत अधिकार, सम्मान और विश्वास', hinglish: 'haq, izzat aur bharosa', en: 'rights, dignity, and trust' },
  money_general: { hi: 'धन एवं आर्थिक लेन-देन', hinglish: 'paise aur aarthik len-den', en: 'money and financial dealings' }
};

const CONFIDENCE_LABELS = {
  high: { hi: 'स्पष्ट संदर्भ', hinglish: 'Spasht Context', en: 'Clear Context' },
  medium: { hi: 'मध्यम स्पष्टता', hinglish: 'Madhyam Spashtata', en: 'Moderate Clarity' },
  low: { hi: 'अस्पष्ट / अतिरिक्त संदर्भ अपेक्षित', hinglish: 'Aspasht / Adhik Context Chahiye', en: 'Uncertain / Context Limited' }
};

function getAccusedDisplay(context, lang) {
  const name = context.actor.explicitName;
  const roleLabel = context.actor.role ? context.actor.role[lang] : null;
  if (name && roleLabel) return `${name} (${roleLabel})`;
  if (name) return name;
  if (roleLabel) return roleLabel;
  return lang === 'hi' ? 'अज्ञात / अनाम पक्ष' : lang === 'hinglish' ? 'Agyat / Anaam Paksh' : 'Unnamed Party';
}

function getCategoryDisplay(catKey, lang) {
  return (CATEGORY_LABELS[catKey] && CATEGORY_LABELS[catKey][lang]) || CATEGORY_LABELS.uncertain[lang];
}

function getSubDisplay(subKey, lang) {
  return (subKey && SUBCATEGORY_LABELS[subKey] && SUBCATEGORY_LABELS[subKey][lang]) || null;
}

function buildContextTags(context, classification, lang) {
  const tags = [];
  if (context.isHypothetical) tags.push(lang === 'hi' ? 'काल्पनिक / उदाहरण संदर्भ' : lang === 'hinglish' ? 'Hypothetical Context' : 'Hypothetical Framing');
  if (context.hasNegation) tags.push(lang === 'hi' ? 'नकारात्मक / खंडन कथन' : lang === 'hinglish' ? 'Negation Detected' : 'Negation Detected');
  if (context.isRepeated) tags.push(lang === 'hi' ? 'निरंतर प्रवृत्ति' : lang === 'hinglish' ? 'Baar-Baar Hone Wali Ghatna' : 'Repeated Pattern');
  if (context.isPublicScale) tags.push(lang === 'hi' ? 'सार्वजनिक प्रभाव' : lang === 'hinglish' ? 'Public Impact' : 'Public Impact');
  if (context.intent === 'deliberate') tags.push(lang === 'hi' ? 'जानबूझकर किया गया' : lang === 'hinglish' ? 'Jaanbujhkar Kiya Gaya' : 'Deliberate Intent');
  if (context.isAccidental) tags.push(lang === 'hi' ? 'अनिच्छित / भूल संकेत' : lang === 'hinglish' ? 'Galti / Anjaane Mein' : 'Accidental Signal');

  for (const m of context.matches.slice(0, 4)) {
    tags.push(m.matchedText);
  }
  return [...new Set(tags)].slice(0, 6);
}

function generateHindiVerdict(caseId, context, classification, mapping) {
  const accused = getAccusedDisplay(context, 'hi');
  const primaryCat = getCategoryDisplay(classification.primaryCategory, 'hi');
  const primarySub = getSubDisplay(classification.primarySub, 'hi');
  const secCats = classification.secondaryCategories.map((c) => getCategoryDisplay(c, 'hi'));
  const affectedText = context.affected.length ? AFFECTED_LABELS[context.affected[0]].hi : 'प्रभावित व्यक्ति या समाज';
  const resourceText = context.resources.length ? RESOURCE_LABELS[context.resources[0]].hi : null;

  const isNonPunitive = mapping.status === 'non_punitive';
  const isNegated = mapping.status === 'negated_claim';
  const isUncertain = mapping.status === 'insufficient_context';

  // 1. Case Introduction
  const intro = context.isHypothetical
    ? `प्रकरण संख्या ${caseId} एक काल्पनिक अथवा सैद्धांतिक परिस्थिति के रूप में दर्ज किया गया है। न्यायालय इस विवरण को किसी वास्तविक आरोप के बजाय नैतिक विचार-प्रयोग के रूप में देखता है।`
    : `प्रकरण संख्या ${caseId} के अंतर्गत "${accused}" के संदर्भ में प्रस्तुत विवरण की समीक्षा की गई। न्यायालय ने केवल अलग-अलग शब्दों पर नहीं, बल्कि पूरे वाक्य के भाव और परिस्थिति पर ध्यान दिया है।`;

  // 2. Interpretation
  let interpretation;
  if (isNonPunitive && classification.primarySub === 'personal_spending') {
    interpretation = `प्रस्तुत कथन में धन खर्च होने या खेल/निजी उपयोग में हानि का संकेत मिलता है। इसमें किसी दूसरे के धन के गबन, धोखाधड़ी या जनहानि का स्पष्ट प्रमाण नहीं दिखता।`;
  } else if (isNonPunitive && classification.primarySub === 'figurative_speech') {
    interpretation = `यद्यपि वाक्य में कठोर शब्दों का प्रयोग हुआ है, परंतु संदर्भ से यह एक लाक्षणिक या सामान्य बोलचाल की अभिव्यक्ति प्रतीत होती है, न कि वास्तविक शारीरिक हिंसा।`;
  } else if (isNegated) {
    interpretation = `वाक्य में स्पष्ट रूप से अस्वीकृति या खंडन ("नहीं किया" / निर्दोष होने) का संकेत मौजूद है। इसलिए केवल किसी अपराध-शब्द के उल्लेख भर से दोष सिद्ध नहीं माना जा सकता।`;
  } else if (isUncertain) {
    interpretation = `प्रस्तुत विवरण संक्षिप्त या बहुअर्थी है। इससे यह निश्चित रूप से तय करना संभव नहीं है कि यहाँ किस प्रकार की जानबूझकर की गई अनियमितता हुई है।`;
  } else {
    const intentNote = context.intent === 'deliberate'
      ? 'विवरण से यह आचरण जानबूझकर और सोचे-समझे ढंग से किया गया प्रतीत होता है।'
      : context.isAccidental
        ? 'वाक्य में भूल या अनजाने में होने का भी संकेत है, जिसे न्यायालय हल्के पक्ष के रूप में दर्ज करता है।'
        : 'विवरण से स्पष्ट असंतुलन और दायित्व के उल्लंघन का संकेत मिलता है।';
    const resNote = resourceText ? ` इस घटना के केंद्र में ${resourceText} जुड़ा हुआ है।` : '';
    const repNote = context.isRepeated ? ' यह भी संकेत मिलता है कि यह व्यवहार एक बार की चूक नहीं, बल्कि बार-बार दोहराई गई प्रवृत्ति है।' : '';
    interpretation = `विवरण के अनुसार ${accused} के आचरण का सीधा असर ${affectedText} पर पड़ा है।${resNote} ${intentNote}${repNote}`;
  }

  // 3. Primary & Secondary Wrongdoing
  let identification;
  if (isNonPunitive || isNegated || isUncertain) {
    identification = `प्रमुख वर्गीकरण: ${primaryCat}। इस स्तर पर कोई कठोर दण्डात्मक श्रेणी लागू नहीं की गई है।`;
  } else {
    const subStr = primarySub ? ` (विशेष रूप से: ${primarySub})` : '';
    const secStr = secCats.length ? ` इसके साथ ही सहायक स्तर पर ${secCats.join(' तथा ')} के संकेत भी दिखाई देते हैं।` : '';
    identification = `प्राथमिक रूप से यह मामला "${primaryCat}"${subStr} की श्रेणी में आता है।${secStr}`;
  }

  // 4. Consequences
  let consequences;
  if (isNonPunitive) {
    consequences = `यह विषय व्यक्तिगत विवेक या सामान्य संवाद से जुड़ा है; इससे किसी व्यापक सामाजिक या नैतिक अपराध का प्रभाव सिद्ध नहीं होता।`;
  } else if (isNegated) {
    consequences = `बिना पुष्टि के किसी को दोषी ठहराना स्वयं अन्याय है। अतः इस कथन के आधार पर किसी दण्ड की अनुशंसा अनुचित होगी।`;
  } else if (isUncertain) {
    consequences = `अधूरे संदर्भ पर कठोर निष्कर्ष निकालने से गलत आकलन हो सकता है। स्पष्ट तथ्यों के बिना वास्तविक क्षति का मूल्यांकन अधूरा रहता है।`;
  } else if (context.isPublicScale) {
    consequences = `जब किसी पद, व्यवस्था या सार्वजनिक संसाधन से जुड़ा ऐसा आचरण होता है, तो नुकसान केवल एक व्यक्ति तक सीमित नहीं रहता—इससे पूरे समाज का भरोसा और संस्थागत न्याय कमजोर पड़ता है।`;
  } else {
    consequences = `ऐसे व्यवहार से प्रभावित पक्ष को आर्थिक, मानसिक अथवा सम्मान की क्षति पहुँचती है और आपसी विश्वास की नींव दरकती है।`;
  }

  // 5. Mythological / Moral Reflection
  const reflection = mapping.naraka
    ? `गरुड़ पुराण की दार्शनिक परंपरा हमें यह स्मरण कराती है कि कर्म केवल बाहरी कानून की दृष्टि से नहीं, बल्कि अंतरात्मा और नैतिक संतुलन की कसौटी पर भी तौले जाते हैं। ${mapping.naraka.mythContext.hi}`
    : `पौराणिक न्याय-दृष्टि में विवेक और प्रमाण को सदैव आवेश से ऊपर रखा गया है। जहाँ दोष स्पष्ट न हो, वहाँ दण्ड थोपने के बजाय संयम और सत्य-परीक्षण ही धर्म है।`;

  // 6. Naraka / Symbolic Determination
  let narakaTitle, narakaSubtitle, determination;
  if (mapping.naraka) {
    narakaTitle = `${mapping.naraka.name.hi} (${mapping.naraka.meaning.hi})`;
    narakaSubtitle = mapping.naraka.sourceLayer.hi;
    determination = `प्रतीकात्मक रूप से इस आचरण की प्रकृति ${mapping.naraka.name.hi} के संदेश से मेल खाती है—${mapping.naraka.depiction.hi}`;
  } else if (isNegated) {
    narakaTitle = 'कोई दण्ड निर्धारित नहीं — खंडन / अस्वीकृति दर्ज';
    narakaSubtitle = 'संदर्भ-आधारित संयम • कोई जबरन नरक आवंटन नहीं';
    determination = `चूँकि विवरण में अपराध से इनकार या निर्दोषता का संकेत है, इसलिए न्यायालय किसी भी नरक का प्रतीकात्मक दण्ड लागू नहीं करता।`;
  } else if (isNonPunitive) {
    narakaTitle = 'कोई दण्ड निर्धारित नहीं — गैर-दण्डात्मक संदर्भ';
    narakaSubtitle = 'व्यक्तिगत अथवा लाक्षणिक अभिव्यक्ति के रूप में वर्गीकृत';
    determination = `इस कथन को किसी गंभीर अन्याय के रूप में चिह्नित नहीं किया गया है, अतः गरुड़ पुराण के किसी नरक का आवंटन नहीं किया गया।`;
  } else {
    narakaTitle = 'प्रतीकात्मक निर्णय स्थगित — संदर्भ अपर्याप्त';
    narakaSubtitle = 'स्पष्ट विवरण के बिना कोई दण्ड थोपा नहीं जाता';
    determination = `उपलब्ध विवरण से किसी निश्चित श्रेणी का मिलान नहीं हो सका। अधिक स्पष्ट घटना और भूमिका लिखकर पुनः परीक्षण किया जा सकता है।`;
  }

  // 7. Final Judgment
  let finalJudgment;
  if (context.isHypothetical && mapping.naraka) {
    finalJudgment = `निष्कर्ष (सैद्धांतिक): यदि ऐसी परिस्थिति घटित हो, तो यह काल्पनिक न्यायालय इसे ${mapping.naraka.name.hi} के नैतिक प्रतीक के अंतर्गत रखेगा।`;
  } else if (mapping.naraka) {
    finalJudgment = `अंतिम प्रतीकात्मक आदेश: "${accused}" से जुड़े इस काल्पनिक प्रकरण को ${mapping.naraka.name.hi} के अभिलेख में दर्ज किया जाता है। न्याय का वास्तविक अर्थ प्रतिशोध नहीं, बल्कि उत्तरदायित्व और सुधार का बोध है।`;
  } else {
    finalJudgment = `अंतिम टिप्पणी: यह प्रकरण बिना किसी प्रतीकात्मक दण्ड के बंद किया जाता है। यदि आप किसी विशिष्ट अन्याय का परीक्षण करना चाहते हैं, तो कृपया स्पष्ट घटना और प्रभाव लिखें।`;
  }

  return {
    accusedDisplay: accused,
    primaryCategoryDisplay: primaryCat,
    secondaryDisplay: secCats.length ? secCats.join(', ') : (primarySub || '—'),
    confidenceDisplay: CONFIDENCE_LABELS[mapping.confidence].hi,
    narakaTitle,
    narakaSubtitle,
    tags: buildContextTags(context, classification, 'hi'),
    sections: [
      { heading: '1. प्रकरण परिचय', body: intro },
      { heading: '2. शिकायत की संदर्भगत व्याख्या', body: interpretation },
      { heading: '3. प्राथमिक एवं सहायक वर्गीकरण', body: identification },
      { heading: '4. परिणाम एवं प्रभाव', body: consequences },
      { heading: '5. पौराणिक एवं नैतिक दृष्टिकोण', body: reflection },
      { heading: '6. प्रतीकात्मक दण्ड निर्धारण', body: determination },
      { heading: '7. अंतिम निर्णय', body: finalJudgment }
    ]
  };
}

function generateHinglishVerdict(caseId, context, classification, mapping) {
  const accused = getAccusedDisplay(context, 'hinglish');
  const primaryCat = getCategoryDisplay(classification.primaryCategory, 'hinglish');
  const primarySub = getSubDisplay(classification.primarySub, 'hinglish');
  const secCats = classification.secondaryCategories.map((c) => getCategoryDisplay(c, 'hinglish'));
  const affectedText = context.affected.length ? AFFECTED_LABELS[context.affected[0]].hinglish : 'prabhavit logon ya samaj';
  const resourceText = context.resources.length ? RESOURCE_LABELS[context.resources[0]].hinglish : null;

  const isNonPunitive = mapping.status === 'non_punitive';
  const isNegated = mapping.status === 'negated_claim';
  const isUncertain = mapping.status === 'insufficient_context';

  const intro = context.isHypothetical
    ? `Case ID ${caseId} ek hypothetical ya example scenario ke roop mein darj hua hai. Adalat ise kisi asli ilzaam ke bajay ek naitik vichaar-prayog ki tarah dekhti hai.`
    : `Case ID ${caseId} ke tahat "${accused}" se jude is vivaran ko poore context ke saath padha gaya. Adalat sirf ek shabd par nahi, balki poore vakya ke asli matlab aur irade par dhyan deti hai.`;

  let interpretation;
  if (isNonPunitive && classification.primarySub === 'personal_spending') {
    interpretation = `Is vakya se lagta hai ki paise personal kharch ya kisi game/match mein gaye hain. Isme kisi doosre ka paisa hadapne, dhokhadhadi ya public nuksan ka koi saboot nahi dikhta.`;
  } else if (isNonPunitive && classification.primarySub === 'figurative_speech') {
    interpretation = `Bhale hi vakya mein tez shabd aaye hain, par context se yeh aam bolchaal ka figurative expression lagta hai—na ki koi asli sharirik hinsa.`;
  } else if (isNegated) {
    interpretation = `Is bayan mein saaf mana kiya gaya hai ya begunaahi ("nahi kiya") ka sanket hai. Sirf kisi apradh wale shabd ke aane se kisi ko doshi nahi maana ja sakta.`;
  } else if (isUncertain) {
    interpretation = `Diya gaya vivaran kaafi chhota ya do-arth wala hai. Bina thode aur context ke yeh tay karna mushkil hai ki asli galti kis level ki hai.`;
  } else {
    const intentNote = context.intent === 'deliberate'
      ? 'Likhne ke dhang se lagta hai ki yeh kaam jaanbujhkar aur soch-samajhkar kiya gaya.'
      : context.isAccidental
        ? 'Vakya mein anjaane mein hui galti ka bhi sanket hai, jise adalat narmi se note karti hai.'
        : 'Vivaran se saaf zimmedari todne aur bharose ke nuksan ka pata chalta hai.';
    const resNote = resourceText ? ` Is poore maamle ke beech mein ${resourceText} juda hua hai.` : '';
    const repNote = context.isRepeated ? ' Saath hi yeh ek baar ki bhool nahi, balki baar-baar dohraayi jaane wali aadat lagti hai.' : '';
    interpretation = `Is shikayat ke hisaab se ${accused} ke vyavahar ka seedha asar ${affectedText} par pada hai.${resNote} ${intentNote}${repNote}`;
  }

  let identification;
  if (isNonPunitive || isNegated || isUncertain) {
    identification = `Mukhya Shreni: ${primaryCat}. Is sthiti mein koi sakht dand-shreni zabardasti nahi lagayi gayi hai.`;
  } else {
    const subStr = primarySub ? ` (khaas taur par: ${primarySub})` : '';
    const secStr = secCats.length ? ` Iske saath hi secondary level par ${secCats.join(' aur ')} ke sanket bhi milte hain.` : '';
    identification = `Primary roop se yeh maamla "${primaryCat}"${subStr} ki shreni mein aata hai.${secStr}`;
  }

  let consequences;
  if (isNonPunitive) {
    consequences = `Yeh maamla niji faisle ya aam baat-cheet ka hai; isse kisi gambhir samajik ya naitik apradh ka parinaam nahi banta.`;
  } else if (isNegated) {
    consequences = `Bina pushti ke kisi par ilzaam laga dena khud galat hai, isliye is par koi prateekatmak saza sunana uchit nahi hoga.`;
  } else if (isUncertain) {
    consequences = `Adhoore context par bada faisla sunane se galat nateeja nikal sakta hai.`;
  } else if (context.isPublicScale) {
    consequences = `Jab kisi pad, system ya public paise mein aisi gadbadi hoti hai, toh nuksan sirf ek insaan ka nahi hota—poore samaj ka vishwas aur vyavastha kamzor padti hai.`;
  } else {
    consequences = `Aise vyavahar se samne wale ko aarthik, mansik ya izzat ka nuksan hota hai aur aapsi bharosa toot-ta hai.`;
  }

  const reflection = mapping.naraka
    ? `Garuda Puranam ka darshan yaad dilata hai ki insaan ke karma sirf kanooni kagazon par nahi, balki naitik tarazu par bhi tule jaate hain. ${mapping.naraka.mythContext.hinglish}`
    : `Pauranik nyaay ki buniyad vivek aur spashtata par hai. Jahan galti saaf na ho, wahan jaldbaazi mein saza sunane ke bajay sach parakhna hi sahi rasta hai.`;

  let narakaTitle, narakaSubtitle, determination;
  if (mapping.naraka) {
    narakaTitle = `${mapping.naraka.name.hinglish} — ${mapping.naraka.sanskrit} (${mapping.naraka.meaning.hinglish})`;
    narakaSubtitle = mapping.naraka.sourceLayer.hinglish;
    determination = `Prateekatmak roop se is ghatna ki prakriti ${mapping.naraka.name.hinglish} ke sandesh se milti hai—${mapping.naraka.depiction.hinglish}`;
  } else if (isNegated) {
    narakaTitle = 'Koi Saza Nahi — Negation / Inkaar Darj';
    narakaSubtitle = 'Context-based restraint • Zabardasti narak nahi lagaya gaya';
    determination = `Kyunki vakya mein galti se inkaar kiya gaya hai, adalat is par koi prateekatmak narak nahi lagati.`;
  } else if (isNonPunitive) {
    narakaTitle = 'Koi Saza Nahi — Non-Punitive Context';
    narakaSubtitle = 'Personal kharch ya figurative baat ke roop mein pehchana gaya';
    determination = `Is bayan mein koi gambhir anyay nahi mila, isliye Garuda Puranam ka koi narak assign nahi kiya gaya.`;
  } else {
    narakaTitle = 'Faisla Sthagit — Adhik Context Zaroori';
    narakaSubtitle = 'Spasht vivaran ke bina koi saza nahi';
    determination = `Maujooda vakya se kisi nishchit shreni ka milan nahi hua. Kripya thoda aur spasht vivaran likhkar dobara check karein.`;
  }

  let finalJudgment;
  if (context.isHypothetical && mapping.naraka) {
    finalJudgment = `Nishkarsh (Hypothetical): Agar aisi ghatna sach mein ho, toh yeh kalpanik adalat use ${mapping.naraka.name.hinglish} ke naitik prateek mein rakhegi.`;
  } else if (mapping.naraka) {
    finalJudgment = `Antim Prateekatmak Aadesh: "${accused}" se jude is kalpanik case ko ${mapping.naraka.name.hinglish} ke abhilekh mein darj kiya jata hai. Nyaay ka asli arth badla nahi, balki jawabdehi ka ehsaas hai.`;
  } else {
    finalJudgment = `Antim Tippani: Yeh case bina kisi prateekatmak saza ke band kiya jata hai. Agar koi khas anyay ya ghatna test karni ho toh thoda aur detail mein likhein.`;
  }

  return {
    accusedDisplay: accused,
    primaryCategoryDisplay: primaryCat,
    secondaryDisplay: secCats.length ? secCats.join(', ') : (primarySub || '—'),
    confidenceDisplay: CONFIDENCE_LABELS[mapping.confidence].hinglish,
    narakaTitle,
    narakaSubtitle,
    tags: buildContextTags(context, classification, 'hinglish'),
    sections: [
      { heading: '1. Case Parichay', body: intro },
      { heading: '2. Shikayat ka Asli Context', body: interpretation },
      { heading: '3. Mukhya aur Sahayak Shreni', body: identification },
      { heading: '4. Parinaam aur Asar', body: consequences },
      { heading: '5. Pauranik aur Naitik Vichaar', body: reflection },
      { heading: '6. Prateekatmak Narak Nirdharan', body: determination },
      { heading: '7. Antim Faisla', body: finalJudgment }
    ]
  };
}

function generateEnglishVerdict(caseId, context, classification, mapping) {
  const accused = getAccusedDisplay(context, 'en');
  const primaryCat = getCategoryDisplay(classification.primaryCategory, 'en');
  const primarySub = getSubDisplay(classification.primarySub, 'en');
  const secCats = classification.secondaryCategories.map((c) => getCategoryDisplay(c, 'en'));
  const affectedText = context.affected.length ? AFFECTED_LABELS[context.affected[0]].en : 'those affected and the wider community';
  const resourceText = context.resources.length ? RESOURCE_LABELS[context.resources[0]].en : null;

  const isNonPunitive = mapping.status === 'non_punitive';
  const isNegated = mapping.status === 'negated_claim';
  const isUncertain = mapping.status === 'insufficient_context';

  const intro = context.isHypothetical
    ? `Case ${caseId} has been logged as a hypothetical or illustrative scenario. The court examines it as an ethical thought experiment rather than an active accusation.`
    : `Under Case ${caseId}, the submission concerning "${accused}" has been reviewed in full contextual detail rather than through isolated keywords.`;

  let interpretation;
  if (isNonPunitive && classification.primarySub === 'personal_spending') {
    interpretation = `The statement points toward personal spending or a loss in a game rather than misappropriation of entrusted or public funds. No clear wrongdoing toward others is established.`;
  } else if (isNonPunitive && classification.primarySub === 'figurative_speech') {
    interpretation = `Although strong phrasing appears in the text, the surrounding context indicates a figurative or idiomatic remark rather than literal physical harm.`;
  } else if (isNegated) {
    interpretation = `The submission contains an explicit negation or denial of wrongdoing. Mentioning an offence in order to deny it does not establish culpability.`;
  } else if (isUncertain) {
    interpretation = `The description is too brief or open-ended to determine with confidence whether a specific moral or institutional breach occurred.`;
  } else {
    const intentNote = context.intent === 'deliberate'
      ? 'The wording indicates deliberate and calculated conduct.'
      : context.isAccidental
        ? 'The text also notes an element of mistake or unintentional error, which mitigates severity.'
        : 'The account indicates a clear lapse in ethical duty and fairness.';
    const resNote = resourceText ? ` At the centre of the dispute lies ${resourceText}.` : '';
    const repNote = context.isRepeated ? ' Moreover, the description suggests a recurring pattern rather than an isolated lapse.' : '';
    interpretation = `As described, the actions attributed to ${accused} directly impact ${affectedText}.${resNote} ${intentNote}${repNote}`;
  }

  let identification;
  if (isNonPunitive || isNegated || isUncertain) {
    identification = `Primary Classification: ${primaryCat}. No punitive category has been forced onto this submission.`;
  } else {
    const subStr = primarySub ? ` (specifically: ${primarySub})` : '';
    const secStr = secCats.length ? ` Secondary signals also point toward ${secCats.join(' and ')}.` : '';
    identification = `Primary Classification: ${primaryCat}${subStr}.${secStr}`;
  }

  let consequences;
  if (isNonPunitive) {
    consequences = `This appears to be a matter of personal discretion or everyday expression with no demonstrated ethical harm to others.`;
  } else if (isNegated) {
    consequences = `Assigning symbolic blame where wrongdoing is explicitly denied would contradict fairness.`;
  } else if (isUncertain) {
    consequences = `Drawing a firm moral conclusion from an ambiguous statement risks misjudging the situation.`;
  } else if (context.isPublicScale) {
    consequences = `When authority, institutions, or public resources are compromised, the damage extends far beyond one individual—eroding civic trust and fairness across society.`;
  } else {
    consequences = `Such conduct inflicts tangible financial, emotional, or reputational harm and breaks the basic trust that holds everyday relationships together.`;
  }

  const reflection = mapping.naraka
    ? `In the philosophical framing of Garuda Puranam, actions carry moral weight even when hidden from formal scrutiny. ${mapping.naraka.mythContext.en}`
    : `Traditional notions of dharma place discernment above haste. Where evidence or context is lacking, restraint is more just than an automatic sentence.`;

  let narakaTitle, narakaSubtitle, determination;
  if (mapping.naraka) {
    narakaTitle = `${mapping.naraka.name.en} — ${mapping.naraka.sanskrit} (${mapping.naraka.meaning.en})`;
    narakaSubtitle = mapping.naraka.sourceLayer.en;
    determination = `Symbolically, this conduct aligns with ${mapping.naraka.name.en}: ${mapping.naraka.depiction.en}`;
  } else if (isNegated) {
    narakaTitle = 'No Symbolic Punishment — Negation Recorded';
    narakaSubtitle = 'Contextual restraint applied • No Naraka assigned';
    determination = `Because the statement denies the alleged act, the court refrains from assigning any symbolic Naraka.`;
  } else if (isNonPunitive) {
    narakaTitle = 'No Symbolic Punishment — Non-Punitive Context';
    narakaSubtitle = 'Recognised as personal spending or figurative expression';
    determination = `No serious wrongdoing is indicated in this context; therefore, no Naraka mapping is applied.`;
  } else {
    narakaTitle = 'Determination Deferred — Insufficient Context';
    narakaSubtitle = 'No unrelated punishment forced';
    determination = `The complaint does not clearly match an established wrongdoing category. Providing more detail about the action and its impact will allow a clearer reading.`;
  }

  let finalJudgment;
  if (context.isHypothetical && mapping.naraka) {
    finalJudgment = `Hypothetical Conclusion: If such conduct were carried out, this fictional court would classify it symbolically under ${mapping.naraka.name.en}.`;
  } else if (mapping.naraka) {
    finalJudgment = `Final Symbolic Decree: This fictional record involving "${accused}" is entered under ${mapping.naraka.name.en}. True justice is not spectacle, but accountability and restitution.`;
  } else {
    finalJudgment = `Closing Note: This entry is closed without a symbolic punishment. You may submit a more detailed fictional scenario for full contextual analysis.`;
  }

  return {
    accusedDisplay: accused,
    primaryCategoryDisplay: primaryCat,
    secondaryDisplay: secCats.length ? secCats.join(', ') : (primarySub || '—'),
    confidenceDisplay: CONFIDENCE_LABELS[mapping.confidence].en,
    narakaTitle,
    narakaSubtitle,
    tags: buildContextTags(context, classification, 'en'),
    sections: [
      { heading: '1. Case Introduction', body: intro },
      { heading: '2. Contextual Interpretation', body: interpretation },
      { heading: '3. Primary & Secondary Wrongdoing', body: identification },
      { heading: '4. Consequences & Impact', body: consequences },
      { heading: '5. Mythological & Moral Reflection', body: reflection },
      { heading: '6. Symbolic Determination', body: determination },
      { heading: '7. Final Judgment', body: finalJudgment }
    ]
  };
}

export function generateVerdict(caseId, context, classification, mapping, outputLang) {
  if (outputLang === 'hi') return generateHindiVerdict(caseId, context, classification, mapping);
  if (outputLang === 'hinglish') return generateHinglishVerdict(caseId, context, classification, mapping);
  return generateEnglishVerdict(caseId, context, classification, mapping);
}

export function formatVerdictPlainText(record, headerLabel, footerNote) {
  const lines = [
    headerLabel,
    `Case ID: ${record.caseId}`,
    `Accused / Role: ${record.verdict.accusedDisplay}`,
    `Category: ${record.verdict.primaryCategoryDisplay}`,
    `Complaint: "${record.complaint}"`,
    `Symbolic Reckoning: ${record.verdict.narakaTitle}`,
    ''
  ];
  for (const sec of record.verdict.sections) {
    lines.push(`${sec.heading}`);
    lines.push(sec.body);
    lines.push('');
  }
  lines.push(`— ${footerNote}`);
  return lines.join('\n');
}
