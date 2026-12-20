/* 08 · Só mais um capítulo: quebra-cabeça de alternância (estilo "apague as luzes").
   Um prédio à noite, com janelas de gente lendo. Clicar numa janela vira a luz dela e das vizinhas
   de cima, de baixo e dos lados (diagonais não). O objetivo é apagar tudo para, enfim, dormir.
   Todo desafio sai de um prédio apagado com cliques aleatórios, então sempre tem solução. */
(function () {
  const W = 168, H = 212;
  const PX0 = 18, PX1 = 150, PY0 = 44, PY1 = 196; // área das janelas na fachada
  const CEU = '#101E6B', PREDIO = '#3A1C12', TIJOLO = '#4C2619', ESCURA = '#171719', LUZ = '#F26122', LUZ2 = '#F79A6B', CARVAO = '#171719', CLARO = '#F2F2F0';
  let raiz, cv, g, caixa, aviso, status, k = 1;
  let dica = null, n = 5, luzes, inicial, mov = 0, minimo = 0, ganhou = false, sobre = -1, piscando = {}, estrelas = [];

  function px(x, y, w, h, cor) { g.fillStyle = cor; g.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h)); }
  const idx = (c, l) => l * n + c;
  function vira(arr, c, l) {
    [[0, 0], [1, 0], [-1, 0], [0, 1], [0, -1]].forEach(([dc, dl]) => {
      const cc = c + dc, ll = l + dl;
      if (cc >= 0 && ll >= 0 && cc < n && ll < n) arr[idx(cc, ll)] ^= 1;
    });
  }
  // menor número de cliques: testa todas as combinações da primeira linha e "persegue" as luzes para baixo.
  // cliques() devolve quais janelas clicar; resolve() só quantas
  function cliques(arr) {
    let melhor = null;
    for (let m = 0; m < (1 << n); m++) {
      const a = arr.slice(), lista = [];
      for (let c = 0; c < n; c++) if (m >> c & 1) { vira(a, c, 0); lista.push(idx(c, 0)); }
      for (let l = 1; l < n; l++) for (let c = 0; c < n; c++) if (a[idx(c, l - 1)]) { vira(a, c, l); lista.push(idx(c, l)); }
      if (a.every(v => !v) && (!melhor || lista.length < melhor.length)) melhor = lista;
    }
    return melhor;
  }
  const resolve = arr => { const c = cliques(arr); return c ? c.length : Infinity; };
  // dica: uma das janelas da solução mais curta a partir de agora pisca por um tempinho
  function pedeDica() {
    if (ganhou) return;
    const c = cliques(luzes); if (!c || !c.length) return;
    dica = {i: c[Math.floor(Math.random() * c.length)], t: performance.now()};
    status.textContent = 'Clique na janela que está piscando em verde.';
  }
  function novo() {
    const faixa = {3: [3, 5], 4: [5, 8], 5: [7, 12]}[n];
    do {
      luzes = new Array(n * n).fill(0);
      const vezes = faixa[0] + Math.floor(Math.random() * (faixa[1] - faixa[0] + 1));
      PG.mistura([...Array(n * n).keys()]).slice(0, vezes).forEach(i => vira(luzes, i % n, Math.floor(i / n)));
      minimo = resolve(luzes);
    } while (!luzes.some(v => v) || minimo < Math.max(2, n - 1));
    inicial = luzes.slice(); recomeca();
  }
  function recomeca() {
    luzes = inicial.slice(); dica = null; mov = 0; ganhou = false; aviso.hidden = true; status.textContent = ''; piscando = {}; placar();
  }
  function placar() {
    raiz.querySelector('.ca-mov').textContent = mov;
    raiz.querySelector('.ca-luzes').textContent = luzes.filter(v => v).length;
    raiz.querySelector('.ca-min').textContent = minimo;
  }
  function janela(i) {
    const c = i % n, l = Math.floor(i / n);
    const cw = (PX1 - PX0) / n, ch = (PY1 - PY0) / n;
    const mx = Math.round(cw * .2), my = Math.round(ch * .18);
    return {x: Math.round(PX0 + c * cw + mx), y: Math.round(PY0 + l * ch + my), w: Math.round(cw - mx * 2), h: Math.round(ch - my * 2)};
  }
  function clica(i) {
    if (ganhou || i < 0) return;
    const c = i % n, l = Math.floor(i / n), t = performance.now();
    vira(luzes, c, l); mov++; PG.som('clique'); dica = null; if (!ganhou) status.textContent = '';
    [[0, 0], [1, 0], [-1, 0], [0, 1], [0, -1]].forEach(([dc, dl]) => { const cc = c + dc, ll = l + dl; if (cc >= 0 && ll >= 0 && cc < n && ll < n) piscando[idx(cc, ll)] = t; });
    placar();
    if (luzes.every(v => !v)) {
      ganhou = true; PG.som('vitoria');
      const extra = mov - minimo;
      const txt = 'Você apagou o prédio em ' + mov + (mov === 1 ? ' movimento' : ' movimentos') + '. ' +
        (extra <= 0 ? 'Foi o menor número possível!' : 'Dava para fazer em ' + minimo + '.');
      setTimeout(() => {
        aviso.innerHTML = '<p class="px-aviso__t">Boa noite!</p><p class="px-aviso__txt">' + txt + '</p><button type="button">Novo desafio</button>';
        aviso.hidden = false; aviso.querySelector('button').addEventListener('click', novo);
      }, 700);
      status.textContent = 'Todas as luzes apagadas. Agora sim, cama.';
    }
  }
  function ondeEsta(e) {
    const r = cv.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width * W, y = (e.clientY - r.top) / r.height * H;
    for (let i = 0; i < n * n; i++) { const j = janela(i); if (x >= j.x - 2 && x <= j.x + j.w + 2 && y >= j.y - 2 && y <= j.y + j.h + 2) return i; }
    return -1;
  }

  function leitor(j, i) {
    // silhueta de perfil: cabeça, corpo e o livro aberto erguido na frente do rosto
    const e = j.w >= 26 ? 2 : 1, vira = i % 2 ? -1 : 1;
    const cx = j.x + Math.round(j.w / 2) - vira * 2 * e, base = j.y + j.h;
    const X = (dx, w) => vira > 0 ? cx + dx * e : cx - (dx + w) * e;
    px(X(-3, 4), base - 10 * e, 4 * e, 4 * e, PREDIO);
    px(X(-2, 3), base - 11 * e, 3 * e, 1 * e, PREDIO);
    px(X(-4, 6), base - 5 * e, 6 * e, 5 * e, PREDIO);
    px(X(1, 3), base - 5 * e, 3 * e, 1 * e, PREDIO);
    px(X(2, 3), base - 10 * e, 3 * e, 5 * e, CLARO);
    px(X(2, 1), base - 10 * e, 1 * e, 5 * e, '#BDBDB8');
  }
  function cena(t) {
    px(0, 0, W, H, CEU);
    estrelas.forEach(s => { if ((Math.floor(t / s.v) + s.f) % 7) px(s.x, s.y, 1, 1, s.c); });
    // lua: mais clara quando todo mundo vai dormir
    px(132, 10, 14, 14, ganhou ? '#FFFFF7' : '#E2E2DE'); px(130, 12, 18, 10, ganhou ? '#FFFFF7' : '#E2E2DE'); px(134, 8, 10, 18, ganhou ? '#FFFFF7' : '#E2E2DE');
    px(127, 8, 12, 12, CEU); px(126, 10, 12, 9, CEU);
    // prédio
    px(10, 34, W - 20, H - 34, PREDIO);
    px(6, 30, W - 12, 5, TIJOLO); px(6, 30, W - 12, 1, '#6A3A27');
    px(118, 18, 18, 12, TIJOLO); px(120, 14, 14, 4, PREDIO); px(122, 30, 2, 0, PREDIO);
    for (let y = 38; y < H; y += 6) for (let x = 12 + (y / 6 % 2) * 6; x < W - 12; x += 12) px(x, y, 7, 1, TIJOLO);
    px(0, H - 6, W, 6, CARVAO);
    // janelas
    for (let i = 0; i < n * n; i++) {
      const j = janela(i), acesa = luzes[i], pisca = t - (piscando[i] || -1e9) < 140;
      px(j.x - 1, j.y - 1, j.w + 2, j.h + 2, '#24100A');
      px(j.x, j.y, j.w, j.h, acesa ? LUZ : ESCURA);
      if (acesa) {
        px(j.x + 1, j.y + 1, j.w - 2, Math.max(1, Math.round(j.h * .35)), LUZ2);
        leitor(j, i);
      } else {
        px(j.x + Math.round(j.w / 2), j.y, 1, j.h, '#2B2B2E');
      }
      if (pisca) px(j.x, j.y, j.w, j.h, acesa ? CLARO : '#3A3A3D');
      px(j.x - 2, j.y + j.h + 1, j.w + 4, 2, '#24100A');
      // prévia no computador: as vizinhas que também vão virar ganham um contorno fino
      if (sobre >= 0 && !ganhou && i !== sobre) {
        const sc = sobre % n, sl = Math.floor(sobre / n), c = i % n, l = Math.floor(i / n);
        if (Math.abs(sc - c) + Math.abs(sl - l) === 1) {
          px(j.x - 2, j.y - 2, j.w + 4, 1, '#93B51F'); px(j.x - 2, j.y + j.h + 1, j.w + 4, 1, '#93B51F');
          px(j.x - 2, j.y - 2, 1, j.h + 4, '#93B51F'); px(j.x + j.w + 1, j.y - 2, 1, j.h + 4, '#93B51F');
        }
      }
      if (dica && dica.i === i && !ganhou && Math.floor((t - dica.t) / 260) % 2 === 0) {
        px(j.x - 4, j.y - 4, j.w + 8, 2, '#C6F432'); px(j.x - 4, j.y + j.h + 2, j.w + 8, 2, '#C6F432');
        px(j.x - 4, j.y - 4, 2, j.h + 8, '#C6F432'); px(j.x + j.w + 2, j.y - 4, 2, j.h + 8, '#C6F432');
      }
      if (i === sobre && !ganhou) {
        px(j.x - 3, j.y - 3, j.w + 6, 1, '#C6F432'); px(j.x - 3, j.y + j.h + 2, j.w + 6, 1, '#C6F432');
        px(j.x - 3, j.y - 3, 1, j.h + 6, '#C6F432'); px(j.x + j.w + 2, j.y - 3, 1, j.h + 6, '#C6F432');
      }
    }
  }
  function laco(t) { if (luzes) cena(t); requestAnimationFrame(laco); }
  function escala() { k = PG.escala(cv, caixa, W, H); }
  function nivel(novoN) {
    n = novoN;
    raiz.querySelectorAll('.ca-nivel button').forEach(b => b.setAttribute('aria-pressed', String(+b.dataset.n === n)));
    novo();
  }

  PG.jogos.capitulo = {
    iniciar(el) {
      raiz = el; caixa = el.querySelector('.ca-caixa'); cv = el.querySelector('.ca-tela'); status = el.querySelector('.pg-status');
      cv.width = W; cv.height = H; g = cv.getContext('2d'); g.imageSmoothingEnabled = false;
      aviso = document.createElement('div'); aviso.className = 'px-aviso'; aviso.hidden = true; caixa.appendChild(aviso);
      for (let i = 0; i < 26; i++) estrelas.push({x: Math.floor(Math.random() * W), y: Math.floor(Math.random() * 30), v: 300 + Math.random() * 600, f: i, c: i % 5 ? '#E2E2DE' : '#7DEBDD'});
      cv.addEventListener('click', e => clica(ondeEsta(e)));
      cv.addEventListener('pointermove', e => { sobre = e.pointerType === 'mouse' ? ondeEsta(e) : -1; cv.style.cursor = sobre >= 0 && !ganhou ? 'pointer' : 'default'; });
      cv.addEventListener('pointerleave', () => { sobre = -1; });
      el.querySelector('[data-ca="novo"]').addEventListener('click', novo);
      el.querySelector('[data-ca="recomeca"]').addEventListener('click', recomeca);
      el.querySelector('[data-ca="dica"]').addEventListener('click', pedeDica);
      el.querySelectorAll('.ca-nivel button').forEach(b => b.addEventListener('click', () => nivel(+b.dataset.n)));
      new ResizeObserver(escala).observe(caixa);
      novo(); escala(); requestAnimationFrame(laco);
    },
    estadoAtual: () => ({luzes: luzes.slice(), n, mov, minimo, ganhou}),
    aoMostrar() { if (caixa) escala(); }
  };
})();
