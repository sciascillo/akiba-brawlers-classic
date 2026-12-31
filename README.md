# 🥊 Akiba Brawlers Classic — v1.4

[![🥟 Buy me a Panzerotto](https://img.shields.io/badge/%F0%9F%A5%9F_Buy_me_a_Panzerotto-B30D1E?style=for-the-badge&labelColor=08080D)](https://buymeacoffee.com/sciascillo)

**▶ [GIOCA ORA](https://sciascillo.github.io/akiba-brawlers-classic/)**

![Akiba Brawlers Classic](assets/logo.png)

![Akiba Brawlers Classic — Akihabara](anteprima-classic.jpg?v=3)

Picchiaduro 2D giocabile nel browser: **5 lottatori** e **7 stage animati**
tra Tokyo e Osaka — Akihabara, Tempio Sensoji, Dotonbori Ponte, Kabukicho
Gate, Den Den Town, Mitaka e Odaiba - Diver City, col Gundam che si trasforma
davanti alla folla. Sprite, stage, logo, musiche e voce dell'annunciatore
forniti da Francesco.

Nato come "Super Mugen Fighter", dalla v0.3 il gioco si chiama
**Akiba Brawlers Classic**, con restyling completo rosso/nero/bianco in stile logo.

## Roster

In ordine di selezione:

| Lottatore | Stile | Speciale |
|---|---|---|
| **sciascillo** | Guardia pesante, più vita e potenza | Restauro del retrogame |
| **Bass** | Passo leggero, veloce, salta alto | Non indugiamo oltre |
| **Zechs** | Pugni rossi, equilibrato e cattivo | La cometa rossa |
| **Momo Gunplagirl** | Gunpla e artiglieria | Renault FT |
| **Enigmimmo** | L'ombra enigmatica | Lettera Minatoria (confusione) |

Ogni personaggio usa i frame veri della sua sprite sheet: idle animato,
camminata, accovacciato, salto, pugno, pugno basso, calcio, spazzata,
speciale, parata, colpito, K.O., vittoria e provocazione.

## Come si gioca

- **Modalità:** Arcade (5 tappe, finale mirror), VS CPU, 2 giocatori sulla stessa tastiera e CPU VS CPU
- **Selezione:** clicca le schede, oppure A/D + F (P1) e ←/→ + , (P2); con la CPU, **R** sceglie l'avversario a caso
- **Match:** al meglio dei 3 round, 60 secondi a round

| Azione | Giocatore 1 | Giocatore 2 |
|---|---|---|
| Muoviti | A / D | ← / → |
| Salto | W | ↑ |
| Accovacciato | S | ↓ |
| Pugno | F | , |
| Calcio | G | . |
| Speciale (25 energia) | H | / |
| Provocazione | T | L |
| Parata | tieni **indietro** | tieni **indietro** |

Accovacciato + pugno/calcio = colpi bassi e spazzata. Si può colpire anche
in salto. **P** pausa • **M** audio • **Q** torna alla selezione.
Su telefono compaiono i pulsanti touch.

**Controller** (comandi giapponesi PlayStation): croce direzionale o stick
sinistro per muoversi, **○** conferma e salto, **✕** annulla/indietro,
**□** pugno, **△** calcio, **R1** speciale, **L1** provocazione,
**Start** pausa, **Select** selezione. Funziona anche nei menu e con un
secondo controller per il giocatore 2.

## Tecnica

Il gioco è HTML5 Canvas + JavaScript, nessuna libreria: `tools/template.html`
è il sorgente, `tools/build.py` incorpora gli asset in `index.html` e
`tools/simulate.js` esegue i test headless (combattimento, parata, speciale,
spazzata, K.O., round successivo, CPU, frame sprite). Gli stage aggiuntivi
sono elencati in `stages.json` e caricati da `assets/stages/`.

```sh
python3 tools/build.py
node tools/simulate.js
```

Musiche di Francesco: Start Song a start/menu, Select Your Challenger in
selezione personaggio/livello e, in partita, il tema casuale di uno dei due
lottatori. La voce dell'annunciatore è di Francesco (Round 1/2/3, Fight,
K.O. e gli annunci di menu/selezione già integrati).

## Prossimi passi possibili

- Voci restanti dell'annunciatore: i "vince" dei 5 personaggi, il campione
  e le frasi delle speciali
- Dati veri dei personaggi da Francesco: descrizioni e statistiche definitive
- Nuovi stage e nuovi lottatori dalle sue sprite sheet
