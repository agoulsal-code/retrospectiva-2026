/* Efeitos sonoros 8-bit do Playground: gerados no navegador (Web Audio), sem arquivos de áudio.
   Uso nos jogos: PG.som('acerto'). O botão de som fica no placar do alto e a escolha fica guardada. */
(function () {
  let ctx = null, ligado = true;
  try { ligado = localStorage.getItem('pg-som') !== '0'; } catch (e) {}

  function audio() {
    if (!ctx) { const A = window.AudioContext || window.webkitAudioContext; if (!A) return null; ctx = new A(); }
    if (ctx.state === 'suspended') ctx.resume();
    return ctx;
  }
  // uma nota: frequência inicial, final (deslize), duração, forma de onda, volume e atraso
  function nota(c, f, f2, dur, tipo, vol, atraso) {
    const t = c.currentTime + (atraso || 0), o = c.createOscillator(), g = c.createGain();
    o.type = tipo || 'square';
    o.frequency.setValueAtTime(f, t);
    if (f2 && f2 !== f) o.frequency.exponentialRampToValueAtTime(f2, t + dur);
    g.gain.setValueAtTime(vol || .08, t);
    g.gain.exponentialRampToValueAtTime(.0001, t + dur);
    o.connect(g); g.connect(c.destination);
    o.start(t); o.stop(t + dur + .02);
  }
  // chiado (explosão)
  function ruido(c, dur, vol, atraso) {
    const t = c.currentTime + (atraso || 0), n = Math.floor(c.sampleRate * dur), buf = c.createBuffer(1, n, c.sampleRate), d = buf.getChannelData(0);
    for (let i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / n);
    const s = c.createBufferSource(), g = c.createGain(), fl = c.createBiquadFilter();
    fl.type = 'lowpass'; fl.frequency.setValueAtTime(1800, t); fl.frequency.exponentialRampToValueAtTime(200, t + dur);
    g.gain.setValueAtTime(vol || .18, t); g.gain.exponentialRampToValueAtTime(.0001, t + dur);
    s.buffer = buf; s.connect(fl); fl.connect(g); g.connect(c.destination); s.start(t);
  }
  const arpejo = (c, fs, passo, tipo, vol) => fs.forEach((f, i) => nota(c, f, f, passo * 1.6, tipo, vol, i * passo));

  const SONS = {
    ficha:   c => { nota(c, 988, 988, .09, 'square', .07); nota(c, 1319, 1319, .35, 'square', .07, .09); },
    clique:  c => nota(c, 660, 660, .04, 'square', .045),
    vira:    c => nota(c, 520, 780, .06, 'triangle', .09),
    marca:   c => nota(c, 1200, 900, .05, 'square', .04),
    acerto:  c => { nota(c, 784, 784, .07, 'square', .06); nota(c, 1175, 1175, .12, 'square', .06, .07); },
    erro:    c => nota(c, 220, 110, .22, 'sawtooth', .05),
    ponto:   c => nota(c, 1568, 2093, .07, 'square', .045),
    come:    c => nota(c, 440, 880, .07, 'square', .05),
    pulo:    c => nota(c, 330, 660, .09, 'square', .045),
    encaixe: c => { nota(c, 180, 120, .08, 'triangle', .14); nota(c, 600, 600, .04, 'square', .03, .02); },
    bomba:   c => { ruido(c, .55, .22); nota(c, 160, 40, .5, 'sawtooth', .07); },
    vitoria: c => arpejo(c, [523, 659, 784, 1047, 1319], .09, 'square', .06),
    derrota: c => arpejo(c, [392, 330, 262, 196], .14, 'triangle', .1)
  };

  PG.som = function (nome) {
    if (!ligado || !SONS[nome]) return;
    try { const c = audio(); if (c) SONS[nome](c); } catch (e) {}
  };

  // botão de som no placar do alto (o placar é montado pelo pixel.js)
  function botao() {
    const lado = document.querySelector('.pg-hud span:last-child'); if (!lado || lado.querySelector('.pg-som')) return;
    const b = document.createElement('button');
    b.type = 'button'; b.className = 'pg-som';
    const pinta = () => { b.textContent = ligado ? '♪ SOM' : '♪ MUDO'; b.setAttribute('aria-pressed', String(ligado)); b.setAttribute('aria-label', ligado ? 'Desligar o som' : 'Ligar o som'); };
    b.addEventListener('click', () => {
      ligado = !ligado; try { localStorage.setItem('pg-som', ligado ? '1' : '0'); } catch (e) {}
      pinta(); if (ligado) PG.som('clique');
    });
    pinta(); lado.prepend(b);
    // o placar é decorativo (aria-hidden); libera só o botão para leitores de tela
    const hud = lado.parentElement; hud.removeAttribute('aria-hidden');
    [...hud.children].forEach(s => { if (s !== lado) s.setAttribute('aria-hidden', 'true'); });
    [...lado.childNodes].forEach(n => { if (n !== b && n.nodeType === 1) n.setAttribute('aria-hidden', 'true'); });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', botao); else botao();

  // ficha inserida e troca de jogo
  document.addEventListener('click', e => {
    if (e.target.closest('.pg-moeda')) PG.som('ficha');
    else if (e.target.closest('.pg-bt, .pg-atalhos a')) PG.som('clique');
  }, true);
})();
