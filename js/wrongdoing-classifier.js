/**
 * wrongdoing-classifier.js
 * Expandable multi-label wrongdoing classifier.
 * Identifies primary category, secondary categories, sub-types, and confidence level.
 * Never forces a serious crime label onto benign, negated, or purely ambiguous inputs.
 */

export const CATEGORY_LABELS = {
  economic: {
    hi: 'आर्थिक एवं वित्तीय अनियमितता',
    hinglish: 'Aarthik aur Vittiya Aniyamitata',
    en: 'Economic & Financial Wrongdoing'
  },
  social: {
    hi: 'सामाजिक अन्याय, भेदभाव एवं शोषण',
    hinglish: 'Samajik Anyay, Bhedbhav aur Shoshan',
    en: 'Social Injustice, Discrimination & Exploitation'
  },
  harm: {
    hi: 'शारीरिक अथवा मानसिक क्षति एवं उत्पीड़न',
    hinglish: 'Sharirik ya Mansik Kshati aur Utpeedan',
    en: 'Physical or Psychological Harm & Intimidation'
  },
  administrative: {
    hi: 'प्रशासनिक एवं संस्थागत दुरुपयोग',
    hinglish: 'Prashasanik aur Sansthagat Durupayog',
    en: 'Administrative & Institutional Misconduct'
  },
  ethical: {
    hi: 'नैतिक उल्लंघन एवं विश्वासघात',
    hinglish: 'Naitik Ullanghan aur Vishwasghat',
    en: 'Ethical Breach & Betrayal of Trust'
  },
  other: {
    hi: 'पर्यावरण, पशु अथवा सार्वजनिक संसाधन क्षति',
    hinglish: 'Paryavaran, Pashu ya Sarvajanik Sansadhan Kshati',
    en: 'Environmental, Animal, or Public Resource Harm'
  },
  uncertain: {
    hi: 'अस्पष्ट अथवा संदर्भ-आधारित विषय',
    hinglish: 'Aspasht ya Context-Aadharit Vishay',
    en: 'Ambiguous or Context-Dependent Matter'
  },
  non_offense: {
    hi: 'गंभीर अपराध का प्रमाण नहीं (व्यक्तिगत / लाक्षणिक संदर्भ)',
    hinglish: 'Gambhir Apradh ka Praman Nahi (Personal / Figurative Context)',
    en: 'No Clear Wrongdoing Established (Personal / Figurative Context)'
  }
};

