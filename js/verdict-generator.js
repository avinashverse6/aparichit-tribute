/**
 * verdict-generator.js
 * Language-native, context-aware Verdict Generator for:
 *   - 'hi' (Natural, clear, everyday Devanagari Hindi)
 *   - 'hinglish' (Natural Roman Hindi)
 *   - 'en' (Natural English)
 */

import { CATEGORY_LABELS, SUBCATEGORY_LABELS } from './wrongdoing-classifier.js';

const AFFECTED_LABELS = {
  poor_workers: { hi: 'गरीब मजदूरों और मेहनतकश लोगों', hinglish: 'majdooron aur kamzor varg', en: 'workers and economically vulnerable people' },
  public_citizens: { hi: 'आम नागरिकों और समाज', hinglish: 'aam janta aur nagrikon', en: 'citizens and the wider public' },
  students_patients: { hi: 'छात्रों या मरीजों', hinglish: 'students ya mareezon', en: 'students or patients' },
  self_family: { hi: 'शिकायतकर्ता और उनके परिवार', hinglish: 'shikayatkarta aur unke parivar', en: 'the complainant and their family' },
  women_marginalized: { hi: 'महिलाओं या वंचित वर्ग', hinglish: 'mahilaon ya vanchit samuday', en: 'women or marginalized community members' }
};

const RESOURCE_LABELS = {
  public_funds: { hi: 'जनता के पैसे और सरकारी फंड', hinglish: 'sarkari fund aur public ke paise', en: 'public funds and taxpayer resources' },
  wages_salary: { hi: 'मेहनत की मजदूरी और वेतन', hinglish: 'mehnat ki majdoori aur salary', en: 'earned wages and livelihood' },
  land_property: { hi: 'जमीन और संपत्ति', hinglish: 'zameen aur sampatti', en: 'land and property' },
  food_medicine: { hi: 'खाना, पानी या जरूरी दवाई', hinglish: 'khana, paani ya zaroori dawai', en: 'food, water, or essential medicine' },
  records_evidence: { hi: 'सरकारी कागज और सबूत', hinglish: 'official kagaz aur saboot', en: 'official records and evidence' },
  rights_dignity: { hi: 'अधिकार, सम्मान और भरोसा', hinglish: 'haq, izzat aur bharosa', en: 'rights, dignity, and trust' },
  money_general: { hi: 'पैसे और लेन-देन', hinglish: 'paise aur aarthik len-den', en: 'money and financial dealings' }
};

const CONFIDENCE_LABELS = {
  high: { hi: 'पूरी तरह स्पष्ट', hinglish: 'Spasht Context', en: 'Clear Context' },
  medium: { hi: 'मध्यम स्पष्टता', hinglish: 'Madhyam Spashtata', en: 'Moderate Clarity' },
  low: { hi: 'अधूरा विवरण / संदर्भ सीमित', hinglish: 'Aspasht / Adhik Context Chahiye', en: 'Uncertain / Context Limited' }
};

function getAccusedDisplay(context, lang) {
  const name = context.actor.explicitName;
  const roleLabel = context.actor.role ? context.actor.role[lang] : null;
  if (name && roleLabel) return `${name} (${roleLabel})`;
  if (name) return name;
  if (roleLabel) return roleLabel;
  return lang === 'hi' ? 'अज्ञात व्यक्ति' : lang === 'hinglish' ? 'Agyat Vyakti' : 'Unnamed Party';
}

function getCategoryDisplay(catKey, lang) {
  return (CATEGORY_LABELS[catKey] && CATEGORY_LABELS[catKey][lang]) || CATEGORY_LABELS.uncertain[lang];
}

function getSubDisplay(subKey, lang) {
  return (subKey && SUBCATEGORY_LABELS[subKey] && SUBCATEGORY_LABELS[subKey][lang]) || null;
}

