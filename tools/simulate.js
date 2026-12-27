// Simulazione headless di Akiba Brawlers: carica lo script da index.html
// con DOM/canvas finti e verifica combattimento, CPU, speciali e fine round.
const fs = require('fs');
const path = require('path');
const html = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8');
const m = html.match(/<script>([\s\S]*)<\/script>/);
if (!m) { console.error('Script non trovato'); process.exit(1); }

function fakeCtx() {
  const grad = { addColorStop() {} };
  return new Proxy({}, {
    get(t, p) {
      if (p === 'createLinearGradient' || p === 'createRadialGradient') return () => grad;
      if (p === 'measureText') return () => ({ width: 10 });
      if (typeof p === 'string') return t[p] !== undefined ? t[p] : function () {};
      return undefined;
    },
    set(t, p, v) { t[p] = v; return true; }
  });
}
function fakeEl(id) {
  return {
    id, textContent: '', dataset: {},
    classList: { toggle() {}, add() {}, remove() {} },
    addEventListener() {},
    getContext: () => fakeCtx(),
    getBoundingClientRect: () => ({ left: 0, top: 0, width: 1280, height: 720 }),
    requestFullscreen() {}
  };
}
const els = {};
global.window = global;
global.document = {
  getElementById: id => els[id] || (els[id] = fakeEl(id)),
  querySelectorAll: () => []
};
global.addEventListener = () => {};
global.Image = class { constructor(){ this.complete=true; this.naturalWidth=1493; this.naturalHeight=640; } };
// niente requestAnimationFrame: avanziamo a mano con SMF.step

eval(m[1]);
const SMF = global.SMF;
const S = SMF.S;
let failures = 0;
function check(name, cond) {
  console.log((cond ? 'OK  ' : 'FAIL') + ' ' + name);
  if (!cond) failures++;
}
function steps(n, dt = 1 / 60) { for (let i = 0; i < n; i++) SMF.step(dt); }
function press(code) { SMF.setKey(code, true); SMF.step(1 / 60); SMF.setKey(code, false); }

// 1) Avvio partita e intro -> fight
SMF.startMatch(0, 2, '2p'); // sciascillo vs Zechs
check('schermata versus', S.screen === 'versus');
steps(240);
check('round iniziato (fight)', S.screen === 'fight' && S.phase === 'fight');
check('vita piena', S.fighters[0].hp === SMF.CHARS[0].maxHp && S.fighters[1].hp === SMF.CHARS[2].maxHp);

// 2) Pugno P1 da vicino colpisce
S.fighters[0].x = 500; S.fighters[1].x = 650;
press('KeyF'); steps(20);
check('pugno colpisce', S.fighters[1].hp < SMF.CHARS[2].maxHp);
const hpAfterPunch = S.fighters[1].hp;

// 3) Parata: P2 tiene indietro (destra, guarda a sinistra) -> solo chip damage
steps(40);
S.fighters[0].x = 500; S.fighters[1].x = 650; S.fighters[1].vx = 0; S.fighters[1].hurtT = 0;
SMF.setKey('ArrowRight', true);
press('KeyG'); steps(30);
SMF.setKey('ArrowRight', false);
check('calcio parato = chip minimo', hpAfterPunch - S.fighters[1].hp <= 2);

// 4) Speciale: proiettile lanciato e colpisce a distanza
steps(40);
S.fighters[0].x = 300; S.fighters[1].x = 820; S.fighters[1].vx = 0; S.fighters[1].hurtT = 0;
S.fighters[0].energy = 80;
const hpBeforeSpecial = S.fighters[1].hp;
press('KeyH'); steps(150);
check('speciale colpisce a distanza', S.fighters[1].hp < hpBeforeSpecial);
check('energia consumata', S.fighters[0].energy < 80);

// 5) Salto e atterraggio
steps(40); S.fighters[0].x = 300; S.fighters[1].x = 900;
press('KeyW'); steps(12);
check('in aria dopo il salto', S.fighters[0].y < 628);
steps(80);
check('atterrato', S.fighters[0].y === 628);

// 6) KO -> roundEnd -> round successivo
S.fighters[1].hp = 3; S.fighters[0].x = 500; S.fighters[1].x = 650;
S.fighters[1].hurtT = 0; S.fighters[1].vx = 0;
press('KeyF'); steps(25);
check('KO registrato', S.phase === 'roundEnd' && S.wins[0] === 1 && S.fighters[1].ko === true);
steps(460);
check('round 2 iniziato', S.round === 2 && S.phase === 'fight' && S.fighters[1].hp === SMF.CHARS[2].maxHp);

