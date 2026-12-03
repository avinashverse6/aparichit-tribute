# Garuda Puranam Court — Aparichit / Anniyan fan tribute

A lightweight, mobile-first fan-made tribute to the 2005 film *Aparichit* / *Anniyan*.
Visitors file a fictional "sin", the court consults the Garuda Puranam and hands back a verdict card they can copy and share.

Built with vanilla HTML, CSS and JavaScript. No frameworks, no build step, no paid APIs, no backend and no external audio files.

## Files

| File | Purpose |
| --- | --- |
| `index.html` | Markup for the entry screen, the form, the judgment card, the case log and the ticker |
| `style.css` | Mobile-first theme, pure CSS ember particles, vignette, flicker and reveal animations |
| `script.js` | Web Audio synthesis, the judgment engine, language toggle, localStorage case log and ticker |

## Features

- **Dramatic entry screen** with a typewriter warning and an "ENTER THE COURT" button.
- **Procedural sound** through the Web Audio API: ambient bass drone, typewriter clicks, scanning tone and a gavel-plus-thunder strike on the verdict. Mute or unmute from the top bar.
- **EN / HINGLISH toggle** switches every dialogue, label and verdict between English and dramatic Hinglish.
- **Judgment engine** maps a chosen category, or keywords in the incident text, to one of five Garuda Puranam punishments: Andhakupam, Kumbhipakam, Krimibhojanam, Vaitarani and Asipatravanam.
- **Judgment card** with a generated case ID, timestamp, warning monologue and a "Copy Verdict Card" button.
- **Local case log** keeps submitted cases in the browser's `localStorage`, so they appear under "Recent Court Judgments" without a server.
- **Live ticker** of fictional cases and verdicts.

## Run locally

Open `index.html` directly, or serve the folder:

```bash
python3 -m http.server 8000
```

Then visit <http://localhost:8000>.

## Deploy

The site is fully static, so GitHub Pages and Cloudflare Pages can publish the repository root as is. No build command or output directory is needed.

## Disclaimer

FAN-MADE TRIBUTE PROJECT FOR CREATIVE & ENTERTAINMENT PURPOSES ONLY. Inspired by the 2005 film Aparichit/Anniyan. This site does not promote vigilante justice or real-world harm.
