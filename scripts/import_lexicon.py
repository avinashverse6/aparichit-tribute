#!/usr/bin/env python3
"""
scripts/import_lexicon.py
Data preparation pipeline for expanding the Garuda Puranam Tribute lexicon
toward 100,000+ verified unique entries using legitimately licensed open corpora.

Supported input formats:
  1. Kaikki.org / Wiktionary JSONL extracts (CC BY-SA 4.0 / GFDL)
  2. Open English WordNet JSON/TSV extracts (CC BY 4.0)
  3. IndoWordNet / IIT Bombay Hindi WordNet TSV (verify CFILT licence before redistribution!)

Usage:
  python3 scripts/import_lexicon.py --input path/to/corpus.jsonl --lang hi --domain hindi --licence "CC BY-SA 4.0" --source "Wiktionary via Kaikki.org"
"""

import argparse
import json
import os
import unicodedata

def normalize_term(text: str) -> str:
    s = unicodedata.normalize("NFC", text.strip().lower())
    s = s.replace("\u093C", "").replace("\u0901", "\u0902")
    return " ".join(s.split())

def load_existing_terms(data_dir: str) -> set:
    seen = set()
    for root, _, files in os.walk(data_dir):
        for fn in files:
            if not fn.endswith(".json") or fn == "inventory.json":
                continue
            with open(os.path.join(root, fn), "r", encoding="utf-8") as f:
                payload = json.load(f)
            for entry in payload.get("entries", []):
                seen.add(normalize_term(entry.get("term", "")))
                for v in entry.get("variants", []):
                    seen.add(normalize_term(v))
    return seen

def import_jsonl(input_path: str, lang: str, domain: str, licence: str, source: str, out_path: str, data_dir: str, limit: int = 50000):
    seen = load_existing_terms(data_dir)
    new_entries = []
    duplicates = 0

    with open(input_path, "r", encoding="utf-8") as f:
        for line in f:
            if len(new_entries) >= limit:
                break
            line = line.strip()
            if not line:
                continue
            obj = json.loads(line)
            word = obj.get("word") or obj.get("lemma") or ""
            key = normalize_term(word)
            if not key or len(key) < 2:
                continue
            if key in seen:
                duplicates += 1
                continue
            seen.add(key)
            senses = obj.get("senses") or []
            gloss = ""
            if senses and isinstance(senses[0], dict):
                glosses = senses[0].get("glosses") or []
                gloss = glosses[0] if glosses else ""
            new_entries.append({
                "term": word.strip(),
                "variants": [],
                "lang": lang,
                "type": "phrase" if " " in word.strip() else "word",
                "category": "general_lexical",
                "sub": domain,
                "weight": 1,
                "ambiguous": False,
                "notes": gloss[:140]
            })

    os.makedirs(os.path.dirname(out_path), exist_ok=True)
    with open(out_path, "w", encoding="utf-8") as out:
        json.dump({
            "domain": domain,
            "source": source,
            "licence": licence,
            "entryCount": len(new_entries),
            "totalForms": len(new_entries),
            "duplicatesSkipped": duplicates,
            "entries": new_entries
        }, out, ensure_ascii=False, indent=2)

    print(f"Imported {len(new_entries)} unique entries to {out_path} ({duplicates} duplicates skipped).")

if __name__ == "__main__":
    p = argparse.ArgumentParser()
    p.add_argument("--input", required=True)
    p.add_argument("--lang", required=True, choices=["hi", "hinglish", "en", "sa", "regional"])
    p.add_argument("--domain", required=True)
    p.add_argument("--licence", required=True)
    p.add_argument("--source", required=True)
    p.add_argument("--out", default="data/hindi/imported.json")
    p.add_argument("--limit", type=int, default=50000)
    args = p.parse_args()
    import_jsonl(args.input, args.lang, args.domain, args.licence, args.source, args.out, "data", args.limit)
