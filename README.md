# 🥊 Akiba Brawlers — v0.66

**▶ [GIOCA ORA](https://sciascillo.github.io/akiba-brawlers/)**

![Akiba Brawlers](assets/logo.png)

![Akiba Brawlers — Akihabara](anteprima.jpg?v=2)

Picchiaduro 2D giocabile nel browser: **5 lottatori** e **7 stage animati**
tra Tokyo e Osaka — Akihabara, Tempio Sensoji, Dotonbori Ponte, Kabukicho
Gate, Den Den Town, Mitaka e Odaiba - Diver City, col Gundam che si trasforma
davanti alla folla. Sprite, stage, logo, musiche e voce dell'annunciatore
forniti da Francesco.

Nato come "Super Mugen Fighter", dalla v0.3 il gioco si chiama
**Akiba Brawlers**, con restyling completo rosso/nero/bianco in stile logo.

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
in salto. Tenere **indietro** fa camminare indietro con l'animazione di
camminata al contrario; la posa di parata compare solo quando un colpo sta
arrivando o è appena stato parato. **P** pausa • **M** audio • **Q** torna
alla selezione. Su telefono compaiono i pulsanti touch.

### Combo universali (v0.66)

Le sequenze continuano **solo se il colpo va a segno**: premi il tasto
successivo durante l'animazione del colpo corrente (buffer degli input) e
il recupero viene cancellato. Danno scalato 100% / 85% / 70%, massimo
3 colpi, niente infinite. La CPU le usa anche lei.

| Combo (P1) | Sequenza |
|---|---|
| F → F → G | pugno, pugno, calcio finale con knockdown |
| F → F → F | triplo pugno, più veloce e sicuro |
| F → G | pugno e calcio rapidi |
| G → F | calcio e pugno di rientro (anche se il calcio viene parato) |
| S+F → S+F → S+G | catena bassa con spazzata finale |
| S+F → F → G | parti basso, chiudi in piedi |
| F → F → H / G → H | cancel nella speciale (25 energia) |
| Salto+G → F → G | calcio in salto, atterri e continui |
| Avanti+G | calcio in avanzamento per chiudere la distanza |

Per il Giocatore 2 i tasti sono **,** (pugno), **.** (calcio) e **/**
(speciale); col controller □ / △ / R1.

**Controller** (comandi giapponesi PlayStation): croce direzionale o stick
sinistro per muoversi, **○** conferma e salto, **✕** annulla/indietro,
**□** pugno, **△** calcio, **R1** speciale, **L1** provocazione,
**Start** pausa, **Select** selezione. Funziona anche nei menu e con un
secondo controller per il giocatore 2.

## Tecnica

Il gioco è HTML5 Canvas + JavaScript, nessuna libreria: `tools/template.html`
è il sorgente, `tools/build.py` incorpora gli asset in `index.html` e
`tools/simulate.js` esegue i test headless (combattimento, parata, speciale,
spazzata, K.O., round successivo, CPU, frame sprite, combo universali, camminata indietro). Gli stage aggiuntivi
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
