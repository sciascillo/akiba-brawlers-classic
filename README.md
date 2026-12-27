# 🥊 Akiba Brawlers — v0.20

**▶ [GIOCA ORA](https://sciascillo.github.io/akiba-brawlers/)**

![Akiba Brawlers](assets/logo.png)

![Akiba Brawlers — Akihabara](anteprima.jpg?v=2)

Picchiaduro 2D giocabile nel browser. **Stage 1: Akihabara, Tokyo**, con
sfondo, sprite dei personaggi e logo forniti da Francesco.

Nato come "Super Mugen Fighter" (nome provvisorio), dalla v0.3 il gioco si
chiama **Akiba Brawlers**, con restyling completo rosso/nero/bianco in stile
logo.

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

Dalla v0.4 suona in loop dalla schermata start la canzone fornita da Francesco: «Burro d'aracnidi — Start Song» (`musica.mp3`, ricodificata a 128 kbps senza copertina). Dalla v0.5, dopo la scelta dei personaggi parte a caso il tema di uno dei due lottatori scelti (`tema-sciascillo.mp3`, `tema-bass.mp3`, `tema-zechs.mp3`, annunciati nella schermata VS); tornando alla selezione riprende la Start Song. Gli effetti sono sintetizzati con WebAudio. Il motore è scritto da zero per questo progetto.
Nota: nello sfondo fornito compaiono insegne reali di Akihabara (es. CLUB
SEGA); prima di un'eventuale pubblicazione conviene decidere se tenerle o
sostituirle con insegne inventate.

## Prossimi passi possibili

- Dati veri dei personaggi da Francesco: descrizioni, mosse, frasi, statistiche
- Nuovi stage e nuovi lottatori dalle sue sprite sheet
- Super con barra piena, modalità arcade, boss
- Pacchetto personaggi/stage in formato MUGEN per Windows
