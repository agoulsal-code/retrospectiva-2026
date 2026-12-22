/* 07 · Resta Uma Opinião: o Resta Um clássico, com livros numerados em pixel 3D no lugar dos pinos.
   Um livro pula outro (na horizontal ou na vertical) e cai num buraco vazio; o livro pulado sai da mesa.
   Sobrou um livro só: a pessoa ganha uma opinião polêmica minha. */
(function () {
  // OPINIOES: opiniões polêmicas dela (aprovadas em 22/12); sai uma por vitória, sem repetir até acabar a fila
  const OPINIOES = [
    {livro: 'Sociedade do Cansaço', autor: 'Byung-Chul Han', capa: 'imagens/capa-sociedade-do-cansaco.jpg',
      texto: 'O livro é curto. A escrita é desnecessariamente complicada. Tem hora que parece que o autor tá mais preocupado em parecer inteligente do que em ser entendido.'},
    {livro: 'Um Sopro de Vida', autor: 'Clarice Lispector', capa: 'imagens/capa-04.jpg',
      texto: 'Eu tentei, Clarice. Mas que livro chato. Parece que alguém jogou um monte de poemas no liquidificador e me deixou a tarefa de descobrir o que aquilo tudo queria dizer.'},
    {livro: 'Sapiens', autor: 'Yuval Noah Harari', capa: 'imagens/capa-sapiens.jpg',
      texto: 'O Harari tira umas conclusões sobre a humanidade inteira com uma confiança que eu queria ter na vida. O problema é que nem sempre ele deixa claro onde termina a evidência e começa o achismo.'},
    {livro: 'Fausto (reconto)', autor: 'Del Candeias', capa: 'imagens/capa-fausto.jpg',
      texto: 'A história tinha tudo pra ser boa e descambou pra uma bobajada sem tamanho. Eu queria refletir sobre as ambições humanas, não ficar esperando o livro voltar a fazer sentido.'},
    {livro: 'O Nariz', autor: 'Nikolai Gógol', capa: 'imagens/capa-o-nariz.jpg',
      texto: 'Eu entendi a piada. Eu entendi a crítica social. Eu só não achei graça nenhuma. E conseguir me entediar tanto com um livro tão curto é quase um feito.'}
  ];
  // tabuleiro em cruz: 33 casas
  const N = 7, dentro = (c, l) => c >= 0 && l >= 0 && c < N && l < N && ((c >= 2 && c <= 4) || (l >= 2 && l <= 4));
  const CW = 24, CH = 24, MX = 8, TOPO = 22, FRENTE = 10;
  const W = N * CW + MX * 2, H = TOPO + N * CH + FRENTE + 6;
  const CORES = [['#C6F432', '#93B51F', '#171719'], ['#D4112E', '#8E0B1F', '#F2F2F0'], ['#1A2FA0', '#101E6B', '#F2F2F0'],
    ['#F26122', '#B04312', '#171719'], ['#CBA6F7', '#9473C4', '#171719'], ['#F2F2F0', '#BDBDB8', '#171719']];
  const DIG = ['111101101101111', '010110010010111', '111001111100111', '111001111001111', '101101111001001',
    '111100111001111', '111100111101111', '111001001001001', '111101111101111', '111101111001111'];
  let raiz, cv, g, caixa, cartao, fimJan, status, mesa, sel = null, historico = [], anim = null, acabou = false, k = 1, fila = [];

  const casa = (c, l) => ({x: MX + c * CW + CW / 2, y: TOPO + l * CH + CH / 2});
  function arruma() {
    mesa = {}; let n = 0;
    for (let l = 0; l < N; l++) for (let c = 0; c < N; c++) if (dentro(c, l) && !(c === 3 && l === 3)) mesa[c + ',' + l] = {n: ++n, cor: (n * 5) % CORES.length};
  }
  const tem = (c, l) => !!mesa[c + ',' + l];
  const DIRS = [[1, 0], [-1, 0], [0, 1], [0, -1]];
  function destinos(c, l) {
    return DIRS.filter(([dc, dl]) => tem(c + dc, l + dl) && dentro(c + 2 * dc, l + 2 * dl) && !tem(c + 2 * dc, l + 2 * dl)).map(([dc, dl]) => [c + 2 * dc, l + 2 * dl]);
  }
  function jogadasPossiveis() {
    let n = 0; Object.keys(mesa).forEach(p => { const [c, l] = p.split(',').map(Number); n += destinos(c, l).length; }); return n;
  }
  const restam = () => Object.keys(mesa).length;

  // desenho
  const px = (x, y, w, h, cor) => { g.fillStyle = cor; g.fillRect(Math.round(x), Math.round(y), w, h); };
  function numero(n, x, y, cor) {
    const s = String(n); let ox = x - (s.length * 4 - 1) / 2;
    [...s].forEach(d => { DIG[+d].split('').forEach((b, i) => { if (b === '1') px(ox + (i % 3), y + Math.floor(i / 3), 1, 1, cor); }); ox += 4; });
  }
  function tabuleiro() {
    px(0, 0, W, H, '#171719');
    // frente do tabuleiro (espessura) e tampo
    for (let l = 0; l < N; l++) for (let c = 0; c < N; c++) {
      if (!dentro(c, l)) continue;
      const x = MX + c * CW, y = TOPO + l * CH;
      if (!dentro(c, l + 1)) { px(x, y + CH, CW, FRENTE, '#3A1C12'); px(x, y + CH + FRENTE - 2, CW, 2, '#241009'); }
    }
    for (let l = 0; l < N; l++) for (let c = 0; c < N; c++) {
      if (!dentro(c, l)) continue;
      const x = MX + c * CW, y = TOPO + l * CH;
      px(x, y, CW, CH, '#6B3A22');
      if (!dentro(c, l - 1)) px(x, y, CW, 2, '#8A5230');
      if (!dentro(c - 1, l)) px(x, y, 2, CH, '#8A5230');
      if (!dentro(c + 1, l)) px(x + CW - 2, y, 2, CH, '#4E2716');
    }
    // buracos
    for (let l = 0; l < N; l++) for (let c = 0; c < N; c++) {
      if (!dentro(c, l)) continue;
      const {x, y} = casa(c, l);
      px(x - 5, y - 2, 10, 5, '#241009'); px(x - 6, y - 1, 12, 3, '#241009'); px(x - 4, y + 2, 8, 1, '#8A5230');
    }
  }
  function livro(p, x, y, erguido) {
    const [cor, escura, tinta] = CORES[p.cor];
    const A = 12, bx = x - 6, by = y + 1 - A - (erguido ? 5 : 0);
    if (erguido) px(x - 5, y - 1, 10, 3, '#241009');
    else px(bx + 1, y + 1, 12, 1, '#241009');      // sombra no tampo
    px(bx + 1, by - 3, 10, 3, '#E2E2DE');           // páginas (topo)
    px(bx + 2, by - 2, 8, 1, '#BDBDB8');
    px(bx + 11, by - 2, 2, A, escura);             // lateral
    px(bx, by, 11, A, cor);                         // lombada
    px(bx, by, 1, A, 'rgba(242,242,240,.35)');
    px(bx, by + 1, 11, 1, escura); px(bx, by + A - 2, 11, 1, escura);
    numero(p.n, bx + 5.5, by + 3.5, tinta);
    if (erguido) {                                  // contorno de seleção
      const c = '#7DEBDD';
      px(bx - 1, by - 4, 15, 1, c); px(bx - 1, by + A, 15, 1, c); px(bx - 1, by - 4, 1, A + 5, c); px(bx + 13, by - 4, 1, A + 5, c);
    }
  }
  function desenha(t) {
    tabuleiro();
    const alvos = sel ? destinos(...sel) : [];
    alvos.forEach(([c, l]) => { const {x, y} = casa(c, l); const s = Math.round(Math.sin(t / 140)); px(x - 4 - s, y - 1, 8 + 2 * s, 2, '#7DEBDD'); px(x - 2, y - 3, 4, 6, '#7DEBDD'); });
    for (let l = 0; l < N; l++) for (let c = 0; c < N; c++) {
      const p = mesa[c + ',' + l]; if (!p) continue;
      if (anim && anim.p === p) continue;
      const {x, y} = casa(c, l);
      const ergue = sel && sel[0] === c && sel[1] === l;
      livro(p, x, y, ergue);
    }
    if (anim) {
      const f = Math.min(1, (t - anim.t0) / 260), a = casa(...anim.de), b = casa(...anim.para);
      if (anim.comido && f < 1) { const q = casa(...anim.meio); const s = Math.round(f * 12); g.save(); g.beginPath(); g.rect(q.x - 8, q.y - 26, 18, 29); g.clip(); livro(anim.comido, q.x, q.y + s, false); g.restore(); }
      const x = a.x + (b.x - a.x) * f, y = a.y + (b.y - a.y) * f - Math.sin(f * Math.PI) * 14;
      livro(anim.p, x, y, false);
      if (f >= 1) { anim = null; depois(); }
    }
  }
  function laco(t) { if (!raiz.hidden || anim) desenha(t); requestAnimationFrame(laco); }

  function placar() {
    raiz.querySelector('.re-resta').textContent = restam();
    raiz.querySelector('.re-jogadas').textContent = historico.length;
    raiz.querySelector('[data-re="volta"]').disabled = !historico.length || acabou;
  }
  function depois() {
    placar();
    if (jogadasPossiveis()) return;
    acabou = true; placar();
    const r = restam();
    if (r === 1) ganha();
    else {
      status.textContent = 'Fim de jogo: sobraram ' + r + ' livros e nenhum pode pular mais.'; PG.som('derrota');
      fimJan.querySelector('.re-fim__txt').textContent = 'Sobraram ' + r + ' livros e nenhum tem para onde pular. A opinião continua guardada.';
      fimJan.hidden = false;
    }
  }
  function ganha() {
    if (!fila.length) fila = PG.mistura(OPINIOES);
    const o = fila.pop();
    status.textContent = 'Restou um! Opinião liberada.'; PG.som('vitoria');
    cartao.querySelector('img').src = o.capa;
    cartao.querySelector('h3').textContent = o.livro;
    cartao.querySelector('.re-autor').textContent = o.autor;
    cartao.querySelector('.re-texto').textContent = o.texto;
    cartao.hidden = false;
  }
  function joga(c, l) {
    const p = mesa[sel[0] + ',' + sel[1]], mc = (sel[0] + c) / 2, ml = (sel[1] + l) / 2;
    historico.push(JSON.stringify(mesa));
    const comido = mesa[mc + ',' + ml];
    delete mesa[sel[0] + ',' + sel[1]]; delete mesa[mc + ',' + ml]; mesa[c + ',' + l] = p;
    anim = {p, comido, de: sel, para: [c, l], meio: [mc, ml], t0: performance.now()}; PG.som('pulo');
    sel = null; status.textContent = '';
  }
  function toque(e) {
    if (acabou || anim) return;
    const r = cv.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width * W, y = (e.clientY - r.top) / r.height * H;
    // procura o livro tocado (lombada fica acima do buraco), de frente para trás
    let alvo = null;
    if (sel) alvo = destinos(...sel).find(([c, l]) => { const q = casa(c, l); return Math.abs(x - q.x) <= CW / 2 && Math.abs(y - q.y) <= CH / 2 + 2; }) || null;
    for (let l = N - 1; l >= 0 && !alvo; l--) for (let c = 0; c < N; c++) {
      if (!dentro(c, l)) continue;
      const q = casa(c, l);
      if (tem(c, l) ? (x >= q.x - 8 && x <= q.x + 8 && y >= q.y - 18 && y <= q.y + 4) : (Math.abs(x - q.x) <= CW / 2 && Math.abs(y - q.y) <= CH / 2)) { alvo = [c, l]; break; }
    }
    if (!alvo) { sel = null; return; }
    const [c, l] = alvo;
    if (tem(c, l)) {
      if (sel && sel[0] === c && sel[1] === l) { sel = null; return; }
      sel = destinos(c, l).length ? [c, l] : null; PG.som(sel ? 'clique' : 'erro');
      status.textContent = sel ? '' : 'O livro ' + mesa[c + ',' + l].n + ' não tem para onde pular.';
    } else if (sel && destinos(...sel).some(([a, b]) => a === c && b === l)) joga(c, l);
    else sel = null;
  }
  function recomeca() { arruma(); sel = null; historico = []; acabou = false; anim = null; cartao.hidden = true; fimJan.hidden = true; status.textContent = ''; placar(); }
  function volta() {
    if (!historico.length || anim) return;
    mesa = JSON.parse(historico.pop()); sel = null; acabou = false; fimJan.hidden = true; status.textContent = ''; placar();
  }
  function escala() {
    const aw = caixa.clientWidth, ah = matchMedia('(min-width:900px) and (min-height:580px)').matches ? caixa.clientHeight : 9999;
    const r = Math.min(aw / W, ah / H); k = r >= 3 ? Math.floor(r) : Math.max(1, r);
    cv.style.width = W * k + 'px'; cv.style.height = H * k + 'px';
  }
  // caveirinha em pixel com volume: silhueta escura deslocada atrás, frente clara, olhos vazados
  function caveira(c) {
    const S = ['...XXXXXX...', '.XXXXXXXXXX.', 'XXXXXXXXXXXX', 'XXXXXXXXXXXX', 'XX...XX...XX', 'XX...XX...XX', 'XXX.XXXX.XXX',
      'XXXXX..XXXXX', '.XXXXXXXXXX.', '..XXXXXXXX..', '..XX.XX.XX..', '..XXXXXXXX..'];
    const q = c.getContext('2d'), ox = 2, oy = 1;
    const cheio = (x, y) => S[y] && S[y][x] === 'X';
    for (let d = 4; d >= 1; d--) S.forEach((l, y) => [...l].forEach((b, x) => { if (b === 'X') { q.fillStyle = d > 2 ? '#3A3A3D' : '#8A8A86'; q.fillRect(ox + x + d, oy + y + d, 1, 1); } }));
    S.forEach((l, y) => [...l].forEach((b, x) => {
      if (b !== 'X') return;
      q.fillStyle = (!cheio(x, y - 1) || !cheio(x - 1, y)) ? '#F2F2F0' : '#E2E2DE';
      q.fillRect(ox + x, oy + y, 1, 1);
    }));
    // fundo dos olhos e do nariz, um pixel de profundidade
    [[2, 4], [8, 4], [5, 7]].forEach(([x, y]) => { q.fillStyle = '#171719'; q.fillRect(ox + x, oy + y, x === 5 ? 2 : 3, x === 5 ? 1 : 2); });
    q.fillStyle = '#D4112E'; q.fillRect(ox + 3, oy + 5, 1, 1); q.fillRect(ox + 9, oy + 5, 1, 1);
  }
  PG.jogos.resta = {
    iniciar(el) {
      raiz = el; caixa = el.querySelector('.re-jogo'); cv = el.querySelector('.re-tabuleiro'); cartao = el.querySelector('.re-cartao'); status = el.querySelector('.pg-status');
      cv.width = W; cv.height = H; g = cv.getContext('2d'); g.imageSmoothingEnabled = false;
      cv.addEventListener('click', toque);
      el.querySelector('[data-re="volta"]').addEventListener('click', volta);
      fimJan = el.querySelector('.re-fim'); el.querySelector('[data-re="volta2"]').addEventListener('click', volta);
      caveira(el.querySelector('.re-caveira'));
      el.querySelectorAll('[data-re="novo"]').forEach(b => b.addEventListener('click', recomeca));
      new ResizeObserver(escala).observe(caixa);
      recomeca(); escala(); requestAnimationFrame(laco);
    },
    aoMostrar() { if (caixa) escala(); }
  };
})();
