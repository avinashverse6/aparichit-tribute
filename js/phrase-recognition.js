/**
 * phrase-recognition.js
 * Recognizes multi-word expressions, idioms, slang phrases, compound verbs,
 * and single words across Devanagari Hindi, inconsistent Hinglish, English, and regional variants.
 * Prioritizes multi-word expressions over isolated tokens.
 */

import {
  normalizeUnicode,
  normalizePhoneticLatin,
  boundedLevenshtein,
  tokenize,
  stemToken
} from './language-normalizer.js';

function isDevanagari(str) {
  return /[\u0900-\u097F\u0A80-\u0AFF]/.test(str);
}

function escapeRegex(str) {
  return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

/**
 * Matches all relevant lexical entries against the input text.
 * Returns deduplicated matches sorted by specificity (phrase length * weight).
 */
export function recognizeExpressions(rawText, entries) {
  const normText = normalizeUnicode(rawText).toLowerCase();
  const phoneticText = normalizePhoneticLatin(rawText);
  const rawTokens = tokenize(rawText);
  const phoneticTokens = phoneticText.split(' ').filter(Boolean);
  const stemmedTokens = new Set(rawTokens.map(stemToken));

  const matches = [];
  const seenEntryTerms = new Set();

  for (const entry of entries) {
    if (!entry || !entry.term) continue;
    const candidates = [entry.term, ...(entry.variants || [])];
    let bestHit = null;

    for (const cand of candidates) {
      if (!cand) continue;
      const normCand = normalizeUnicode(cand).toLowerCase();
      const wordCount = normCand.split(/\s+/).filter(Boolean).length;
      const dev = isDevanagari(normCand);

      // 1. Exact / normalized substring match for multi-word or Devanagari/Gujarati phrases
      if (wordCount > 1 || dev) {
        if (normText.includes(normCand)) {
          bestHit = { matchedText: cand, matchType: wordCount > 1 ? 'phrase_exact' : 'dev_exact', wordCount };
          break;
        }
        // Phonetic multi-word match for Latin/Hinglish
        if (!dev) {
          const phonCand = normalizePhoneticLatin(cand);
          if (phonCand.length >= 4 && phoneticText.includes(phonCand)) {
            bestHit = { matchedText: cand, matchType: 'phrase_phonetic', wordCount };
            break;
          }
        }
      } else {
        // 2. Single-word boundary match (avoid false substring hits like "con" in "economy")
        const re = new RegExp(`(^|[\\s,.;:!?()'"-])${escapeRegex(normCand)}($|[\\s,.;:!?()'"-])`, 'i');
        if (re.test(normText)) {
          bestHit = { matchedText: cand, matchType: 'word_exact', wordCount: 1 };
          break;
        }
        // Stem match
        const stemCand = stemToken(normCand);
        if (stemCand.length >= 4 && stemmedTokens.has(stemCand)) {
          bestHit = { matchedText: cand, matchType: 'word_stem', wordCount: 1 };
          break;
        }
        // Phonetic + typo-tolerant match for words >= 5 chars
        const phonCand = normalizePhoneticLatin(cand);
        if (phonCand.length >= 5) {
          for (const pt of phoneticTokens) {
            if (pt === phonCand) {
              bestHit = { matchedText: cand, matchType: 'word_phonetic', wordCount: 1 };
              break;
            }
            if (pt.length >= 5 && boundedLevenshtein(pt, phonCand, 1) <= 1) {
              bestHit = { matchedText: cand, matchType: 'word_fuzzy', wordCount: 1 };
              break;
            }
          }
          if (bestHit) break;
        }
      }
    }

    if (bestHit && !seenEntryTerms.has(entry.term)) {
      seenEntryTerms.add(entry.term);
      // Phrases get a strong priority boost over isolated words
      const phraseBoost = bestHit.wordCount > 1 ? 1.65 : 1.0;
      const fuzzyPenalty = bestHit.matchType === 'word_fuzzy' ? 0.78 : 1.0;
      const effectiveScore = Number(((entry.weight || 3) * phraseBoost * fuzzyPenalty).toFixed(2));

      matches.push({
        term: entry.term,
        matchedText: bestHit.matchedText,
        matchType: bestHit.matchType,
        wordCount: bestHit.wordCount,
        category: entry.category,
        sub: entry.sub,
        weight: entry.weight || 3,
        effectiveScore,
        ambiguous: Boolean(entry.ambiguous),
        notes: entry.notes || ''
      });
    }
  }

  matches.sort((a, b) => b.effectiveScore - a.effectiveScore || b.wordCount - a.wordCount);
  return matches;
}
