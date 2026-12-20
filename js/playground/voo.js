/* 07 · Flappy Book: um livro com asas tentando escapar das distrações.
   Estética sépia de ferro-velho: pilhas de TVs antigas com chiado, antenas e fios pendurados.
   O livro avança sozinho, a gravidade puxa para baixo e cada toque bate as asas para subir.
   Cada vão atravessado entre as pilhas vale um ponto. */
(function () {
  const W = 192, H = 288, BX = 54;
  const GRAV = 760, PULO = -225, MAXQ = 380, VEL = 72, LARG = 46, ESPACO = 112;
  // paleta sépia do cenário
  const CEU = '#E8C9A0', NUVEM = '#F2DDBE', NUVEM2 = '#E0BD92', LONGE = '#D8B489', LONGE2 = '#CFA97C', TRACO = '#2E211A';
  const TVS = [
    ['#E6D3AE', '#BFA67F'], ['#B5532E', '#8A3A1E'], ['#6E8F7E', '#4E6A5C'], ['#6B5A50', '#4A3E37'], ['#C9692E', '#9A4A1C'], ['#D9C49A', '#B09A6E']
  ];
  const TELA = ['#8FA89A', '#6F8A7C'];
  const DIG = ['111101101101111', '010110010010111', '111001111100111', '111001111001111', '101101111001001',
    '111100111001111', '111100111101111', '111001001001001', '111101111101111', '111101111001111'];
  let raiz, cv, g, caixa, aviso, status, k = 1, fundo;
  let y, vy, canos, pontos, estado = 'pronto', ultimo = 0, rolagem = 0, bate = 0, morte = 0, nuvens;

  const rnd = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
  function px(x, y, w, h, cor, q) { (q || g).fillStyle = cor; (q || g).fillRect(Math.round(x), Math.round(y), w, h); }

  // ---------- TVs ----------
  // uma TV antiga: contorno escuro, corpo com sombra, tela com chiado, botões e às vezes antena
  function tv(q, x, y, w, h, cor, quadro, antena, ferrugem) {
    const [c1, c2] = cor;
    px(x, y, w, h, TRACO, q);
    px(x + 1, y + 1, w - 2, h - 2, c1, q);
    px(x + 1, y + h - 3, w - 2, 2, c2, q); px(x + w - 3, y + 1, 2, h - 2, c2, q);
    const botoes = w >= 30;
    const tw = w - (botoes ? 13 : 7), th = h - 8;
    const tx = x + 3, ty = y + 3;
    px(tx - 1, ty - 1, tw + 2, th + 2, TRACO, q);
    for (let j = 0; j < th; j += 2) for (let i = 0; i < tw; i += 2) px(tx + i, ty + j, Math.min(2, tw - i), Math.min(2, th - j), TELA[((i + j) / 2 + quadro) % 2], q);
    px(tx, ty, 3, 1, '#B9CBBF', q);
    if (botoes) {
      const bx = x + w - 8;
      for (let b = 0; b < 3 && y + 9 + b * 6 < y + h - 2; b++) { px(bx, y + 4 + b * 6, 4, 4, TRACO, q); px(bx + 1, y + 5 + b * 6, 2, 2, c2, q); }
    }
    if (ferrugem) px(x + ferrugem[0], y + h - 4, ferrugem[1], 1, '#8A3A1E', q);
    if (antena) {
      const cx = x + Math.round(w / 2);
      for (let s = 1; s <= 9; s++) { px(cx - Math.round(s * .6), y - s, 1, 1, TRACO, q); px(cx + Math.round(s * .6), y - s, 1, 1, TRACO, q); }
      px(cx - 6, y - 10, 2, 2, TRACO, q); px(cx + 5, y - 10, 2, 2, TRACO, q);
    }
  }
  // fio pendurado com plugue na ponta
  function fio(q, x, y, comp) {
    let cx = x;
    for (let s = 0; s < comp; s++) { cx += Math.round(Math.sin(s / 3) * .8); px(cx, y + s, 1, 1, TRACO, q); }
    px(cx - 1, y + comp, 3, 3, TRACO, q);
  }
  // pilha de TVs num canvas próprio, com dois quadros de chiado.
  // dir 'baixo': pendurada do alto até o vão; dir 'cima': do vão até o chão
  function pilha(alt, dir) {
    const tvs = [];
    let usado = 0;
    while (usado < alt + 30) {
      const w = rnd(28, LARG + 6), h = rnd(20, 32);
      tvs.push({w, h, dx: rnd(-6, 6), cor: TVS[rnd(0, TVS.length - 1)], ferrugem: Math.random() < .6 ? [rnd(2, w - 8), rnd(2, 4)] : null,
        extra: Math.random() < .35 ? {w: rnd(14, 20), h: rnd(12, 16), lado: Math.random() < .5 ? -1 : 1, cor: TVS[rnd(0, TVS.length - 1)]} : null});
      usado += h - 2;
    }
    const PAD = 22, cw = LARG + PAD * 2, ch = alt + 40;
    const quadros = [0, 1].map(qd => {
      const c = document.createElement('canvas'); c.width = cw; c.height = ch;
      const q = c.getContext('2d'); q.imageSmoothingEnabled = false;
      let pos = dir === 'cima' ? 12 : ch - 20;
      const ordem = tvs.map((t, i) => {
        const yy = dir === 'cima' ? pos : pos - t.h;
        pos = dir === 'cima' ? pos + t.h - 2 : pos - t.h + 2;
        return {t, yy, i};
      });
      // as mais longe do vão primeiro; a da beira do vão fica por cima
      ordem.slice().reverse().forEach(({t, yy, i}) => {
        const xx = PAD + Math.round((LARG - t.w) / 2) + t.dx;
        if (t.extra) {
          const ex = t.extra, exx = ex.lado < 0 ? xx - ex.w + 6 : xx + t.w - 6;
          tv(q, exx, yy + 3, ex.w, ex.h, ex.cor, qd, false, null);
        }
        tv(q, xx, yy, t.w, t.h, t.cor, qd, dir === 'cima' && i === 0, t.ferrugem);
      });
      // fios pendurados na pilha de cima
      if (dir === 'baixo') { const t0 = ordem[0]; fio(q, PAD + 8, ch - 21, 10); if (t0.t.w > 34) fio(q, PAD + LARG - 10, ch - 23, 16); }
      return c;
    });
    return {quadros, PAD, alt: ch};
  }

  // ---------- torres desenhadas (imagens) ----------
  // três torres de TVs; embaixo ficam em pé (antena no vão), em cima ficam de ponta-cabeça (base no alto).
  // se as imagens não carregarem, o jogo usa as pilhas desenhadas em código acima.
  const TORRES = ['imagens/flappy/torre-tv-06.webp', 'imagens/flappy/torre-tv-07.webp', 'imagens/flappy/torre-tv-08.webp'].map(src => {
    const im = new Image(); im.src = src + '?v=20261219-1'; return im;
  });
  const TORRE_LARG = 62;                 // largura da base da torre, em pixels do jogo
  const torresProntas = () => TORRES.every(im => im.complete && im.naturalWidth);
  // reduz a imagem em etapas (fica mais nítida que de uma vez só)
  function reduz(im, w, h) {
    let src = im, sw = im.naturalWidth, sh = im.naturalHeight;
    while (sw / 2 >= w * 1.5) {
      const c = document.createElement('canvas'); c.width = Math.round(sw / 2); c.height = Math.round(sh / 2);
      const q = c.getContext('2d'); q.imageSmoothingQuality = 'high'; q.drawImage(src, 0, 0, c.width, c.height);
      src = c; sw = c.width; sh = c.height;
    }
    const c = document.createElement('canvas'); c.width = w; c.height = h;
    const q = c.getContext('2d'); q.imageSmoothingQuality = 'high'; q.drawImage(src, 0, 0, w, h);
    return c;
  }
  // uma torre que cobre pelo menos 'alt' pixels; dir 'cima' = em pé no chão, 'baixo' = pendurada de ponta-cabeça
  function torre(alt, dir) {
    const precisa = alt + 14;
    const servem = TORRES.filter(im => TORRE_LARG * im.naturalHeight / im.naturalWidth >= precisa);
    const im = servem.length ? servem[rnd(0, servem.length - 1)] : TORRES[TORRES.length - 1];
    const w = Math.max(TORRE_LARG, Math.ceil(precisa * im.naturalWidth / im.naturalHeight));
    const h = Math.round(w * im.naturalHeight / im.naturalWidth);
    let c = reduz(im, w, h);
    if (dir === 'baixo') {
      const v = document.createElement('canvas'); v.width = w; v.height = h;
      const q = v.getContext('2d'); q.translate(0, h); q.scale(1, -1); q.drawImage(c, 0, 0); c = v;
    }
    // máscara de transparência para a colisão seguir o desenho (a torre afina perto da antena)
    const dados = c.getContext('2d').getImageData(0, 0, w, h).data, cheio = new Uint8Array(w * h);
    for (let i = 0; i < w * h; i++) cheio[i] = dados[i * 4 + 3] > 140 ? 1 : 0;
    return {img: c, w, h, cheio};
  }
  // o livro (caixaLivro em volta de BX, y) encosta em algum pixel opaco da torre desenhada em (x0, y0)?
  function tocaTorre(t, x0, y0) {
    const cx = caixaLivro();
    const ax = Math.max(Math.floor(BX + cx.e - x0), 0), bx = Math.min(Math.ceil(BX + cx.d - x0), t.w);
    const ay = Math.max(Math.floor(y + cx.c - y0), 0), by = Math.min(Math.ceil(y + cx.b - y0), t.h);
    for (let j = ay; j < by; j++) for (let i = ax; i < bx; i++) if (t.cheio[j * t.w + i]) return true;
    return false;
  }

  // ---------- fundo desenhado (imagem): céu âmbar sobre sucata ----------
  // a imagem não emenda nas pontas, então ela é repetida espelhada (normal + invertida): a emenda fica simétrica e some.
  const imgFundo = new Image(); imgFundo.src = 'imagens/flappy/fundo-sucata.webp?v=20261219-1';
  let fundoImagem = false;
  function fundoDaImagem() {
    if (!imgFundo.complete || !imgFundo.naturalWidth) return null;
    const w = Math.round(imgFundo.naturalWidth * H / imgFundo.naturalHeight);
    const c = document.createElement('canvas'); c.width = w * 2; c.height = H;
    const q = c.getContext('2d'); q.imageSmoothingQuality = 'high';
    q.drawImage(imgFundo, 0, 0, w, H);
    q.save(); q.translate(w * 2, 0); q.scale(-1, 1); q.drawImage(imgFundo, 0, 0, w, H); q.restore();
    return c;
  }

  // ---------- fundo de reserva: céu sépia e ferro-velho ao longe ----------
  function montaFundo() {
    const c = document.createElement('canvas'); c.width = W * 2; c.height = H;
    const q = c.getContext('2d');
    px(0, 0, W * 2, H, CEU, q);
    for (let x = 0; x < W * 2; x += 2) {
      const h1 = 58 + Math.round(Math.sin(x / 23) * 10 + Math.sin(x / 9) * 4);
      px(x, H - h1, 2, h1, LONGE, q);
    }
    for (let x = 0; x < W * 2; x += 38) {
      const bx = x + (x * 7) % 14, by = H - 60 + ((x * 13) % 16) - 8;
      px(bx, by, 18, 13, LONGE2, q); px(bx + 3, by + 3, 10, 7, LONGE, q);
      if ((x / 38) % 2 === 0) { px(bx + 8, by - 10, 1, 10, LONGE2, q); px(bx + 4, by - 10, 9, 1, LONGE2, q); }
      if ((x / 38) % 3 === 1) { px(bx + 22, by - 6, 10, 4, LONGE2, q); px(bx + 26, by - 12, 1, 7, LONGE2, q); }
    }
    for (let x = 0; x < W * 2; x += 2) {
      const h2 = 30 + Math.round(Math.sin(x / 17 + 2) * 7);
      px(x, H - h2, 2, h2, LONGE2, q);
    }
    return c;
  }
  function nuvem(x, y, w) {
    px(x, y, w, 4, NUVEM); px(x + 4, y - 3, w - 12, 3, NUVEM); px(x + 8, y - 5, Math.max(4, w - 22), 2, NUVEM);
    px(x - 2, y + 4, w + 4, 1, NUVEM2);
  }

  // ---------- livro voando (quadros desenhados) ----------
  // folha com 12 quadros de 112x96 (6 colunas x 2 linhas), pivô em (56, 61). No jogo entram pela metade do tamanho.
  // se a imagem não carregar, o jogo usa o livro com asas desenhado em código logo abaixo.
  const QUADRO_MS = 75, ESC_LIVRO = .5;
  const folhaLivro = new Image(); folhaLivro.src = 'imagens/flappy/livro-voo.png?v=20261219-1';
  let quadrosLivro = null;
  function preparaLivro() {
    if (quadrosLivro || !folhaLivro.complete || !folhaLivro.naturalWidth) return;
    const cw = 112, ch = 96, w = Math.round(cw * ESC_LIVRO), h = Math.round(ch * ESC_LIVRO);
    quadrosLivro = [];
    for (let i = 0; i < 12; i++) {
      const c = document.createElement('canvas'); c.width = w; c.height = h;
      const q = c.getContext('2d'); q.imageSmoothingQuality = 'high';
      q.drawImage(folhaLivro, (i % 6) * cw, Math.floor(i / 6) * ch, cw, ch, 0, 0, w, h);
      // volta a transparência para 0 ou 255, para continuar com cara de pixel art
      const d = q.getImageData(0, 0, w, h);
      for (let j = 3; j < d.data.length; j += 4) d.data[j] = d.data[j] >= 110 ? 255 : 0;
      q.putImageData(d, 0, 0);
      quadrosLivro.push(c);
    }
  }
  folhaLivro.onload = preparaLivro;
  // caixa de colisão do livro em relação ao centro (BX, y); cresce um pouco com o livro desenhado
  const caixaLivro = () => quadrosLivro ? {e: -14, d: 14, c: -12, b: 6} : {e: -11, d: 11, c: -5, b: 7};
  function livroDesenhado(t) {
    preparaLivro();
    if (!quadrosLivro) return false;
    const x = Math.round(BX), yy = Math.round(y);
    // o ciclo recomeça a cada batida de asa; caindo, o livro fica fechado
    const n = estado === 'caindo' || estado === 'fim' ? 6 : Math.floor(Math.max(0, t - bate) / QUADRO_MS) % 12;
    if ((estado === 'jogando' && t - bate < 300) || estado === 'pronto') { px(x - 30, yy - 2, 8, 1, '#FFF5E6'); px(x - 27, yy + 3, 10, 1, '#FFF5E6'); px(x - 32, yy - 7, 6, 1, '#FFF5E6'); }
    g.drawImage(quadrosLivro[n], x - Math.round(56 * ESC_LIVRO), yy - Math.round(61 * ESC_LIVRO));
    return true;
  }

  // ---------- livro com asas de penas (reserva) ----------
  function linha(x0, y0, x1, y1, esp, cor) {
    const n = Math.max(1, Math.round(Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0))));
    for (let s = 0; s <= n; s++) {
      const x = Math.round(x0 + (x1 - x0) * s / n), yy = Math.round(y0 + (y1 - y0) * s / n);
      px(x - Math.floor(esp / 2), yy - Math.floor(esp / 2), esp, esp, cor);
    }
  }
  function asa(rx, ry, angulos, lado) {
    const comp = [15, 13, 10, 8];
    const fim = (a, i, f) => { const r = a * Math.PI / 180, ang = lado < 0 ? Math.PI - r : r; return [rx + Math.cos(ang) * comp[i] * f, ry + Math.sin(ang) * comp[i] * f]; };
    angulos.forEach((a, i) => linha(rx, ry, ...fim(a, i, 1), 4, TRACO));
    angulos.forEach((a, i) => linha(rx, ry, ...fim(a, i, 1), 2, '#F7EFE2'));
    angulos.forEach((a, i) => linha(rx, ry, ...fim(a, i, .35), 2, '#D8C7AE'));
  }
  function livro(t) {
    if (livroDesenhado(t)) return;
    const x = Math.round(BX), yy = Math.round(y);
    const quadro = estado === 'caindo' || estado === 'fim' ? 'meio' : (t - bate < 90 ? 'baixo' : (t - bate < 200 ? 'meio' : (estado === 'pronto' ? (Math.floor(t / 200) % 2 ? 'cima' : 'meio') : 'cima')));
    const ANG = {cima: [-70, -52, -36, -22], meio: [-24, -12, -2, 8], baixo: [28, 18, 8, -2]}[quadro];
    if ((estado === 'jogando' && t - bate < 300) || estado === 'pronto') { px(x - 28, yy + 1, 8, 1, '#FFF5E6'); px(x - 24, yy + 5, 10, 1, '#FFF5E6'); px(x - 30, yy - 3, 6, 1, '#FFF5E6'); }
    asa(x - 2, yy - 4, ANG, -1);
    // miolo: páginas por cima da capa
    px(x - 11, yy - 5, 22, 4, TRACO); px(x - 10, yy - 4, 9, 2, '#F7EFE2'); px(x + 1, yy - 4, 9, 2, '#EADFCB');
    // capa vermelha com lombada e detalhe dourado
    px(x - 12, yy - 2, 24, 10, TRACO);
    px(x - 11, yy - 1, 22, 8, '#9E1F26'); px(x - 11, yy + 5, 22, 2, '#6E1218');
    px(x - 11, yy - 1, 3, 8, '#6E1218');
    px(x + 2, yy + 1, 6, 4, '#D9A441'); px(x + 3, yy + 2, 4, 2, '#9E1F26');
    asa(x + 2, yy - 4, ANG, 1);
  }

  // ---------- jogo ----------
  function arruma() {
    y = H * .4; vy = 0; pontos = 0; canos = []; rolagem = 0;
    for (let i = 0; i < 3; i++) canos.push(novoCano(W + 50 + i * ESPACO));
    placar();
  }
  function novoCano(x) {
    const vao = Math.max(76, 92 - pontos);
    const topo = Math.round(34 + Math.random() * (H - vao - 74));
    if (torresProntas()) {
      const alto = torre(topo, 'baixo'), baixo = torre(H - topo - vao, 'cima');
      return {x, topo, vao, passou: false, img: true, alto, baixo, larg: Math.max(alto.w, baixo.w)};
    }
    return {x, topo, vao, passou: false, alto: pilha(topo, 'baixo'), baixo: pilha(H - topo - vao, 'cima'), larg: LARG};
  }
  function placar() {
    raiz.querySelector('.vo-pontos').textContent = pontos;
    raiz.querySelector('.vo-recorde').textContent = PG.recorde('voo', pontos);
  }
  function mostraAviso(titulo, texto, botao) {
    aviso.innerHTML = '<p class="px-aviso__t">' + titulo + '</p>' + (texto ? '<p class="px-aviso__txt">' + texto + '</p>' : '') + (botao ? '<button type="button">' + botao + '</button>' : '');
    aviso.hidden = false;
    const b = aviso.querySelector('button'); if (b) b.addEventListener('click', e => { e.stopPropagation(); comeca(); bateAsas(); });
  }
  function comeca() { arruma(); estado = 'jogando'; aviso.hidden = true; status.textContent = ''; ultimo = performance.now(); }
  function bateAsas() { if (estado !== 'jogando') return; vy = PULO; bate = performance.now(); PG.som('pulo'); }
  function toque() {
    if (estado === 'pronto') { comeca(); bateAsas(); }
    else if (estado === 'jogando') bateAsas();
    else if (estado === 'fim' && performance.now() - morte > 700) { comeca(); bateAsas(); }
  }
  function encerra() {
    estado = 'fim';
    const rec = PG.recorde('voo');
    const n = pontos === 1 ? '1 pilha de distrações' : pontos + ' pilhas de distrações';
    mostraAviso('Distraiu!', 'O livro passou por ' + n + '.' + (pontos && pontos >= rec ? ' É o seu recorde!' : ''), 'Voar de novo');
    status.textContent = 'Fim de jogo: ' + pontos + (pontos === 1 ? ' ponto.' : ' pontos.');
  }
  function bateu() {
    const cx = caixaLivro();
    if (y + cx.b >= H) return true;
    if (y + cx.c <= 0) return true;
    return canos.some(c => {
      if (c.img) {
        // torres centradas no mesmo eixo das antigas; a de cima termina no vão, a de baixo começa nele
        const meio = c.x + LARG / 2;
        return tocaTorre(c.alto, Math.round(meio - c.alto.w / 2), c.topo - c.alto.h) ||
               tocaTorre(c.baixo, Math.round(meio - c.baixo.w / 2), c.topo + c.vao);
      }
      return BX + cx.d > c.x + 4 && BX + cx.e < c.x + LARG - 4 && (y + cx.c < c.topo || y + cx.b > c.topo + c.vao);
    });
  }
  function atualiza(dt) {
    if (estado === 'jogando' || estado === 'caindo') { vy = Math.min(MAXQ, vy + GRAV * dt); y += vy * dt; }
    if (estado === 'jogando') {
      rolagem += VEL * dt;
      canos.forEach(c => {
        c.x -= VEL * dt;
        if (!c.passou && c.x + LARG / 2 + c.larg / 2 < BX + caixaLivro().e) { c.passou = true; pontos++; placar(); PG.som('ponto'); }
      });
      if (canos[0].x < -LARG / 2 - canos[0].larg / 2 - 10) { canos.shift(); canos.push(novoCano(canos[canos.length - 1].x + ESPACO)); }
      if (bateu()) { estado = 'caindo'; morte = performance.now(); PG.som('bomba'); }
    } else if (estado === 'pronto') {
      rolagem += VEL * dt * .4;
      y = H * .4 + Math.round(Math.sin(performance.now() / 260) * 3);
    }
    if (estado === 'caindo' && y + caixaLivro().b >= H) { y = H - caixaLivro().b; encerra(); }
  }
  function numero(n, cx, cy, e) {
    const s = String(n), larg = s.length * 4 * e - e;
    const pontinhos = cor => [...s].forEach((d, i) => [...DIG[+d]].forEach((b, j) => {
      if (b !== '1') return;
      const x = cx - larg / 2 + i * 4 * e + (j % 3) * e, yy = cy + Math.floor(j / 3) * e;
      if (cor === TRACO) px(x - 1, yy - 1, e + 2, e + 2, TRACO); else px(x, yy, e, e, cor);
    }));
    pontinhos(TRACO); pontinhos('#F7EFE2');
  }
  function cena(t) {
    const quadro = Math.floor(t / 120) % 2;
    const fw = fundo.width, fx = Math.round((rolagem * .3) % fw);
    g.drawImage(fundo, -fx, 0); g.drawImage(fundo, fw - fx, 0);
    if (!fundoImagem) nuvens.forEach(n => {
      const x = ((n.x - rolagem * .15) % (W + 80) + W + 80) % (W + 80) - 50;
      nuvem(Math.round(x), n.y, n.w);
    });
    canos.forEach(c => {
      if (c.img) {
        const meio = c.x + LARG / 2;
        g.drawImage(c.alto.img, Math.round(meio - c.alto.w / 2), c.topo - c.alto.h);
        g.drawImage(c.baixo.img, Math.round(meio - c.baixo.w / 2), c.topo + c.vao);
        return;
      }
      const cx = Math.round(c.x) - c.alto.PAD;
      g.drawImage(c.alto.quadros[quadro], cx, c.topo - c.alto.alt + 20);
      g.drawImage(c.baixo.quadros[quadro], cx, c.topo + c.vao - 12);
    });
    livro(t);
    if (estado !== 'pronto') numero(pontos, W / 2, 12, 4);
  }
  function laco(t) {
    const dt = Math.min(.05, (t - ultimo) / 1000); ultimo = t;
    atualiza(dt); cena(t);
    requestAnimationFrame(laco);
  }
  function escala() { k = PG.escala(cv, caixa, W, H); }
  function tecla(e) {
    if (PG.atual !== 'voo') return;
    if (e.key === ' ' || e.key === 'ArrowUp' || e.key === 'w' || e.key === 'W') {
      if (e.key === ' ' && document.activeElement && document.activeElement.tagName === 'BUTTON' && !aviso.contains(document.activeElement)) return;
      e.preventDefault(); toque();
    }
  }

  PG.jogos.voo = {
    iniciar(el) {
      raiz = el; caixa = el.querySelector('.vo-caixa'); cv = el.querySelector('.vo-tela'); status = el.querySelector('.pg-status');
      cv.width = W; cv.height = H; g = cv.getContext('2d'); g.imageSmoothingEnabled = false;
      const fi = fundoDaImagem(); fundoImagem = !!fi; fundo = fi || montaFundo();
      if (!fi) imgFundo.addEventListener('load', () => { const f = fundoDaImagem(); if (f) { fundo = f; fundoImagem = true; } });
      nuvens = [{x: 20, y: 46, w: 34}, {x: 130, y: 90, w: 42}, {x: 230, y: 30, w: 28}, {x: 80, y: 150, w: 36}];
      aviso = document.createElement('div'); aviso.className = 'px-aviso'; caixa.appendChild(aviso);
      aviso.addEventListener('pointerdown', e => { if (e.target.tagName !== 'BUTTON') { e.preventDefault(); toque(); } });
      cv.addEventListener('pointerdown', e => { e.preventDefault(); toque(); });
      document.addEventListener('keydown', tecla);
      new ResizeObserver(escala).observe(caixa);
      arruma(); escala();
      // se as torres desenhadas chegarem depois, refaz as do começo com elas
      Promise.all(TORRES.map(im => im.decode ? im.decode().catch(() => {}) : null)).then(() => { if (estado === 'pronto' && torresProntas()) arruma(); });
      mostraAviso('Flappy Book', 'Toque no jogo, clique ou aperte espaço para voar.', 'Voar');
      ultimo = performance.now(); requestAnimationFrame(laco);
    },
    estadoAtual: () => ({y, vy, canos, estado}),
    aoMostrar() { if (caixa) escala(); },
    aoSair() { if (estado === 'jogando') { estado = 'pronto'; arruma(); mostraAviso('Flappy Book', 'Toque no jogo, clique ou aperte espaço para voar.', 'Voar'); } }
  };
})();
