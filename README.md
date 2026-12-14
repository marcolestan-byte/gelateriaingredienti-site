# Gelateria Ingredienti — nuova grafica (header + confronto + archivio + promo)

Bundle completo del sito con l'interfaccia ridisegnata:

- **Header blu** con la tua foto `header-gelatoinfo.jpg` al suo posto, senza sovrapposizioni
- **Confronto** (3 step) e **Archivio** ridisegnati con lo stesso sistema
- **Promo "manifesto" in un angolo** (campagna Gelato sicuro 2027), in basso a destra
- **Nuova immagine social** `og-image.jpg` (1200×630) — sostituisce la vecchia che rispondeva 404

## ⚠️ Se hai già caricato la versione precedente

Nella prima versione i tre CSS erano dentro la cartella `assets/`.
Se li hai caricati **in root** (come nella maggior parte dei casi), i link
nell'HTML puntavano a `assets/…` → 404 → **il sito restava senza stili**.

La versione di questo ZIP è già corretta: i tre CSS sono **in root** e
`index.html` li richiama senza cartella. Nel repo basta **sostituire
`index.html`** (drag & drop del file, GitHub chiede di confermare la
sovrascrittura). I CSS non vanno ripetuti: sono già corretti.

## Come si pubblica

**Netlify (produzione, gelateriaingredienti.com)** — il repo è già collegato:
basta il commit di `index.html` e il deploy parte da solo.

**GitHub Pages** — non è ancora attivo (l'URL dà 404):
**Settings → Pages → Build and deployment → Source: Deploy from a branch** →
branch `main`, cartella `/ (root)` → **Save**.
Il sito sarà online su `https://<utente>.github.io/<repo>/`.
Per il dominio: **Settings → Pages → Custom domain** → `gelateriaingredienti.com`
e i record DNS che GitHub ti indica.

## Cosa contiene

| File | Cos'è |
|---|---|
| `index.html` | la homepage completa, già con header e sezioni nuovi |
| `gi-hero-v2.css` | stili del nuovo header |
| `gi-sections-v2.css` | stili di confronto e archivio |
| `gi-corner.css` | stili del promo in un angolo |
| `app.js`, `archive-data.js`, `cerca-siti.js` | gli script del sito (invariati) |
| `*.jpg`, `*.png`, `*.webp` | immagini del sito + il poster del manifesto |
| `snippet-header.html` | il solo blocco header, da copiare nelle altre pagine |
| `snippet-corner-promo.html` | il solo blocco promo, da incollare prima di `</body>` |
| `ISTRUZIONI.md` | istruzioni per applicare i cambiamenti al sito di produzione |
| `anteprima-*.png` | screenshot del risultato |

## Note

- I **link interni** del bundle puntano al sito di produzione
  (`https://gelateriaingredienti.com/…`): su GitHub Pages le pagine interne non
  sono incluse, quindi i link portano al sito già online. Se poi sposti il
  dominio su GitHub Pages i link continuano a funzionare.
- La **lingua** viene scelta dal browser e ricordata in `localStorage`:
  IT, DE, EN, ES sono già tradotte in `app.js`.
- L'`intro animata` (`intro-animato.html`) si mostra **una volta per visita** e
  copre la pagina per qualche secondo: per vedere subito il sito, salta l'intro
  o apri la pagina con `?intro=0` in fondo all'indirizzo.
- La card campagna usa ancora `gelato-sicuro-2027-it.webp`, che è la versione
  **vecchia** del poster. Per la versione nuova (quella con "Senza glutine? Solo
  in coppetta, non nel cono.") basta sostituire quel file con
  `manifesto-gelato-sicuro-it.jpg` riconvertito in webp.
