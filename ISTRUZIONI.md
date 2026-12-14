# Gelateria Ingredienti — nuova grafica (header, confronto, archivio)

## 1. Cosa cambia

**La tua foto blu `header-gelatoinfo.jpg` resta al suo posto**, ma non viene più usata
come sfondo dietro al testo: occupa una sua area dedicata a destra, intera e leggibile.
Sparisce la sovrapposizione testo-su-testo che rendeva illeggibile il vecchio header.

Stessa identità per **confronto** e **archivio**: blu profondo, crema, pistacchio, ambra.
Tutte le funzioni, gli ID e le traduzioni restano identici.

## 2. File

| File | Dove va |
|---|---|
| `assets/gi-hero-v2.css` | header |
| `assets/gi-sections-v2.css` | confronto e archivio |
| `assets/gi-corner.css` | promo in un angolo |
| `snippet-header.html` | il blocco header (sostituisce `<header class="top">` + `<nav class="quick-nav">`) |
| `snippet-corner-promo.html` | il blocco promo (prima di `</body>`) |

## 3. Installazione sul sito di produzione

**A. Carica i tre CSS** in `/assets/` sul sito e linkali nel `<head>` di ogni pagina,
**dopo** gli stili esistenti:

```html
<link rel="stylesheet" href="/assets/gi-hero-v2.css">
<link rel="stylesheet" href="/assets/gi-sections-v2.css">
<link rel="stylesheet" href="/assets/gi-corner.css">
```

**B. Sostituisci l'header**: elimina `<header class="top">…</header>` e
`<nav class="quick-nav">…</nav>` e incolla al loro posto il contenuto di
`snippet-header.html`.

**C. Aggiungi l'icona di ricerca** nel campo di ricerca dell'archivio: sostituisci

```html
<div style="display:flex; gap:8px;"><input type="text" id="searchArchive" …>
```

con

```html
<div class="gi-search-wrap"><svg class="gi-search-ico" viewBox="0 0 24 24" fill="none"
 stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><circle cx="11" cy="11"
 r="7"/><path d="M20 20l-3.7-3.7"/></svg><input type="text" id="searchArchive" …>
```

**D. Incolla il promo** `snippet-corner-promo.html` subito prima di `</body>`
in ogni pagina.

**E. Non toccare nient'altro**: gli ID sono identici a quelli di prima
(`statAziende`, `statProdotti`, `statCategorie`, `btnInstall`, `iosInstallHint`,
`androidInstallHint`, `btnLangIT/DE/EN/ES`, `hlVet`, `hlMap`, `hlNina`,
`nav-notizie`): `app.js` continua a funzionare senza modifiche.
La classe `nav-notizie` sulla voce "Rivista" serve al pallino rosso news: va mantenuta.

## 4. Cosa è cambiato nel design

- **Hero blu profondo** con luci radiali e grana sottile al posto del blu acqua piatto.
- **La foto non è più tagliata** né sovrapposta: "So much confusion, little clarity.",
  il wordmark e "Impartial Comparison" si leggono tutti.
- **Gerarchia netta**: un solo pulsante pieno (Confronta), gli altri in vetro.
- **Icone SVG** al posto delle emoji nella navigazione.
- **Siti collegati** in chip tratteggiati in tono unico (prima: rosso/violetto/orange).
- **Confronto**: badge numerati, riquadri "Base" e "Opzione A" colorati per significato,
  campi con focus blu, tabella risultato con intestazione blu, righe alternate e
  colonna "Base" evidenziata.
- **Archivio**: barra filtri in vetro, icona di ricerca, intestazione tabella blu
  fissa, righe alternate, badge del conteggio, pannelli espandibili coerenti.
- **Rail categorie** (sx e dx): da pillole a schede con accento blu.
- **Promo in un angolo**: il manifesto "Io mangio un gelato sicuro!" in basso a destra,
  sopra il pulsante "Cerca nei siti"; cliccandolo si scarica il poster da vetrina.
- **Testi già tradatti** IT/DE/EN/ES: solo chiavi i18n già esistenti in `app.js`.

## 5. Bonus

- `assets/og-image.jpg` (1200×630): l'`og:image` del sito puntava a un file che
  rispondeva **404**. Caricalo come `og-image.jpg` e le anteprime dei link su
  WhatsApp/Facebook/LinkedIn smettono di uscire vuote.
- La card campagna usa ancora `gelato-sicuro-2027-it.webp`, che è la versione
  **vecchia** del poster. Se vuoi la versione nuova (quella con "Senza glutine? Solo in
  coppetta, non nel cono."), sostituisci quel file con
  `manifesto-gelato-sicuro-it.jpg` riconvertito in webp.
- Se preferisci l'anteprima social già pronta, c'è anche `assets/og-card.jpg`.
