# Gelateria Ingredienti — nuova grafica (header + confronto + archivio)

Bundle completo del sito con l'interfaccia ridisegnata:

- **Header blu** con la tua foto `header-gelatoinfo.jpg` al suo posto, senza sovrapposizioni
- **Confronto** (3 step) e **Archivio** ridisegnati con lo stesso sistema
- **Promo "manifesto" in un angolo** (campagna Gelato sicuro 2027)
- **Nuova immagine social** `assets/og-image.jpg` (1200×630) — sostituisce la vecchia che rispondeva 404

## Come si mette online con GitHub

1. Crea un repository vuoto su GitHub (per esempio `gelateriaingredienti`).
2. Carica **tutto il contenuto di questa cartella**:
   - da web: "Add file → Upload files" e trascina qui i file (oppure lo ZIP decompresso);
   - da terminale:
     ```bash
     git init
     git add .
     git commit -m "Nuova grafica header, confronto e archivio"
     git branch -M main
     git remote add origin https://github.com/<tuo-utente>/<repo>.git
     git push -u origin main
     ```
3. **Settings → Pages → Build and deployment → Source: Deploy from a branch** →
   branch `main`, cartella `/ (root)` → **Save**.
4. In 1-2 minuti il sito è online su `https://<tuo-utente>.github.io/<repo>/`.

Per un dominio personale: **Settings → Pages → Custom domain** → digita
`gelateriaingredienti.com` → aggiungi i record DNS indicati da GitHub.

## Cosa contiene

| File | Cos'è |
|---|---|
| `index.html` | la homepage completa, già con header e sezioni nuovi |
| `app.js`, `archive-data.js`, `cerca-siti.js` | gli script del sito (invariati) |
| `assets/gi-hero-v2.css` | stili del nuovo header |
| `assets/gi-sections-v2.css` | stili di confronto e archivio |
| `assets/gi-corner.css` | stili del promo in un angolo |
| `*.jpg`, `*.png`, `*.webp` | immagini del sito + la foto del manifesto |
| `snippet-header.html` | il solo blocco header, da copiare in altre pagine |
| `snippet-corner-promo.html` | il solo blocco promo, da incollare prima di `</body>` |
| `ISTRUZIONI.md` | istruzioni per applicare i cambiamenti al sito di produzione |

## Note importanti

- I **link interni** del bundle puntano al sito di produzione
  (`https://gelateriaingredienti.com/...`): su GitHub Pages le pagine interne
  (`/aziende`, `/chi-sono`, le pagine archivio…) non sono incluse, quindi i link
  portano al sito già online. Se poi sposti il dominio su GitHub Pages, i link
  continueranno a funzionare: sono già sul dominio giusto.
- La **lingua** viene scelta dal browser e ricordata in `localStorage`: IT, DE, EN, ES
  sono già tradotte in `app.js`.
- L'`intro animata` (`intro-animato.html`) si mostra una volta per visita.
- Se preferisci le anteprime dei link con la nuova grafica, carica
  `assets/og-image.jpg` anche sul sito di produzione come `og-image.jpg`
  (la cartella del manifesto contiene anche l'anteprima dell'archivio).