// 7) CPU: partita completa simulata, niente NaN, qualcuno perde vita
SMF.startMatch(1, 2, 'cpu');
steps(240);
let nan = false;
for (let i = 0; i < 60 * 45; i++) {
  // P1 avanza e attacca a intervalli
  if (i % 90 === 0) SMF.setKey('KeyD', true);
  if (i % 90 === 45) { SMF.setKey('KeyD', false); press('KeyF'); }
  if (i % 240 === 120) press('KeyH');
  SMF.step(1 / 60);
  for (const f of S.fighters) if (!isFinite(f.x) || !isFinite(f.y) || !isFinite(f.hp)) nan = true;
  if (S.phase === 'matchEnd') break;
}
check('simulazione CPU senza NaN', !nan);
check('combattimento CPU reale (danni o round vinti)',
  S.fighters[0].hp < SMF.CHARS[1].maxHp || S.fighters[1].hp < SMF.CHARS[2].maxHp || S.wins[0] + S.wins[1] > 0);
console.log('Stato finale CPU: fase=' + S.phase + ' round=' + S.round +
  ' wins=' + S.wins.join('-') + ' hp=' + S.fighters.map(f => Math.round(f.hp)).join('/'));
// 8) Spazzata accovacciata + frame sprite di tutti i personaggi
SMF.startMatch(2, 0, '2p'); steps(240);
S.fighters[0].x = 500; S.fighters[1].x = 665; S.fighters[1].vx = 0;
const hpBeforeSweep = S.fighters[1].hp;
SMF.setKey('KeyS', true); press('KeyG'); steps(34); SMF.setKey('KeyS', false);
check('spazzata accovacciata colpisce', S.fighters[1].hp < hpBeforeSweep);
let framesOk = true;
for (let ci = 0; ci < 3; ci++) {
  SMF.startMatch(ci, (ci + 1) % SMF.CHARS.length, '2p');
  const f = S.fighters[0];
  for (const st of ['idle','walk','crouch','jump','hurt']) { f.state = st; f.y = st === 'jump' ? 500 : 628; f.hurtT = st === 'hurt' ? .2 : 0; if (!Number.isInteger(SMF.frameFor(f))) framesOk = false; }
  f.hurtT = 0; f.y = 628;
  for (const atk of ['punch','cpunch','kick','sweep','special']) { f.attack = atk; f.attackT = .15; if (!Number.isInteger(SMF.frameFor(f))) framesOk = false; }
  f.attack = null; f.ko = true; if (!Number.isInteger(SMF.frameFor(f))) framesOk = false;
}
check('frame sprite validi per sciascillo/Bass/Zechs', framesOk);
// 9) Menu scelta livello: personaggi -> stage -> versus
SMF.toSelect(); SMF.chooseChar(0); SMF.chooseChar(1);
check('dopo i personaggi si sceglie il livello', S.screen === 'stage');
SMF.draw();
check('draw() menu livelli senza errori', true);
SMF.chooseStage(0);
check('scelto Akihabara si va al versus', S.screen === 'versus' && S.stageIdx === 0 && SMF.STAGES[0].id === 'akihabara');
// 10) Speciali nuove: Emil (Bass), Zaku (Zechs), cartucce (sciascillo)
for (const ci of [1, 2, 0, 3]) {
  SMF.startMatch(ci, (ci + 1) % SMF.CHARS.length, '2p'); steps(240);
  S.fighters[0].x = 340; S.fighters[1].x = 860; S.fighters[0].energy = 100;
  const hp0 = S.fighters[1].hp;
  SMF.setKey('KeyH', true); steps(150); SMF.setKey('KeyH', false);
  check('speciale ' + SMF.CHARS[ci].name + ' colpisce', S.fighters[1].hp < hp0);
}
// 11) CPU vs CPU: combattono da sole
SMF.startMatch(0, 2, 'cpucpu'); steps(60 * 12);
check('CPU vs CPU combatte da sola', S.fighters[0].hp < SMF.CHARS[0].maxHp || S.fighters[1].hp < SMF.CHARS[2].maxHp || S.wins[0] + S.wins[1] > 0);
S.phase = 'matchEnd'; S.winner = 0; SMF.draw();
check('draw() fine partita con occhi vincitore senza errori', true);
SMF.draw();
check('draw() senza errori', true);

// 12) Menu interno + Arcade: scala avversari, finale mirror
SMF.toTitle(); SMF.draw();
check('menu interno disegnato', SMF.MENU.length === 4 && SMF.MENU[0].mode === 'arcade');
SMF.chooseMode(0); SMF.chooseChar(3);
check('arcade: 5 tappe, finale mirror', S.arcade.order.length === 5 && S.arcade.order[4] === 3 && S.screen === 'stage');
SMF.chooseStage(0);
check('arcade: prima tappa in versus', S.screen === 'versus' && S.mode === 'arcade');
S.winner = 0; SMF.arcadeNext();
check('arcade: avanza alla tappa 2', S.arcade.step === 1 && S.chosen[1] === S.arcade.order[1]);

