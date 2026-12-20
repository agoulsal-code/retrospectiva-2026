/* 06 · Bookworm: uma minhoca devoradora de livros (mecânica clássica da cobrinha).
   Cada livro devorado faz a minhoca crescer, vale um ponto e deixa tudo um pouco mais rápido. */
(function () {
  const G = 16, C = 9, B = 4, W = G * C + B * 2, H = W;
  const CAPAS = [['#D4112E', '#8E0B1F'], ['#1A2FA0', '#101E6B'], ['#F26122', '#B04312'], ['#C6F432', '#93B51F'], ['#7DEBDD', '#3FA89B']];
  const CORPO = '#CBA6F7', ANEL = '#9473C4', TINTA = '#171719';
  const DIRS = {cima: [0, -1], baixo: [0, 1], esq: [-1, 0], dir: [1, 0]};
  const TECLAS = {ArrowUp: 'cima', ArrowDown: 'baixo', ArrowLeft: 'esq', ArrowRight: 'dir', w: 'cima', s: 'baixo', a: 'esq', d: 'dir', W: 'cima', S: 'baixo', A: 'esq', D: 'dir'};
  let raiz, cv, g, caixa, aviso, status, btJogar, btPausa, k = 1;
  let corpo, dir, fila, livro, pontos, estado = 'pronto', passo, acum = 0, ultimo = 0, morte = 0;

  const aleat = n => Math.floor(Math.random() * n);
  function novoLivro() {
    const livres = [];
    for (let y = 0; y < G; y++) for (let x = 0; x < G; x++) if (!corpo.some(p => p[0] === x && p[1] === y)) livres.push([x, y]);
    const [x, y] = livres[aleat(livres.length)];
    livro = {x, y, cor: CAPAS[aleat(CAPAS.length)], nasce: performance.now()};
  }
  function arruma() {
    corpo = [[6, 8], [5, 8], [4, 8]]; dir = 'dir'; fila = []; pontos = 0; passo = 170; acum = 0; morte = 0;
    novoLivro(); placar();
  }
  function placar() {
    raiz.querySelector('.mh-pontos').textContent = pontos;
    raiz.querySelector('.mh-recorde').textContent = PG.recorde('minhoca', pontos);
  }
  function mostraAviso(titulo, texto, botao) {
    aviso.innerHTML = '<p class="px-aviso__t">' + titulo + '</p>' + (texto ? '<p class="px-aviso__txt">' + texto + '</p>' : '') + (botao ? '<button type="button">' + botao + '</button>' : '');
    aviso.hidden = false;
    const b = aviso.querySelector('button'); if (b) b.addEventListener('click', comeca);
  }
  function comeca() {
    if (estado === 'jogando') return;
    if (estado !== 'pausa') arruma();
    estado = 'jogando'; aviso.hidden = true; status.textContent = '';
    btJogar.textContent = 'Recomeçar'; btPausa.textContent = 'Pausar'; btPausa.disabled = false;
    ultimo = performance.now();
  }
  function pausa() {
    if (estado === 'jogando') { estado = 'pausa'; btPausa.textContent = 'Continuar'; mostraAviso('Pausa', 'A minhoca está esperando.', 'Continuar'); }
    else if (estado === 'pausa') comeca();
  }
  function vira(d) {
    const ult = fila.length ? fila[fila.length - 1] : dir;
    if (d === ult) return;
    const [ax, ay] = DIRS[ult], [bx, by] = DIRS[d];
    if (ax + bx === 0 && ay + by === 0) return; // não dá meia-volta
    if (fila.length < 3) fila.push(d);
  }
  function anda() {
    if (fila.length) dir = fila.shift();
    const [dx, dy] = DIRS[dir], [hx, hy] = corpo[0];
    const nx = hx + dx, ny = hy + dy;
    const come = livro && nx === livro.x && ny === livro.y;
    const resto = come ? corpo : corpo.slice(0, -1);
    if (nx < 0 || ny < 0 || nx >= G || ny >= G) return fim('Bateu na estante!');
    if (resto.some(p => p[0] === nx && p[1] === ny)) return fim('A minhoca se enrolou!');
    corpo.unshift([nx, ny]);
    if (come) { PG.som('come'); pontos++; passo = Math.max(70, 170 - pontos * 6); placar(); novoLivro(); }
    else corpo.pop();
  }
  function fim(titulo) {
    estado = 'fim'; morte = performance.now(); btPausa.disabled = true; PG.som('derrota');
    const n = pontos === 1 ? '1 livro' : pontos + ' livros';
    const rec = PG.recorde('minhoca');
    mostraAviso(titulo, 'Ela devorou ' + n + '.' + (pontos && pontos >= rec ? ' É o seu recorde!' : ''), 'Jogar de novo');
    status.textContent = 'Fim de jogo: ' + n + '.';
  }

  // desenho
  function px(x, y, w, h, cor) { g.fillStyle = cor; g.fillRect(x, y, w, h); }
  function cena(t) {
    px(0, 0, W, H, TINTA);
    for (let y = 0; y < G; y++) for (let x = 0; x < G; x++) px(B + x * C, B + y * C, C, C, (x + y) % 2 ? '#F2F2F0' : '#E9E9E5');
    // livro: capa, lombada e páginas
    if (livro) {
      const sobe = Math.round(Math.sin((t - livro.nasce) / 220)) ;
      const lx = B + livro.x * C + 1, ly = B + livro.y * C + 1 + Math.min(0, sobe);
      px(lx + 1, ly, 6, 7, '#F2F2F0'); px(lx + 6, ly + 1, 1, 6, '#BDBDB8');
      px(lx, ly, 6, 7, livro.cor[0]); px(lx, ly, 1, 7, livro.cor[1]);
      px(lx + 2, ly + 2, 3, 1, '#F2F2F0');
    }
    // minhoca
    const morto = estado === 'fim' && (Math.floor((t - morte) / 160) % 2 === 0) && t - morte < 1100;
    corpo.forEach((p, i) => {
      const x = B + p[0] * C, y = B + p[1] * C;
      const cor = morto ? '#D4112E' : (i % 3 === 2 ? ANEL : CORPO);
      px(x + 1, y + 1, C - 2, C - 2, cor); px(x, y + 2, C, C - 4, cor); px(x + 2, y, C - 4, C, cor);
      // ligação com o segmento anterior
      if (i) { const q = corpo[i - 1]; px(x + 2 + (q[0] - p[0]) * 3, y + 2 + (q[1] - p[1]) * 3, C - 4, C - 4, cor); }
    });
    // cabeça com óculos de leitura
    const [hx, hy] = corpo[0], [dx, dy] = DIRS[dir];
    const cx = B + hx * C + 4, cy = B + hy * C + 4;
    const ox = dy ? 2 : 0, oy = dx ? 2 : 0; // olhos lado a lado, perpendiculares ao movimento
    const fx = dx, fy = dy;
    [[-1, -1], [1, 1]].forEach(([s]) => {
      const ex = cx + fx + s * ox - (ox ? 0 : 0), ey = cy + fy + s * oy;
      px(ex - 1, ey - 1, 3, 3, TINTA); px(ex, ey, 1, 1, '#F2F2F0');
    });
    if (ox) px(cx + fx - 1, cy + fy - 1, 3, 1, TINTA); else px(cx + fx - 1, cy + fy - 1, 1, 3, TINTA);
  }
  function laco(t) {
    if (estado === 'jogando') {
      acum += Math.min(250, t - ultimo); ultimo = t;
      while (acum >= passo && estado === 'jogando') { acum -= passo; anda(); }
    } else ultimo = t;
    if (corpo) cena(t);
    requestAnimationFrame(laco);
  }

  function escala() { k = PG.escala(cv, caixa, W, H); }
  function tecla(e) {
    if (PG.atual !== 'minhoca') return;
    if (TECLAS[e.key]) {
      e.preventDefault();
      if (estado === 'pronto' || estado === 'fim') comeca();
      if (estado === 'jogando') vira(TECLAS[e.key]);
    } else if (e.key === ' ' || e.key === 'Enter') {
      if (document.activeElement && document.activeElement.tagName === 'BUTTON') return;
      e.preventDefault(); if (estado === 'jogando' || estado === 'pausa') pausa(); else comeca();
    } else if (e.key === 'p' || e.key === 'P') pausa();
  }
  // gestos: deslizar o dedo sobre o jogo muda a direção
  let tx = null, ty = null;
  function toqueIni(e) { const t = e.touches[0]; tx = t.clientX; ty = t.clientY; }
  function toqueMove(e) {
    if (tx == null) return;
    e.preventDefault();
    const t = e.touches[0], dx = t.clientX - tx, dy = t.clientY - ty;
    if (Math.max(Math.abs(dx), Math.abs(dy)) < 18) return;
    const d = Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? 'dir' : 'esq') : (dy > 0 ? 'baixo' : 'cima');
    if (estado === 'jogando') vira(d);
    tx = t.clientX; ty = t.clientY;
  }
  function toqueFim() { tx = ty = null; }
  // setas na tela (celular): respondem no toque, sem esperar o clique
  function seta(e) {
    const b = e.target.closest('[data-d]'); if (!b) return;
    e.preventDefault();
    if (estado === 'pronto' || estado === 'fim') { if (estado === 'fim' && performance.now() - morte < 600) return; comeca(); }
    if (estado === 'jogando') vira(b.dataset.d);
    b.classList.add('ap'); setTimeout(() => b.classList.remove('ap'), 120);
  }

  PG.jogos.minhoca = {
    iniciar(el) {
      const setas = el.querySelector('.mh-setas'); if (setas) setas.addEventListener('pointerdown', seta);
      raiz = el; caixa = el.querySelector('.mh-caixa'); cv = el.querySelector('.mh-tela'); status = el.querySelector('.pg-status');
      btJogar = el.querySelector('[data-mh="jogar"]'); btPausa = el.querySelector('[data-mh="pausa"]');
      cv.width = W; cv.height = H; g = cv.getContext('2d'); g.imageSmoothingEnabled = false;
      aviso = document.createElement('div'); aviso.className = 'px-aviso'; caixa.appendChild(aviso);
      btJogar.addEventListener('click', () => { estado = 'pronto'; comeca(); });
      btPausa.addEventListener('click', pausa); btPausa.disabled = true;
      cv.addEventListener('click', () => { if (estado === 'pronto' || estado === 'fim') comeca(); });
      cv.addEventListener('touchstart', toqueIni, {passive: true});
      cv.addEventListener('touchmove', toqueMove, {passive: false});
      cv.addEventListener('touchend', toqueFim);
      document.addEventListener('keydown', tecla);
      new ResizeObserver(escala).observe(caixa);
      arruma(); escala();
      mostraAviso('Bookworm', 'Toque no jogo ou aperte uma seta para começar.', 'Começar');
      requestAnimationFrame(laco);
    },
    aoMostrar() { if (caixa) escala(); },
    aoSair() { if (estado === 'jogando') pausa(); }
  };
})();