function buildContextTags(context, classification, lang) {
  const tags = [];
  if (context.isHypothetical) tags.push(lang === 'hi' ? 'काल्पनिक उदाहरण' : lang === 'hinglish' ? 'Hypothetical Context' : 'Hypothetical Framing');
  if (context.hasNegation) tags.push(lang === 'hi' ? 'इल्ज़ाम से इनकार' : lang === 'hinglish' ? 'Negation Detected' : 'Negation Detected');
  if (context.isRepeated) tags.push(lang === 'hi' ? 'बार-बार होने वाली हरकत' : lang === 'hinglish' ? 'Baar-Baar Hone Wali Ghatna' : 'Repeated Pattern');
  if (context.isPublicScale) tags.push(lang === 'hi' ? 'जनता पर असर' : lang === 'hinglish' ? 'Public Impact' : 'Public Impact');
  if (context.intent === 'deliberate') tags.push(lang === 'hi' ? 'जानबूझकर किया गया' : lang === 'hinglish' ? 'Jaanbujhkar Kiya Gaya' : 'Deliberate Intent');
  if (context.isAccidental) tags.push(lang === 'hi' ? 'अनजाने में हुई भूल' : lang === 'hinglish' ? 'Galti / Anjaane Mein' : 'Accidental Signal');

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
    ? `केस नंबर ${caseId} एक काल्पनिक उदाहरण के रूप में दर्ज किया गया है। अदालत इसे किसी असली आरोप के बजाय एक स्थिति पर विचार की तरह देखती है।`
    : `केस नंबर ${caseId} में "${accused}" से जुड़ी इस शिकायत को पूरे संदर्भ के साथ पढ़ा गया। अदालत सिर्फ एक शब्द पकड़कर नहीं, बल्कि पूरी बात का असली मतलब समझकर फैसला करती है।`;

  // 2. Interpretation
  let interpretation;
  if (isNonPunitive && classification.primarySub === 'personal_spending') {
    interpretation = `इस बात से साफ है कि पैसा निजी खर्च या किसी खेल में गया है। इसमें किसी दूसरे का पैसा हड़पने, धोखा देने या जनता को नुकसान पहुँचाने का कोई मामला नहीं बनता।`;
  } else if (isNonPunitive && classification.primarySub === 'figurative_speech') {
    interpretation = `भले ही वाक्य में "मार दिया" जैसे तेज शब्द आए हैं, लेकिन पूरी बात पढ़ने से साफ है कि यह हँसी-मज़ाक या सामान्य बोलचाल का तरीका है, कोई असली मारपीट नहीं।`;
  } else if (isNegated) {
    interpretation = `इस बयान में साफ तौर पर मना किया गया है कि कोई गलत काम नहीं हुआ। किसी अपराध का नाम लेकर उससे इनकार करने पर किसी को दोषी नहीं माना जा सकता।`;
  } else if (isUncertain) {
    interpretation = `लिखी गई बात बहुत छोटी या अधूरी है। इतने कम विवरण से यह तय नहीं किया जा सकता कि यहाँ सचमुच कोई बड़ा अपराध हुआ है या नहीं।`;
  } else {
    const intentNote = context.intent === 'deliberate'
      ? 'विवरण से साफ दिखता है कि यह काम जानबूझकर और पूरी योजना बनाकर किया गया है।'
      : context.isAccidental
        ? 'वाक्य में अनजाने में हुई भूल का भी संकेत है, जिसे अदालत ध्यान में रखती है।'
        : 'पूरी घटना से जिम्मेदारी तोड़ने और हक मारने की बात सामने आती है।';
    const resNote = resourceText ? ` इस पूरे विवाद के बीच ${resourceText} जुड़ा हुआ है।` : '';
    const repNote = context.isRepeated ? ' यह भी साफ है कि यह एक बार की गलती नहीं, बल्कि बार-बार दोहराई गई आदत है।' : '';
    interpretation = `शिकायत के अनुसार ${accused} की इस हरकत का सीधा नुकसान ${affectedText} को उठाना पड़ा है।${resNote} ${intentNote}${repNote}`;
  }

  // 3. Primary & Secondary Wrongdoing
  let identification;
  if (isNonPunitive || isNegated || isUncertain) {
    identification = `मुख्य श्रेणी: ${primaryCat}। इस स्थिति में कोई सज़ा तय नहीं की गई है।`;
  } else {
    const subStr = primarySub ? ` (मुख्य रूप से: ${primarySub})` : '';
    const secStr = secCats.length ? ` इसके साथ ही इसमें ${secCats.join(' और ')} के संकेत भी मौजूद हैं।` : '';
    identification = `यह मामला मुख्य रूप से "${primaryCat}"${subStr} के अंतर्गत आता है।${secStr}`;
  }

  // 4. Consequences
  let consequences;
  if (isNonPunitive) {
    consequences = `यह निजी जीवन या सामान्य बातचीत का मामला है; इससे समाज या किसी दूसरे व्यक्ति का कोई बड़ा नुकसान नहीं हुआ है।`;
  } else if (isNegated) {
    consequences = `बिना सबूत या जहाँ गलती से इनकार किया गया हो, वहाँ सज़ा सुनाना खुद अन्याय होगा।`;
  } else if (isUncertain) {
    consequences = `अधूरी जानकारी के आधार पर किसी को बड़ा दण्ड देना सही नहीं है।`;
  } else if (context.isPublicScale) {
    consequences = `जब किसी पद, सिस्टम या जनता के पैसे में ऐसी गड़बड़ी होती है, तो चोट सिर्फ एक इंसान को नहीं लगती—पूरे समाज का भरोसा टूटता है और व्यवस्था खोखली होती है।`;
  } else {
    consequences = `इस तरह के व्यवहार से सामने वाले को पैसों, सम्मान या मानसिक शांति का गहरा नुकसान होता है और आपसी भरोसा खत्म होता है।`;
  }

  // 5. Mythological / Moral Reflection
  const reflection = mapping.naraka
    ? `गरुड़ पुराण का नियम साफ है—इंसान दुनिया की नजरों से बच सकता है, लेकिन अपने कर्मों के हिसाब से नहीं। ${mapping.naraka.mythContext.hi}`
    : `न्याय का पहला नियम है विवेक और सच्चाई की परख। जहाँ अपराध साबित न हो, वहाँ जल्दबाजी में दण्ड थोपने के बजाय संयम रखना ही सही धर्म है।`;

  // 6. Naraka / Symbolic Determination
  let narakaTitle, narakaSubtitle, determination;
  if (mapping.naraka) {
    narakaTitle = `${mapping.naraka.name.hi} (${mapping.naraka.meaning.hi})`;
    narakaSubtitle = mapping.naraka.sourceLayer.hi;
    determination = `इस अपराध की गंभीरता को देखते हुए यह मामला ${mapping.naraka.name.hi} के विधान में आता है—${mapping.naraka.depiction.hi}`;
  } else if (isNegated) {
    narakaTitle = 'कोई दण्ड नहीं — आरोप से इनकार दर्ज';
    narakaSubtitle = 'संदर्भ की जाँच के बाद कोई सज़ा लागू नहीं';
    determination = `चूँकि बयान में गलत काम होने से साफ इनकार किया गया है, इसलिए अदालत कोई दण्ड तय नहीं करती।`;
  } else if (isNonPunitive) {
    narakaTitle = 'कोई दण्ड नहीं — सामान्य या निजी संदर्भ';
    narakaSubtitle = 'निजी खर्च या बोलचाल के मुहावरे के रूप में पहचाना गया';
    determination = `इस बात में कोई गंभीर अन्याय या अपराध नहीं पाया गया, इसलिए कोई नरक तय नहीं किया गया है।`;
  } else {
    narakaTitle = 'फैसला रोका गया — पूरी जानकारी दें';
    narakaSubtitle = 'अधूरे विवरण पर कोई दण्ड नहीं दिया जाता';
    determination = `दी गई जानकारी से किसी तय अपराध की पुष्टि नहीं हो पाई। कृपया पूरी घटना लिखकर दोबारा जाँच करें।`;
  }

  // 7. Final Judgment
  let finalJudgment;
  if (context.isHypothetical && mapping.naraka) {
    finalJudgment = `निष्कर्ष (उदाहरण के आधार पर): यदि ऐसी घटना सच में होती है, तो यह अदालत इसे ${mapping.naraka.name.hi} के दण्ड विधान में रखेगी।`;
  } else if (mapping.naraka) {
    finalJudgment = `अंतिम आदेश: "${accused}" से जुड़े इस काल्पनिक मामले को ${mapping.naraka.name.hi} के रजिस्टर में दर्ज किया जाता है। कर्म का तराज़ू हर हिसाब बराबर करता है।`;
  } else {
    finalJudgment = `अंतिम टिप्पणी: यह फाइल बिना किसी दण्ड के बंद की जाती है। यदि आप किसी स्पष्ट घटना का फैसला चाहते हैं, तो पूरा विवरण लिखें।`;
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
      { heading: '1. केस का परिचय', body: intro },
      { heading: '2. घटना का असली संदर्भ', body: interpretation },
      { heading: '3. अपराध की पहचान', body: identification },
      { heading: '4. नुकसान और असर', body: consequences },
      { heading: '5. गरुड़ पुराण का नियम', body: reflection },
      { heading: '6. दण्ड का निर्धारण', body: determination },
      { heading: '7. अंतिम आदेश', body: finalJudgment }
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
    ? `Case Number ${caseId} ek hypothetical example ke roop mein darj hua hai. Adalat ise kisi asli ilzaam ke bajay ek sthiti par vichaar ki tarah dekhti hai.`
    : `Case Number ${caseId} mein "${accused}" se judi is shikayat ko poore context ke saath padha gaya. Adalat sirf ek shabd pakadkar nahi, balki poori baat ka asli matlab samajhkar faisla karti hai.`;

  let interpretation;
  if (isNonPunitive && classification.primarySub === 'personal_spending') {
    interpretation = `Is baat se saaf hai ki paisa personal kharch ya kisi game mein gaya hai. Isme kisi doosre ka paisa hadapne, dhokha dene ya public ko nuksan pahunchane ka koi maamla nahi banta.`;
  } else if (isNonPunitive && classification.primarySub === 'figurative_speech') {
    interpretation = `Bhale hi vakya mein tez shabd aaye hain, par poori baat padhne se saaf hai ki yeh hasi-mazaak ya aam bolchaal ka tarika hai, koi asli marpeet nahi.`;
  } else if (isNegated) {
    interpretation = `Is bayan mein saaf mana kiya gaya hai ki koi galat kaam nahi hua. Kisi apradh ka naam lekar usse inkaar karne par kisi ko doshi nahi maana ja sakta.`;
  } else if (isUncertain) {
    interpretation = `Likhi gayi baat bahut chhoti ya adhoori hai. Itne kam vivaran se yeh tay nahi kiya ja sakta ki yahan sachmuch koi bada apradh hua hai ya nahi.`;
  } else {
    const intentNote = context.intent === 'deliberate'
      ? 'Vivaran se saaf dikhta hai ki yeh kaam jaanbujhkar aur poori yojana banakar kiya gaya hai.'
      : context.isAccidental
        ? 'Vakya mein anjaane mein hui bhool ka bhi sanket hai, jise adalat dhyan mein rakhti hai.'
        : 'Poori ghatna se zimmedari todne aur haq maarne ki baat saamne aati hai.';
    const resNote = resourceText ? ` Is poore vivad ke beech ${resourceText} juda hua hai.` : '';
    const repNote = context.isRepeated ? ' Yeh bhi saaf hai ki yeh ek baar ki galti nahi, balki baar-baar dohraayi gayi aadat hai.' : '';
    interpretation = `Shikayat ke anusaar ${accused} ki is harkat ka seedha nuksan ${affectedText} ko uthana pada hai.${resNote} ${intentNote}${repNote}`;
  }

  let identification;
  if (isNonPunitive || isNegated || isUncertain) {
    identification = `Mukhya Shreni: ${primaryCat}. Is sthiti mein koi saza tay nahi ki gayi hai.`;
  } else {
    const subStr = primarySub ? ` (mukhya roop se: ${primarySub})` : '';
    const secStr = secCats.length ? ` Iske saath hi isme ${secCats.join(' aur ')} ke sanket bhi maujood hain.` : '';
    identification = `Yeh maamla mukhya roop se "${primaryCat}"${subStr} ke antargat aata hai.${secStr}`;
  }

  let consequences;
  if (isNonPunitive) {
    consequences = `Yeh niji jeevan ya aam baat-cheet ka maamla hai; isse samaj ya kisi doosre vyakti ka koi bada nuksan nahi hua hai.`;
  } else if (isNegated) {
    consequences = `Bina saboot ya jahan galti se inkaar kiya gaya ho, wahan saza sunana khud anyay hoga.`;
  } else if (isUncertain) {
    consequences = `Adhoori jaankari ke aadhar par kisi ko bada dand dena sahi nahi hai.`;
  } else if (context.isPublicScale) {
    consequences = `Jab kisi pad, system ya janta ke paise mein aisi gadbadi hoti hai, toh chot sirf ek insaan ko nahi lagti—poore samaj ka bharosa toot-ta hai.`;
  } else {
    consequences = `Is tarah ke vyavahar se saamne wale ko paison, sammaan ya mansik shanti ka gehra nuksan hota hai aur aapsi bharosa khatam hota hai.`;
  }

  const reflection = mapping.naraka
    ? `Garuda Puranam ka niyam saaf hai—insaan duniya ki nazron se bach sakta hai, lekin apne karmon ke hisab se nahi. ${mapping.naraka.mythContext.hinglish}`
    : `Nyaay ka pehla niyam hai vivek aur sachhai ki parakh. Jahan apradh sabit na ho, wahan jaldbaazi mein dand thopne ke bajay sanyam rakhna hi sahi dharma hai.`;

  let narakaTitle, narakaSubtitle, determination;
  if (mapping.naraka) {
    narakaTitle = `${mapping.naraka.name.hinglish} — ${mapping.naraka.sanskrit} (${mapping.naraka.meaning.hinglish})`;
    narakaSubtitle = mapping.naraka.sourceLayer.hinglish;
    determination = `Is apradh ki gambhirta ko dekhte hue yeh maamla ${mapping.naraka.name.hinglish} ke vidhan mein aata hai—${mapping.naraka.depiction.hinglish}`;
  } else if (isNegated) {
    narakaTitle = 'Koi Dand Nahi — Aarop se Inkaar Darj';
    narakaSubtitle = 'Context ki jaanch ke baad koi saza laagu nahi';
    determination = `Kyunki bayan mein galat kaam hone se saaf inkaar kiya gaya hai, isliye adalat koi dand tay nahi karti.`;
  } else if (isNonPunitive) {
    narakaTitle = 'Koi Dand Nahi — Saamanya ya Niji Sandarbh';
    narakaSubtitle = 'Niji kharch ya bolchaal ke muhavare ke roop mein pehchana gaya';
    determination = `Is baat mein koi gambhir anyay ya apradh nahi paya gaya, isliye koi narak tay nahi kiya gaya hai.`;
  } else {
    narakaTitle = 'Faisla Roka Gaya — Poori Jaankari Dein';
    narakaSubtitle = 'Adhoore vivaran par koi dand nahi diya jata';
    determination = `Di gayi jaankari se kisi tay apradh ki pushti nahi ho paayi. Kripya poori ghatna likhkar dobara jaanch karein.`;
  }

  let finalJudgment;
  if (context.isHypothetical && mapping.naraka) {
    finalJudgment = `Nishkarsh (Example ke aadhar par): Yadi aisi ghatna sach mein hoti hai, toh yeh adalat ise ${mapping.naraka.name.hinglish} ke dand vidhan mein rakhegi.`;
  } else if (mapping.naraka) {
    finalJudgment = `Antim Aadesh: "${accused}" se jude is kalpanik maamle ko ${mapping.naraka.name.hinglish} ke register mein darj kiya jata hai. Karma ka tarazu har hisab barabar karta hai.`;
  } else {
    finalJudgment = `Antim Tippani: Yeh file bina kisi dand ke band ki jati hai. Yadi aap kisi spasht ghatna ka faisla chahte hain, toh poora vivaran likhein.`;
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
      { heading: '1. Case ka Parichay', body: intro },
      { heading: '2. Ghatna ka Asli Sandarbh', body: interpretation },
      { heading: '3. Apradh ki Pehchan', body: identification },
      { heading: '4. Nuksan aur Asar', body: consequences },
      { heading: '5. Garuda Puranam ka Niyam', body: reflection },
      { heading: '6. Dand ka Nirdharan', body: determination },
      { heading: '7. Antim Aadesh', body: finalJudgment }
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
    ? `Case ${caseId} has been logged as a hypothetical example. The court examines it as a test scenario rather than an active accusation.`
    : `Under Case ${caseId}, the grievance concerning "${accused}" has been evaluated in full contextual detail rather than through isolated keywords.`;

  let interpretation;
  if (isNonPunitive && classification.primarySub === 'personal_spending') {
    interpretation = `The statement indicates personal spending or a loss in a game rather than misappropriation of entrusted or public funds. No wrongdoing toward others is established.`;
  } else if (isNonPunitive && classification.primarySub === 'figurative_speech') {
    interpretation = `Although strong words appear in the text, the surrounding context shows a figurative or idiomatic expression rather than literal physical harm.`;
  } else if (isNegated) {
    interpretation = `The statement explicitly denies that any wrongdoing occurred. Mentioning an offence in order to deny it does not establish guilt.`;
  } else if (isUncertain) {
    interpretation = `The description is too brief or incomplete to determine with certainty whether a clear wrong occurred.`;
  } else {
    const intentNote = context.intent === 'deliberate'
      ? 'The account indicates deliberate and calculated conduct.'
      : context.isAccidental
        ? 'The text also notes an unintentional mistake, which the court takes into account.'
        : 'The description indicates a clear breach of duty and fairness.';
    const resNote = resourceText ? ` At the centre of the dispute lies ${resourceText}.` : '';
    const repNote = context.isRepeated ? ' Moreover, this appears to be a repeated pattern rather than a one-time lapse.' : '';
    interpretation = `As described, the actions attributed to ${accused} directly harmed ${affectedText}.${resNote} ${intentNote}${repNote}`;
  }

  let identification;
  if (isNonPunitive || isNegated || isUncertain) {
    identification = `Primary Classification: ${primaryCat}. No punishment has been assigned to this submission.`;
  } else {
    const subStr = primarySub ? ` (specifically: ${primarySub})` : '';
    const secStr = secCats.length ? ` Secondary signals also point toward ${secCats.join(' and ')}.` : '';
    identification = `Primary Classification: ${primaryCat}${subStr}.${secStr}`;
  }

  let consequences;
  if (isNonPunitive) {
    consequences = `This concerns personal discretion or everyday speech with no demonstrated harm to others.`;
  } else if (isNegated) {
    consequences = `Assigning blame where wrongdoing is explicitly denied would itself be unjust.`;
  } else if (isUncertain) {
    consequences = `Issuing a firm sentence from incomplete details risks misjudging the matter.`;
  } else if (context.isPublicScale) {
    consequences = `When authority, institutions, or public funds are compromised, the harm extends beyond one person—eroding public trust across society.`;
  } else {
    consequences = `Such conduct inflicts tangible financial, emotional, or reputational harm and destroys trust.`;
  }

  const reflection = mapping.naraka
    ? `The principle of Garuda Puranam is clear: one may evade worldly scrutiny, yet no one escapes the ledger of karma. ${mapping.naraka.mythContext.en}`
    : `The first rule of justice is discernment. Where wrongdoing is not established, restraint is fairer than a hasty sentence.`;

  let narakaTitle, narakaSubtitle, determination;
  if (mapping.naraka) {
    narakaTitle = `${mapping.naraka.name.en} — ${mapping.naraka.sanskrit} (${mapping.naraka.meaning.en})`;
    narakaSubtitle = mapping.naraka.sourceLayer.en;
    determination = `Given the gravity of this conduct, the matter falls under ${mapping.naraka.name.en}: ${mapping.naraka.depiction.en}`;
  } else if (isNegated) {
    narakaTitle = 'No Reckoning Assigned — Denial Recorded';
    narakaSubtitle = 'Contextual check complete • No punishment applied';
    determination = `Because the statement denies the alleged act, the court refrains from assigning any Naraka.`;
  } else if (isNonPunitive) {
    narakaTitle = 'No Reckoning Assigned — Personal or Figurative Context';
    narakaSubtitle = 'Recognised as personal spending or idiomatic speech';
    determination = `No serious wrongdoing is indicated in this context; therefore, no Naraka is prescribed.`;
  } else {
    narakaTitle = 'Decree Deferred — Provide Full Details';
    narakaSubtitle = 'No punishment imposed on incomplete context';
    determination = `The complaint does not clearly confirm an established wrongdoing category. Provide more detail for a complete reading.`;
  }

  let finalJudgment;
  if (context.isHypothetical && mapping.naraka) {
    finalJudgment = `Conclusion (Hypothetical): Were such an act committed in reality, this court would enter it under ${mapping.naraka.name.en}.`;
  } else if (mapping.naraka) {
    finalJudgment = `Final Decree: This fictional record involving "${accused}" is entered under ${mapping.naraka.name.en}. The scales of karma balance every account.`;
  } else {
    finalJudgment = `Closing Note: This record is closed without a punishment. Submit a more detailed description if you wish to test a specific incident.`;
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
      { heading: '3. Identification of Wrongdoing', body: identification },
      { heading: '4. Harm & Impact', body: consequences },
      { heading: '5. Law of Garuda Puranam', body: reflection },
      { heading: '6. Determination of Reckoning', body: determination },
      { heading: '7. Final Decree', body: finalJudgment }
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
    `Reckoning: ${record.verdict.narakaTitle}`,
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