export const SUBCATEGORY_LABELS = {
  bribery: { hi: 'रिश्वतखोरी', hinglish: 'Rishwatkhori', en: 'Bribery' },
  corruption: { hi: 'भ्रष्टाचार', hinglish: 'Bhrashtachar', en: 'Corruption' },
  embezzlement: { hi: 'गबन / धन हड़पना', hinglish: 'Gaban / Fund Hadapna', en: 'Embezzlement' },
  fraud: { hi: 'धोखाधड़ी / ठगी', hinglish: 'Dhokhadhadi / Thagi', en: 'Fraud' },
  theft: { hi: 'चोरी', hinglish: 'Chori', en: 'Theft' },
  extortion: { hi: 'अवैध वसूली / रंगदारी', hinglish: 'Avaidh Vasooli / Extortion', en: 'Extortion' },
  wage_theft: { hi: 'मजदूरी / वेतन रोकना', hinglish: 'Majdoori / Salary Rokna', en: 'Wage Theft' },
  misappropriation: { hi: 'संपत्ति / धन का दुरुपयोग', hinglish: 'Sampatti / Dhan ka Durupayog', en: 'Misappropriation' },
  forgery: { hi: 'जालसाजी / फर्जीवाड़ा', hinglish: 'Jalsazi / Farziwada', en: 'Forgery' },
  money_laundering: { hi: 'काला धन / मनी लॉन्ड्रिंग', hinglish: 'Kala Dhan / Money Laundering', en: 'Money Laundering' },
  adulteration: { hi: 'मिलावट / असुरक्षित उत्पाद', hinglish: 'Milawat / Nakli Utpad', en: 'Adulteration' },
  caste_discrimination: { hi: 'जातिगत भेदभाव', hinglish: 'Jatigat Bhedbhav', en: 'Caste Discrimination' },
  untouchability: { hi: 'अस्पृश्यता / छुआछूत', hinglish: 'Chhuachhoot', en: 'Untouchability' },
  social_exclusion: { hi: 'सामाजिक बहिष्कार', hinglish: 'Samajik Bahishkar', en: 'Social Exclusion' },
  forced_labour: { hi: 'बंधुआ मजदूरी / श्रम शोषण', hinglish: 'Bandhua Majdoori / Shram Shoshan', en: 'Forced Labour' },
  denial_of_rights: { hi: 'अधिकार हनन', hinglish: 'Adhikar Hanan', en: 'Denial of Rights' },
  humiliation: { hi: 'सार्वजनिक अपमान', hinglish: 'Sarvajanik Apmaan', en: 'Humiliation' },
  exploitation: { hi: 'आर्थिक अथवा सामाजिक शोषण', hinglish: 'Aarthik ya Samajik Shoshan', en: 'Exploitation' },
  discrimination: { hi: 'भेदभाव', hinglish: 'Bhedbhav', en: 'Discrimination' },
  assault: { hi: 'मारपीट / हमला', hinglish: 'Marpeet / Hamla', en: 'Physical Assault' },
  violence: { hi: 'हिंसा', hinglish: 'Hinsa', en: 'Violence' },
  threats: { hi: 'धमकी एवं डराना', hinglish: 'Dhamki aur Darana', en: 'Threats & Intimidation' },
  intimidation: { hi: 'दबंगई / भय दिखाना', hinglish: 'Dabangai / Intimidation', en: 'Intimidation' },
  harassment: { hi: 'उत्पीड़न / प्रताड़ना', hinglish: 'Utpeedan / Harassment', en: 'Harassment' },
  coercion: { hi: 'जबरदस्ती / दबाव', hinglish: 'Zabardasti / Coercion', en: 'Coercion' },
  emotional_abuse: { hi: 'अभद्र व्यवहार / मानसिक पीड़ा', hinglish: 'Abhadra Vyavahar / Mental Harm', en: 'Verbal or Emotional Abuse' },
  cruelty: { hi: 'क्रूरता', hinglish: 'Krurta', en: 'Cruelty' },
  abuse_of_authority: { hi: 'पद एवं सत्ता का दुरुपयोग', hinglish: 'Pad aur Power ka Durupayog', en: 'Abuse of Authority' },
  nepotism: { hi: 'भाई-भतीजावाद', hinglish: 'Bhai-Bhatijawad / Nepotism', en: 'Nepotism' },
  favouritism: { hi: 'पक्षपात', hinglish: 'Pakshpaat / Favouritism', en: 'Favouritism' },
  record_manipulation: { hi: 'रिकॉर्ड में हेराफेरी', hinglish: 'Record mein Hera-Pheri', en: 'Record Manipulation' },
  obstruction: { hi: 'जानबूझकर बाधा डालना', hinglish: 'Jaanbujhkar Badha Dalna', en: 'Deliberate Obstruction' },
  suppression: { hi: 'शिकायत या सबूत दबाना', hinglish: 'Shikayat ya Saboot Dabana', en: 'Suppression of Evidence/Complaints' },
  framing: { hi: 'झूठे मामले में फँसाना', hinglish: 'Jhoothe Case mein Fasana', en: 'False Framing / Scapegoating' },
  negligence: { hi: 'कर्तव्य में लापरवाही', hinglish: 'Kartavya mein Laparwahi', en: 'Negligence' },
  betrayal: { hi: 'विश्वासघात', hinglish: 'Vishwasghat / Dhokha', en: 'Betrayal' },
  deceit: { hi: 'छल एवं झूठे वादे', hinglish: 'Chhal aur Jhoothe Vaade', en: 'Deceit & False Promises' },
  greed: { hi: 'लोभ / लालच', hinglish: 'Lalach', en: 'Greed' },
  hypocrisy: { hi: 'पाखंड / दोहरा चरित्र', hinglish: 'Pakhand / Hypocrisy', en: 'Hypocrisy' },
  arrogance: { hi: 'अहंकार / बात काटना', hinglish: 'Ahankar / Arrogance', en: 'Arrogance' },
  selfishness: { hi: 'स्वार्थ', hinglish: 'Swarth', en: 'Selfishness' },
  defamation: { hi: 'मानहानि / बदनामी', hinglish: 'Maan-Hani / Badnami', en: 'Defamation' },
  environmental: { hi: 'पर्यावरण क्षति', hinglish: 'Paryavaran Kshati', en: 'Environmental Harm' },
  animal_cruelty: { hi: 'पशु क्रूरता', hinglish: 'Pashu Krurta', en: 'Animal Cruelty' },
  public_resource: { hi: 'सार्वजनिक संसाधन क्षति', hinglish: 'Sarvajanik Sansadhan Kshati', en: 'Public Resource Misuse' },
  religious_exploitation: { hi: 'धार्मिक शोषण / आस्था से ठगी', hinglish: 'Dharmik Shoshan', en: 'Religious Exploitation' },
  personal_spending: { hi: 'व्यक्तिगत खर्च / खेल हानि', hinglish: 'Personal Kharch / Game Loss', en: 'Personal Spending / Game Loss' },
  figurative_speech: { hi: 'लाक्षणिक अभिव्यक्ति', hinglish: 'Figurative Expression', en: 'Figurative Expression' }
};

