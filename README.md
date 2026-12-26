# 🥊 Super Mugen Fighter — v0.2 Sprite Edition (nome provvisorio)

**▶ [GIOCA ORA](https://sciascillo.github.io/super-mugen-fighter/)**

![Super Mugen Fighter — Akihabara](anteprima.jpg)

Picchiaduro 2D giocabile nel browser, ispirato ai classici arcade e allo
spirito personalizzabile di M.U.G.E.N. **Stage 1: Akihabara, Tokyo**, con
sfondo e sprite dei personaggi forniti da Francesco.

La v0.1 (roster inventato e disegnato dal codice) è stata scartata: dalla
v0.2 il gioco è ricominciato dai suoi asset veri.

## Roster

In ordine di selezione:

| Lottatore | Stile | Speciale (provvisoria) |
|---|---|---|
| **sciascillo** | Guardia pesante, più vita e potenza | Palmo d'Urto |
| **Bass** | Passo leggero, veloce, salta alto | Onda Verde |
| **Zechs** | Pugni rossi, equilibrato e cattivo | Pugno di Fuoco |

Ogni personaggio usa i frame veri della sua sprite sheet: idle animato,
camminata, accovacciato, salto, pugno, pugno basso, calcio, spazzata,
speciale, parata, colpito, K.O., vittoria e provocazione.

## Come si gioca

- **Modalità:** VS CPU oppure 2 giocatori sulla stessa tastiera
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

## Tecnica

`index.html` è autosufficiente (sfondo e sprite incorporati, ~1,1 MB) e si
pubblica così com'è su GitHub Pages. Sorgenti e strumenti:

- `tools/template.html` — il gioco (HTML5 Canvas + JavaScript, nessuna libreria)
- `tools/extract_assets.py` — estrae i frame dalle sprite sheet di Francesco
  (componenti connesse del canale alfa, ancora ai piedi per ogni frame) e
  prepara `assets/sprites.png`, `assets/atlas.json`, `assets/bg-akihabara.jpg`
- `tools/build.py` — incorpora gli asset in `index.html`
- `tools/simulate.js` — test headless: combattimento, parata, speciale,
  spazzata, KO, round successivo, CPU, frame sprite

```sh
python3 tools/extract_assets.py
python3 tools/build.py
node tools/simulate.js
```

Musica chiptune ed effetti sono sintetizzati con WebAudio. Niente codice o
asset di M.U.G.E.N./Elecbyte: il motore è scritto da zero per questo progetto.
Nota: nello sfondo fornito compaiono insegne reali di Akihabara (es. CLUB
SEGA); prima di un'eventuale pubblicazione conviene decidere se tenerle o
sostituirle con insegne inventate.

## Prossimi passi possibili

- Dati veri dei personaggi da Francesco: descrizioni, mosse, frasi, statistiche
- Nuovi stage e nuovi lottatori dalle sue sprite sheet
- Super con barra piena, modalità arcade, boss
- Pacchetto personaggi/stage in formato MUGEN per Windows