// 13) Combo universali + camminata indietro animata
function freshFight() {
  SMF.startMatch(0, 2, '2p'); steps(240);
  S.fighters[0].x = 500; S.fighters[1].x = 650;
  S.fighters[0].vx = S.fighters[1].vx = 0;
  S.fighters[1].hurtT = 0;
  return S.fighters[1].hp;
}
// F -> F -> G: input premuto durante l'animazione (buffer) e cancel a segno
{
  const hp0 = freshFight();
  press('KeyF'); steps(7); press('KeyF'); steps(12); press('KeyG'); steps(50);
  check('combo F-F-G: 3 colpi a segno', S.combo[0] >= 3 && hp0 - S.fighters[1].hp >= 15);
}
// F -> F -> F
{
  const hp0 = freshFight();
  press('KeyF'); steps(7); press('KeyF'); steps(12); press('KeyF'); steps(50);
  check('combo F-F-F: 3 pugni', S.combo[0] >= 3 && S.fighters[1].hp < hp0);
}
// F -> G e G -> F
{
  freshFight();
  press('KeyF'); steps(7); press('KeyG'); steps(50);
  check('combo F-G', S.combo[0] >= 2);
  const hp0 = freshFight();
  press('KeyG'); steps(12); press('KeyF'); steps(45);
  check('combo G-F', S.combo[0] >= 2 && S.fighters[1].hp < hp0);
}
// Catena bassa S+F -> S+F -> S+G
{
  freshFight();
  SMF.setKey('KeyS', true);
  press('KeyF'); steps(8); press('KeyF'); steps(13); press('KeyG'); steps(55);
  SMF.setKey('KeyS', false);
  check('combo bassa S+F-S+F-S+G', S.combo[0] >= 3);
}
// S+F -> F -> G
{
  freshFight();
  SMF.setKey('KeyS', true); press('KeyF'); steps(8); SMF.setKey('KeyS', false);
  press('KeyF'); steps(12); press('KeyG'); steps(55);
  check('combo S+F-F-G', S.combo[0] >= 3);
}
// Cancel in speciale F -> F -> H (consuma energia)
{
  const hp0 = freshFight();
  S.fighters[0].energy = 80;
  press('KeyF'); steps(7); press('KeyF'); steps(12); press('KeyH'); steps(160);
  check('combo F-F-H speciale', S.fighters[1].hp < hp0 - 12 && S.fighters[0].energy < 80);
}
// G -> H
{
  const hp0 = freshFight();
  S.fighters[0].energy = 80;
  press('KeyG'); steps(12); press('KeyH'); steps(160);
  check('combo G-H speciale', S.fighters[1].hp < hp0 - 10 && S.fighters[0].energy < 80);
}
// Avanti+G: calcio in avanzamento che chiude la distanza
{
  freshFight();
  S.fighters[0].x = 380; S.fighters[1].x = 650;
  const hp0 = S.fighters[1].hp;
  SMF.setKey('KeyD', true); press('KeyG'); SMF.setKey('KeyD', false); steps(60);
  check('avanti+G colpisce da lontano', S.fighters[1].hp < hp0 && S.fighters[0].x > 430);
}
// A vuoto la combo non continua; in parata niente chain (solo chip)
{
  freshFight();
  S.fighters[0].x = 300; S.fighters[1].x = 900;
  const hp0 = S.fighters[1].hp;
  press('KeyF'); steps(7); press('KeyF'); steps(60);
  check('combo a vuoto non continua', S.fighters[1].hp === hp0 && S.combo[0] === 0 && !S.fighters[0].attack);
  freshFight();
  const hp1 = S.fighters[1].hp;
  SMF.setKey('ArrowRight', true); // P2 tiene indietro: parata
  press('KeyF'); steps(7); press('KeyF'); steps(60);
  SMF.setKey('ArrowRight', false);
  check('combo parata: solo chip, niente chain', hp1 - S.fighters[1].hp <= 2 && S.combo[0] === 0);
}
// Calcio in salto -> F -> G dopo l'atterraggio
{
  freshFight();
  S.fighters[0].x = 430; S.fighters[1].x = 640;
  SMF.setKey('KeyD', true); press('KeyW'); steps(16); press('KeyG');
  SMF.setKey('KeyD', false);
  let guard = 0;
  while (S.fighters[0].y < 628 && guard++ < 140) SMF.step(1 / 60);
  press('KeyF'); steps(12); press('KeyG'); steps(45);
  check('combo salto+G-F-G', S.combo[0] >= 3);
}
// Camminare indietro: animazione attiva, niente posa di parata senza minaccia
{
  freshFight();
  S.fighters[0].x = 600; S.fighters[1].x = 1000;
  const x0 = S.fighters[0].x;
  SMF.setKey('KeyA', true); steps(10);
  const frame1 = SMF.frameFor(S.fighters[0]);
  const state1 = S.fighters[0].state;
  const pose1 = S.fighters[0].blockPose;
  steps(14);
  const frame2 = SMF.frameFor(S.fighters[0]);
  SMF.setKey('KeyA', false);
  check('indietro: si muove e anima (walkback)',
    S.fighters[0].x < x0 - 40 && state1 === 'walkback' && frame1 !== frame2 && pose1 === false);
}

console.log(failures === 0 ? '\nTUTTI I TEST SUPERATI' : '\n' + failures + ' TEST FALLITI');
process.exit(failures ? 1 : 0);