export function classifyWrongdoing(context) {
  // Handle explicitly disambiguated benign / personal / figurative cases
  if (context.suppressOffense) {
    const dis = context.disambiguations.find((d) => d.suppressOffense);
    return {
      primaryCategory: 'non_offense',
      primarySub: dis ? dis.overrideSub : 'personal_spending',
      secondaryCategories: [],
      subCategories: [dis ? dis.overrideSub : 'personal_spending'],
      confidence: 'high',
      scores: {}
    };
  }

  // Score each category from matched expressions
  const catScores = {};
  const subScores = {};

  for (const m of context.matches) {
    if (m.category === 'mythology') continue;
    catScores[m.category] = (catScores[m.category] || 0) + m.effectiveScore;
    subScores[m.sub] = (subScores[m.sub] || 0) + m.effectiveScore;
  }

  // Apply explicit contextual disambiguation overrides
  for (const d of context.disambiguations) {
    if (d.overrideCategory && d.overrideCategory !== 'benign_or_personal') {
      catScores[d.overrideCategory] = (catScores[d.overrideCategory] || 0) + 7;
      if (d.overrideSub) {
        subScores[d.overrideSub] = (subScores[d.overrideSub] || 0) + 7;
      }
    }
  }

  // Contextual boost for institutional/political actor on economic/administrative issues
  if (context.actor.role && ['political', 'administrative'].includes(context.actor.role.group)) {
    if (catScores.economic) catScores.economic += 1.5;
    if (catScores.administrative) catScores.administrative += 1.5;
  }

  const rankedCats = Object.entries(catScores).sort((a, b) => b[1] - a[1]);
  const rankedSubs = Object.entries(subScores).sort((a, b) => b[1] - a[1]);

  if (rankedCats.length === 0) {
    return {
      primaryCategory: 'uncertain',
      primarySub: null,
      secondaryCategories: [],
      subCategories: [],
      confidence: 'low',
      scores: {}
    };
  }

  const [primaryCategory, topScore] = rankedCats[0];
  const secondaryCategories = rankedCats
    .slice(1)
    .filter(([, score]) => score >= Math.max(3, topScore * 0.42))
    .map(([cat]) => cat);

  const primarySub = rankedSubs.length ? rankedSubs[0][0] : null;
  const subCategories = rankedSubs.slice(0, 4).map(([sub]) => sub);

  let confidence = 'medium';
  if (context.hasNegation || context.isAmbiguous) {
    confidence = 'low';
  } else if (topScore >= 6.5 && !context.isVague) {
    confidence = 'high';
  } else if (topScore < 4) {
    confidence = 'low';
  }

  return {
    primaryCategory,
    primarySub,
    secondaryCategories,
    subCategories,
    confidence,
    scores: catScores
  };
}
