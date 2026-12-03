# Lexical Data Sources, Inventory & Licences

## Bundled Verified Coverage
The bundled JSON files in `/data/` contain **190 unique curated headwords** expanding to **1,111 unique lexical forms** (with **7 duplicates removed** during build). Exact counts are recorded in `data/inventory.json`.

- **Source:** Original curated multilingual vocabulary built specifically for this project.
- **Licence:** MIT (free to redistribute on GitHub Pages with no external API dependency).

## Scaling Toward 100,000+ Entries (External Licensed Corpora)
This project intentionally does **not** fabricate or inflate word counts. To scale the static JSON shards toward 100,000+ genuine lexical entries, use `scripts/import_lexicon.py` with verified, legally compatible resources:

1. **Open English WordNet (OEWN)**
   - Licence: **CC BY 4.0**
   - Attribution required: Open English WordNet / Princeton WordNet.
   - Safe for GitHub Pages redistribution with attribution.

2. **Wiktionary Extracts via Kaikki.org (Hindi, English, Regional)**
   - Licence: **CC BY-SA 4.0 / GFDL**
   - Attribution & Share-Alike required.

3. **IIT Bombay Hindi WordNet / IndoWordNet**
   - Licence: Check CFILT, IIT Bombay terms before public redistribution (many releases restrict commercial redistribution and require explicit citation).
