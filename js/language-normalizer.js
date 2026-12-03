/**
 * language-normalizer.js
 * Unicode normalization, Devanagari folding, Roman Hindi (Hinglish) phonetic normalization,
 * bounded Levenshtein typo tolerance, suffix/inflection awareness, and script/language detection.
 */

const DEVANAGARI_RE = /[\u0900-\u097F]/g;
const GUJARATI_RE = /[\u0A80-\u0AFF]/g;
const LATIN_RE = /[A-Za-z]/g;

/**
 * Normalize Unicode to NFC, collapse whitespace, fold Devanagari nuqta & chandrabindu variants.
 */
export function normalizeUnicode(text) {
  if (!text) return '';
  let s = String(text).normalize('NFC');
  // Normalize smart quotes and dandas
  s = s.replace(/[“”„]/g, '"').replace(/[‘’‚]/g, "'").replace(/।/g, '.');
  // Fold Devanagari nuqta combinations (क़->क, ख़->ख, ग़->ग, ज़->ज, ड़->ड, ढ़->ढ, फ़->फ)
  s = s.replace(/\u093C/g, '');
  // Normalize chandrabindu to anusvara for matching
  s = s.replace(/\u0901/g, '\u0902');
  return s.replace(/\s+/g, ' ').trim();
}

/**
 * Roman Hindi / Hinglish phonetic normalizer.
 * Maps inconsistent spellings like:
 *   hadapp / hadap -> hadap
 *   choona / chuna -> chuna
 *   ghotaala / ghotalaa / ghotala -> gotala
 *   phasaya / fasaya -> fasaya
 *   zameen / jameen / zamin -> jamin
 *   khagaya / kha gaya -> ka gya
 */
export function normalizePhoneticLatin(text) {
  let s = normalizeUnicode(text).toLowerCase();
  s = s.replace(/[^a-z0-9\s'-]/g, ' ');
  // Common Indian phonetic equivalences
  s = s.replace(/ph/g, 'f');
  s = s.replace(/sh/g, 's');
  s = s.replace(/chh/g, 'c');
  s = s.replace(/ch/g, 'c');
  s = s.replace(/kh/g, 'k');
  s = s.replace(/gh/g, 'g');
  s = s.replace(/bh/g, 'b');
  s = s.replace(/dh/g, 'd');
  s = s.replace(/th/g, 't');
  s = s.replace(/jh/g, 'j');
  s = s.replace(/z/g, 'j');
  s = s.replace(/w/g, 'v');
  s = s.replace(/q/g, 'k');
  s = s.replace(/ee/g, 'i');
  s = s.replace(/oo/g, 'u');
  s = s.replace(/aa/g, 'a');
  // Collapse repeated letters (e.g., hadapp -> hadap, liyaa -> liya)
  s = s.replace(/([a-z])\1+/g, '$1');
  // Normalize common Hinglish compound verb spacing
  s = s.replace(/\bkhagaya\b|\bkagaya\b/g, 'ka gaya');
  s = s.replace(/\bkagya\b|\bkhagya\b/g, 'ka gaya');
  s = s.replace(/\bdiyaa?\b/g, 'diya');
  s = s.replace(/\bliyaa?\b/g, 'liya');
  s = s.replace(/\bgy[ae]\b/g, 'gaya');
  return s.replace(/\s+/g, ' ').trim();
}

/**
 * Strip common Hindi/Hinglish/English inflectional suffixes for stem fallback.
 */
export function stemToken(token) {
  if (!token || token.length < 4) return token;
  if (/[\u0900-\u097F]/.test(token)) {
    return token.replace(/(ियों|ों|ना|ने|नी|ता|ते|ती|कर|या|ये|यी)$/, '');
  }
  return token.replace(/(ing|ed|es|s|na|ne|ni|baaz|khor|giri|pan)$/, '');
}

/**
 * Detect script & likely input language: 'hi' | 'hinglish' | 'en' | 'mixed'
 */
export function detectInputLanguage(text) {
  const clean = normalizeUnicode(text);
  const devCount = (clean.match(DEVANAGARI_RE) || []).length;
  const gujCount = (clean.match(GUJARATI_RE) || []).length;
  const latCount = (clean.match(LATIN_RE) || []).length;

  if ((devCount > 0 || gujCount > 0) && latCount > 8) return 'mixed';
  if (devCount > 0 || gujCount > 0) return 'hi';

  const hinglishMarkers = /\b(usne|mera|meri|mere|kar|kiya|kiye|diya|liya|gaya|gayi|nahi|nhi|hai|hain|tha|thi|the|paise|paisa|dost|neta|gaon|log|logo|hum|tum|aap|sab|bohot|bahut|kyunki|lekin|aur|wala|wali|wale|ka|ki|ke|ko|se|mein|par|pe)\b/i;
  if (hinglishMarkers.test(clean)) return 'hinglish';
  return 'en';
}

/**
 * Bounded Levenshtein distance (early exit if distance > maxDist) for typo tolerance.
 */
export function boundedLevenshtein(a, b, maxDist = 1) {
  if (a === b) return 0;
  if (!a || !b) return maxDist + 1;
  if (Math.abs(a.length - b.length) > maxDist) return maxDist + 1;

  const prev = new Array(b.length + 1);
  const curr = new Array(b.length + 1);
  for (let j = 0; j <= b.length; j++) prev[j] = j;

  for (let i = 1; i <= a.length; i++) {
    curr[0] = i;
    let rowMin = curr[0];
    for (let j = 1; j <= b.length; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      curr[j] = Math.min(prev[j] + 1, curr[j - 1] + 1, prev[j - 1] + cost);
      if (curr[j] < rowMin) rowMin = curr[j];
    }
    if (rowMin > maxDist) return maxDist + 1;
    for (let j = 0; j <= b.length; j++) prev[j] = curr[j];
  }
  return prev[b.length];
}

export function tokenize(text) {
  const clean = normalizeUnicode(text).toLowerCase();
  return clean.split(/[\s,.;:!?()[\]"'\/\\|—–-]+/).filter(Boolean);
}
