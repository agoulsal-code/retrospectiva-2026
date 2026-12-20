/* 05 · A Pilha: peças de lombadas caem; cada linha completa é um livro "lido" da pilha de não lidos.
   TITULOS = os 26 livros planejados para 2026 que ficaram para depois (mesma lista de js/expectativa.js). */
(function () {
  const TITULOS = ['Inteligência Humilhada', 'O Príncipe', 'Jane Eyre', 'O Jesus que as Mulheres Viram', 'O que Há de Errado com o Mundo',
    'Confissões', 'Depois da Virtude', 'A Origem', 'Uma Breve História do Tempo', 'O Capital no Século XXI', 'A Lei',
    'Um, Nenhum e Cem Mil', 'Modernidade Líquida', 'A Revolução da Glicose', 'O Evangelho Maltrapilho', 'O Hobbit',
    'Prisioneiros da Geografia', 'O Caminho da Servidão', 'Validação', 'A Riqueza das Nações', 'O Fim dos Empregos',
    'O Universo numa Casca de Noz', 'Economia: Modo de Usar', 'Uma Breve História de Quase Tudo', 'A Natureza do Bem', 'Formação Econômica do Brasil'];
  const COL = 10, LIN = 18;
  const CORES = [['#C6F432', '#171719'], ['#CBA6F7', '#171719'], ['#F26122', '#171719'], ['#D4112E', '#F2F2F0'], ['#1A2FA0', '#F2F2F0'], ['#F2F2F0', '#171719'], ['#3A1C12', '#F26122']];
  const FORMAS = [
    [[0, 0], [1, 0], [2, 0], [3, 0]], [[0, 0], [1, 0], [0, 1], [1, 1]], [[0, 0], [1, 0], [2, 0], [1, 1]],
    [[1, 0], [2, 0], [0, 1], [1, 1]], [[0, 0], [1, 0], [1, 1], [2, 1]], [[0, 0], [0, 1], [1, 1], [2, 1]], [[2, 0], [0, 1], [1, 1], [2, 1]]
  ];
  let raiz, cv, g, prox, gp, status, aviso, grade, peca, seguinte, saco = [], lidos, fila, tempo, rodando = false, fim = false, cel = 0, ultimo = 0, acum = 0;

  function nova() {
    if (!saco.length) saco = PG.mistura([0, 1, 2, 3, 4, 5, 6]);
    const t = saco.pop();
    return {t, b: FORMAS[t].map(p => p.slice()), x: 3, y: -1};
  }
  function cabe(b, x, y) { return b.every(([px, py]) => { const cx = px + x, cy = py + y; return cx >= 0 && cx < COL && cy < LIN && (cy < 0 || grade[cy][cx] < 0); }); }
  function gira() {
    if (peca.t === 1) return;
    const mx = Math.max(...peca.b.map(p => p[0])), novo = peca.b.map(([x, y]) => [y, mx - x]);
    const mn = Math.min(...novo.map(p => p[0])); novo.forEach(p => { p[0] -= mn; });
    for (const dx of [0, -1, 1, -2, 2]) if (cabe(novo, peca.x + dx, peca.y)) { peca.b = novo; peca.x += dx; return; }
  }
  function move(dx) { if (cabe(peca.b, peca.x + dx, peca.y)) peca.x += dx; }
  function desce() {
    if (cabe(peca.b, peca.x, peca.y + 1)) { peca.y++; return true; }
    fixa(); return false;
  }
  function despenca() { while (cabe(peca.b, peca.x, peca.y + 1)) peca.y++; fixa(); }
  function fixa() {
    let fora = false;
    peca.b.forEach(([px, py]) => { const y = py + peca.y; if (y < 0) fora = true; else grade[y][px + peca.x] = peca.t; });
    if (fora) return perde();
    PG.som('encaixe');
    let n = 0;
    for (let y = LIN - 1; y >= 0; y--) if (grade[y].every(c => c >= 0)) { grade.splice(y, 1); grade.unshift(Array(COL).fill(-1)); n++; y++; }
    if (n) { for (let i = 0; i < n; i++) lido(); }
    peca = seguinte; seguinte = nova(); desenhaProx();
    if (!cabe(peca.b, peca.x, peca.y)) perde();
  }
  function lido() {
    if (!fila.length) fila = PG.mistura(TITULOS);
    const t = fila.pop(); lidos++; PG.som('acerto');
    raiz.querySelector('.pi-lidos').textContent = lidos;
    aviso.textContent = 'Um a menos na pilha: ' + t;
    aviso.classList.remove('vem'); void aviso.offsetWidth; aviso.classList.add('vem');
    tempo = Math.max(140, 720 - lidos * 35);
  }
  function perde() {
    rodando = false; fim = true; PG.som('derrota');
    status.textContent = lidos ? 'A pilha venceu, mas você leu ' + lidos + (lidos > 1 ? ' livros' : ' livro') + ' antes. Igualzinho à vida real.' : 'A pilha venceu. Igualzinho à vida real.';
    raiz.querySelector('.pi-capa').hidden = false;
    raiz.querySelector('.pi-capa p').textContent = 'A pilha venceu';
    raiz.querySelector('.pi-capa button').textContent = 'Jogar de novo';
  }
  function comeca() {
    grade = Array.from({length: LIN}, () => Array(COL).fill(-1));
    saco = []; fila = PG.mistura(TITULOS); lidos = 0; tempo = 720; fim = false; acum = 0;
    raiz.querySelector('.pi-lidos').textContent = 0; status.textContent = ''; aviso.textContent = '';
    peca = nova(); seguinte = nova(); desenhaProx();
    raiz.querySelector('.pi-capa').hidden = true; rodando = true;
  }
  function tamanho() {
    const r = cv.getBoundingClientRect(), dpr = Math.min(window.devicePixelRatio || 1, 2);
    if (!r.width) return;
    cv.width = Math.round(r.width * dpr); cv.height = Math.round(r.height * dpr);
    g.setTransform(dpr, 0, 0, dpr, 0, 0); cel = r.width / COL;
    const p = prox.getBoundingClientRect(); prox.width = p.width * dpr; prox.height = p.height * dpr; gp.setTransform(dpr, 0, 0, dpr, 0, 0);
    desenhaProx();
  }
  // capas desenhadas: uma por formato de peça (são 6 capas para 7 peças, então a última repete a primeira).
  // a cor de cada uma é usada no contorno da sombra que mostra onde a peça vai cair.
  const CAPAS = [['terror', '#8A5A9A'], ['aventura', '#C0603A'], ['biografia', '#2F8A86'], ['brasileiro', '#3F8A4C'],
    ['filosofia', '#4A63B0'], ['romance', '#C45C72'], ['terror', '#8A5A9A']].map(([n, cor]) => {
    const im = new Image(); im.src = 'imagens/pilha/livro-' + n + '.webp?v=20261219-1'; return {im, cor};
  });
  const capaPronta = t => CAPAS[t].im.complete && CAPAS[t].im.naturalWidth;
  // cada casa é um livro visto de frente: lombada à esquerda, capa com etiqueta, páginas à direita
  function lombada(ctx, x, y, s, t, fantasma) {
    const [cor, det] = CORES[t];
    if (fantasma) { ctx.strokeStyle = capaPronta(t) ? CAPAS[t].cor : cor; ctx.lineWidth = 1.5; ctx.strokeRect(x + 2, y + 2, s - 4, s - 4); return; }
    if (capaPronta(t)) { ctx.imageSmoothingEnabled = true; ctx.imageSmoothingQuality = 'high'; ctx.drawImage(CAPAS[t].im, x, y, s, s); return; }
    const u = s / 12, R = (a, b, w, h, c) => { ctx.fillStyle = c; ctx.fillRect(Math.round(x + a * u), Math.round(y + b * u), Math.ceil(w * u), Math.ceil(h * u)); };
    R(0.5, 0.5, 11, 11, cor);                                   // capa
    R(9, 1.5, 2.5, 9, '#F2F2F0');                               // páginas
    R(9, 3.5, 2.5, .5, '#BDBDB8'); R(9, 6, 2.5, .5, '#BDBDB8'); R(9, 8.5, 2.5, .5, '#BDBDB8');
    R(0.5, 0.5, 2.5, 11, 'rgba(23,23,25,.35)');                 // lombada
    R(0.5, 2, 2.5, .8, det); R(0.5, 9.2, 2.5, .8, det);         // faixas da lombada
    R(3, 3, 6, 2.2, det);                                       // faixa do título
    R(4, 7.4, 4, .7, det);                                      // nome do autor
    R(3, 0.5, 6, .8, 'rgba(242,242,240,.4)');                    // luz no alto
    R(3, 10.7, 8.5, .8, 'rgba(23,23,25,.35)');                   // sombra embaixo
  }
  // fundo de estante: cada linha é uma prateleira de madeira, sem laterais,
  // como se a estante continuasse para os dois lados e para cima
  function fundoEstante(w, h) {
    g.fillStyle = '#24110B'; g.fillRect(0, 0, w, h);
    const t = Math.max(3, Math.round(cel * .14));
    for (let y = 0; y < LIN; y++) {
      const base = (y + 1) * cel;
      // veio da madeira no fundo e sombra da prateleira de cima
      g.fillStyle = 'rgba(255,190,140,.035)'; g.fillRect(0, y * cel + cel * .35, w, 1); g.fillRect(0, y * cel + cel * .7, w, 1);
      g.fillStyle = 'rgba(0,0,0,.35)'; g.fillRect(0, y * cel, w, Math.max(2, t * .7));
      // tábua: frente, luz no alto e borda escura
      g.fillStyle = '#6B3A22'; g.fillRect(0, base - t, w, t);
      g.fillStyle = '#8C5132'; g.fillRect(0, base - t, w, Math.max(1, t * .3));
      g.fillStyle = '#3A1C12'; g.fillRect(0, base - 1, w, 1);
    }
    // divisórias leves a cada 5 casas, para lembrar módulos de estante
    g.fillStyle = 'rgba(0,0,0,.28)'; g.fillRect(Math.round(cel * 5) - 1, 0, 2, h);
  }
  function desenha() {
    const w = cel * COL, h = cel * LIN;
    fundoEstante(w, h);
    if (!grade) return;
    grade.forEach((l, y) => l.forEach((t, x) => { if (t >= 0) lombada(g, x * cel, y * cel, cel, t); }));
    if (peca && rodando) {
      let gy = peca.y; while (cabe(peca.b, peca.x, gy + 1)) gy++;
      peca.b.forEach(([px, py]) => { if (py + gy >= 0) lombada(g, (px + peca.x) * cel, (py + gy) * cel, cel, peca.t, true); });
      peca.b.forEach(([px, py]) => { if (py + peca.y >= 0) lombada(g, (px + peca.x) * cel, (py + peca.y) * cel, cel, peca.t); });
    }
  }
  function desenhaProx() {
    if (!gp || !seguinte) return;
    const r = prox.getBoundingClientRect(), s = Math.min(r.width / 4.6, r.height / 2.8);
    gp.clearRect(0, 0, r.width, r.height);
    const mx = Math.max(...seguinte.b.map(p => p[0])) + 1, my = Math.max(...seguinte.b.map(p => p[1])) + 1;
    const ox = (r.width - mx * s) / 2, oy = (r.height - my * s) / 2;
    seguinte.b.forEach(([x, y]) => lombada(gp, ox + x * s, oy + y * s, s, seguinte.t));
  }
  function loop(t) {
    const dt = t - (ultimo || t); ultimo = t;
    if (rodando && !raiz.hidden) { acum += dt; if (acum > tempo) { acum = 0; desce(); } }
    desenha();
    requestAnimationFrame(loop);
  }
  function acao(a) {
    if (!rodando) return;
    if (a === 'esq') move(-1); else if (a === 'dir') move(1); else if (a === 'gira') gira();
    else if (a === 'desce') { if (desce()) acum = 0; } else if (a === 'cai') despenca();
  }
  PG.jogos.pilha = {
    iniciar(el) {
      raiz = el; cv = el.querySelector('.pi-tabuleiro'); g = cv.getContext('2d'); prox = el.querySelector('.pi-prox canvas'); gp = prox.getContext('2d');
      status = el.querySelector('.pg-status'); aviso = el.querySelector('.pi-aviso');
      el.querySelector('.pi-capa button').addEventListener('click', comeca);
      el.querySelectorAll('[data-pi]').forEach(b => {
        let rep;
        const solta = () => clearInterval(rep);
        b.addEventListener('pointerdown', e => { e.preventDefault(); acao(b.dataset.pi); if (b.dataset.pi === 'esq' || b.dataset.pi === 'dir' || b.dataset.pi === 'desce') rep = setInterval(() => acao(b.dataset.pi), 110); });
        ['pointerup', 'pointerleave', 'pointercancel'].forEach(t => b.addEventListener(t, solta));
      });
      document.addEventListener('keydown', e => {
        if (el.hidden || !rodando) return;
        const m = {ArrowLeft: 'esq', ArrowRight: 'dir', ArrowUp: 'gira', ArrowDown: 'desce', ' ': 'cai'}[e.key];
        if (m) { e.preventDefault(); acao(m); }
      });
      new ResizeObserver(tamanho).observe(cv);
      tamanho(); requestAnimationFrame(loop);
    },
    aoMostrar() { requestAnimationFrame(tamanho); }
  };
})();
