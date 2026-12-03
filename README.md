# Garuda Puranam — Aparichit / Anniyan Digital Exhibition

An unofficial, client-side digital exhibition and fictional satirical court inspired by *Aparichit / Anniyan* (2005) and *Garuda Puranam*. Built with modular vanilla HTML, CSS, and ES-module JavaScript — zero frameworks, zero backend, 100% GitHub Pages compatible.

## Features
- **3-Language System:** Devanagari Hindi (`हिन्दी`, default on first visit), `Hinglish`, and `English` with `localStorage` persistence.
- **Lazy-Loaded Modular Lexicon:** 190 curated headwords (1,111 unique lexical forms) across Hindi, Hinglish, English, slang, idioms, legal, mythology, regional, and social roles (`data/inventory.json`). Expandable toward 100,000+ entries via `scripts/import_lexicon.py`.
- **Contextual NLP Engine:** Phrase-first recognition, Roman Hindi phonetic folding, bounded typo tolerance, negation & hypothetical detection, and disambiguation of polysemous expressions.
- **Editorial Museum Identity:** Preserves the obsidian/charcoal/burgundy/antique-gold aesthetic, Seven Narakas exhibition, single-focus sealed Decree view, 1080×1350 PNG Decree export, optional sound (OFF by default), and local Case Archives.
- **In-Browser Test Suite:** Open `tests/test-runner.html` on a local server or GitHub Pages to run all 105 test complaints directly in the browser.
