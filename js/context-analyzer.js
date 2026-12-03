/**
 * context-analyzer.js
 * Full-sentence contextual analyzer:
 * Identifies actor/institution, affected party, object/resource, main action,
 * intent, severity, repetition/pattern, consequences, negation, hypothetical framing,
 * and resolves ambiguous expressions (e.g., "paise uda diye", "haq maar liya", "baat maar di", "mujhe maar diya").
 */

import { normalizeUnicode, normalizePhoneticLatin, detectInputLanguage } from './language-normalizer.js';

const NEGATION_PATTERNS = [
  /\b(didn'?t|did not|never|not guilty|wasn'?t|were not|no corruption|no bribery|didn'?t steal|false allegation|falsely accused)\b/i,
  /\b(nahi kiya|nhi kiya|nahi liya|nahi di|nahi mara|kabhi nahi|bilkul nahi|galat aarop|jhootha ilzaam nahi)\b/i,
  /(नहीं किया|नहीं लिया|नहीं ली|नहीं दी|कभी नहीं|बिल्कुल नहीं|बेगुनाह है|कोई गलती नहीं)/
];

const HYPOTHETICAL_PATTERNS = [
  /\b(what if|suppose|imagine|hypothetically|in a movie|in a story|for example|just asking|fictional scenario)\b/i,
  /\b(agar koi|maan lo|man lo|kalpana|socho agar|ek kahani mein|film mein|example ke liye)\b/i,
  /(अगर कोई|मान लो|कल्पना करें|सोचो अगर|कहानी में|फ़िल्म में|उदाहरण के लिए)/
];

const REPETITION_PATTERNS = [
  /\b(always|repeatedly|every time|for years|regularly|habitually|again and again|every month|continuously)\b/i,
  /\b(har baar|baar baar|roz|rozana|hamesha|saalon se|har mahine|lagatar|aksar)\b/i,
  /(हर बार|बार-बार|रोज़|रोजाना|हमेशा|सालों से|हर महीने|लगातार)/
];

const DELIBERATE_INTENT_PATTERNS = [
  /\b(deliberately|intentionally|on purpose|knowingly|maliciously|planned|conspired)\b/i,
  /\b(jaan bujhkar|jaanbujhkar|soch samajhkar|saazish|iraade se|jaankar)\b/i,
  /(जानबूझकर|सोच-समझकर|साजिश|इरादे से)/
];

const ACCIDENTAL_PATTERNS = [
  /\b(by mistake|accidentally|unintentionally|by accident|sorry|apologized)\b/i,
  /\b(galti se|anjaane mein|bhool se|maafi maangi)\b/i,
  /(गलती से|अनजाने में|भूल से|माफी मांगी)/
];

const PUBLIC_RESOURCE_PATTERNS = [
  /\b(government|govt|public|taxpayer|panchayat|municipality|village fund|relief fund|charity|school fund|hospital fund|budget|tender|sarkari|janta|gaon ka paisa|chanda)\b/i,
  /(सरकारी|जनता|पब्लिक|पंचायत|टैक्स|फंड|बजट|टेंडर|राहत कोष|चंदा|गांव का पैसा)/
];

const GAME_SPENDING_PATTERNS = [
  /\b(match|cricket|ipl|dream11|betting|poker|casino|game|party|shopping|vacation|mall|weekend|apne hi paise|khud ke paise)\b/i,
  /(मैच|क्रिकेट|गेम|पार्टी|शॉपिंग|जुए|खुद के पैसे|अपने ही पैसे)/
];

const AFFECTED_GROUPS = [
  { key: 'poor_workers', re: /(गरीब|मजदूर|किसान|श्रमिक|gareeb|garib|majdoor|mazdoor|kisan|workers|labourers|poor|villagers|farmers)/i },
  { key: 'public_citizens', re: /(जनता|नागरिक|लोगों|गांव|समाज|janta|public|citizens|voters|taxpayers|people|community|residents)/i },
  { key: 'students_patients', re: /(छात्र|बच्चों|मरीज|रोगी|विद्यार्थी|students|children|patients|kids|elders|senior citizens)/i },
  { key: 'self_family', re: /(मेरा|मेरी|मुझे|मेरे परिवार|हमारा|mera|meri|mujhe|mere|hamara|my family|my father|my mother|me\b|my\b)/i },
  { key: 'women_marginalized', re: /(महिला|लड़की|दलित|आदिवासी|अल्पसंख्यक|woman|women|girl|dalit|minority|marginalized)/i }
];

const RESOURCES = [
  { key: 'public_funds', re: /(सरकारी पैसा|फंड|बजट|टैक्स|राहत कोष|government.*money|public.*fund|taxpayer|sarkari.*paisa|budget|tender)/i },
  { key: 'wages_salary', re: /(मजदूरी|वेतन|तनख्वाह|पगार|सैलरी|salary|wages|paycheck|majdoori|mazdoori|tankhwah|pagar)/i },
  { key: 'land_property', re: /(जमीन|खेत|मकान|दुकान|प्लॉट|संपत्ति|zameen|jameen|zamin|land|property|plot|house|farm|shop)/i },
  { key: 'food_medicine', re: /(खाना|दूध|दवा|दवाई|पानी|अनाज|food|milk|medicine|drug|water|ration|khana|dawai|doodh)/i },
  { key: 'records_evidence', re: /(रिकॉर्ड|फाइल|कागज|सबूत|दस्तावेज|एफआईआर|record|file|document|evidence|fir|paperwork)/i },
  { key: 'rights_dignity', re: /(हक|अधिकार|इज्जत|सम्मान|भरोसा|वादा|haq|rights|dignity|izzat|reputation|trust|promise|vaada)/i },
  { key: 'money_general', re: /(पैसा|पैसे|रुपये|उधार|कर्ज|पूंजी|money|cash|funds|loan|paisa|paise|udhar|udhaar|rupees)/i }
];

/**
 * Extract actor role from roles.json + optional accused field.
 */
function detectActor(rawText, accusedInput, roles) {
  const combined = `${accusedInput || ''} ${rawText || ''}`;
  const normCombined = normalizeUnicode(combined).toLowerCase();
  const phonCombined = normalizePhoneticLatin(combined);

  let matchedRole = null;
  for (const role of roles || []) {
    for (const trig of role.triggers || []) {
      const nt = normalizeUnicode(trig).toLowerCase();
      if (/[\u0900-\u097F]/.test(nt)) {
        if (normCombined.includes(nt)) {
          matchedRole = role;
          break;
        }
      } else {
        const re = new RegExp(`\\b${nt.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\b`, 'i');
        if (re.test(normCombined) || phonCombined.includes(normalizePhoneticLatin(nt))) {
          matchedRole = role;
          break;
        }
      }
    }
    if (matchedRole) break;
  }

  const explicitName = normalizeUnicode(accusedInput || '').trim();
  return {
    explicitName: explicitName || null,
    role: matchedRole
  };
}

/**
 * Contextual disambiguation for polysemous Indian expressions.
 */
function resolveAmbiguities(rawText, matches) {
  const norm = normalizeUnicode(rawText).toLowerCase();
  const phon = normalizePhoneticLatin(rawText);
  const disambiguations = [];
  const adjustedMatches = [];

  const isPublicMoney = PUBLIC_RESOURCE_PATTERNS.some((re) => re.test(norm));
  const isGameOrPersonalSpend = GAME_SPENDING_PATTERNS.some((re) => re.test(norm));

  // Case 1: "paise uda diye / पैसा उड़ा दिया"
  const hasPaiseUda = /(पैसा|पैसे)\s*उड़[ाा]|pais[ae]\s*uda/.test(norm) || phon.includes('pise uda') || phon.includes('paisa uda') || phon.includes('paise uda');
  if (hasPaiseUda) {
    if (isPublicMoney) {
      disambiguations.push({
        expression: 'paise uda diye',
        interpretation: 'public_fund_misappropriation',
        overrideCategory: 'economic',
        overrideSub: 'misappropriation',
        severityHint: 'high'
      });
    } else if (isGameOrPersonalSpend) {
      disambiguations.push({
        expression: 'paise uda diye',
        interpretation: 'personal_game_or_reckless_spending',
        suppressOffense: true,
        overrideCategory: 'benign_or_personal',
        overrideSub: 'personal_spending',
        severityHint: 'low'
      });
    } else {
      disambiguations.push({
        expression: 'paise uda diye',
        interpretation: 'ambiguous_spending_or_misuse',
        uncertain: true,
        severityHint: 'low'
      });
    }
  }

  // Case 2: "baat maar di / बात मार दी" -> interrupting, NOT physical violence
  if (/(बात\s*मार|baat\s*maar|bat\s*mar)/.test(norm) || phon.includes('bat mar')) {
    disambiguations.push({
      expression: 'baat maar di',
      interpretation: 'interrupted_or_dismissed_point',
      overrideCategory: 'ethical',
      overrideSub: 'arrogance',
      severityHint: 'low'
    });
  }

  // Case 3: "mujhe maar diya / मुझे मार दिया" -> check figurative vs literal violence
  const hasMaarDiya = /(मुझे\s*मार\s*दिया|mujhe\s*maar\s*diya|jaan\s*le\s*li)/.test(norm);
  const figurativeCues = /(हँसा|हंसा|मज़ाक|बोर|थका|गर्मी|काम से|इंतज़ार|joke|laugh|bored|exam|homework|garmi|intezar|hansa)/i.test(norm);
  if (hasMaarDiya && figurativeCues) {
    disambiguations.push({
      expression: 'mujhe maar diya',
      interpretation: 'figurative_expression',
      suppressOffense: true,
      overrideCategory: 'benign_or_personal',
      overrideSub: 'figurative_speech',
      severityHint: 'low'
    });
  } else if (hasMaarDiya) {
    disambiguations.push({
      expression: 'mujhe maar diya',
      interpretation: 'possible_violence_or_hyperbole',
      uncertain: true,
      severityHint: 'medium'
    });
  }

  // Filter or adjust ambiguous matches based on disambiguation
  const suppressOffense = disambiguations.some((d) => d.suppressOffense);
  for (const m of matches) {
    if (suppressOffense && m.ambiguous) continue;
    adjustedMatches.push(m);
  }

  return { disambiguations, adjustedMatches, suppressOffense };
}

export function analyzeContext(rawText, accusedInput, rawMatches, roles) {
  const norm = normalizeUnicode(rawText);
  const detectedLang = detectInputLanguage(norm);
  const actor = detectActor(norm, accusedInput, roles);

  const affected = AFFECTED_GROUPS.filter((g) => g.re.test(norm)).map((g) => g.key);
  const resources = RESOURCES.filter((r) => r.re.test(norm)).map((r) => r.key);

  const hasNegation = NEGATION_PATTERNS.some((re) => re.test(norm));
  const isHypothetical = HYPOTHETICAL_PATTERNS.some((re) => re.test(norm));
  const isRepeated = REPETITION_PATTERNS.some((re) => re.test(norm));
  const isDeliberate = DELIBERATE_INTENT_PATTERNS.some((re) => re.test(norm));
  const isAccidental = ACCIDENTAL_PATTERNS.some((re) => re.test(norm));
  const isPublicScale = PUBLIC_RESOURCE_PATTERNS.some((re) => re.test(norm)) ||
    affected.includes('public_citizens') ||
    affected.includes('poor_workers') ||
    (actor.role && ['political', 'administrative', 'institutional'].includes(actor.role.group));

  const { disambiguations, adjustedMatches, suppressOffense } = resolveAmbiguities(norm, rawMatches);

  // Determine intent
  let intent = 'unspecified';
  if (isDeliberate) intent = 'deliberate';
  else if (isAccidental) intent = 'accidental';
  else if (adjustedMatches.some((m) => ['bribery', 'embezzlement', 'fraud', 'forgery', 'extortion', 'threats', 'framing', 'suppression'].includes(m.sub))) {
    intent = 'inferred_deliberate';
  }

  // Determine severity
  let severity = 'low';
  const topWeight = adjustedMatches.length ? adjustedMatches[0].weight : 0;
  if (suppressOffense || hasNegation) {
    severity = 'low';
  } else if (topWeight >= 5 && (isPublicScale || isRepeated || isDeliberate || adjustedMatches.length >= 2)) {
    severity = 'high';
  } else if (topWeight >= 4 || isRepeated || isPublicScale) {
    severity = 'medium';
  }

  // Determine ambiguity / uncertainty
  const wordCount = norm.split(/\s+/).filter(Boolean).length;
  const isVague = wordCount < 4 || (adjustedMatches.length === 0 && disambiguations.length === 0);
  const isAmbiguous = isVague || disambiguations.some((d) => d.uncertain);

  return {
    rawText: norm,
    detectedLang,
    actor,
    affected,
    resources,
    intent,
    severity,
    isRepeated,
    isPublicScale,
    hasNegation,
    isHypothetical,
    isAccidental,
    isVague,
    isAmbiguous,
    suppressOffense,
    disambiguations,
    matches: adjustedMatches
  };
}
